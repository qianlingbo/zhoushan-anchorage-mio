(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ga="172",Bi={ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},N2=0,Ja=1,L2=2,vc=1,Sc=2,Rn=3,Un=0,Bt=1,It=2,qn=0,zi=1,vo=2,Qa=3,el=4,I2=5,oi=100,D2=101,U2=102,F2=103,O2=104,B2=200,z2=201,k2=202,H2=203,So=204,Mo=205,V2=206,G2=207,W2=208,X2=209,Y2=210,q2=211,Z2=212,j2=213,$2=214,yo=0,Eo=1,bo=2,Vi=3,To=4,wo=5,Ao=6,Ro=7,Mc=0,K2=1,J2=2,Zn=0,Q2=1,eh=2,th=3,yc=4,nh=5,ih=6,sh=7,Ec=300,Gi=301,Wi=302,Co=303,Po=304,Er=306,fs=1e3,Nn=1001,No=1002,$t=1003,rh=1004,As=1005,rn=1006,Nr=1007,li=1008,Fn=1009,bc=1010,Tc=1011,ps=1012,_a=1013,ci=1014,Ln=1015,ys=1016,xa=1017,va=1018,Xi=1020,wc=35902,Ac=1021,Rc=1022,on=1023,Cc=1024,Pc=1025,ki=1026,Yi=1027,Nc=1028,Sa=1029,Lc=1030,Ma=1031,ya=1033,or=33776,ar=33777,lr=33778,cr=33779,Lo=35840,Io=35841,Do=35842,Uo=35843,Fo=36196,Oo=37492,Bo=37496,zo=37808,ko=37809,Ho=37810,Vo=37811,Go=37812,Wo=37813,Xo=37814,Yo=37815,qo=37816,Zo=37817,jo=37818,$o=37819,Ko=37820,Jo=37821,hr=36492,Qo=36494,ea=36495,Ic=36283,ta=36284,na=36285,ia=36286,oh=3200,ah=3201,Dc=0,lh=1,Yn="",Ht="srgb",qi="srgb-linear",gr="linear",ot="srgb",gi=7680,tl=519,ch=512,hh=513,uh=514,Uc=515,dh=516,fh=517,ph=518,mh=519,nl=35044,il="300 es",In=2e3,_r=2001;class fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sl=1234567;const ls=Math.PI/180,ms=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Ea(i,e){return(i%e+e)%e}function gh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _h(i,e,t){return i!==e?(t-i)/(e-i):0}function cs(i,e,t){return(1-t)*i+t*e}function xh(i,e,t,n){return cs(i,e,1-Math.exp(-t*n))}function vh(i,e=1){return e-Math.abs(Ea(i,e*2)-e)}function Sh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Eh(i,e){return i+Math.random()*(e-i)}function bh(i){return i*(.5-Math.random())}function Th(i){i!==void 0&&(sl=i);let e=sl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wh(i){return i*ls}function Ah(i){return i*ms}function Rh(i){return(i&i-1)===0&&i!==0}function Ch(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ph(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nh(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),p=r((e-n)/2),m=o((e-n)/2),f=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*p,l*m,a*c);break;case"YZY":i.set(l*m,a*u,l*p,a*c);break;case"ZXZ":i.set(l*p,l*m,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Wn={DEG2RAD:ls,RAD2DEG:ms,generateUUID:pi,clamp:Ze,euclideanModulo:Ea,mapLinear:gh,inverseLerp:_h,lerp:cs,damp:xh,pingpong:vh,smoothstep:Sh,smootherstep:Mh,randInt:yh,randFloat:Eh,randFloatSpread:bh,seededRandom:Th,degToRad:wh,radToDeg:Ah,isPowerOfTwo:Rh,ceilPowerOfTwo:Ch,floorPowerOfTwo:Ph,setQuaternionFromProperEuler:Nh,normalize:Ft,denormalize:Ni};class te{constructor(e=0,t=0){te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,n,s,r,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],p=n[7],m=n[2],f=n[5],_=n[8],x=s[0],g=s[3],d=s[6],T=s[1],S=s[4],v=s[7],L=s[2],R=s[5],C=s[8];return r[0]=o*x+a*T+l*L,r[3]=o*g+a*S+l*R,r[6]=o*d+a*v+l*C,r[1]=c*x+u*T+p*L,r[4]=c*g+u*S+p*R,r[7]=c*d+u*v+p*C,r[2]=m*x+f*T+_*L,r[5]=m*g+f*S+_*R,r[8]=m*d+f*v+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],p=u*o-a*c,m=a*l-u*r,f=c*r-o*l,_=t*p+n*m+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=p*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=m*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Lr.makeScale(e,t)),this}rotate(e){return this.premultiply(Lr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Lr=new Xe;function Fc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){const i=xr("canvas");return i.style.display="block",i}const rl={};function Li(i){i in rl||(rl[i]=!0,console.warn(i))}function Ih(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Dh(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Uh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ol=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fh(){const i={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?gr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qi]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:ol,fromXYZ:al,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:ol,fromXYZ:al,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}const nt=Fh();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _i;class Oh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_i===void 0&&(_i=xr("canvas")),_i.width=e.width,_i.height=e.height;const n=_i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bh=0;class Oc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ir(s[o].image)):r.push(Ir(s[o]))}else r=Ir(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ir(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zh=0;class Dt extends fi{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=Nn,s=Nn,r=rn,o=li,a=on,l=Fn,c=Dt.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=pi(),this.name="",this.source=new Oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Ec;Dt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,s=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],p=l[8],m=l[1],f=l[5],_=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(u-m)<.01&&Math.abs(p-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(p+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(f+1)/2,L=(d+1)/2,R=(u+m)/4,C=(p+x)/4,I=(_+g)/4;return S>v&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=C/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=I/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=C/r,s=I/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-_)*(g-_)+(p-x)*(p-x)+(m-u)*(m-u));return Math.abs(T)<.001&&(T=1),this.x=(g-_)/T,this.y=(p-x)/T,this.z=(m-u)/T,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kh extends fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Dt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Oc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends kh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bc extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hh extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3];const m=r[o+0],f=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p;return}if(a===1){e[t+0]=m,e[t+1]=f,e[t+2]=_,e[t+3]=x;return}if(p!==x||l!==m||c!==f||u!==_){let g=1-a;const d=l*m+c*f+u*_+p*x,T=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const L=Math.sqrt(S),R=Math.atan2(L,d*T);g=Math.sin(g*R)/L,a=Math.sin(a*R)/L}const v=a*T;if(l=l*g+m*v,c=c*g+f*v,u=u*g+_*v,p=p*g+x*v,g===1-a){const L=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=L,c*=L,u*=L,p*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[o],m=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+u*p+l*f-c*m,e[t+1]=l*_+u*m+c*p-a*f,e[t+2]=c*_+u*f+a*m-l*p,e[t+3]=u*_-a*p-l*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),p=a(r/2),m=l(n/2),f=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=m*u*p+c*f*_,this._y=c*f*p-m*u*_,this._z=c*u*_+m*f*p,this._w=c*u*p-m*f*_;break;case"YXZ":this._x=m*u*p+c*f*_,this._y=c*f*p-m*u*_,this._z=c*u*_-m*f*p,this._w=c*u*p+m*f*_;break;case"ZXY":this._x=m*u*p-c*f*_,this._y=c*f*p+m*u*_,this._z=c*u*_+m*f*p,this._w=c*u*p-m*f*_;break;case"ZYX":this._x=m*u*p-c*f*_,this._y=c*f*p+m*u*_,this._z=c*u*_-m*f*p,this._w=c*u*p+m*f*_;break;case"YZX":this._x=m*u*p+c*f*_,this._y=c*f*p+m*u*_,this._z=c*u*_-m*f*p,this._w=c*u*p-m*f*_;break;case"XZY":this._x=m*u*p-c*f*_,this._y=c*f*p-m*u*_,this._z=c*u*_+m*f*p,this._w=c*u*p+m*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],p=t[10],m=n+a+p;if(m>0){const f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>p){const f=2*Math.sqrt(1+n-a-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){const f=2*Math.sqrt(1+a-n-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+p-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),p=Math.sin((1-t)*u)/c,m=Math.sin(t*u)/c;return this._w=o*p+this._w*m,this._x=n*p+this._x*m,this._y=s*p+this._y*m,this._z=r*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ll.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*u,this.y=n+l*u+a*c-r*p,this.z=s+l*p+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dr.copy(this).projectOnVector(e),this.sub(Dr)}reflect(e){return this.sub(Dr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dr=new P,ll=new ui;class Es{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rs.copy(n.boundingBox)),Rs.applyMatrix4(e.matrixWorld),this.union(Rs)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),Cs.subVectors(this.max,es),xi.subVectors(e.a,es),vi.subVectors(e.b,es),Si.subVectors(e.c,es),Bn.subVectors(vi,xi),zn.subVectors(Si,vi),Jn.subVectors(xi,Si);let t=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-Jn.z,Jn.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,Jn.z,0,-Jn.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-Jn.y,Jn.x,0];return!Ur(t,xi,vi,Si,Cs)||(t=[1,0,0,0,1,0,0,0,1],!Ur(t,xi,vi,Si,Cs))?!1:(Ps.crossVectors(Bn,zn),t=[Ps.x,Ps.y,Ps.z],Ur(t,xi,vi,Si,Cs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const En=[new P,new P,new P,new P,new P,new P,new P,new P],cn=new P,Rs=new Es,xi=new P,vi=new P,Si=new P,Bn=new P,zn=new P,Jn=new P,es=new P,Cs=new P,Ps=new P,Qn=new P;function Ur(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qn.fromArray(i,r);const a=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=e.dot(Qn),c=t.dot(Qn),u=n.dot(Qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Vh=new Es,ts=new P,Fr=new P;class br{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Vh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);const t=ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(Fr)),this.expandByPoint(ts.copy(e.center).sub(Fr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new P,Or=new P,Ns=new P,kn=new P,Br=new P,Ls=new P,zr=new P;class Tr{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Or.copy(e).add(t).multiplyScalar(.5),Ns.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(Or);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ns),a=kn.dot(this.direction),l=-kn.dot(Ns),c=kn.lengthSq(),u=Math.abs(1-o*o);let p,m,f,_;if(u>0)if(p=o*l-a,m=o*a-l,_=r*u,p>=0)if(m>=-_)if(m<=_){const x=1/u;p*=x,m*=x,f=p*(p+o*m+2*a)+m*(o*p+m+2*l)+c}else m=r,p=Math.max(0,-(o*m+a)),f=-p*p+m*(m+2*l)+c;else m=-r,p=Math.max(0,-(o*m+a)),f=-p*p+m*(m+2*l)+c;else m<=-_?(p=Math.max(0,-(-o*r+a)),m=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+m*(m+2*l)+c):m<=_?(p=0,m=Math.min(Math.max(-r,-l),r),f=m*(m+2*l)+c):(p=Math.max(0,-(o*r+a)),m=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+m*(m+2*l)+c);else m=o>0?-r:r,p=Math.max(0,-(o*m+a)),f=-p*p+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Or).addScaledVector(Ns,m),f}intersectSphere(e,t){bn.subVectors(e.center,this.origin);const n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-m.z)*p,l=(e.max.z-m.z)*p):(a=(e.max.z-m.z)*p,l=(e.min.z-m.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,s,r){Br.subVectors(t,e),Ls.subVectors(n,e),zr.crossVectors(Br,Ls);let o=this.direction.dot(zr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,e);const l=a*this.direction.dot(Ls.crossVectors(kn,Ls));if(l<0)return null;const c=a*this.direction.dot(Br.cross(kn));if(c<0||l+c>o)return null;const u=-a*kn.dot(zr);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,s,r,o,a,l,c,u,p,m,f,_,x,g){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,p,m,f,_,x,g)}set(e,t,n,s,r,o,a,l,c,u,p,m,f,_,x,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=p,d[14]=m,d[3]=f,d[7]=_,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Mi.setFromMatrixColumn(e,0).length(),r=1/Mi.setFromMatrixColumn(e,1).length(),o=1/Mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const m=o*u,f=o*p,_=a*u,x=a*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=f+_*c,t[5]=m-x*c,t[9]=-a*l,t[2]=x-m*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){const m=l*u,f=l*p,_=c*u,x=c*p;t[0]=m+x*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=x+m*a,t[10]=o*l}else if(e.order==="ZXY"){const m=l*u,f=l*p,_=c*u,x=c*p;t[0]=m-x*a,t[4]=-o*p,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=x-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const m=o*u,f=o*p,_=a*u,x=a*p;t[0]=l*u,t[4]=_*c-f,t[8]=m*c+x,t[1]=l*p,t[5]=x*c+m,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const m=o*l,f=o*c,_=a*l,x=a*c;t[0]=l*u,t[4]=x-m*p,t[8]=_*p+f,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*p+_,t[10]=m-x*p}else if(e.order==="XZY"){const m=o*l,f=o*c,_=a*l,x=a*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=m*p+x,t[5]=o*u,t[9]=f*p-_,t[2]=_*p-f,t[6]=a*u,t[10]=x*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gh,e,Wh)}lookAt(e,t,n){const s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Hn.crossVectors(n,Yt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Hn.crossVectors(n,Yt)),Hn.normalize(),Is.crossVectors(Yt,Hn),s[0]=Hn.x,s[4]=Is.x,s[8]=Yt.x,s[1]=Hn.y,s[5]=Is.y,s[9]=Yt.y,s[2]=Hn.z,s[6]=Is.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],p=n[5],m=n[9],f=n[13],_=n[2],x=n[6],g=n[10],d=n[14],T=n[3],S=n[7],v=n[11],L=n[15],R=s[0],C=s[4],I=s[8],b=s[12],M=s[1],N=s[5],z=s[9],B=s[13],V=s[2],q=s[6],W=s[10],$=s[14],G=s[3],he=s[7],de=s[11],ye=s[15];return r[0]=o*R+a*M+l*V+c*G,r[4]=o*C+a*N+l*q+c*he,r[8]=o*I+a*z+l*W+c*de,r[12]=o*b+a*B+l*$+c*ye,r[1]=u*R+p*M+m*V+f*G,r[5]=u*C+p*N+m*q+f*he,r[9]=u*I+p*z+m*W+f*de,r[13]=u*b+p*B+m*$+f*ye,r[2]=_*R+x*M+g*V+d*G,r[6]=_*C+x*N+g*q+d*he,r[10]=_*I+x*z+g*W+d*de,r[14]=_*b+x*B+g*$+d*ye,r[3]=T*R+S*M+v*V+L*G,r[7]=T*C+S*N+v*q+L*he,r[11]=T*I+S*z+v*W+L*de,r[15]=T*b+S*B+v*$+L*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],p=e[6],m=e[10],f=e[14],_=e[3],x=e[7],g=e[11],d=e[15];return _*(+r*l*p-s*c*p-r*a*m+n*c*m+s*a*f-n*l*f)+x*(+t*l*f-t*c*m+r*o*m-s*o*f+s*c*u-r*l*u)+g*(+t*c*p-t*a*f-r*o*p+n*o*f+r*a*u-n*c*u)+d*(-s*a*u-t*l*p+t*a*m+s*o*p-n*o*m+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],p=e[9],m=e[10],f=e[11],_=e[12],x=e[13],g=e[14],d=e[15],T=p*g*c-x*m*c+x*l*f-a*g*f-p*l*d+a*m*d,S=_*m*c-u*g*c-_*l*f+o*g*f+u*l*d-o*m*d,v=u*x*c-_*p*c+_*a*f-o*x*f-u*a*d+o*p*d,L=_*p*l-u*x*l-_*a*m+o*x*m+u*a*g-o*p*g,R=t*T+n*S+s*v+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return e[0]=T*C,e[1]=(x*m*r-p*g*r-x*s*f+n*g*f+p*s*d-n*m*d)*C,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*d+n*l*d)*C,e[3]=(p*l*r-a*m*r-p*s*c+n*m*c+a*s*f-n*l*f)*C,e[4]=S*C,e[5]=(u*g*r-_*m*r+_*s*f-t*g*f-u*s*d+t*m*d)*C,e[6]=(_*l*r-o*g*r-_*s*c+t*g*c+o*s*d-t*l*d)*C,e[7]=(o*m*r-u*l*r+u*s*c-t*m*c-o*s*f+t*l*f)*C,e[8]=v*C,e[9]=(_*p*r-u*x*r-_*n*f+t*x*f+u*n*d-t*p*d)*C,e[10]=(o*x*r-_*a*r+_*n*c-t*x*c-o*n*d+t*a*d)*C,e[11]=(u*a*r-o*p*r-u*n*c+t*p*c+o*n*f-t*a*f)*C,e[12]=L*C,e[13]=(u*x*s-_*p*s+_*n*m-t*x*m-u*n*g+t*p*g)*C,e[14]=(_*a*s-o*x*s-_*n*l+t*x*l+o*n*g-t*a*g)*C,e[15]=(o*p*s-u*a*s+u*n*l-t*p*l-o*n*m+t*a*m)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,p=a+a,m=r*c,f=r*u,_=r*p,x=o*u,g=o*p,d=a*p,T=l*c,S=l*u,v=l*p,L=n.x,R=n.y,C=n.z;return s[0]=(1-(x+d))*L,s[1]=(f+v)*L,s[2]=(_-S)*L,s[3]=0,s[4]=(f-v)*R,s[5]=(1-(m+d))*R,s[6]=(g+T)*R,s[7]=0,s[8]=(_+S)*C,s[9]=(g-T)*C,s[10]=(1-(m+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Mi.set(s[0],s[1],s[2]).length();const o=Mi.set(s[4],s[5],s[6]).length(),a=Mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hn.copy(this);const c=1/r,u=1/o,p=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=p,hn.elements[9]*=p,hn.elements[10]*=p,t.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=In){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),m=(n+s)/(n-s);let f,_;if(a===In)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===_r)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In){const l=this.elements,c=1/(t-e),u=1/(n-s),p=1/(o-r),m=(t+e)*c,f=(n+s)*u;let _,x;if(a===In)_=(o+r)*p,x=-2*p;else if(a===_r)_=r*p,x=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Mi=new P,hn=new ht,Gh=new P(0,0,0),Wh=new P(1,1,1),Hn=new P,Is=new P,Yt=new P,cl=new ht,hl=new ui;class xn{constructor(e=0,t=0,n=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],p=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class ba{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xh=0;const ul=new P,yi=new ui,Tn=new ht,Ds=new P,ns=new P,Yh=new P,qh=new ui,dl=new P(1,0,0),fl=new P(0,1,0),pl=new P(0,0,1),ml={type:"added"},Zh={type:"removed"},Ei={type:"childadded",child:null},kr={type:"childremoved",child:null};class At extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new P,t=new xn,n=new ui,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Xe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(fl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(fl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ds.copy(e):Ds.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ns,Ds,this.up):Tn.lookAt(Ds,ns,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(Tn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zh),kr.child=e,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,Yh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,qh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),p=o(e.shapes),m=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}At.DEFAULT_UP=new P(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new P,wn=new P,Hr=new P,An=new P,bi=new P,Ti=new P,gl=new P,Vr=new P,Gr=new P,Wr=new P,Xr=new lt,Yr=new lt,qr=new lt;class pn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),wn.subVectors(n,t),Hr.subVectors(e,t);const o=un.dot(un),a=un.dot(wn),l=un.dot(Hr),c=wn.dot(wn),u=wn.dot(Hr),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;const m=1/p,f=(c*l-a*u)*m,_=(o*u-a*l)*m;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xr.setScalar(0),Yr.setScalar(0),qr.setScalar(0),Xr.fromBufferAttribute(e,t),Yr.fromBufferAttribute(e,n),qr.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xr,r.x),o.addScaledVector(Yr,r.y),o.addScaledVector(qr,r.z),o}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),wn.subVectors(e,t),un.cross(wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),un.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return pn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;bi.subVectors(s,n),Ti.subVectors(r,n),Vr.subVectors(e,n);const l=bi.dot(Vr),c=Ti.dot(Vr);if(l<=0&&c<=0)return t.copy(n);Gr.subVectors(e,s);const u=bi.dot(Gr),p=Ti.dot(Gr);if(u>=0&&p<=u)return t.copy(s);const m=l*p-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(bi,o);Wr.subVectors(e,r);const f=bi.dot(Wr),_=Ti.dot(Wr);if(_>=0&&f<=_)return t.copy(r);const x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Ti,a);const g=u*_-f*p;if(g<=0&&p-u>=0&&f-_>=0)return gl.subVectors(r,s),a=(p-u)/(p-u+(f-_)),t.copy(s).addScaledVector(gl,a);const d=1/(g+x+m);return o=x*d,a=m*d,t.copy(n).addScaledVector(bi,o).addScaledVector(Ti,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Zr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Ea(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zr(o,r,e+1/3),this.g=Zr(o,r,e),this.b=Zr(o,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=zc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return nt.fromWorkingColorSpace(Lt.copy(this),e),Math.round(Ze(Lt.r*255,0,255))*65536+Math.round(Ze(Lt.g*255,0,255))*256+Math.round(Ze(Lt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Lt.copy(this),t);const n=Lt.r,s=Lt.g,r=Lt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Ht){nt.fromWorkingColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,s=Lt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Us);const n=cs(Vn.h,Us.h,t),s=cs(Vn.s,Us.s,t),r=cs(Vn.l,Us.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new Oe;Oe.NAMES=zc;let jh=0;class Ki extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=zi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=Mo,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==So&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tt extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new P,Fs=new te;class _n{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fs.fromBufferAttribute(this,t),Fs.applyMatrix3(e),this.setXY(t,Fs.x,Fs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}}class kc extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hc extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}}let $h=0;const nn=new ht,jr=new At,wi=new P,qt=new Es,is=new Es,Tt=new P;class wt extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fc(e)?Hc:kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return jr.lookAt(e),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];is.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(qt.min,is.min),qt.expandByPoint(Tt),Tt.addVectors(qt.max,is.max),qt.expandByPoint(Tt)):(qt.expandByPoint(is.min),qt.expandByPoint(is.max))}qt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Tt.fromBufferAttribute(a,c),l&&(wi.fromBufferAttribute(e,c),Tt.add(wi)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new P,l[I]=new P;const c=new P,u=new P,p=new P,m=new te,f=new te,_=new te,x=new P,g=new P;function d(I,b,M){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,b),p.fromBufferAttribute(n,M),m.fromBufferAttribute(r,I),f.fromBufferAttribute(r,b),_.fromBufferAttribute(r,M),u.sub(c),p.sub(c),f.sub(m),_.sub(m);const N=1/(f.x*_.y-_.x*f.y);isFinite(N)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(N),g.copy(p).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(N),a[I].add(x),a[b].add(x),a[M].add(x),l[I].add(g),l[b].add(g),l[M].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,b=T.length;I<b;++I){const M=T[I],N=M.start,z=M.count;for(let B=N,V=N+z;B<V;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const S=new P,v=new P,L=new P,R=new P;function C(I){L.fromBufferAttribute(s,I),R.copy(L);const b=a[I];S.copy(b),S.sub(L.multiplyScalar(L.dot(b))).normalize(),v.crossVectors(R,b);const N=v.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,N)}for(let I=0,b=T.length;I<b;++I){const M=T[I],N=M.start,z=M.count;for(let B=N,V=N+z;B<V;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,p=new P;if(e)for(let m=0,f=e.count;m<f;m+=3){const _=e.getX(m+0),x=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,p=a.normalized,m=new c.constructor(l.length*u);let f=0,_=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let d=0;d<u;d++)m[_++]=c[f++]}return new _n(m,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,p=c.length;u<p;u++){const m=c[u],f=e(m,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let p=0,m=c.length;p<m;p++){const f=c[p];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],p=r[c];for(let m=0,f=p.length;m<f;m++)u.push(p[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _l=new ht,ei=new Tr,Os=new br,xl=new P,Bs=new P,zs=new P,ks=new P,$r=new P,Hs=new P,vl=new P,Vs=new P;class Q extends At{constructor(e=new wt,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Hs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],p=r[l];u!==0&&($r.fromBufferAttribute(p,e),o?Hs.addScaledVector($r,u):Hs.addScaledVector($r.sub(t),u))}t.add(Hs)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),ei.copy(e.ray).recast(e.near),!(Os.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Os,xl)===null||ei.origin.distanceToSquared(xl)>(e.far-e.near)**2))&&(_l.copy(r).invert(),ei.copy(e.ray).applyMatrix4(_l),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ei)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=m.length;_<x;_++){const g=m[_],d=o[g.materialIndex],T=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=T,L=S;v<L;v+=3){const R=a.getX(v),C=a.getX(v+1),I=a.getX(v+2);s=Gs(this,d,e,n,c,u,p,R,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=_,d=x;g<d;g+=3){const T=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=Gs(this,o,e,n,c,u,p,T,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=m.length;_<x;_++){const g=m[_],d=o[g.materialIndex],T=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=T,L=S;v<L;v+=3){const R=v,C=v+1,I=v+2;s=Gs(this,d,e,n,c,u,p,R,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=_,d=x;g<d;g+=3){const T=g,S=g+1,v=g+2;s=Gs(this,o,e,n,c,u,p,T,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Kh(i,e,t,n,s,r,o,a){let l;if(e.side===Bt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Un,a),l===null)return null;Vs.copy(a),Vs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Vs);return c<t.near||c>t.far?null:{distance:c,point:Vs.clone(),object:i}}function Gs(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Bs),i.getVertexPosition(l,zs),i.getVertexPosition(c,ks);const u=Kh(i,e,t,n,Bs,zs,ks,vl);if(u){const p=new P;pn.getBarycoord(vl,Bs,zs,ks,p),s&&(u.uv=pn.getInterpolatedAttribute(s,a,l,c,p,new te)),r&&(u.uv1=pn.getInterpolatedAttribute(r,a,l,c,p,new te)),o&&(u.normal=pn.getInterpolatedAttribute(o,a,l,c,p,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const m={a,b:l,c,normal:new P,materialIndex:0};pn.getNormal(Bs,zs,ks,m.normal),u.face=m,u.barycoord=p}return u}class Ue extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],p=[];let m=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(p,2));function _(x,g,d,T,S,v,L,R,C,I,b){const M=v/C,N=L/I,z=v/2,B=L/2,V=R/2,q=C+1,W=I+1;let $=0,G=0;const he=new P;for(let de=0;de<W;de++){const ye=de*N-B;for(let Ve=0;Ve<q;Ve++){const Qe=Ve*M-z;he[x]=Qe*T,he[g]=ye*S,he[d]=V,c.push(he.x,he.y,he.z),he[x]=0,he[g]=0,he[d]=R>0?1:-1,u.push(he.x,he.y,he.z),p.push(Ve/C),p.push(1-de/I),$+=1}}for(let de=0;de<I;de++)for(let ye=0;ye<C;ye++){const Ve=m+ye+q*de,Qe=m+ye+q*(de+1),j=m+(ye+1)+q*(de+1),le=m+(ye+1)+q*de;l.push(Ve,Qe,le),l.push(Qe,j,le),G+=6}a.addGroup(f,G,b),f+=G,m+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ue(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ot(i){const e={};for(let t=0;t<i.length;t++){const n=Zi(i[t]);for(const s in n)e[s]=n[s]}return e}function Jh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Qh={clone:Zi,merge:Ot};var eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Jh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gc extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new P,Sl=new te,Ml=new te;class Zt extends Gc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Sl,Ml),t.subVectors(Ml,Sl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ai=-90,Ri=1;class nu extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zt(Ai,Ri,e,t);s.layers=this.layers,this.add(s);const r=new Zt(Ai,Ri,e,t);r.layers=this.layers,this.add(r);const o=new Zt(Ai,Ri,e,t);o.layers=this.layers,this.add(o);const a=new Zt(Ai,Ri,e,t);a.layers=this.layers,this.add(a);const l=new Zt(Ai,Ri,e,t);l.layers=this.layers,this.add(l);const c=new Zt(Ai,Ri,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(p,m,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Wc extends Dt{constructor(e,t,n,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Gi,super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class iu extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:qn});r.uniforms.tEquirect.value=t;const o=new Q(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=rn),new nu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ta{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new Ta(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class su extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ru extends Dt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=$t,u=$t,p,m){super(null,o,a,l,c,u,s,r,p,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kr=new P,ou=new P,au=new Xe;class Pn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Kr.subVectors(n,t).cross(ou.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Kr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||au.getNormalMatrix(e),s=this.coplanarPoint(Kr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new br,Ws=new P;class wa{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],p=s[6],m=s[7],f=s[8],_=s[9],x=s[10],g=s[11],d=s[12],T=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,m-c,g-f,v-d).normalize(),n[1].setComponents(l+r,m+c,g+f,v+d).normalize(),n[2].setComponents(l+o,m+u,g+_,v+T).normalize(),n[3].setComponents(l-o,m-u,g-_,v-T).normalize(),n[4].setComponents(l-a,m-p,g-x,v-S).normalize(),t===In)n[5].setComponents(l+a,m+p,g+x,v+S).normalize();else if(t===_r)n[5].setComponents(a,p,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(e){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ws.x=s.normal.x>0?e.max.x:e.min.x,Ws.y=s.normal.y>0?e.max.y:e.min.y,Ws.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xc extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vr=new P,Sr=new P,yl=new ht,ss=new Tr,Xs=new br,Jr=new P,El=new P;class Ys extends At{constructor(e=new wt,t=new Xc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vr.fromBufferAttribute(t,s-1),Sr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vr.distanceTo(Sr);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(s),Xs.radius+=r,e.ray.intersectsSphere(Xs)===!1)return;yl.copy(s).invert(),ss.copy(e.ray).applyMatrix4(yl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let x=f,g=_-1;x<g;x+=c){const d=u.getX(x),T=u.getX(x+1),S=qs(this,e,ss,l,d,T);S&&t.push(S)}if(this.isLineLoop){const x=u.getX(_-1),g=u.getX(f),d=qs(this,e,ss,l,x,g);d&&t.push(d)}}else{const f=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let x=f,g=_-1;x<g;x+=c){const d=qs(this,e,ss,l,x,x+1);d&&t.push(d)}if(this.isLineLoop){const x=qs(this,e,ss,l,_-1,f);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qs(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(vr.fromBufferAttribute(o,s),Sr.fromBufferAttribute(o,r),t.distanceSqToSegment(vr,Sr,Jr,El)>n)return;Jr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Jr);if(!(l<e.near||l>e.far))return{distance:l,point:El.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class xt extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}class lu extends Dt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yc extends Dt{constructor(e,t,n,s,r,o,a,l,c,u=ki){if(u!==ki&&u!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ki&&(n=ci),n===void 0&&u===Yi&&(n=Xi),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$t,this.minFilter=l!==void 0?l:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],m=n[s+1]-u,f=(o-u)/m;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new te:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new P,s=[],r=[],o=[],a=new P,l=new ht;for(let f=0;f<=e;f++){const _=f/e;s[f]=this.getTangentAt(_,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Aa extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new te){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*u-f*p+this.aX,c=m*p+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class cu extends Aa{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ra(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,p){let m=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+p)+(l-a)/p;m*=u,f*=u,s(o,a,m,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Zs=new P,Qr=new Ra,eo=new Ra,to=new Ra;class Ca extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Zs.subVectors(s[0],s[1]).add(s[0]),c=Zs);const p=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Zs.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(m),f),g=Math.pow(m.distanceToSquared(u),f);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),Qr.initNonuniformCatmullRom(c.x,p.x,m.x,u.x,_,x,g),eo.initNonuniformCatmullRom(c.y,p.y,m.y,u.y,_,x,g),to.initNonuniformCatmullRom(c.z,p.z,m.z,u.z,_,x,g)}else this.curveType==="catmullrom"&&(Qr.initCatmullRom(c.x,p.x,m.x,u.x,this.tension),eo.initCatmullRom(c.y,p.y,m.y,u.y,this.tension),to.initCatmullRom(c.z,p.z,m.z,u.z,this.tension));return n.set(Qr.calc(l),eo.calc(l),to.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bl(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function hu(i,e){const t=1-i;return t*t*e}function uu(i,e){return 2*(1-i)*i*e}function du(i,e){return i*i*e}function hs(i,e,t,n){return hu(i,e)+uu(i,t)+du(i,n)}function fu(i,e){const t=1-i;return t*t*t*e}function pu(i,e){const t=1-i;return 3*t*t*i*e}function mu(i,e){return 3*(1-i)*i*i*e}function gu(i,e){return i*i*i*e}function us(i,e,t,n,s){return fu(i,e)+pu(i,t)+mu(i,n)+gu(i,s)}class qc extends Mn{constructor(e=new te,t=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new te){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(us(e,s.x,r.x,o.x,a.x),us(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _u extends Mn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(us(e,s.x,r.x,o.x,a.x),us(e,s.y,r.y,o.y,a.y),us(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zc extends Mn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends Mn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jc extends Mn{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(hs(e,s.x,r.x,o.x),hs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vu extends Mn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(hs(e,s.x,r.x,o.x),hs(e,s.y,r.y,o.y),hs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $c extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(bl(a,l.x,c.x,u.x,p.x),bl(a,l.y,c.y,u.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new te().fromArray(s))}return this}}var sa=Object.freeze({__proto__:null,ArcCurve:cu,CatmullRomCurve3:Ca,CubicBezierCurve:qc,CubicBezierCurve3:_u,EllipseCurve:Aa,LineCurve:Zc,LineCurve3:xu,QuadraticBezierCurve:jc,QuadraticBezierCurve3:vu,SplineCurve:$c});class Su extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new sa[s.type]().fromJSON(s))}return this}}class Tl extends Su{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Zc(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new jc(this.currentPoint.clone(),new te(e,t),new te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new qc(this.currentPoint.clone(),new te(e,t),new te(n,s),new te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new $c(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Aa(e,t,n,s,r,o,a,l);if(this.curves.length>0){const p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ct extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],p=[],m=[],f=[];let _=0;const x=[],g=n/2;let d=0;T(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(m,3)),this.setAttribute("uv",new dt(f,2));function T(){const v=new P,L=new P;let R=0;const C=(t-e)/n;for(let I=0;I<=r;I++){const b=[],M=I/r,N=M*(t-e)+e;for(let z=0;z<=s;z++){const B=z/s,V=B*l+a,q=Math.sin(V),W=Math.cos(V);L.x=N*q,L.y=-M*n+g,L.z=N*W,p.push(L.x,L.y,L.z),v.set(q,C,W).normalize(),m.push(v.x,v.y,v.z),f.push(B,1-M),b.push(_++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){const M=x[b][I],N=x[b+1][I],z=x[b+1][I+1],B=x[b][I+1];(e>0||b!==0)&&(u.push(M,N,B),R+=3),(t>0||b!==r-1)&&(u.push(N,z,B),R+=3)}c.addGroup(d,R,0),d+=R}function S(v){const L=_,R=new te,C=new P;let I=0;const b=v===!0?e:t,M=v===!0?1:-1;for(let z=1;z<=s;z++)p.push(0,g*M,0),m.push(0,M,0),f.push(.5,.5),_++;const N=_;for(let z=0;z<=s;z++){const V=z/s*l+a,q=Math.cos(V),W=Math.sin(V);C.x=b*W,C.y=g*M,C.z=b*q,p.push(C.x,C.y,C.z),m.push(0,M,0),R.x=q*.5+.5,R.y=W*.5*M+.5,f.push(R.x,R.y),_++}for(let z=0;z<s;z++){const B=L+z,V=N+z;v===!0?u.push(V,V+1,B):u.push(V+1,V,B),I+=3}c.addGroup(d,I,v===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jt extends Ct{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new jt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pa extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const S=new P,v=new P,L=new P;for(let R=0;R<t.length;R+=3)f(t[R+0],S),f(t[R+1],v),f(t[R+2],L),l(S,v,L,T)}function l(T,S,v,L){const R=L+1,C=[];for(let I=0;I<=R;I++){C[I]=[];const b=T.clone().lerp(v,I/R),M=S.clone().lerp(v,I/R),N=R-I;for(let z=0;z<=N;z++)z===0&&I===R?C[I][z]=b:C[I][z]=b.clone().lerp(M,z/N)}for(let I=0;I<R;I++)for(let b=0;b<2*(R-I)-1;b++){const M=Math.floor(b/2);b%2===0?(m(C[I][M+1]),m(C[I+1][M]),m(C[I][M])):(m(C[I][M+1]),m(C[I+1][M+1]),m(C[I+1][M]))}}function c(T){const S=new P;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(T),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function u(){const T=new P;for(let S=0;S<r.length;S+=3){T.x=r[S+0],T.y=r[S+1],T.z=r[S+2];const v=g(T)/2/Math.PI+.5,L=d(T)/Math.PI+.5;o.push(v,1-L)}_(),p()}function p(){for(let T=0;T<o.length;T+=6){const S=o[T+0],v=o[T+2],L=o[T+4],R=Math.max(S,v,L),C=Math.min(S,v,L);R>.9&&C<.1&&(S<.2&&(o[T+0]+=1),v<.2&&(o[T+2]+=1),L<.2&&(o[T+4]+=1))}}function m(T){r.push(T.x,T.y,T.z)}function f(T,S){const v=T*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function _(){const T=new P,S=new P,v=new P,L=new P,R=new te,C=new te,I=new te;for(let b=0,M=0;b<r.length;b+=9,M+=6){T.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),R.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),L.copy(T).add(S).add(v).divideScalar(3);const N=g(L);x(R,M+0,T,N),x(C,M+2,S,N),x(I,M+4,v,N)}}function x(T,S,v,L){L<0&&T.x===1&&(o[S]=T.x-1),v.x===0&&v.z===0&&(o[S]=L/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function d(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.vertices,e.indices,e.radius,e.details)}}class bs extends Tl{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Tl().fromJSON(s))}return this}}const Mu={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Kc(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,p,m,f;if(n&&(r=wu(i,e,r,t)),i.length>80*t){a=c=i[0],l=u=i[1];for(let _=t;_<s;_+=t)p=i[_],m=i[_+1],p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>u&&(u=m);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return gs(r,o,t,a,l,f,0),o}};function Kc(i,e,t,n,s){let r,o;if(s===Ou(i,e,t,n)>0)for(r=e;r<t;r+=n)o=wl(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=wl(r,i[r],i[r+1],o);return o&&wr(o,o.next)&&(xs(o),o=o.next),o}function di(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wr(t,t.next)||mt(t.prev,t,t.next)===0)){if(xs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Nu(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Eu(i,n,s,r):yu(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),xs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=bu(di(i),e,t),gs(i,e,t,n,s,r,2)):o===2&&Tu(i,e,t,n,s,r):gs(di(i),e,t,n,s,r,1);break}}}function yu(i){const e=i.prev,t=i,n=i.next;if(mt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,p=a<l?a<c?a:c:l<c?l:c,m=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=m&&_.y>=p&&_.y<=f&&Di(s,a,r,l,o,c,_.x,_.y)&&mt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Eu(i,e,t,n){const s=i.prev,r=i,o=i.next;if(mt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,p=r.y,m=o.y,f=a<l?a<c?a:c:l<c?l:c,_=u<p?u<m?u:m:p<m?p:m,x=a>l?a>c?a:c:l>c?l:c,g=u>p?u>m?u:m:p>m?p:m,d=ra(f,_,e,t,n),T=ra(x,g,e,t,n);let S=i.prevZ,v=i.nextZ;for(;S&&S.z>=d&&v&&v.z<=T;){if(S.x>=f&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&Di(a,u,l,p,c,m,S.x,S.y)&&mt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=x&&v.y>=_&&v.y<=g&&v!==s&&v!==o&&Di(a,u,l,p,c,m,v.x,v.y)&&mt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=d;){if(S.x>=f&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&Di(a,u,l,p,c,m,S.x,S.y)&&mt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=T;){if(v.x>=f&&v.x<=x&&v.y>=_&&v.y<=g&&v!==s&&v!==o&&Di(a,u,l,p,c,m,v.x,v.y)&&mt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function bu(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!wr(s,r)&&Jc(s,n,n.next,r)&&_s(s,r)&&_s(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),xs(n),xs(n.next),n=i=r),n=n.next}while(n!==i);return di(n)}function Tu(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Du(o,a)){let l=Qc(o,a);o=di(o,o.next),l=di(l,l.next),gs(o,e,t,n,s,r,0),gs(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function wu(i,e,t,n){const s=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Kc(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Iu(c));for(s.sort(Au),r=0;r<s.length;r++)t=Ru(s[r],t);return t}function Au(i,e){return i.x-e.x}function Ru(i,e){const t=Cu(i,e);if(!t)return e;const n=Qc(t,i);return di(n,n.next),di(t,t.next)}function Cu(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const m=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>n&&(n=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,p;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Di(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(p=Math.abs(o-t.y)/(r-t.x),_s(t,i)&&(p<u||p===u&&(t.x>s.x||t.x===s.x&&Pu(s,t)))&&(s=t,u=p)),t=t.next;while(t!==a);return s}function Pu(i,e){return mt(i.prev,i,e.prev)<0&&mt(e.next,i,i.next)<0}function Nu(i,e,t,n){let s=i;do s.z===0&&(s.z=ra(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lu(s)}function Lu(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function ra(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Iu(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Di(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Du(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Uu(i,e)&&(_s(i,e)&&_s(e,i)&&Fu(i,e)&&(mt(i.prev,i,e.prev)||mt(i,e.prev,e))||wr(i,e)&&mt(i.prev,i,i.next)>0&&mt(e.prev,e,e.next)>0)}function mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wr(i,e){return i.x===e.x&&i.y===e.y}function Jc(i,e,t,n){const s=$s(mt(i,e,t)),r=$s(mt(i,e,n)),o=$s(mt(t,n,i)),a=$s(mt(t,n,e));return!!(s!==r&&o!==a||s===0&&js(i,t,e)||r===0&&js(i,n,e)||o===0&&js(t,i,n)||a===0&&js(t,e,n))}function js(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $s(i){return i>0?1:i<0?-1:0}function Uu(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _s(i,e){return mt(i.prev,i,i.next)<0?mt(i,e,i.next)>=0&&mt(i,i.prev,e)>=0:mt(i,e,i.prev)<0||mt(i,i.next,e)<0}function Fu(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qc(i,e){const t=new oa(i.i,i.x,i.y),n=new oa(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wl(i,e,t,n){const s=new oa(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oa(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ou(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class jn{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return jn.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Al(e),Rl(n,e);let o=e.length;t.forEach(Al);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Rl(n,t[l]);const a=Mu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Al(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class vs extends wt{constructor(e=new bs([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1;let m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Bu;let S,v=!1,L,R,C,I;d&&(S=d.getSpacedPoints(u),v=!0,m=!1,L=d.computeFrenetFrames(u,!1),R=new P,C=new P,I=new P),m||(g=0,f=0,_=0,x=0);const b=a.extractPoints(c);let M=b.shape;const N=b.holes;if(!jn.isClockWise(M)){M=M.reverse();for(let J=0,oe=N.length;J<oe;J++){const A=N[J];jn.isClockWise(A)&&(N[J]=A.reverse())}}const B=jn.triangulateShape(M,N),V=M;for(let J=0,oe=N.length;J<oe;J++){const A=N[J];M=M.concat(A)}function q(J,oe,A){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(oe,A)}const W=M.length,$=B.length;function G(J,oe,A){let Re,ie,Se;const ae=J.x-oe.x,Fe=J.y-oe.y,ge=A.x-J.x,w=A.y-J.y,y=ae*ae+Fe*Fe,O=ae*w-Fe*ge;if(Math.abs(O)>Number.EPSILON){const Y=Math.sqrt(y),ee=Math.sqrt(ge*ge+w*w),Z=oe.x-Fe/Y,Ae=oe.y+ae/Y,fe=A.x-w/ee,ve=A.y+ge/ee,je=((fe-Z)*w-(ve-Ae)*ge)/(ae*w-Fe*ge);Re=Z+ae*je-J.x,ie=Ae+Fe*je-J.y;const re=Re*Re+ie*ie;if(re<=2)return new te(Re,ie);Se=Math.sqrt(re/2)}else{let Y=!1;ae>Number.EPSILON?ge>Number.EPSILON&&(Y=!0):ae<-Number.EPSILON?ge<-Number.EPSILON&&(Y=!0):Math.sign(Fe)===Math.sign(w)&&(Y=!0),Y?(Re=-Fe,ie=ae,Se=Math.sqrt(y)):(Re=ae,ie=Fe,Se=Math.sqrt(y/2))}return new te(Re/Se,ie/Se)}const he=[];for(let J=0,oe=V.length,A=oe-1,Re=J+1;J<oe;J++,A++,Re++)A===oe&&(A=0),Re===oe&&(Re=0),he[J]=G(V[J],V[A],V[Re]);const de=[];let ye,Ve=he.concat();for(let J=0,oe=N.length;J<oe;J++){const A=N[J];ye=[];for(let Re=0,ie=A.length,Se=ie-1,ae=Re+1;Re<ie;Re++,Se++,ae++)Se===ie&&(Se=0),ae===ie&&(ae=0),ye[Re]=G(A[Re],A[Se],A[ae]);de.push(ye),Ve=Ve.concat(ye)}for(let J=0;J<g;J++){const oe=J/g,A=f*Math.cos(oe*Math.PI/2),Re=_*Math.sin(oe*Math.PI/2)+x;for(let ie=0,Se=V.length;ie<Se;ie++){const ae=q(V[ie],he[ie],Re);ce(ae.x,ae.y,-A)}for(let ie=0,Se=N.length;ie<Se;ie++){const ae=N[ie];ye=de[ie];for(let Fe=0,ge=ae.length;Fe<ge;Fe++){const w=q(ae[Fe],ye[Fe],Re);ce(w.x,w.y,-A)}}}const Qe=_+x;for(let J=0;J<W;J++){const oe=m?q(M[J],Ve[J],Qe):M[J];v?(C.copy(L.normals[0]).multiplyScalar(oe.x),R.copy(L.binormals[0]).multiplyScalar(oe.y),I.copy(S[0]).add(C).add(R),ce(I.x,I.y,I.z)):ce(oe.x,oe.y,0)}for(let J=1;J<=u;J++)for(let oe=0;oe<W;oe++){const A=m?q(M[oe],Ve[oe],Qe):M[oe];v?(C.copy(L.normals[J]).multiplyScalar(A.x),R.copy(L.binormals[J]).multiplyScalar(A.y),I.copy(S[J]).add(C).add(R),ce(I.x,I.y,I.z)):ce(A.x,A.y,p/u*J)}for(let J=g-1;J>=0;J--){const oe=J/g,A=f*Math.cos(oe*Math.PI/2),Re=_*Math.sin(oe*Math.PI/2)+x;for(let ie=0,Se=V.length;ie<Se;ie++){const ae=q(V[ie],he[ie],Re);ce(ae.x,ae.y,p+A)}for(let ie=0,Se=N.length;ie<Se;ie++){const ae=N[ie];ye=de[ie];for(let Fe=0,ge=ae.length;Fe<ge;Fe++){const w=q(ae[Fe],ye[Fe],Re);v?ce(w.x,w.y+S[u-1].y,S[u-1].x+A):ce(w.x,w.y,p+A)}}}j(),le();function j(){const J=s.length/3;if(m){let oe=0,A=W*oe;for(let Re=0;Re<$;Re++){const ie=B[Re];Pe(ie[2]+A,ie[1]+A,ie[0]+A)}oe=u+g*2,A=W*oe;for(let Re=0;Re<$;Re++){const ie=B[Re];Pe(ie[0]+A,ie[1]+A,ie[2]+A)}}else{for(let oe=0;oe<$;oe++){const A=B[oe];Pe(A[2],A[1],A[0])}for(let oe=0;oe<$;oe++){const A=B[oe];Pe(A[0]+W*u,A[1]+W*u,A[2]+W*u)}}n.addGroup(J,s.length/3-J,0)}function le(){const J=s.length/3;let oe=0;we(V,oe),oe+=V.length;for(let A=0,Re=N.length;A<Re;A++){const ie=N[A];we(ie,oe),oe+=ie.length}n.addGroup(J,s.length/3-J,1)}function we(J,oe){let A=J.length;for(;--A>=0;){const Re=A;let ie=A-1;ie<0&&(ie=J.length-1);for(let Se=0,ae=u+g*2;Se<ae;Se++){const Fe=W*Se,ge=W*(Se+1),w=oe+Re+Fe,y=oe+ie+Fe,O=oe+ie+ge,Y=oe+Re+ge;ze(w,y,O,Y)}}}function ce(J,oe,A){l.push(J),l.push(oe),l.push(A)}function Pe(J,oe,A){Be(J),Be(oe),Be(A);const Re=s.length/3,ie=T.generateTopUV(n,s,Re-3,Re-2,Re-1);Ke(ie[0]),Ke(ie[1]),Ke(ie[2])}function ze(J,oe,A,Re){Be(J),Be(oe),Be(Re),Be(oe),Be(A),Be(Re);const ie=s.length/3,Se=T.generateSideWallUV(n,s,ie-6,ie-3,ie-2,ie-1);Ke(Se[0]),Ke(Se[1]),Ke(Se[3]),Ke(Se[1]),Ke(Se[2]),Ke(Se[3])}function Be(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Ke(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zu(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sa[s.type]().fromJSON(s)),new vs(n,e.options)}}const Bu={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new te(r,o),new te(a,l),new te(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],p=e[n*3+2],m=e[s*3],f=e[s*3+1],_=e[s*3+2],x=e[r*3],g=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new te(o,1-l),new te(c,1-p),new te(m,1-_),new te(x,1-d)]:[new te(a,1-l),new te(u,1-p),new te(f,1-_),new te(g,1-d)]}};function zu(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Na extends Pa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Na(e.radius,e.detail)}}class On extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,p=e/a,m=t/l,f=[],_=[],x=[],g=[];for(let d=0;d<u;d++){const T=d*m-o;for(let S=0;S<c;S++){const v=S*p-r;_.push(v,-T,0),x.push(0,0,1),g.push(S/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<a;T++){const S=T+c*d,v=T+c*(d+1),L=T+1+c*(d+1),R=T+1+c*d;f.push(S,v,R),f.push(v,L,R)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ss extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let p=e;const m=(t-e)/s,f=new P,_=new te;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const d=r+g/n*o;f.x=p*Math.cos(d),f.y=p*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}p+=m}for(let x=0;x<s;x++){const g=x*(n+1);for(let d=0;d<n;d++){const T=d+g,S=T,v=T+n+1,L=T+n+2,R=T+1;a.push(S,v,R),a.push(v,L,R)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class La extends wt{constructor(e=new bs([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(o,2));function c(u){const p=s.length/3,m=u.extractPoints(t);let f=m.shape;const _=m.holes;jn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,d=_.length;g<d;g++){const T=_[g];jn.isClockWise(T)===!0&&(_[g]=T.reverse())}const x=jn.triangulateShape(f,_);for(let g=0,d=_.length;g<d;g++){const T=_[g];f=f.concat(T)}for(let g=0,d=f.length;g<d;g++){const T=f[g];s.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let g=0,d=x.length;g<d;g++){const T=x[g],S=T[0]+p,v=T[1]+p,L=T[2]+p;n.push(S,v,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return ku(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new La(n,e.curveSegments)}}function ku(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Vt extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],p=new P,m=new P,f=[],_=[],x=[],g=[];for(let d=0;d<=n;d++){const T=[],S=d/n;let v=0;d===0&&o===0?v=.5/t:d===n&&l===Math.PI&&(v=-.5/t);for(let L=0;L<=t;L++){const R=L/t;p.x=-e*Math.cos(s+R*r)*Math.sin(o+S*a),p.y=e*Math.cos(o+S*a),p.z=e*Math.sin(s+R*r)*Math.sin(o+S*a),_.push(p.x,p.y,p.z),m.copy(p).normalize(),x.push(m.x,m.y,m.z),g.push(R+v,1-S),T.push(c++)}u.push(T)}for(let d=0;d<n;d++)for(let T=0;T<t;T++){const S=u[d][T+1],v=u[d][T],L=u[d+1][T],R=u[d+1][T+1];(d!==0||o>0)&&f.push(S,v,R),(d!==n-1||l<Math.PI)&&f.push(v,L,R)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ce extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hu extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vu extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ks extends Xc{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class Ia extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Gu extends Ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const no=new ht,Cl=new P,Pl=new P;class e2{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Cl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cl),Pl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pl),t.updateMatrixWorld(),no.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(no),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(no)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nl=new ht,rs=new P,io=new P;class Wu extends e2{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rs.setFromMatrixPosition(e.matrixWorld),n.position.copy(rs),io.copy(n.position),io.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(io),n.updateMatrixWorld(),s.makeTranslation(-rs.x,-rs.y,-rs.z),Nl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl)}}class Xu extends Ia{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class t2 extends Gc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yu extends e2{constructor(){super(new t2(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class n2 extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class qu extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Zu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ll(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ll();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ll(){return performance.now()}const Il=new ht;class ju{constructor(e,t,n=0,s=1/0){this.ray=new Tr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Il.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Il),this}intersectObject(e,t=!0,n=[]){return aa(e,this,n,t),n.sort(Dl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)aa(e[s],this,n,t);return n.sort(Dl),n}}function Dl(i,e){return i.distance-e.distance}function aa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)aa(r[o],e,t,!0)}}class Ul{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class $u extends fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Fl(i,e,t,n){const s=Ku(n);switch(t){case Ac:return i*e;case Cc:return i*e;case Pc:return i*e*2;case Nc:return i*e/s.components*s.byteLength;case Sa:return i*e/s.components*s.byteLength;case Lc:return i*e*2/s.components*s.byteLength;case Ma:return i*e*2/s.components*s.byteLength;case Rc:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case ya:return i*e*4/s.components*s.byteLength;case or:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:case Uo:return Math.max(i,16)*Math.max(e,8)/4;case Lo:case Do:return Math.max(i,8)*Math.max(e,8)/2;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hr:case Qo:case ea:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ic:case ta:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case ia:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ku(i){switch(i){case Fn:case bc:return{byteLength:1,components:1};case ps:case Tc:case ys:return{byteLength:2,components:1};case xa:case va:return{byteLength:2,components:4};case ci:case _a:case Ln:return{byteLength:4,components:1};case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ga);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function i2(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ju(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,p=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){const u=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,u);else{p.sort((f,_)=>f.start-_.start);let m=0;for(let f=1;f<p.length;f++){const _=p[m],x=p[f];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++m,p[m]=x)}p.length=m+1;for(let f=0,_=p.length;f<_;f++){const x=p[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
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
#endif`,td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ad=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,fd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yd=`#define PI 3.141592653589793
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
} // validated`,Ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bd=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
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
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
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
#endif`,Kd=`struct PhysicalMaterial {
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
}`,Jd=`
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,e1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l1=`#if defined( USE_POINTS_UV )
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
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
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
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O1=`float getShadowMask() {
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
}`,B1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const J1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`#include <common>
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
}`,of=`#if DEPTH_PACKING == 3200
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
}`,af=`#define DISTANCE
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
}`,lf=`#define DISTANCE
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
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`uniform float scale;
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
}`,df=`uniform vec3 diffuse;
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
}`,ff=`#include <common>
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#define LAMBERT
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
}`,gf=`#define LAMBERT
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
}`,_f=`#define MATCAP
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
}`,xf=`#define MATCAP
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
}`,vf=`#define NORMAL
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
}`,Sf=`#define NORMAL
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
}`,Mf=`#define PHONG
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
}`,yf=`#define PHONG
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
}`,Ef=`#define STANDARD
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
}`,bf=`#define STANDARD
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
}`,Tf=`#define TOON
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
}`,wf=`#define TOON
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
}`,Af=`uniform float size;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,Pf=`uniform vec3 color;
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
}`,Nf=`uniform float rotation;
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
}`,Lf=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Qu,alphahash_pars_fragment:ed,alphamap_fragment:td,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:od,batching_pars_vertex:ad,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:dd,bumpmap_pars_fragment:fd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:_d,color_fragment:xd,color_pars_fragment:vd,color_pars_vertex:Sd,color_vertex:Md,common:yd,cube_uv_reflection_fragment:Ed,defaultnormal_vertex:bd,displacementmap_pars_vertex:Td,displacementmap_vertex:wd,emissivemap_fragment:Ad,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Pd,envmap_fragment:Nd,envmap_common_pars_fragment:Ld,envmap_pars_fragment:Id,envmap_pars_vertex:Dd,envmap_physical_pars_fragment:Xd,envmap_vertex:Ud,fog_vertex:Fd,fog_pars_vertex:Od,fog_fragment:Bd,fog_pars_fragment:zd,gradientmap_pars_fragment:kd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:Gd,lights_pars_begin:Wd,lights_toon_fragment:Yd,lights_toon_pars_fragment:qd,lights_phong_fragment:Zd,lights_phong_pars_fragment:jd,lights_physical_fragment:$d,lights_physical_pars_fragment:Kd,lights_fragment_begin:Jd,lights_fragment_maps:Qd,lights_fragment_end:e1,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:n1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:s1,map_fragment:r1,map_pars_fragment:o1,map_particle_fragment:a1,map_particle_pars_fragment:l1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:h1,morphinstance_vertex:u1,morphcolor_vertex:d1,morphnormal_vertex:f1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:g1,normal_fragment_maps:_1,normal_pars_fragment:x1,normal_pars_vertex:v1,normal_vertex:S1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:E1,clearcoat_pars_fragment:b1,iridescence_pars_fragment:T1,opaque_fragment:w1,packing:A1,premultiplied_alpha_fragment:R1,project_vertex:C1,dithering_fragment:P1,dithering_pars_fragment:N1,roughnessmap_fragment:L1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:D1,shadowmap_pars_vertex:U1,shadowmap_vertex:F1,shadowmask_pars_fragment:O1,skinbase_vertex:B1,skinning_pars_vertex:z1,skinning_vertex:k1,skinnormal_vertex:H1,specularmap_fragment:V1,specularmap_pars_fragment:G1,tonemapping_fragment:W1,tonemapping_pars_fragment:X1,transmission_fragment:Y1,transmission_pars_fragment:q1,uv_pars_fragment:Z1,uv_pars_vertex:j1,uv_vertex:$1,worldpos_vertex:K1,background_vert:J1,background_frag:Q1,backgroundCube_vert:ef,backgroundCube_frag:tf,cube_vert:nf,cube_frag:sf,depth_vert:rf,depth_frag:of,distanceRGBA_vert:af,distanceRGBA_frag:lf,equirect_vert:cf,equirect_frag:hf,linedashed_vert:uf,linedashed_frag:df,meshbasic_vert:ff,meshbasic_frag:pf,meshlambert_vert:mf,meshlambert_frag:gf,meshmatcap_vert:_f,meshmatcap_frag:xf,meshnormal_vert:vf,meshnormal_frag:Sf,meshphong_vert:Mf,meshphong_frag:yf,meshphysical_vert:Ef,meshphysical_frag:bf,meshtoon_vert:Tf,meshtoon_frag:wf,points_vert:Af,points_frag:Rf,shadow_vert:Cf,shadow_frag:Pf,sprite_vert:Nf,sprite_frag:Lf},ue={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},mn={basic:{uniforms:Ot([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ot([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Oe(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ot([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ot([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ot([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Oe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ot([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ot([ue.points,ue.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ot([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ot([ue.common,ue.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ot([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ot([ue.sprite,ue.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Ot([ue.common,ue.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Ot([ue.lights,ue.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};mn.physical={uniforms:Ot([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Js={r:0,b:0,g:0},ni=new xn,If=new ht;function Df(i,e,t,n,s,r,o){const a=new Oe(0);let l=r===!0?0:1,c,u,p=null,m=0,f=null;function _(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function x(S){let v=!1;const L=_(S);L===null?d(a,l):L&&L.isColor&&(d(L,1),v=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,v){const L=_(v);L&&(L.isCubeTexture||L.mapping===Er)?(u===void 0&&(u=new Q(new Ue(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Zi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ni.copy(v.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(If.makeRotationFromEuler(ni)),u.material.toneMapped=nt.getTransfer(L.colorSpace)!==ot,(p!==L||m!==L.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=L,m=L.version,f=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Q(new On(2,2),new vn({name:"BackgroundMaterial",uniforms:Zi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(L.colorSpace)!==ot,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(p!==L||m!==L.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=L,m=L.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,v){S.getRGB(Js,Vc(i)),n.buffers.color.setClear(Js.r,Js.g,Js.b,v,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:x,addToRenderList:g,dispose:T}}function Uf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null);let r=s,o=!1;function a(M,N,z,B,V){let q=!1;const W=p(B,z,N);r!==W&&(r=W,c(r.object)),q=f(M,B,z,V),q&&_(M,B,z,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,N,z,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function p(M,N,z){const B=z.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let q=V[N.id];q===void 0&&(q={},V[N.id]=q);let W=q[B];return W===void 0&&(W=m(l()),q[B]=W),W}function m(M){const N=[],z=[],B=[];for(let V=0;V<t;V++)N[V]=0,z[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,N,z,B){const V=r.attributes,q=N.attributes;let W=0;const $=z.getAttributes();for(const G in $)if($[G].location>=0){const de=V[G];let ye=q[G];if(ye===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function _(M,N,z,B){const V={},q=N.attributes;let W=0;const $=z.getAttributes();for(const G in $)if($[G].location>=0){let de=q[G];de===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));const ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),V[G]=ye,W++}r.attributes=V,r.attributesNum=W,r.index=B}function x(){const M=r.newAttributes;for(let N=0,z=M.length;N<z;N++)M[N]=0}function g(M){d(M,0)}function d(M,N){const z=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;z[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),V[M]!==N&&(i.vertexAttribDivisor(M,N),V[M]=N)}function T(){const M=r.newAttributes,N=r.enabledAttributes;for(let z=0,B=N.length;z<B;z++)N[z]!==M[z]&&(i.disableVertexAttribArray(z),N[z]=0)}function S(M,N,z,B,V,q,W){W===!0?i.vertexAttribIPointer(M,N,z,V,q):i.vertexAttribPointer(M,N,z,B,V,q)}function v(M,N,z,B){x();const V=B.attributes,q=z.getAttributes(),W=N.defaultAttributeValues;for(const $ in q){const G=q[$];if(G.location>=0){let he=V[$];if(he===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),he!==void 0){const de=he.normalized,ye=he.itemSize,Ve=e.get(he);if(Ve===void 0)continue;const Qe=Ve.buffer,j=Ve.type,le=Ve.bytesPerElement,we=j===i.INT||j===i.UNSIGNED_INT||he.gpuType===_a;if(he.isInterleavedBufferAttribute){const ce=he.data,Pe=ce.stride,ze=he.offset;if(ce.isInstancedInterleavedBuffer){for(let Be=0;Be<G.locationSize;Be++)d(G.location+Be,ce.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Be=0;Be<G.locationSize;Be++)g(G.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let Be=0;Be<G.locationSize;Be++)S(G.location+Be,ye/G.locationSize,j,de,Pe*le,(ze+ye/G.locationSize*Be)*le,we)}else{if(he.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)d(G.location+ce,he.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let ce=0;ce<G.locationSize;ce++)S(G.location+ce,ye/G.locationSize,j,de,ye*le,ye/G.locationSize*ce*le,we)}}else if(W!==void 0){const de=W[$];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(G.location,de);break;case 3:i.vertexAttrib3fv(G.location,de);break;case 4:i.vertexAttrib4fv(G.location,de);break;default:i.vertexAttrib1fv(G.location,de)}}}}T()}function L(){I();for(const M in n){const N=n[M];for(const z in N){const B=N[z];for(const V in B)u(B[V].object),delete B[V];delete N[z]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;const N=n[M.id];for(const z in N){const B=N[z];for(const V in B)u(B[V].object),delete B[V];delete N[z]}delete n[M.id]}function C(M){for(const N in n){const z=n[N];if(z[M.id]===void 0)continue;const B=z[M.id];for(const V in B)u(B[V].object),delete B[V];delete z[M.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function Ff(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,p){p!==0&&(i.drawArraysInstanced(n,c,u,p),t.update(u,n,p))}function a(c,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,p);let f=0;for(let _=0;_<p;_++)f+=u[_];t.update(f,n,1)}function l(c,u,p,m){if(p===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],u[_],m[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,p);let _=0;for(let x=0;x<p;x++)_+=u[x]*m[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Of(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==on&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Fn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ln&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const p=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:L,maxSamples:R}}function Bf(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Pn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const f=p.length!==0||m||n!==0||s;return s=m,n=p.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){t=u(p,m,0)},this.setState=function(p,m,f){const _=p.clippingPlanes,x=p.clipIntersection,g=p.clipShadows,d=i.get(p);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{const T=r?0:n,S=T*4;let v=d.clippingState||null;l.value=v,v=u(_,m,S,f);for(let L=0;L!==S;++L)v[L]=t[L];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,m,f,_){const x=p!==null?p.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const d=f+x*4,T=m.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,v=f;S!==x;++S,v+=4)o.copy(p[S]).applyMatrix4(T,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function zf(i){let e=new WeakMap;function t(o,a){return a===Co?o.mapping=Gi:a===Po&&(o.mapping=Wi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Co||a===Po)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new iu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ui=4,Ol=[.125,.215,.35,.446,.526,.582],ai=20,so=new t2,Bl=new Oe;let ro=null,oo=0,ao=0,lo=!1;const si=(1+Math.sqrt(5))/2,Ci=1/si,zl=[new P(-si,Ci,0),new P(si,Ci,0),new P(-Ci,0,si),new P(Ci,0,si),new P(0,si,-Ci),new P(0,si,Ci),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class kl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ro=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ro,oo,ao),this._renderer.xr.enabled=lo,e.scissorTest=!1,Qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ro=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:ys,format:on,colorSpace:qi,depthBuffer:!1},s=Hl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kf(r)),this._blurMaterial=Hf(r,e,t)}return s}_compileMaterial(e){const t=new Q(this._lodPlanes[0],e);this._renderer.compile(t,so)}_sceneToCubeUV(e,t,n,s){const a=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(Bl),u.toneMapping=Zn,u.autoClear=!1;const f=new tt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),_=new Q(new Ue,f);let x=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(Bl),x=!0);for(let d=0;d<6;d++){const T=d%3;T===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):T===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const S=this._cubeSize;Qs(s,T*S,d>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=m,u.autoClear=p,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Gi||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Q(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Qs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,so)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zl[(s-r-1)%zl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,p=new Q(this._lodPlanes[s],c),m=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ai-1),x=r/_,g=isFinite(r)?1+Math.floor(u*x):ai;g>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ai}`);const d=[];let T=0;for(let C=0;C<ai;++C){const I=C/x,b=Math.exp(-I*I/2);d.push(b),C===0?T+=b:C<g&&(T+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/T;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:S}=this;m.dTheta.value=_,m.mipInt.value=S-n;const v=this._sizeLods[s],L=3*v*(s>S-Ui?s-S+Ui:0),R=4*(this._cubeSize-v);Qs(t,L,R,3*v,2*v),l.setRenderTarget(t),l.render(p,so)}}function kf(i){const e=[],t=[],n=[];let s=i;const r=i-Ui+1+Ol.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ui?l=Ol[o-i+Ui-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,p=1+c,m=[u,u,p,u,p,p,u,u,p,p,u,p],f=6,_=6,x=3,g=2,d=1,T=new Float32Array(x*_*f),S=new Float32Array(g*_*f),v=new Float32Array(d*_*f);for(let R=0;R<f;R++){const C=R%3*2/3-1,I=R>2?0:-1,b=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];T.set(b,x*_*R),S.set(m,g*_*R);const M=[R,R,R,R,R,R];v.set(M,d*_*R)}const L=new wt;L.setAttribute("position",new _n(T,x)),L.setAttribute("uv",new _n(S,g)),L.setAttribute("faceIndex",new _n(v,d)),e.push(L),s>Ui&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hl(i,e,t){const n=new hi(i,e,t);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Hf(i,e,t){const n=new Float32Array(ai),s=new P(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Da(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Vl(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Gl(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}function Vf(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Co||l===Po,u=l===Gi||l===Wi;if(c||u){let p=e.get(a);const m=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new kl(i)),p=c?t.fromEquirectangular(a,p):t.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,e.set(a,p),p.texture;if(p!==void 0)return p.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new kl(i)),p=c?t.fromEquirectangular(a):t.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,e.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Gf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Li("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wf(i,e,t,n){const s={},r=new WeakMap;function o(p){const m=p.target;m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete s[m.id];const f=r.get(m);f&&(e.remove(f),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(p,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function l(p){const m=p.attributes;for(const f in m)e.update(m[f],i.ARRAY_BUFFER)}function c(p){const m=[],f=p.index,_=p.attributes.position;let x=0;if(f!==null){const T=f.array;x=f.version;for(let S=0,v=T.length;S<v;S+=3){const L=T[S+0],R=T[S+1],C=T[S+2];m.push(L,R,R,C,C,L)}}else if(_!==void 0){const T=_.array;x=_.version;for(let S=0,v=T.length/3-1;S<v;S+=3){const L=S+0,R=S+1,C=S+2;m.push(L,R,R,C,C,L)}}else return;const g=new(Fc(m)?Hc:kc)(m,1);g.version=x;const d=r.get(p);d&&e.remove(d),r.set(p,g)}function u(p){const m=r.get(p);if(m){const f=p.index;f!==null&&m.version<f.version&&c(p)}else c(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:u}}function Xf(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*o),t.update(f,n,1)}function c(m,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,m*o,_),t.update(f,n,_))}function u(m,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,_);let g=0;for(let d=0;d<_;d++)g+=f[d];t.update(g,n,1)}function p(m,f,_,x){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<m.length;d++)c(m[d]/o,f[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,m,0,x,0,_);let d=0;for(let T=0;T<_;T++)d+=f[T]*x[T];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function Yf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qf(i,e,t){const n=new WeakMap,s=new lt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0;let m=n.get(a);if(m===void 0||m.count!==p){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;m!==void 0&&m.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;_===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let L=a.attributes.position.count*v,R=1;L>e.maxTextureSize&&(R=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const C=new Float32Array(L*R*4*p),I=new Bc(C,L,R,p);I.type=Ln,I.needsUpdate=!0;const b=v*4;for(let N=0;N<p;N++){const z=d[N],B=T[N],V=S[N],q=L*R*4*N;for(let W=0;W<z.count;W++){const $=W*b;_===!0&&(s.fromBufferAttribute(z,W),C[q+$+0]=s.x,C[q+$+1]=s.y,C[q+$+2]=s.z,C[q+$+3]=0),x===!0&&(s.fromBufferAttribute(B,W),C[q+$+4]=s.x,C[q+$+5]=s.y,C[q+$+6]=s.z,C[q+$+7]=0),g===!0&&(s.fromBufferAttribute(V,W),C[q+$+8]=s.x,C[q+$+9]=s.y,C[q+$+10]=s.z,C[q+$+11]=V.itemSize===4?s.w:1)}}m={count:p,texture:I,size:new te(L,R)},n.set(a,m),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const x=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Zf(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,p=e.get(l,u);if(s.get(p)!==c&&(e.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return p}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const s2=new Dt,Wl=new Yc(1,1),r2=new Bc,o2=new Hh,a2=new Wc,Xl=[],Yl=[],ql=new Float32Array(16),Zl=new Float32Array(9),jl=new Float32Array(4);function Ji(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Xl[s];if(r===void 0&&(r=new Float32Array(s),Xl[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ar(i,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $f(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function Kf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function Jf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function Qf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Et(t,n))return;jl.set(n),i.uniformMatrix2fv(this.addr,!1,jl),bt(t,n)}}function e0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Et(t,n))return;Zl.set(n),i.uniformMatrix3fv(this.addr,!1,Zl),bt(t,n)}}function t0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Et(t,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),bt(t,n)}}function n0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function i0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function s0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function r0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function o0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function l0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function c0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function h0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wl.compareFunction=Uc,r=Wl):r=s2,t.setTexture2D(e||r,s)}function u0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||o2,s)}function d0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||a2,s)}function f0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||r2,s)}function p0(i){switch(i){case 5126:return jf;case 35664:return $f;case 35665:return Kf;case 35666:return Jf;case 35674:return Qf;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return o0;case 36294:return a0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}function m0(i,e){i.uniform1fv(this.addr,e)}function g0(i,e){const t=Ji(e,this.size,2);i.uniform2fv(this.addr,t)}function _0(i,e){const t=Ji(e,this.size,3);i.uniform3fv(this.addr,t)}function x0(i,e){const t=Ji(e,this.size,4);i.uniform4fv(this.addr,t)}function v0(i,e){const t=Ji(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function S0(i,e){const t=Ji(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M0(i,e){const t=Ji(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y0(i,e){i.uniform1iv(this.addr,e)}function E0(i,e){i.uniform2iv(this.addr,e)}function b0(i,e){i.uniform3iv(this.addr,e)}function T0(i,e){i.uniform4iv(this.addr,e)}function w0(i,e){i.uniform1uiv(this.addr,e)}function A0(i,e){i.uniform2uiv(this.addr,e)}function R0(i,e){i.uniform3uiv(this.addr,e)}function C0(i,e){i.uniform4uiv(this.addr,e)}function P0(i,e,t){const n=this.cache,s=e.length,r=Ar(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||s2,r[o])}function N0(i,e,t){const n=this.cache,s=e.length,r=Ar(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||o2,r[o])}function L0(i,e,t){const n=this.cache,s=e.length,r=Ar(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a2,r[o])}function I0(i,e,t){const n=this.cache,s=e.length,r=Ar(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||r2,r[o])}function D0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return x0;case 35674:return v0;case 35675:return S0;case 35676:return M0;case 5124:case 35670:return y0;case 35667:case 35671:return E0;case 35668:case 35672:return b0;case 35669:case 35673:return T0;case 5125:return w0;case 36294:return A0;case 36295:return R0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return I0}}class U0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p0(t.type)}}class F0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D0(t.type)}}class O0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const co=/(\w+)(\])?(\[|\.)?/g;function $l(i,e){i.seq.push(e),i.map[e.id]=e}function B0(i,e,t){const n=i.name,s=n.length;for(co.lastIndex=0;;){const r=co.exec(n),o=co.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$l(t,c===void 0?new U0(a,i,e):new F0(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new O0(a),$l(t,p)),t=p}}}class ur{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);B0(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Kl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const z0=37297;let k0=0;function H0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Jl=new Xe;function V0(i){nt._getMatrix(Jl,nt.workingColorSpace,i);const e=`mat3( ${Jl.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ql(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+H0(i.getShaderSource(e),o)}else return s}function G0(i,e){const t=V0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function W0(i,e){let t;switch(e){case Q2:t="Linear";break;case eh:t="Reinhard";break;case th:t="Cineon";break;case yc:t="ACESFilmic";break;case ih:t="AgX";break;case sh:t="Neutral";break;case nh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const er=new P;function X0(){nt.getLuminanceCoefficients(er);const i=er.x.toFixed(4),e=er.y.toFixed(4),t=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function q0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function os(i){return i!==""}function ec(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function la(i){return i.replace(j0,K0)}const $0=new Map;function K0(i,e){let t=qe[e];if(t===void 0){const n=$0.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return la(t)}const J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(i){return i.replace(J0,Q0)}function Q0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ic(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ep(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function tp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Wi:e="ENVMAP_TYPE_CUBE";break;case Er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function np(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:e="ENVMAP_MODE_REFRACTION";break}return e}function ip(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mc:e="ENVMAP_BLENDING_MULTIPLY";break;case K2:e="ENVMAP_BLENDING_MIX";break;case J2:e="ENVMAP_BLENDING_ADD";break}return e}function sp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rp(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ep(t),c=tp(t),u=np(t),p=ip(t),m=sp(t),f=Y0(t),_=q0(r),x=s.createProgram();let g,d,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(os).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(os).join(`
`),d.length>0&&(d+=`
`)):(g=[ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),d=[ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Zn?W0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,G0("linearToOutputTexel",t.outputColorSpace),X0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),o=la(o),o=ec(o,t),o=tc(o,t),a=la(a),a=ec(a,t),a=tc(a,t),o=nc(o),a=nc(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=T+g+o,v=T+d+a,L=Kl(s,s.VERTEX_SHADER,S),R=Kl(s,s.FRAGMENT_SHADER,v);s.attachShader(x,L),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(N){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(L).trim(),V=s.getShaderInfoLog(R).trim();let q=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,R);else{const $=Ql(s,L,"vertex"),G=Ql(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+$+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||V==="")&&(W=!1);W&&(N.diagnostics={runnable:q,programLog:z,vertexShader:{log:B,prefix:g},fragmentShader:{log:V,prefix:d}})}s.deleteShader(L),s.deleteShader(R),I=new ur(s,x),b=Z0(s,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,z0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=R,this}let op=0;class ap{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new lp(e),t.set(e,n)),n}}class lp{constructor(e){this.id=op++,this.code=e,this.usedTimes=0}}function cp(i,e,t,n,s,r,o){const a=new ba,l=new ap,c=new Set,u=[],p=s.logarithmicDepthBuffer,m=s.vertexTextures;let f=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,N,z,B){const V=z.fog,q=B.geometry,W=b.isMeshStandardMaterial?z.environment:null,$=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),G=$&&$.mapping===Er?$.image.height:null,he=_[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=de!==void 0?de.length:0;let Ve=0;q.morphAttributes.position!==void 0&&(Ve=1),q.morphAttributes.normal!==void 0&&(Ve=2),q.morphAttributes.color!==void 0&&(Ve=3);let Qe,j,le,we;if(he){const rt=mn[he];Qe=rt.vertexShader,j=rt.fragmentShader}else Qe=b.vertexShader,j=b.fragmentShader,l.update(b),le=l.getVertexShaderID(b),we=l.getFragmentShaderID(b);const ce=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),ze=B.isInstancedMesh===!0,Be=B.isBatchedMesh===!0,Ke=!!b.map,J=!!b.matcap,oe=!!$,A=!!b.aoMap,Re=!!b.lightMap,ie=!!b.bumpMap,Se=!!b.normalMap,ae=!!b.displacementMap,Fe=!!b.emissiveMap,ge=!!b.metalnessMap,w=!!b.roughnessMap,y=b.anisotropy>0,O=b.clearcoat>0,Y=b.dispersion>0,ee=b.iridescence>0,Z=b.sheen>0,Ae=b.transmission>0,fe=y&&!!b.anisotropyMap,ve=O&&!!b.clearcoatMap,je=O&&!!b.clearcoatNormalMap,re=O&&!!b.clearcoatRoughnessMap,Ee=ee&&!!b.iridescenceMap,De=ee&&!!b.iridescenceThicknessMap,ke=Z&&!!b.sheenColorMap,be=Z&&!!b.sheenRoughnessMap,$e=!!b.specularMap,Ye=!!b.specularColorMap,ct=!!b.specularIntensityMap,D=Ae&&!!b.transmissionMap,pe=Ae&&!!b.thicknessMap,X=!!b.gradientMap,K=!!b.alphaMap,xe=b.alphaTest>0,_e=!!b.alphaHash,We=!!b.extensions;let gt=Zn;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(gt=i.toneMapping);const Pt={shaderID:he,shaderType:b.type,shaderName:b.name,vertexShader:Qe,fragmentShader:j,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:we,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Be,batchingColor:Be&&B._colorsTexture!==null,instancing:ze,instancingColor:ze&&B.instanceColor!==null,instancingMorph:ze&&B.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:qi,alphaToCoverage:!!b.alphaToCoverage,map:Ke,matcap:J,envMap:oe,envMapMode:oe&&$.mapping,envMapCubeUVHeight:G,aoMap:A,lightMap:Re,bumpMap:ie,normalMap:Se,displacementMap:m&&ae,emissiveMap:Fe,normalMapObjectSpace:Se&&b.normalMapType===lh,normalMapTangentSpace:Se&&b.normalMapType===Dc,metalnessMap:ge,roughnessMap:w,anisotropy:y,anisotropyMap:fe,clearcoat:O,clearcoatMap:ve,clearcoatNormalMap:je,clearcoatRoughnessMap:re,dispersion:Y,iridescence:ee,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:Z,sheenColorMap:ke,sheenRoughnessMap:be,specularMap:$e,specularColorMap:Ye,specularIntensityMap:ct,transmission:Ae,transmissionMap:D,thicknessMap:pe,gradientMap:X,opaque:b.transparent===!1&&b.blending===zi&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:xe,alphaHash:_e,combine:b.combine,mapUv:Ke&&x(b.map.channel),aoMapUv:A&&x(b.aoMap.channel),lightMapUv:Re&&x(b.lightMap.channel),bumpMapUv:ie&&x(b.bumpMap.channel),normalMapUv:Se&&x(b.normalMap.channel),displacementMapUv:ae&&x(b.displacementMap.channel),emissiveMapUv:Fe&&x(b.emissiveMap.channel),metalnessMapUv:ge&&x(b.metalnessMap.channel),roughnessMapUv:w&&x(b.roughnessMap.channel),anisotropyMapUv:fe&&x(b.anisotropyMap.channel),clearcoatMapUv:ve&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:De&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(b.sheenRoughnessMap.channel),specularMapUv:$e&&x(b.specularMap.channel),specularColorMapUv:Ye&&x(b.specularColorMap.channel),specularIntensityMapUv:ct&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:pe&&x(b.thicknessMap.channel),alphaMapUv:K&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Se||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(Ke||K),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Pe,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ve,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ke&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===ot,decodeVideoTextureEmissive:Fe&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===It,flipSided:b.side===Bt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function d(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const N in b.defines)M.push(N),M.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(T(M,b),S(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function T(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const M=_[b.type];let N;if(M){const z=mn[M];N=Qh.clone(z.uniforms)}else N=b.uniforms;return N}function L(b,M){let N;for(let z=0,B=u.length;z<B;z++){const V=u[z];if(V.cacheKey===M){N=V,++N.usedTimes;break}}return N===void 0&&(N=new rp(i,M,b,r),u.push(N)),N}function R(b){if(--b.usedTimes===0){const M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function C(b){l.remove(b)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:L,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:I}}function hp(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p,m,f,_,x,g){let d=i[e];return d===void 0?(d={id:p.id,object:p,geometry:m,material:f,groupOrder:_,renderOrder:p.renderOrder,z:x,group:g},i[e]=d):(d.id=p.id,d.object=p,d.geometry=m,d.material=f,d.groupOrder=_,d.renderOrder=p.renderOrder,d.z=x,d.group=g),e++,d}function a(p,m,f,_,x,g){const d=o(p,m,f,_,x,g);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):t.push(d)}function l(p,m,f,_,x,g){const d=o(p,m,f,_,x,g);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):t.unshift(d)}function c(p,m){t.length>1&&t.sort(p||up),n.length>1&&n.sort(m||sc),s.length>1&&s.sort(m||sc)}function u(){for(let p=e,m=i.length;p<m;p++){const f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function dp(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new rc,i.set(n,[o])):s>=r.length?(o=new rc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Oe};break;case"SpotLight":t={position:new P,direction:new P,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function pp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let mp=0;function gp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _p(i){const e=new fp,t=pp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new ht,o=new ht;function a(c){let u=0,p=0,m=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,_=0,x=0,g=0,d=0,T=0,S=0,v=0,L=0,R=0,C=0;c.sort(gp);for(let b=0,M=c.length;b<M;b++){const N=c[b],z=N.color,B=N.intensity,V=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=z.r*B,p+=z.g*B,m+=z.b*B;else if(N.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(N.sh.coefficients[W],B);C++}else if(N.isDirectionalLight){const W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const $=N.shadow,G=t.get(N);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=N.shadow.matrix,T++}n.directional[f]=W,f++}else if(N.isSpotLight){const W=e.get(N);W.position.setFromMatrixPosition(N.matrixWorld),W.color.copy(z).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(N.angle),W.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),W.decay=N.decay,n.spot[x]=W;const $=N.shadow;if(N.map&&(n.spotLightMap[L]=N.map,L++,$.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[x]=$.matrix,N.castShadow){const G=t.get(N);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=q,v++}x++}else if(N.isRectAreaLight){const W=e.get(N);W.color.copy(z).multiplyScalar(B),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=W,g++}else if(N.isPointLight){const W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),W.distance=N.distance,W.decay=N.decay,N.castShadow){const $=N.shadow,G=t.get(N);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=N.shadow.matrix,S++}n.point[_]=W,_++}else if(N.isHemisphereLight){const W=e.get(N);W.skyColor.copy(N.color).multiplyScalar(B),W.groundColor.copy(N.groundColor).multiplyScalar(B),n.hemi[d]=W,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=m;const I=n.hash;(I.directionalLength!==f||I.pointLength!==_||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==d||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==L||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.directionalLength=f,I.pointLength=_,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=d,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=L,I.numLightProbes=C,n.version=mp++)}function l(c,u){let p=0,m=0,f=0,_=0,x=0;const g=u.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){const S=c[d];if(S.isDirectionalLight){const v=n.directional[p];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(S.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const v=n.point[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function oc(i){const e=new _p(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function xp(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new oc(i),e.set(s,[a])):r>=o.length?(a=new oc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const vp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sp=`uniform sampler2D shadow_pass;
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
}`;function Mp(i,e,t){let n=new wa;const s=new te,r=new te,o=new lt,a=new Hu({depthPacking:ah}),l=new Vu,c={},u=t.maxTextureSize,p={[Un]:Bt,[Bt]:Un,[It]:It},m=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:vp,fragmentShader:Sp}),f=m.clone();f.defines.HORIZONTAL_PASS=1;const _=new wt;_.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Q(_,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let d=this.type;this.render=function(R,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(qn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=d!==Rn&&this.type===Rn,V=d===Rn&&this.type!==Rn;for(let q=0,W=R.length;q<W;q++){const $=R[q],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const he=G.getFrameExtents();if(s.multiply(he),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,G.mapSize.y=r.y)),G.map===null||B===!0||V===!0){const ye=this.type!==Rn?{minFilter:$t,magFilter:$t}:{};G.map!==null&&G.map.dispose(),G.map=new hi(s.x,s.y,ye),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const de=G.getViewportCount();for(let ye=0;ye<de;ye++){const Ve=G.getViewport(ye);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),z.viewport(o),G.updateMatrices($,ye),n=G.getFrustum(),v(C,I,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Rn&&T(G,I),G.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,N)};function T(R,C){const I=e.update(x);m.defines.VSM_SAMPLES!==R.blurSamples&&(m.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new hi(s.x,s.y)),m.uniforms.shadow_pass.value=R.map.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,I,m,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,I,f,x,null)}function S(R,C,I,b){let M=null;const N=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)M=N;else if(M=I.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=M.uuid,B=C.uuid;let V=c[z];V===void 0&&(V={},c[z]=V);let q=V[B];q===void 0&&(q=M.clone(),V[B]=q,C.addEventListener("dispose",L)),M=q}if(M.visible=C.visible,M.wireframe=C.wireframe,b===Rn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:p[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=i.properties.get(M);z.light=I}return M}function v(R,C,I,b,M){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Rn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const B=e.update(R),V=R.material;if(Array.isArray(V)){const q=B.groups;for(let W=0,$=q.length;W<$;W++){const G=q[W],he=V[G.materialIndex];if(he&&he.visible){const de=S(R,he,b,M);R.onBeforeShadow(i,R,C,I,B,de,G),i.renderBufferDirect(I,null,B,de,R,G),R.onAfterShadow(i,R,C,I,B,de,G)}}}else if(V.visible){const q=S(R,V,b,M);R.onBeforeShadow(i,R,C,I,B,q,null),i.renderBufferDirect(I,null,B,q,R,null),R.onAfterShadow(i,R,C,I,B,q,null)}}const z=R.children;for(let B=0,V=z.length;B<V;B++)v(z[B],C,I,b,M)}function L(R){R.target.removeEventListener("dispose",L);for(const I in c){const b=c[I],M=R.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const yp={[yo]:Eo,[bo]:Ao,[To]:Ro,[Vi]:wo,[Eo]:yo,[Ao]:bo,[Ro]:To,[wo]:Vi};function Ep(i,e){function t(){let D=!1;const pe=new lt;let X=null;const K=new lt(0,0,0,0);return{setMask:function(xe){X!==xe&&!D&&(i.colorMask(xe,xe,xe,xe),X=xe)},setLocked:function(xe){D=xe},setClear:function(xe,_e,We,gt,Pt){Pt===!0&&(xe*=gt,_e*=gt,We*=gt),pe.set(xe,_e,We,gt),K.equals(pe)===!1&&(i.clearColor(xe,_e,We,gt),K.copy(pe))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function n(){let D=!1,pe=!1,X=null,K=null,xe=null;return{setReversed:function(_e){if(pe!==_e){const We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const gt=xe;xe=null,this.setClear(gt)}pe=_e},getReversed:function(){return pe},setTest:function(_e){_e?ce(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(_e){X!==_e&&!D&&(i.depthMask(_e),X=_e)},setFunc:function(_e){if(pe&&(_e=yp[_e]),K!==_e){switch(_e){case yo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case bo:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=_e}},setLocked:function(_e){D=_e},setClear:function(_e){xe!==_e&&(pe&&(_e=1-_e),i.clearDepth(_e),xe=_e)},reset:function(){D=!1,X=null,K=null,xe=null,pe=!1}}}function s(){let D=!1,pe=null,X=null,K=null,xe=null,_e=null,We=null,gt=null,Pt=null;return{setTest:function(rt){D||(rt?ce(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(rt){pe!==rt&&!D&&(i.stencilMask(rt),pe=rt)},setFunc:function(rt,an,yn){(X!==rt||K!==an||xe!==yn)&&(i.stencilFunc(rt,an,yn),X=rt,K=an,xe=yn)},setOp:function(rt,an,yn){(_e!==rt||We!==an||gt!==yn)&&(i.stencilOp(rt,an,yn),_e=rt,We=an,gt=yn)},setLocked:function(rt){D=rt},setClear:function(rt){Pt!==rt&&(i.clearStencil(rt),Pt=rt)},reset:function(){D=!1,pe=null,X=null,K=null,xe=null,_e=null,We=null,gt=null,Pt=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},p={},m=new WeakMap,f=[],_=null,x=!1,g=null,d=null,T=null,S=null,v=null,L=null,R=null,C=new Oe(0,0,0),I=0,b=!1,M=null,N=null,z=null,B=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,$=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=$>=2);let he=null,de={};const ye=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Qe=new lt().fromArray(ye),j=new lt().fromArray(Ve);function le(D,pe,X,K){const xe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(D,_e),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<X;We++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(pe+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return _e}const we={};we[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Vi),ie(!1),Se(Ja),ce(i.CULL_FACE),A(qn);function ce(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Pe(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function ze(D,pe){return p[D]!==pe?(i.bindFramebuffer(D,pe),p[D]=pe,D===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=pe),D===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Be(D,pe){let X=f,K=!1;if(D){X=m.get(pe),X===void 0&&(X=[],m.set(pe,X));const xe=D.textures;if(X.length!==xe.length||X[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,We=xe.length;_e<We;_e++)X[_e]=i.COLOR_ATTACHMENT0+_e;X.length=xe.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function Ke(D){return _!==D?(i.useProgram(D),_=D,!0):!1}const J={[oi]:i.FUNC_ADD,[D2]:i.FUNC_SUBTRACT,[U2]:i.FUNC_REVERSE_SUBTRACT};J[F2]=i.MIN,J[O2]=i.MAX;const oe={[B2]:i.ZERO,[z2]:i.ONE,[k2]:i.SRC_COLOR,[So]:i.SRC_ALPHA,[Y2]:i.SRC_ALPHA_SATURATE,[W2]:i.DST_COLOR,[V2]:i.DST_ALPHA,[H2]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[X2]:i.ONE_MINUS_DST_COLOR,[G2]:i.ONE_MINUS_DST_ALPHA,[q2]:i.CONSTANT_COLOR,[Z2]:i.ONE_MINUS_CONSTANT_COLOR,[j2]:i.CONSTANT_ALPHA,[$2]:i.ONE_MINUS_CONSTANT_ALPHA};function A(D,pe,X,K,xe,_e,We,gt,Pt,rt){if(D===qn){x===!0&&(Pe(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),D!==I2){if(D!==g||rt!==b){if((d!==oi||v!==oi)&&(i.blendEquation(i.FUNC_ADD),d=oi,v=oi),rt)switch(D){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFunc(i.ONE,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,S=null,L=null,R=null,C.set(0,0,0),I=0,g=D,b=rt}return}xe=xe||pe,_e=_e||X,We=We||K,(pe!==d||xe!==v)&&(i.blendEquationSeparate(J[pe],J[xe]),d=pe,v=xe),(X!==T||K!==S||_e!==L||We!==R)&&(i.blendFuncSeparate(oe[X],oe[K],oe[_e],oe[We]),T=X,S=K,L=_e,R=We),(gt.equals(C)===!1||Pt!==I)&&(i.blendColor(gt.r,gt.g,gt.b,Pt),C.copy(gt),I=Pt),g=D,b=!1}function Re(D,pe){D.side===It?Pe(i.CULL_FACE):ce(i.CULL_FACE);let X=D.side===Bt;pe&&(X=!X),ie(X),D.blending===zi&&D.transparent===!1?A(qn):A(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Se(D){D!==N2?(ce(i.CULL_FACE),D!==N&&(D===Ja?i.cullFace(i.BACK):D===L2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),N=D}function ae(D){D!==z&&(W&&i.lineWidth(D),z=D)}function Fe(D,pe,X){D?(ce(i.POLYGON_OFFSET_FILL),(B!==pe||V!==X)&&(i.polygonOffset(pe,X),B=pe,V=X)):Pe(i.POLYGON_OFFSET_FILL)}function ge(D){D?ce(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function w(D){D===void 0&&(D=i.TEXTURE0+q-1),he!==D&&(i.activeTexture(D),he=D)}function y(D,pe,X){X===void 0&&(he===null?X=i.TEXTURE0+q-1:X=he);let K=de[X];K===void 0&&(K={type:void 0,texture:void 0},de[X]=K),(K.type!==D||K.texture!==pe)&&(he!==X&&(i.activeTexture(X),he=X),i.bindTexture(D,pe||we[D]),K.type=D,K.texture=pe)}function O(){const D=de[he];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(D){Qe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Qe.copy(D))}function be(D){j.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),j.copy(D))}function $e(D,pe){let X=c.get(pe);X===void 0&&(X=new WeakMap,c.set(pe,X));let K=X.get(D);K===void 0&&(K=i.getUniformBlockIndex(pe,D.name),X.set(D,K))}function Ye(D,pe){const K=c.get(pe).get(D);l.get(pe)!==K&&(i.uniformBlockBinding(pe,K,D.__bindingPointIndex),l.set(pe,K))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},he=null,de={},p={},m=new WeakMap,f=[],_=null,x=!1,g=null,d=null,T=null,S=null,v=null,L=null,R=null,C=new Oe(0,0,0),I=0,b=!1,M=null,N=null,z=null,B=null,V=null,Qe.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Pe,bindFramebuffer:ze,drawBuffers:Be,useProgram:Ke,setBlending:A,setMaterial:Re,setFlipSided:ie,setCullFace:Se,setLineWidth:ae,setPolygonOffset:Fe,setScissorTest:ge,activeTexture:w,bindTexture:y,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:ee,texImage2D:Ee,texImage3D:De,updateUBOMapping:$e,uniformBlockBinding:Ye,texStorage2D:je,texStorage3D:re,texSubImage2D:Z,texSubImage3D:Ae,compressedTexSubImage2D:fe,compressedTexSubImage3D:ve,scissor:ke,viewport:be,reset:ct}}function bp(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,u=new WeakMap;let p;const m=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,y){return f?new OffscreenCanvas(w,y):xr("canvas")}function x(w,y,O){let Y=1;const ee=ge(w);if((ee.width>O||ee.height>O)&&(Y=O/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor(Y*ee.width),Ae=Math.floor(Y*ee.height);p===void 0&&(p=_(Z,Ae));const fe=y?_(Z,Ae):p;return fe.width=Z,fe.height=Ae,fe.getContext("2d").drawImage(w,0,0,Z,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+Ae+")."),fe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function g(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,y,O,Y,ee=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=y;if(y===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),y===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),y===i.RGBA){const Ae=ee?gr:nt.getTransfer(Y);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=Ae===ot?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(w,y){let O;return w?y===null||y===ci||y===Xi?O=i.DEPTH24_STENCIL8:y===Ln?O=i.DEPTH32F_STENCIL8:y===ps&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ci||y===Xi?O=i.DEPTH_COMPONENT24:y===Ln?O=i.DEPTH_COMPONENT32F:y===ps&&(O=i.DEPTH_COMPONENT16),O}function L(w,y){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==$t&&w.minFilter!==rn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){const y=w.target;y.removeEventListener("dispose",R),I(y),y.isVideoTexture&&u.delete(y)}function C(w){const y=w.target;y.removeEventListener("dispose",C),M(y)}function I(w){const y=n.get(w);if(y.__webglInit===void 0)return;const O=w.source,Y=m.get(O);if(Y){const ee=Y[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(w),Object.keys(Y).length===0&&m.delete(O)}n.remove(w)}function b(w){const y=n.get(w);i.deleteTexture(y.__webglTexture);const O=w.source,Y=m.get(O);delete Y[y.__cacheKey],o.memory.textures--}function M(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let ee=0;ee<y.__webglFramebuffer[Y].length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[Y][ee]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=w.textures;for(let Y=0,ee=O.length;Y<ee;Y++){const Z=n.get(O[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(O[Y])}n.remove(w)}let N=0;function z(){N=0}function B(){const w=N;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),N+=1,w}function V(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function q(w,y){const O=n.get(w);if(w.isVideoTexture&&ae(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){const Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,w,y);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function W(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){j(O,w,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function $(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){j(O,w,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function G(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){le(O,w,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}const he={[fs]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},de={[$t]:i.NEAREST,[rh]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Nr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},ye={[ch]:i.NEVER,[mh]:i.ALWAYS,[hh]:i.LESS,[Uc]:i.LEQUAL,[uh]:i.EQUAL,[ph]:i.GEQUAL,[dh]:i.GREATER,[fh]:i.NOTEQUAL};function Ve(w,y){if(y.type===Ln&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===rn||y.magFilter===Nr||y.magFilter===As||y.magFilter===li||y.minFilter===rn||y.minFilter===Nr||y.minFilter===As||y.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,he[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,he[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,he[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,de[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$t||y.minFilter!==As&&y.minFilter!==li||y.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Qe(w,y){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",R));const Y=y.source;let ee=m.get(Y);ee===void 0&&(ee={},m.set(Y,ee));const Z=V(y);if(Z!==w.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ee[Z].usedTimes++;const Ae=ee[w.__cacheKey];Ae!==void 0&&(ee[w.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(y)),w.__cacheKey=Z,w.__webglTexture=ee[Z].texture}return O}function j(w,y,O){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);const ee=Qe(w,y),Z=y.source;t.bindTexture(Y,w.__webglTexture,i.TEXTURE0+O);const Ae=n.get(Z);if(Z.version!==Ae.__version||ee===!0){t.activeTexture(i.TEXTURE0+O);const fe=nt.getPrimaries(nt.workingColorSpace),ve=y.colorSpace===Yn?null:nt.getPrimaries(y.colorSpace),je=y.colorSpace===Yn||fe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let re=x(y.image,!1,s.maxTextureSize);re=Fe(y,re);const Ee=r.convert(y.format,y.colorSpace),De=r.convert(y.type);let ke=S(y.internalFormat,Ee,De,y.colorSpace,y.isVideoTexture);Ve(Y,y);let be;const $e=y.mipmaps,Ye=y.isVideoTexture!==!0,ct=Ae.__version===void 0||ee===!0,D=Z.dataReady,pe=L(y,re);if(y.isDepthTexture)ke=v(y.format===Yi,y.type),ct&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,ke,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ke,re.width,re.height,0,Ee,De,null));else if(y.isDataTexture)if($e.length>0){Ye&&ct&&t.texStorage2D(i.TEXTURE_2D,pe,ke,$e[0].width,$e[0].height);for(let X=0,K=$e.length;X<K;X++)be=$e[X],Ye?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,be.width,be.height,Ee,De,be.data):t.texImage2D(i.TEXTURE_2D,X,ke,be.width,be.height,0,Ee,De,be.data);y.generateMipmaps=!1}else Ye?(ct&&t.texStorage2D(i.TEXTURE_2D,pe,ke,re.width,re.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,Ee,De,re.data)):t.texImage2D(i.TEXTURE_2D,0,ke,re.width,re.height,0,Ee,De,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ye&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ke,$e[0].width,$e[0].height,re.depth);for(let X=0,K=$e.length;X<K;X++)if(be=$e[X],y.format!==on)if(Ee!==null)if(Ye){if(D)if(y.layerUpdates.size>0){const xe=Fl(be.width,be.height,y.format,y.type);for(const _e of y.layerUpdates){const We=be.data.subarray(_e*xe/be.data.BYTES_PER_ELEMENT,(_e+1)*xe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,_e,be.width,be.height,1,Ee,We)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,re.depth,Ee,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ke,be.width,be.height,re.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,re.depth,Ee,De,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,ke,be.width,be.height,re.depth,0,Ee,De,be.data)}else{Ye&&ct&&t.texStorage2D(i.TEXTURE_2D,pe,ke,$e[0].width,$e[0].height);for(let X=0,K=$e.length;X<K;X++)be=$e[X],y.format!==on?Ee!==null?Ye?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,be.width,be.height,Ee,be.data):t.compressedTexImage2D(i.TEXTURE_2D,X,ke,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,be.width,be.height,Ee,De,be.data):t.texImage2D(i.TEXTURE_2D,X,ke,be.width,be.height,0,Ee,De,be.data)}else if(y.isDataArrayTexture)if(Ye){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ke,re.width,re.height,re.depth),D)if(y.layerUpdates.size>0){const X=Fl(re.width,re.height,y.format,y.type);for(const K of y.layerUpdates){const xe=re.data.subarray(K*X/re.data.BYTES_PER_ELEMENT,(K+1)*X/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,re.width,re.height,1,Ee,De,xe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ee,De,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,re.width,re.height,re.depth,0,Ee,De,re.data);else if(y.isData3DTexture)Ye?(ct&&t.texStorage3D(i.TEXTURE_3D,pe,ke,re.width,re.height,re.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ee,De,re.data)):t.texImage3D(i.TEXTURE_3D,0,ke,re.width,re.height,re.depth,0,Ee,De,re.data);else if(y.isFramebufferTexture){if(ct)if(Ye)t.texStorage2D(i.TEXTURE_2D,pe,ke,re.width,re.height);else{let X=re.width,K=re.height;for(let xe=0;xe<pe;xe++)t.texImage2D(i.TEXTURE_2D,xe,ke,X,K,0,Ee,De,null),X>>=1,K>>=1}}else if($e.length>0){if(Ye&&ct){const X=ge($e[0]);t.texStorage2D(i.TEXTURE_2D,pe,ke,X.width,X.height)}for(let X=0,K=$e.length;X<K;X++)be=$e[X],Ye?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ee,De,be):t.texImage2D(i.TEXTURE_2D,X,ke,Ee,De,be);y.generateMipmaps=!1}else if(Ye){if(ct){const X=ge(re);t.texStorage2D(i.TEXTURE_2D,pe,ke,X.width,X.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,De,re)}else t.texImage2D(i.TEXTURE_2D,0,ke,Ee,De,re);g(y)&&d(Y),Ae.__version=Z.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function le(w,y,O){if(y.image.length!==6)return;const Y=Qe(w,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);const Z=n.get(ee);if(ee.version!==Z.__version||Y===!0){t.activeTexture(i.TEXTURE0+O);const Ae=nt.getPrimaries(nt.workingColorSpace),fe=y.colorSpace===Yn?null:nt.getPrimaries(y.colorSpace),ve=y.colorSpace===Yn||Ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const je=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,Ee=[];for(let K=0;K<6;K++)!je&&!re?Ee[K]=x(y.image[K],!0,s.maxCubemapSize):Ee[K]=re?y.image[K].image:y.image[K],Ee[K]=Fe(y,Ee[K]);const De=Ee[0],ke=r.convert(y.format,y.colorSpace),be=r.convert(y.type),$e=S(y.internalFormat,ke,be,y.colorSpace),Ye=y.isVideoTexture!==!0,ct=Z.__version===void 0||Y===!0,D=ee.dataReady;let pe=L(y,De);Ve(i.TEXTURE_CUBE_MAP,y);let X;if(je){Ye&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,$e,De.width,De.height);for(let K=0;K<6;K++){X=Ee[K].mipmaps;for(let xe=0;xe<X.length;xe++){const _e=X[xe];y.format!==on?ke!==null?Ye?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,_e.width,_e.height,ke,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,$e,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,_e.width,_e.height,ke,be,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,$e,_e.width,_e.height,0,ke,be,_e.data)}}}else{if(X=y.mipmaps,Ye&&ct){X.length>0&&pe++;const K=ge(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,$e,K.width,K.height)}for(let K=0;K<6;K++)if(re){Ye?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ee[K].width,Ee[K].height,ke,be,Ee[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$e,Ee[K].width,Ee[K].height,0,ke,be,Ee[K].data);for(let xe=0;xe<X.length;xe++){const We=X[xe].image[K].image;Ye?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,We.width,We.height,ke,be,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,$e,We.width,We.height,0,ke,be,We.data)}}else{Ye?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ke,be,Ee[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$e,ke,be,Ee[K]);for(let xe=0;xe<X.length;xe++){const _e=X[xe];Ye?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,ke,be,_e.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,$e,ke,be,_e.image[K])}}}g(y)&&d(i.TEXTURE_CUBE_MAP),Z.__version=ee.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function we(w,y,O,Y,ee,Z){const Ae=r.convert(O.format,O.colorSpace),fe=r.convert(O.type),ve=S(O.internalFormat,Ae,fe,O.colorSpace),je=n.get(y),re=n.get(O);if(re.__renderTarget=y,!je.__hasExternalTextures){const Ee=Math.max(1,y.width>>Z),De=Math.max(1,y.height>>Z);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,ve,Ee,De,y.depth,0,Ae,fe,null):t.texImage2D(ee,Z,ve,Ee,De,0,Ae,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Se(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ee,re.__webglTexture,0,ie(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ee,re.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(w,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){const Y=y.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,Z=v(y.stencilBuffer,ee),Ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=ie(y);Se(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,Z,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,w)}else{const Y=y.textures;for(let ee=0;ee<Y.length;ee++){const Z=Y[ee],Ae=r.convert(Z.format,Z.colorSpace),fe=r.convert(Z.type),ve=S(Z.internalFormat,Ae,fe,Z.colorSpace),je=ie(y);O&&Se(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,ve,y.width,y.height):Se(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,ve,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ve,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);const ee=Y.__webglTexture,Z=ie(y);if(y.depthTexture.format===ki)Se(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(y.depthTexture.format===Yi)Se(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ze(w){const y=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const Y=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=Y}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pe(y.__webglFramebuffer,w)}else if(O){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),ce(y.__webglDepthbuffer[Y],w,!1);else{const ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ce(y.__webglDepthbuffer,w,!1);else{const Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(w,y,O){const Y=n.get(w);y!==void 0&&we(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ze(w)}function Ke(w){const y=w.texture,O=n.get(w),Y=n.get(y);w.addEventListener("dispose",C);const ee=w.textures,Z=w.isWebGLCubeRenderTarget===!0,Ae=ee.length>1;if(Ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[fe]=[];for(let ve=0;ve<y.mipmaps.length;ve++)O.__webglFramebuffer[fe][ve]=i.createFramebuffer()}else O.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let fe=0;fe<y.mipmaps.length;fe++)O.__webglFramebuffer[fe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let fe=0,ve=ee.length;fe<ve;fe++){const je=n.get(ee[fe]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Se(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){const ve=ee[fe];O.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[fe]);const je=r.convert(ve.format,ve.colorSpace),re=r.convert(ve.type),Ee=S(ve.internalFormat,je,re,ve.colorSpace,w.isXRRenderTarget===!0),De=ie(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,O.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,y);for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)we(O.__webglFramebuffer[fe][ve],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else we(O.__webglFramebuffer[fe],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(y)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let fe=0,ve=ee.length;fe<ve;fe++){const je=ee[fe],re=n.get(je);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),Ve(i.TEXTURE_2D,je),we(O.__webglFramebuffer,w,je,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),g(je)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(fe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Y.__webglTexture),Ve(fe,y),y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)we(O.__webglFramebuffer[ve],w,y,i.COLOR_ATTACHMENT0,fe,ve);else we(O.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,fe,0);g(y)&&d(fe),t.unbindTexture()}w.depthBuffer&&ze(w)}function J(w){const y=w.textures;for(let O=0,Y=y.length;O<Y;O++){const ee=y[O];if(g(ee)){const Z=T(w),Ae=n.get(ee).__webglTexture;t.bindTexture(Z,Ae),d(Z),t.unbindTexture()}}}const oe=[],A=[];function Re(w){if(w.samples>0){if(Se(w)===!1){const y=w.textures,O=w.width,Y=w.height;let ee=i.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(w),fe=y.length>1;if(fe)for(let ve=0;ve<y.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ve=0;ve<y.length;ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ve]);const je=n.get(y[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,O,Y,0,0,O,Y,ee,i.NEAREST),l===!0&&(oe.length=0,A.length=0,oe.push(i.COLOR_ATTACHMENT0+ve),w.depthBuffer&&w.resolveDepthBuffer===!1&&(oe.push(Z),A.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let ve=0;ve<y.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ve]);const je=n.get(y[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ie(w){return Math.min(s.maxSamples,w.samples)}function Se(w){const y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ae(w){const y=o.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function Fe(w,y){const O=w.colorSpace,Y=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==qi&&O!==Yn&&(nt.getTransfer(O)===ot?(Y!==on||ee!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function ge(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Be,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Se}function Tp(i,e){function t(n,s=Yn){let r;const o=nt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===ys)return i.HALF_FLOAT;if(n===Ac)return i.ALPHA;if(n===Rc)return i.RGB;if(n===on)return i.RGBA;if(n===Cc)return i.LUMINANCE;if(n===Pc)return i.LUMINANCE_ALPHA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===Lc)return i.RG;if(n===Ma)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===or||n===ar||n===lr||n===cr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Io||n===Do||n===Uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zo||n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===Yo||n===qo||n===Zo||n===jo||n===$o||n===Ko||n===Jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hr||n===Qo||n===ea)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hr)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===ta||n===na||n===ia)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const wp={type:"move"};class ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],m=u.position.distanceTo(p.position),f=.02,_=.005;c.inputState.pinching&&m>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ap=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rp=`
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

}`;class Cp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Dt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new vn({vertexShader:Ap,fragmentShader:Rp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pp extends fi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,m=null,f=null,_=null;const x=new Cp,g=t.getContextAttributes();let d=null,T=null;const S=[],v=[],L=new te;let R=null;const C=new Zt;C.viewport=new lt;const I=new Zt;I.viewport=new lt;const b=[C,I],M=new qu;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let le=S[j];return le===void 0&&(le=new ho,S[j]=le),le.getTargetRaySpace()},this.getControllerGrip=function(j){let le=S[j];return le===void 0&&(le=new ho,S[j]=le),le.getGripSpace()},this.getHand=function(j){let le=S[j];return le===void 0&&(le=new ho,S[j]=le),le.getHandSpace()};function B(j){const le=v.indexOf(j.inputSource);if(le===-1)return;const we=S[le];we!==void 0&&(we.update(j.inputSource,j.frame,c||o),we.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let j=0;j<S.length;j++){const le=v[j];le!==null&&(v[j]=null,S[j].disconnect(le))}N=null,z=null,x.reset(),e.setRenderTarget(d),f=null,m=null,p=null,s=null,T=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(L),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let we=null,ce=null,Pe=null;g.depth&&(Pe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=g.stencil?Yi:ki,ce=g.stencil?Xi:ci);const ze={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};p=new XRWebGLBinding(s,t),m=p.createProjectionLayer(ze),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),T=new hi(m.textureWidth,m.textureHeight,{format:on,type:Fn,depthTexture:new Yc(m.textureWidth,m.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}else{const we={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new hi(f.framebufferWidth,f.framebufferHeight,{format:on,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(j){for(let le=0;le<j.removed.length;le++){const we=j.removed[le],ce=v.indexOf(we);ce>=0&&(v[ce]=null,S[ce].disconnect(we))}for(let le=0;le<j.added.length;le++){const we=j.added[le];let ce=v.indexOf(we);if(ce===-1){for(let ze=0;ze<S.length;ze++)if(ze>=v.length){v.push(we),ce=ze;break}else if(v[ze]===null){v[ze]=we,ce=ze;break}if(ce===-1)break}const Pe=S[ce];Pe&&Pe.connect(we)}}const W=new P,$=new P;function G(j,le,we){W.setFromMatrixPosition(le.matrixWorld),$.setFromMatrixPosition(we.matrixWorld);const ce=W.distanceTo($),Pe=le.projectionMatrix.elements,ze=we.projectionMatrix.elements,Be=Pe[14]/(Pe[10]-1),Ke=Pe[14]/(Pe[10]+1),J=(Pe[9]+1)/Pe[5],oe=(Pe[9]-1)/Pe[5],A=(Pe[8]-1)/Pe[0],Re=(ze[8]+1)/ze[0],ie=Be*A,Se=Be*Re,ae=ce/(-A+Re),Fe=ae*-A;if(le.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Fe),j.translateZ(ae),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pe[10]===-1)j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const ge=Be+ae,w=Ke+ae,y=ie-Fe,O=Se+(ce-Fe),Y=J*Ke/w*ge,ee=oe*Ke/w*ge;j.projectionMatrix.makePerspective(y,O,Y,ee,ge,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function he(j,le){le===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(le.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let le=j.near,we=j.far;x.texture!==null&&(x.depthNear>0&&(le=x.depthNear),x.depthFar>0&&(we=x.depthFar)),M.near=I.near=C.near=le,M.far=I.far=C.far=we,(N!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,z=M.far),C.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,M.layers.mask=C.layers.mask|I.layers.mask;const ce=j.parent,Pe=M.cameras;he(M,ce);for(let ze=0;ze<Pe.length;ze++)he(Pe[ze],ce);Pe.length===2?G(M,C,I):M.projectionMatrix.copy(C.projectionMatrix),de(j,M,ce)};function de(j,le,we){we===null?j.matrix.copy(le.matrixWorld):(j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(le.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ms*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(j){l=j,m!==null&&(m.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ye=null;function Ve(j,le){if(u=le.getViewerPose(c||o),_=le,u!==null){const we=u.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let ce=!1;we.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let ze=0;ze<we.length;ze++){const Be=we[ze];let Ke=null;if(f!==null)Ke=f.getViewport(Be);else{const oe=p.getViewSubImage(m,Be);Ke=oe.viewport,ze===0&&(e.setRenderTargetTextures(T,oe.colorTexture,m.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(T))}let J=b[ze];J===void 0&&(J=new Zt,J.layers.enable(ze),J.viewport=new lt,b[ze]=J),J.matrix.fromArray(Be.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Be.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),ze===0&&(M.matrix.copy(J.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(J)}const Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const ze=p.getDepthInformation(we[0]);ze&&ze.isValid&&ze.texture&&x.init(e,ze,s.renderState)}}for(let we=0;we<S.length;we++){const ce=v[we],Pe=S[we];ce!==null&&Pe!==void 0&&Pe.update(ce,le,c||o)}ye&&ye(j,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),_=null}const Qe=new i2;Qe.setAnimationLoop(Ve),this.setAnimationLoop=function(j){ye=j},this.dispose=function(){}}}const ii=new xn,Np=new ht;function Lp(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Vc(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,T,S,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),p(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),m(g,d),d.isMeshPhysicalMaterial&&f(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),_(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,T,S):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Bt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Bt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const T=e.get(d),S=T.envMap,v=T.envMapRotation;S&&(g.envMap.value=S,ii.copy(v),ii.x*=-1,ii.y*=-1,ii.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),g.envMapRotation.value.setFromMatrix4(Np.makeRotationFromEuler(ii)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,T,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*T,g.scale.value=S*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function m(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,T){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Bt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){const T=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ip(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){const v=S.program;n.uniformBlockBinding(T,v)}function c(T,S){let v=s[T.id];v===void 0&&(_(T),v=u(T),s[T.id]=v,T.addEventListener("dispose",g));const L=S.program;n.updateUBOMapping(T,L);const R=e.render.frame;r[T.id]!==R&&(m(T),r[T.id]=R)}function u(T){const S=p();T.__bindingPointIndex=S;const v=i.createBuffer(),L=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function p(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(T){const S=s[T.id],v=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,C=v.length;R<C;R++){const I=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,M=I.length;b<M;b++){const N=I[b];if(f(N,R,b,L)===!0){const z=N.__offset,B=Array.isArray(N.value)?N.value:[N.value];let V=0;for(let q=0;q<B.length;q++){const W=B[q],$=x(W);typeof W=="number"||typeof W=="boolean"?(N.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,z+V,N.__data)):W.isMatrix3?(N.__data[0]=W.elements[0],N.__data[1]=W.elements[1],N.__data[2]=W.elements[2],N.__data[3]=0,N.__data[4]=W.elements[3],N.__data[5]=W.elements[4],N.__data[6]=W.elements[5],N.__data[7]=0,N.__data[8]=W.elements[6],N.__data[9]=W.elements[7],N.__data[10]=W.elements[8],N.__data[11]=0):(W.toArray(N.__data,V),V+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,S,v,L){const R=T.value,C=S+"_"+v;if(L[C]===void 0)return typeof R=="number"||typeof R=="boolean"?L[C]=R:L[C]=R.clone(),!0;{const I=L[C];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return L[C]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function _(T){const S=T.uniforms;let v=0;const L=16;for(let C=0,I=S.length;C<I;C++){const b=Array.isArray(S[C])?S[C]:[S[C]];for(let M=0,N=b.length;M<N;M++){const z=b[M],B=Array.isArray(z.value)?z.value:[z.value];for(let V=0,q=B.length;V<q;V++){const W=B[V],$=x(W),G=v%L,he=G%$.boundary,de=G+he;v+=he,de!==0&&L-de<$.storage&&(v+=L-de),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=$.storage}}}const R=v%L;return R>0&&(v+=L-R),T.__size=v,T.__cache={},this}function x(T){const S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function g(T){const S=T.target;S.removeEventListener("dispose",g);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(const T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Dp{constructor(e={}){const{canvas:t=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,d=null;const T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=Zn,this.toneMappingExposure=1;const v=this;let L=!1,R=0,C=0,I=null,b=-1,M=null;const N=new lt,z=new lt;let B=null;const V=new Oe(0);let q=0,W=t.width,$=t.height,G=1,he=null,de=null;const ye=new lt(0,0,W,$),Ve=new lt(0,0,W,$);let Qe=!1;const j=new wa;let le=!1,we=!1;this.transmissionResolutionScale=1;const ce=new ht,Pe=new ht,ze=new P,Be=new lt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function oe(){return I===null?G:1}let A=n;function Re(E,U){return t.getContext(E,U)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ga}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),A===null){const U="webgl2";if(A=Re(U,E),A===null)throw Re(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ie,Se,ae,Fe,ge,w,y,O,Y,ee,Z,Ae,fe,ve,je,re,Ee,De,ke,be,$e,Ye,ct,D;function pe(){ie=new Gf(A),ie.init(),Ye=new Tp(A,ie),Se=new Of(A,ie,e,Ye),ae=new Ep(A,ie),Se.reverseDepthBuffer&&m&&ae.buffers.depth.setReversed(!0),Fe=new Yf(A),ge=new hp,w=new bp(A,ie,ae,ge,Se,Ye,Fe),y=new zf(v),O=new Vf(v),Y=new Ju(A),ct=new Uf(A,Y),ee=new Wf(A,Y,Fe,ct),Z=new Zf(A,ee,Y,Fe),ke=new qf(A,Se,w),re=new Bf(ge),Ae=new cp(v,y,O,ie,Se,ct,re),fe=new Lp(v,ge),ve=new dp,je=new xp(ie),De=new Df(v,y,O,ae,Z,f,l),Ee=new Mp(v,Z,Se),D=new Ip(A,Fe,Se,ae),be=new Ff(A,ie,Fe),$e=new Xf(A,ie,Fe),Fe.programs=Ae.programs,v.capabilities=Se,v.extensions=ie,v.properties=ge,v.renderLists=ve,v.shadowMap=Ee,v.state=ae,v.info=Fe}pe();const X=new Pp(v,A);this.xr=X,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(W,$,!1))},this.getSize=function(E){return E.set(W,$)},this.setSize=function(E,U,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,$=U,t.width=Math.floor(E*G),t.height=Math.floor(U*G),k===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(W*G,$*G).floor()},this.setDrawingBufferSize=function(E,U,k){W=E,$=U,G=k,t.width=Math.floor(E*k),t.height=Math.floor(U*k),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,U,k,H){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,U,k,H),ae.viewport(N.copy(ye).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Ve)},this.setScissor=function(E,U,k,H){E.isVector4?Ve.set(E.x,E.y,E.z,E.w):Ve.set(E,U,k,H),ae.scissor(z.copy(Ve).multiplyScalar(G).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(E){ae.setScissorTest(Qe=E)},this.setOpaqueSort=function(E){he=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(E=!0,U=!0,k=!0){let H=0;if(E){let F=!1;if(I!==null){const se=I.texture.format;F=se===ya||se===Ma||se===Sa}if(F){const se=I.texture.type,me=se===Fn||se===ci||se===ps||se===Xi||se===xa||se===va,Me=De.getClearColor(),Te=De.getClearAlpha(),He=Me.r,Ge=Me.g,Ne=Me.b;me?(_[0]=He,_[1]=Ge,_[2]=Ne,_[3]=Te,A.clearBufferuiv(A.COLOR,0,_)):(x[0]=He,x[1]=Ge,x[2]=Ne,x[3]=Te,A.clearBufferiv(A.COLOR,0,x))}else H|=A.COLOR_BUFFER_BIT}U&&(H|=A.DEPTH_BUFFER_BIT),k&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),De.dispose(),ve.dispose(),je.dispose(),ge.dispose(),y.dispose(),O.dispose(),Z.dispose(),ct.dispose(),D.dispose(),Ae.dispose(),X.dispose(),X.removeEventListener("sessionstart",Xa),X.removeEventListener("sessionend",Ya),$n.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=Fe.autoReset,U=Ee.enabled,k=Ee.autoUpdate,H=Ee.needsUpdate,F=Ee.type;pe(),Fe.autoReset=E,Ee.enabled=U,Ee.autoUpdate=k,Ee.needsUpdate=H,Ee.type=F}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function We(E){const U=E.target;U.removeEventListener("dispose",We),gt(U)}function gt(E){Pt(E),ge.remove(E)}function Pt(E){const U=ge.get(E).programs;U!==void 0&&(U.forEach(function(k){Ae.releaseProgram(k)}),E.isShaderMaterial&&Ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,k,H,F,se){U===null&&(U=Ke);const me=F.isMesh&&F.matrixWorld.determinant()<0,Me=T2(E,U,k,H,F);ae.setMaterial(H,me);let Te=k.index,He=1;if(H.wireframe===!0){if(Te=ee.getWireframeAttribute(k),Te===void 0)return;He=2}const Ge=k.drawRange,Ne=k.attributes.position;let Je=Ge.start*He,it=(Ge.start+Ge.count)*He;se!==null&&(Je=Math.max(Je,se.start*He),it=Math.min(it,(se.start+se.count)*He)),Te!==null?(Je=Math.max(Je,0),it=Math.min(it,Te.count)):Ne!=null&&(Je=Math.max(Je,0),it=Math.min(it,Ne.count));const vt=it-Je;if(vt<0||vt===1/0)return;ct.setup(F,H,Me,k,Te);let _t,et=be;if(Te!==null&&(_t=Y.get(Te),et=$e,et.setIndex(_t)),F.isMesh)H.wireframe===!0?(ae.setLineWidth(H.wireframeLinewidth*oe()),et.setMode(A.LINES)):et.setMode(A.TRIANGLES);else if(F.isLine){let Le=H.linewidth;Le===void 0&&(Le=1),ae.setLineWidth(Le*oe()),F.isLineSegments?et.setMode(A.LINES):F.isLineLoop?et.setMode(A.LINE_LOOP):et.setMode(A.LINE_STRIP)}else F.isPoints?et.setMode(A.POINTS):F.isSprite&&et.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Le=F._multiDrawStarts,Rt=F._multiDrawCounts,st=F._multiDrawCount,ln=Te?Y.get(Te).bytesPerElement:1,mi=ge.get(H).currentProgram.getUniforms();for(let Xt=0;Xt<st;Xt++)mi.setValue(A,"_gl_DrawID",Xt),et.render(Le[Xt]/ln,Rt[Xt])}else if(F.isInstancedMesh)et.renderInstances(Je,vt,F.count);else if(k.isInstancedBufferGeometry){const Le=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Rt=Math.min(k.instanceCount,Le);et.renderInstances(Je,vt,Rt)}else et.render(Je,vt)};function rt(E,U,k){E.transparent===!0&&E.side===It&&E.forceSinglePass===!1?(E.side=Bt,E.needsUpdate=!0,ws(E,U,k),E.side=Un,E.needsUpdate=!0,ws(E,U,k),E.side=It):ws(E,U,k)}this.compile=function(E,U,k=null){k===null&&(k=E),d=je.get(k),d.init(U),S.push(d),k.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),E!==k&&E.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const H=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const se=F.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){const Me=se[me];rt(Me,k,F),H.add(Me)}else rt(se,k,F),H.add(se)}),S.pop(),d=null,H},this.compileAsync=function(E,U,k=null){const H=this.compile(E,U,k);return new Promise(F=>{function se(){if(H.forEach(function(me){ge.get(me).currentProgram.isReady()&&H.delete(me)}),H.size===0){F(E);return}setTimeout(se,10)}ie.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let an=null;function yn(E){an&&an(E)}function Xa(){$n.stop()}function Ya(){$n.start()}const $n=new i2;$n.setAnimationLoop(yn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(E){an=E,X.setAnimationLoop(E),E===null?$n.stop():$n.start()},X.addEventListener("sessionstart",Xa),X.addEventListener("sessionend",Ya),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,U,I),d=je.get(E,S.length),d.init(U),S.push(d),Pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(Pe),we=this.localClippingEnabled,le=re.init(this.clippingPlanes,we),g=ve.get(E,T.length),g.init(),T.push(g),X.enabled===!0&&X.isPresenting===!0){const se=v.xr.getDepthSensingMesh();se!==null&&Cr(se,U,-1/0,v.sortObjects)}Cr(E,U,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(he,de),J=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,J&&De.addToRenderList(g,E),this.info.render.frame++,le===!0&&re.beginShadows();const k=d.state.shadowsArray;Ee.render(k,E,U),le===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,F=g.transmissive;if(d.setupLights(),U.isArrayCamera){const se=U.cameras;if(F.length>0)for(let me=0,Me=se.length;me<Me;me++){const Te=se[me];Za(H,F,E,Te)}J&&De.render(E);for(let me=0,Me=se.length;me<Me;me++){const Te=se[me];qa(g,E,Te,Te.viewport)}}else F.length>0&&Za(H,F,E,U),J&&De.render(E),qa(g,E,U);I!==null&&C===0&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,U),ct.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(d=S[S.length-1],le===!0&&re.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Cr(E,U,k,H){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){H&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pe);const me=Z.update(E),Me=E.material;Me.visible&&g.push(E,me,Me,k,Be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const me=Z.update(E),Me=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Be.copy(me.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(Pe)),Array.isArray(Me)){const Te=me.groups;for(let He=0,Ge=Te.length;He<Ge;He++){const Ne=Te[He],Je=Me[Ne.materialIndex];Je&&Je.visible&&g.push(E,me,Je,k,Be.z,Ne)}}else Me.visible&&g.push(E,me,Me,k,Be.z,null)}}const se=E.children;for(let me=0,Me=se.length;me<Me;me++)Cr(se[me],U,k,H)}function qa(E,U,k,H){const F=E.opaque,se=E.transmissive,me=E.transparent;d.setupLightsView(k),le===!0&&re.setGlobalState(v.clippingPlanes,k),H&&ae.viewport(N.copy(H)),F.length>0&&Ts(F,U,k),se.length>0&&Ts(se,U,k),me.length>0&&Ts(me,U,k),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Za(E,U,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new hi(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?ys:Fn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const se=d.state.transmissionRenderTarget[H.id],me=H.viewport||N;se.setSize(me.z*v.transmissionResolutionScale,me.w*v.transmissionResolutionScale);const Me=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(V),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),J&&De.render(k);const Te=v.toneMapping;v.toneMapping=Zn;const He=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),le===!0&&re.setGlobalState(v.clippingPlanes,H),Ts(E,k,H),w.updateMultisampleRenderTarget(se),w.updateRenderTargetMipmap(se),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ne=0,Je=U.length;Ne<Je;Ne++){const it=U[Ne],vt=it.object,_t=it.geometry,et=it.material,Le=it.group;if(et.side===It&&vt.layers.test(H.layers)){const Rt=et.side;et.side=Bt,et.needsUpdate=!0,ja(vt,k,H,_t,et,Le),et.side=Rt,et.needsUpdate=!0,Ge=!0}}Ge===!0&&(w.updateMultisampleRenderTarget(se),w.updateRenderTargetMipmap(se))}v.setRenderTarget(Me),v.setClearColor(V,q),He!==void 0&&(H.viewport=He),v.toneMapping=Te}function Ts(E,U,k){const H=U.isScene===!0?U.overrideMaterial:null;for(let F=0,se=E.length;F<se;F++){const me=E[F],Me=me.object,Te=me.geometry,He=H===null?me.material:H,Ge=me.group;Me.layers.test(k.layers)&&ja(Me,U,k,Te,He,Ge)}}function ja(E,U,k,H,F,se){E.onBeforeRender(v,U,k,H,F,se),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(v,U,k,H,E,se),F.transparent===!0&&F.side===It&&F.forceSinglePass===!1?(F.side=Bt,F.needsUpdate=!0,v.renderBufferDirect(k,U,H,F,E,se),F.side=Un,F.needsUpdate=!0,v.renderBufferDirect(k,U,H,F,E,se),F.side=It):v.renderBufferDirect(k,U,H,F,E,se),E.onAfterRender(v,U,k,H,F,se)}function ws(E,U,k){U.isScene!==!0&&(U=Ke);const H=ge.get(E),F=d.state.lights,se=d.state.shadowsArray,me=F.state.version,Me=Ae.getParameters(E,F.state,se,U,k),Te=Ae.getProgramCacheKey(Me);let He=H.programs;H.environment=E.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(E.isMeshStandardMaterial?O:y).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",We),He=new Map,H.programs=He);let Ge=He.get(Te);if(Ge!==void 0){if(H.currentProgram===Ge&&H.lightsStateVersion===me)return Ka(E,Me),Ge}else Me.uniforms=Ae.getUniforms(E),E.onBeforeCompile(Me,v),Ge=Ae.acquireProgram(Me,Te),He.set(Te,Ge),H.uniforms=Me.uniforms;const Ne=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=re.uniform),Ka(E,Me),H.needsLights=A2(E),H.lightsStateVersion=me,H.needsLights&&(Ne.ambientLightColor.value=F.state.ambient,Ne.lightProbe.value=F.state.probe,Ne.directionalLights.value=F.state.directional,Ne.directionalLightShadows.value=F.state.directionalShadow,Ne.spotLights.value=F.state.spot,Ne.spotLightShadows.value=F.state.spotShadow,Ne.rectAreaLights.value=F.state.rectArea,Ne.ltc_1.value=F.state.rectAreaLTC1,Ne.ltc_2.value=F.state.rectAreaLTC2,Ne.pointLights.value=F.state.point,Ne.pointLightShadows.value=F.state.pointShadow,Ne.hemisphereLights.value=F.state.hemi,Ne.directionalShadowMap.value=F.state.directionalShadowMap,Ne.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ne.spotShadowMap.value=F.state.spotShadowMap,Ne.spotLightMatrix.value=F.state.spotLightMatrix,Ne.spotLightMap.value=F.state.spotLightMap,Ne.pointShadowMap.value=F.state.pointShadowMap,Ne.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ge,H.uniformsList=null,Ge}function $a(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=ur.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Ka(E,U){const k=ge.get(E);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function T2(E,U,k,H,F){U.isScene!==!0&&(U=Ke),w.resetTextureUnits();const se=U.fog,me=H.isMeshStandardMaterial?U.environment:null,Me=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:qi,Te=(H.isMeshStandardMaterial?O:y).get(H.envMap||me),He=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ge=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!k.morphAttributes.position,Je=!!k.morphAttributes.normal,it=!!k.morphAttributes.color;let vt=Zn;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(vt=v.toneMapping);const _t=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,et=_t!==void 0?_t.length:0,Le=ge.get(H),Rt=d.state.lights;if(le===!0&&(we===!0||E!==M)){const Ut=E===M&&H.id===b;re.setState(H,E,Ut)}let st=!1;H.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Rt.state.version||Le.outputColorSpace!==Me||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==Te||H.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==re.numPlanes||Le.numIntersection!==re.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==Ge||Le.morphTargets!==Ne||Le.morphNormals!==Je||Le.morphColors!==it||Le.toneMapping!==vt||Le.morphTargetsCount!==et)&&(st=!0):(st=!0,Le.__version=H.version);let ln=Le.currentProgram;st===!0&&(ln=ws(H,U,F));let mi=!1,Xt=!1,Qi=!1;const ft=ln.getUniforms(),en=Le.uniforms;if(ae.useProgram(ln.program)&&(mi=!0,Xt=!0,Qi=!0),H.id!==b&&(b=H.id,Xt=!0),mi||M!==E){ae.buffers.depth.getReversed()?(ce.copy(E.projectionMatrix),Dh(ce),Uh(ce),ft.setValue(A,"projectionMatrix",ce)):ft.setValue(A,"projectionMatrix",E.projectionMatrix),ft.setValue(A,"viewMatrix",E.matrixWorldInverse);const zt=ft.map.cameraPosition;zt!==void 0&&zt.setValue(A,ze.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&ft.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Xt=!0,Qi=!0)}if(F.isSkinnedMesh){ft.setOptional(A,F,"bindMatrix"),ft.setOptional(A,F,"bindMatrixInverse");const Ut=F.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ft.setValue(A,"boneTexture",Ut.boneTexture,w))}F.isBatchedMesh&&(ft.setOptional(A,F,"batchingTexture"),ft.setValue(A,"batchingTexture",F._matricesTexture,w),ft.setOptional(A,F,"batchingIdTexture"),ft.setValue(A,"batchingIdTexture",F._indirectTexture,w),ft.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&ft.setValue(A,"batchingColorTexture",F._colorsTexture,w));const tn=k.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&ke.update(F,k,ln),(Xt||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,ft.setValue(A,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(en.envMap.value=Te,en.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(en.envMapIntensity.value=U.environmentIntensity),Xt&&(ft.setValue(A,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&w2(en,Qi),se&&H.fog===!0&&fe.refreshFogUniforms(en,se),fe.refreshMaterialUniforms(en,H,G,$,d.state.transmissionRenderTarget[E.id]),ur.upload(A,$a(Le),en,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ur.upload(A,$a(Le),en,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(A,"center",F.center),ft.setValue(A,"modelViewMatrix",F.modelViewMatrix),ft.setValue(A,"normalMatrix",F.normalMatrix),ft.setValue(A,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ut=H.uniformsGroups;for(let zt=0,Pr=Ut.length;zt<Pr;zt++){const Kn=Ut[zt];D.update(Kn,ln),D.bind(Kn,ln)}}return ln}function w2(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function A2(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,U,k){ge.get(E.texture).__webglTexture=U,ge.get(E.depthTexture).__webglTexture=k;const H=ge.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const k=ge.get(E);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};const R2=A.createFramebuffer();this.setRenderTarget=function(E,U=0,k=0){I=E,R=U,C=k;let H=!0,F=null,se=!1,me=!1;if(E){const Te=ge.get(E);if(Te.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(Te.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Te.__hasExternalTextures)w.rebindTextures(E,ge.get(E.texture).__webglTexture,ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ne=E.depthTexture;if(Te.__boundDepthTexture!==Ne){if(Ne!==null&&ge.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(me=!0);const Ge=ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?F=Ge[U][k]:F=Ge[U],se=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?F=ge.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[k]:F=Ge,N.copy(E.viewport),z.copy(E.scissor),B=E.scissorTest}else N.copy(ye).multiplyScalar(G).floor(),z.copy(Ve).multiplyScalar(G).floor(),B=Qe;if(k!==0&&(F=R2),ae.bindFramebuffer(A.FRAMEBUFFER,F)&&H&&ae.drawBuffers(E,F),ae.viewport(N),ae.scissor(z),ae.setScissorTest(B),se){const Te=ge.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,Te.__webglTexture,k)}else if(me){const Te=ge.get(E.texture),He=U;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Te.__webglTexture,k,He)}else if(E!==null&&k!==0){const Te=ge.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Te.__webglTexture,k)}b=-1},this.readRenderTargetPixels=function(E,U,k,H,F,se,me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){ae.bindFramebuffer(A.FRAMEBUFFER,Me);try{const Te=E.texture,He=Te.format,Ge=Te.type;if(!Se.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-H&&k>=0&&k<=E.height-F&&A.readPixels(U,k,H,F,Ye.convert(He),Ye.convert(Ge),se)}finally{const Te=I!==null?ge.get(I).__webglFramebuffer:null;ae.bindFramebuffer(A.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,U,k,H,F,se,me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){const Te=E.texture,He=Te.format,Ge=Te.type;if(!Se.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-H&&k>=0&&k<=E.height-F){ae.bindFramebuffer(A.FRAMEBUFFER,Me);const Ne=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ne),A.bufferData(A.PIXEL_PACK_BUFFER,se.byteLength,A.STREAM_READ),A.readPixels(U,k,H,F,Ye.convert(He),Ye.convert(Ge),0);const Je=I!==null?ge.get(I).__webglFramebuffer:null;ae.bindFramebuffer(A.FRAMEBUFFER,Je);const it=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Ih(A,it,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ne),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,se),A.deleteBuffer(Ne),A.deleteSync(it),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,k=0){E.isTexture!==!0&&(Li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-k),F=Math.floor(E.image.width*H),se=Math.floor(E.image.height*H),me=U!==null?U.x:0,Me=U!==null?U.y:0;w.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,me,Me,F,se),ae.unbindTexture()};const C2=A.createFramebuffer(),P2=A.createFramebuffer();this.copyTextureToTexture=function(E,U,k=null,H=null,F=0,se=null){E.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],U=arguments[2],se=arguments[3]||0,k=null),se===null&&(F!==0?(Li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=F,F=0):se=0);let me,Me,Te,He,Ge,Ne,Je,it,vt;const _t=E.isCompressedTexture?E.mipmaps[se]:E.image;if(k!==null)me=k.max.x-k.min.x,Me=k.max.y-k.min.y,Te=k.isBox3?k.max.z-k.min.z:1,He=k.min.x,Ge=k.min.y,Ne=k.isBox3?k.min.z:0;else{const tn=Math.pow(2,-F);me=Math.floor(_t.width*tn),Me=Math.floor(_t.height*tn),E.isDataArrayTexture?Te=_t.depth:E.isData3DTexture?Te=Math.floor(_t.depth*tn):Te=1,He=0,Ge=0,Ne=0}H!==null?(Je=H.x,it=H.y,vt=H.z):(Je=0,it=0,vt=0);const et=Ye.convert(U.format),Le=Ye.convert(U.type);let Rt;U.isData3DTexture?(w.setTexture3D(U,0),Rt=A.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Rt=A.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Rt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);const st=A.getParameter(A.UNPACK_ROW_LENGTH),ln=A.getParameter(A.UNPACK_IMAGE_HEIGHT),mi=A.getParameter(A.UNPACK_SKIP_PIXELS),Xt=A.getParameter(A.UNPACK_SKIP_ROWS),Qi=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,_t.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,_t.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,He),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ge),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ne);const ft=E.isDataArrayTexture||E.isData3DTexture,en=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const tn=ge.get(E),Ut=ge.get(U),zt=ge.get(tn.__renderTarget),Pr=ge.get(Ut.__renderTarget);ae.bindFramebuffer(A.READ_FRAMEBUFFER,zt.__webglFramebuffer),ae.bindFramebuffer(A.DRAW_FRAMEBUFFER,Pr.__webglFramebuffer);for(let Kn=0;Kn<Te;Kn++)ft&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ge.get(E).__webglTexture,F,Ne+Kn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ge.get(U).__webglTexture,se,vt+Kn)),A.blitFramebuffer(He,Ge,me,Me,Je,it,me,Me,A.DEPTH_BUFFER_BIT,A.NEAREST);ae.bindFramebuffer(A.READ_FRAMEBUFFER,null),ae.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||ge.has(E)){const tn=ge.get(E),Ut=ge.get(U);ae.bindFramebuffer(A.READ_FRAMEBUFFER,C2),ae.bindFramebuffer(A.DRAW_FRAMEBUFFER,P2);for(let zt=0;zt<Te;zt++)ft?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,tn.__webglTexture,F,Ne+zt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,tn.__webglTexture,F),en?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ut.__webglTexture,se,vt+zt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ut.__webglTexture,se),F!==0?A.blitFramebuffer(He,Ge,me,Me,Je,it,me,Me,A.COLOR_BUFFER_BIT,A.NEAREST):en?A.copyTexSubImage3D(Rt,se,Je,it,vt+zt,He,Ge,me,Me):A.copyTexSubImage2D(Rt,se,Je,it,He,Ge,me,Me);ae.bindFramebuffer(A.READ_FRAMEBUFFER,null),ae.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else en?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Rt,se,Je,it,vt,me,Me,Te,et,Le,_t.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(Rt,se,Je,it,vt,me,Me,Te,et,_t.data):A.texSubImage3D(Rt,se,Je,it,vt,me,Me,Te,et,Le,_t):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,se,Je,it,me,Me,et,Le,_t.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,se,Je,it,_t.width,_t.height,et,_t.data):A.texSubImage2D(A.TEXTURE_2D,se,Je,it,me,Me,et,Le,_t);A.pixelStorei(A.UNPACK_ROW_LENGTH,st),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ln),A.pixelStorei(A.UNPACK_SKIP_PIXELS,mi),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Qi),se===0&&U.generateMipmaps&&A.generateMipmap(Rt),ae.unbindTexture()},this.copyTextureToTexture3D=function(E,U,k=null,H=null,F=0){return E.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,E=arguments[2],U=arguments[3],F=arguments[4]||0),Li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,k,H,F)},this.initRenderTarget=function(E){ge.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),ae.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,ae.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const ac={type:"change"},Ua={type:"start"},l2={type:"end"},tr=new Tr,lc=new Pn,Up=Math.cos(70*Wn.DEG2RAD),Mt=new P,kt=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uo=1e-6;class Fp extends $u{constructor(e,t=null){super(e,t),this.state=at.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new ui,this._lastTargetPosition=new P,this._quat=new ui().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ul,this._sphericalDelta=new Ul,this._scale=1,this._panOffset=new P,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new P,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bp.bind(this),this._onPointerDown=Op.bind(this),this._onPointerUp=zp.bind(this),this._onContextMenu=Yp.bind(this),this._onMouseWheel=Vp.bind(this),this._onKeyDown=Gp.bind(this),this._onTouchStart=Wp.bind(this),this._onTouchMove=Xp.bind(this),this._onMouseDown=kp.bind(this),this._onMouseMove=Hp.bind(this),this._interceptControlDown=qp.bind(this),this._interceptControlUp=Zp.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ac),this.update(),this.state=at.NONE}update(e=null){const t=this.object.position;Mt.copy(t).sub(this.target),Mt.applyQuaternion(this._quat),this._spherical.setFromVector3(Mt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=kt:n>Math.PI&&(n-=kt),s<-Math.PI?s+=kt:s>Math.PI&&(s-=kt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Mt.setFromSpherical(this._spherical),Mt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Mt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Mt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Mt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(tr.origin.copy(this.object.position),tr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tr.direction))<Up?this.object.lookAt(this.target):(lc.setFromNormalAndCoplanarPoint(this.object.up,this.target),tr.intersectPlane(lc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>uo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uo||this._lastTargetPosition.distanceToSquared(this.target)>uo?(this.dispatchEvent(ac),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kt/60*this.autoRotateSpeed*e:kt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Mt.setFromMatrixColumn(t,0),Mt.multiplyScalar(-e),this._panOffset.add(Mt)}_panUp(e,t){this.screenSpacePanning===!0?Mt.setFromMatrixColumn(t,1):(Mt.setFromMatrixColumn(t,0),Mt.crossVectors(this.object.up,Mt)),Mt.multiplyScalar(e),this._panOffset.add(Mt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Mt.copy(s).sub(this.target);let r=Mt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Op(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Bp(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function zp(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(l2),this.state=at.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function kp(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=at.DOLLY;break;case Bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}break;case Bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Ua)}function Hp(i){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vp(i){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(i.preventDefault(),this.dispatchEvent(Ua),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(l2))}function Gp(i){this.enabled!==!1&&this._handleKeyDown(i)}function Wp(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=at.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=at.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Ua)}function Xp(i){switch(this._trackPointer(i),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=at.NONE}}function Yp(i){this.enabled!==!1&&i.preventDefault()}function qp(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zp(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Mr={west:121.28462,east:123.39368,north:31.05503,south:29.23138},jp=[{id:"mainland_ningbo",name:"宁波 · 穿山半岛",enName:"Ningbo · Chuanshan",area:52345.4,center:[121.5807,29.7029],geoPoints:[[121.2847,30.4016],[121.3338,30.3833],[121.3701,30.361],[121.3724,30.3579],[121.3665,30.3489],[121.3759,30.3438],[121.3712,30.3367],[121.4557,30.2821],[121.4827,30.2468],[121.5168,30.2216],[121.5497,30.168],[121.626,30.0595],[121.64,30.0666],[121.6576,30.0544],[121.6763,30.0179],[121.6669,30.0098],[121.6681,30.0057],[121.7125,29.9813],[121.7289,29.9772],[121.736,29.9802],[121.7524,29.9792],[121.7336,29.9731],[121.7219,29.963],[121.7149,29.9498],[121.7008,29.9518],[121.6927,29.9488],[121.6821,29.9295],[121.6739,29.9234],[121.6529,29.9194],[121.6388,29.9001],[121.626,29.9103],[121.6143,29.9093],[121.5662,29.8941],[121.5591,29.888],[121.5556,29.8768],[121.5439,29.89],[121.5462,29.8981],[121.5403,29.9062],[121.5462,29.9072],[121.545,29.9103],[121.5533,29.9184],[121.558,29.9022],[121.5615,29.9032],[121.5603,29.9134],[121.5533,29.9215],[121.5392,29.9093],[121.5215,29.9143],[121.5074,29.9081],[121.4992,29.9223],[121.4933,29.9274],[121.4851,29.9284],[121.4757,29.9121],[121.471,29.9111],[121.451,29.9273],[121.451,29.9385],[121.4475,29.9405],[121.4169,29.9333],[121.4041,29.9516],[121.3935,29.9486],[121.3771,29.9577],[121.3654,29.9547],[121.3549,29.9588],[121.3561,29.9557],[121.3666,29.9516],[121.3783,29.9547],[121.3923,29.9455],[121.4041,29.9486],[121.4169,29.9303],[121.4322,29.9313],[121.4475,29.9374],[121.4486,29.9253],[121.4721,29.907],[121.4792,29.9111],[121.4839,29.9223],[121.4921,29.9244],[121.5074,29.9041],[121.5204,29.9102],[121.5368,29.9062],[121.5392,29.892],[121.5544,29.8747],[121.5544,29.8656],[121.5627,29.8869],[121.5826,29.8961],[121.626,29.9063],[121.633,29.89],[121.6342,29.8971],[121.6388,29.8961],[121.6459,29.9022],[121.6529,29.9154],[121.6739,29.9194],[121.6856,29.9275],[121.6962,29.9468],[121.7184,29.9477],[121.7324,29.968],[121.7418,29.9731],[121.7535,29.9741],[121.7723,29.9731],[121.7876,29.966],[121.7946,29.9681],[121.7934,29.965],[121.8099,29.9549],[121.8122,29.9458],[121.8181,29.9488],[121.8287,29.9438],[121.8322,29.9468],[121.8404,29.9438],[121.8475,29.9357],[121.8533,29.9387],[121.8545,29.9347],[121.8815,29.9266],[121.9108,29.9235],[121.9308,29.9012],[121.9331,29.891],[121.9588,29.8879],[122.0067,29.8918],[122.0079,29.8796],[122.0126,29.8766],[122.0208,29.8827],[122.0243,29.8938],[122.0441,29.8877],[122.0722,29.8897],[122.0886,29.8947],[122.0992,29.9039],[122.1039,29.9008],[122.1156,29.91],[122.132,29.9019],[122.1367,29.8815],[122.1308,29.8775],[122.1132,29.8744],[122.0453,29.8379],[122.0032,29.8248],[122.0021,29.8197],[121.9974,29.8238],[121.9857,29.8187],[121.9436,29.7843],[121.9261,29.7751],[121.9132,29.7599],[121.9144,29.7538],[121.9214,29.7517],[121.9097,29.7497],[121.905,29.7538],[121.9003,29.7497],[121.898,29.7528],[121.8909,29.7467],[121.8944,29.7436],[121.8886,29.7416],[121.8898,29.7284],[121.8851,29.7161],[121.8545,29.6927],[121.8393,29.6896],[121.8217,29.6794],[121.817,29.6804],[121.8158,29.6774],[121.7982,29.6722],[121.7735,29.6488],[121.77,29.6386],[121.7559,29.6294],[121.7454,29.6091],[121.7336,29.5979],[121.7137,29.5887],[121.7056,29.5734],[121.7091,29.5683],[121.6997,29.5622],[121.6868,29.5663],[121.674,29.5572],[121.6506,29.5491],[121.6365,29.5471],[121.633,29.5501],[121.619,29.5502],[121.6037,29.541],[121.5944,29.54],[121.5803,29.5491],[121.565,29.5481],[121.5603,29.543],[121.5615,29.5379],[121.5545,29.5379],[121.5509,29.5287],[121.5333,29.5134],[121.5216,29.5083],[121.5157,29.5082],[121.5227,29.5164],[121.5157,29.5286],[121.4769,29.5214],[121.4663,29.5152],[121.4557,29.5152],[121.4499,29.504],[121.4592,29.5009],[121.4581,29.4928],[121.4416,29.4825],[121.4452,29.4754],[121.4393,29.4509],[121.4463,29.4356],[121.4369,29.4275],[121.4405,29.4193],[121.4358,29.4111],[121.4675,29.4224],[121.4663,29.4357],[121.4757,29.4602],[121.4745,29.4663],[121.4898,29.4806],[121.4933,29.4776],[121.498,29.4807],[121.4957,29.4827],[121.5028,29.4919],[121.5098,29.4909],[121.5216,29.4797],[121.5169,29.4746],[121.531,29.4665],[121.5322,29.4624],[121.5204,29.4562],[121.5216,29.445],[121.5169,29.4501],[121.5133,29.4481],[121.5098,29.4277],[121.5122,29.4205],[121.4981,29.4215],[121.4934,29.4164],[121.491,29.4052],[121.4957,29.4011],[121.5122,29.4022],[121.5322,29.4226],[121.538,29.4359],[121.5427,29.439],[121.551,29.4359],[121.5427,29.4441],[121.5427,29.4532],[121.5486,29.4533],[121.558,29.4604],[121.565,29.4747],[121.5697,29.4727],[121.5873,29.4808],[121.592,29.4778],[121.592,29.4819],[121.6354,29.4951],[121.6447,29.4849],[121.6389,29.4961],[121.6599,29.5073],[121.6728,29.5195],[121.6833,29.5205],[121.6892,29.5297],[121.7126,29.5347],[121.7208,29.5408],[121.729,29.5418],[121.7337,29.5337],[121.7465,29.5286],[121.7606,29.5296],[121.763,29.5367],[121.7794,29.5367],[121.763,29.5163],[121.7583,29.4919],[121.77,29.4705],[121.7817,29.4725],[121.7864,29.4695],[121.7876,29.4776],[121.8017,29.4756],[121.8076,29.4868],[121.817,29.493],[121.8181,29.5123],[121.8299,29.5297],[121.8311,29.5429],[121.8252,29.548],[121.7993,29.55],[121.7676,29.5459],[121.7559,29.5479],[121.7454,29.5428],[121.7442,29.5581],[121.7536,29.5612],[121.7571,29.5683],[121.7665,29.5693],[121.7759,29.5765],[121.777,29.5826],[121.7876,29.5908],[121.7935,29.605],[121.8158,29.6071],[121.8205,29.6153],[121.8252,29.6132],[121.8346,29.6173],[121.8557,29.6174],[121.8639,29.6235],[121.8769,29.6194],[121.8968,29.6255],[121.8968,29.6306],[121.9156,29.6449],[121.9273,29.6439],[121.9284,29.6388],[121.9319,29.6408],[121.9542,29.6336],[121.9495,29.6214],[121.9659,29.6173],[121.9682,29.6204],[121.974,29.6153],[121.9705,29.6071],[121.9729,29.6051],[121.9776,29.6091],[121.9787,29.6061],[121.9729,29.599],[121.9764,29.5959],[121.9881,29.5989],[121.9869,29.5897],[121.9892,29.5867],[121.9939,29.5877],[121.9927,29.5836],[121.9834,29.5836],[121.9752,29.5786],[121.9787,29.5755],[121.9811,29.5541],[121.9892,29.551],[121.9752,29.5419],[121.953,29.5073],[121.9542,29.4971],[121.9577,29.4961],[121.953,29.4951],[121.9554,29.4787],[121.96,29.4726],[121.9659,29.4746],[121.967,29.4695],[121.9764,29.4664],[121.9846,29.4481],[121.9764,29.4542],[121.9717,29.4512],[121.9694,29.4471],[121.9752,29.441],[121.9659,29.441],[121.9659,29.4369],[121.9612,29.4359],[121.9635,29.4318],[121.9694,29.4328],[121.96,29.4287],[121.9659,29.4216],[121.9589,29.4196],[121.9249,29.387],[121.9249,29.3778],[121.932,29.3717],[121.9273,29.3706],[121.9238,29.3635],[121.9238,29.3543],[121.9378,29.339],[121.946,29.339],[121.9483,29.342],[121.9519,29.34],[121.9425,29.3349],[121.946,29.3318],[121.939,29.3308],[121.9437,29.3237],[121.9273,29.3237],[121.9203,29.3135],[121.9285,29.3104],[121.9285,29.2951],[121.9249,29.29],[121.9308,29.2859],[121.9519,29.2848],[121.9659,29.2756],[121.9741,29.2766],[121.9787,29.2858],[121.9928,29.2806],[121.9858,29.2766],[121.9881,29.2745],[121.9799,29.2725],[121.9963,29.2653],[121.9776,29.2694],[121.9788,29.2633],[121.9694,29.2674],[121.9624,29.2603],[121.9671,29.2542],[121.9601,29.2552],[121.9565,29.2511],[121.9565,29.2409],[121.9682,29.2358],[121.9659,29.2327],[121.2848,29.2326]]},{id:"shanghai_nanhui",name:"上海 · 南汇",enName:"Shanghai Nanhui",area:15388.2,center:[121.58,30.9264],geoPoints:[[121.2846,31.055],[121.9037,31.0552],[121.9342,31.006],[121.8943,31.006],[121.9365,31.003],[121.9389,31],[121.9728,30.9226],[121.9716,30.8864],[121.9634,30.8794],[121.8885,30.8493],[121.8462,30.8513],[121.8345,30.8462],[121.818,30.8462],[121.8016,30.8492],[121.7324,30.8481],[121.7289,30.8522],[121.6551,30.8472],[121.6528,30.8432],[121.6142,30.8383],[121.6118,30.8332],[121.5356,30.814],[121.5297,30.814],[121.5262,30.8221],[121.525,30.819],[121.505,30.816],[121.5085,30.8059],[121.4932,30.7988],[121.4897,30.7988],[121.485,30.8099],[121.485,30.7938],[121.4263,30.7705],[121.3852,30.7423],[121.3794,30.7453],[121.3852,30.7353],[121.3455,30.7051],[121.3256,30.6981],[121.2999,30.7002],[121.2847,30.6972]]},{id:"zhoushan",name:"舟山岛",enName:"Zhoushan Island",area:4494.8,center:[122.1412,30.0593],geoPoints:[[121.9495,30.1852],[121.9611,30.1771],[121.9658,30.1781],[121.967,30.174],[121.9717,30.175],[121.9752,30.1649],[121.9798,30.1679],[121.9915,30.1608],[122.0149,30.1556],[122.0313,30.1475],[122.0593,30.1494],[122.0652,30.1535],[122.0909,30.1585],[122.105,30.1565],[122.1144,30.1494],[122.1144,30.1403],[122.1261,30.1362],[122.1343,30.1221],[122.1508,30.113],[122.1578,30.112],[122.1637,30.117],[122.1766,30.114],[122.1778,30.1171],[122.1848,30.109],[122.2377,30.109],[122.2517,30.1009],[122.274,30.105],[122.288,30.1029],[122.2927,30.0928],[122.2986,30.0918],[122.288,30.0806],[122.2845,30.0776],[122.2799,30.0776],[122.2787,30.0817],[122.2611,30.0807],[122.2494,30.0736],[122.2494,30.0675],[122.2588,30.0634],[122.2857,30.0664],[122.3056,30.039],[122.3196,30.0339],[122.3278,30.0187],[122.3395,30.0217],[122.3407,30.0156],[122.3313,30.0146],[122.3266,30.0065],[122.3348,29.9984],[122.3173,29.9598],[122.3173,29.9446],[122.3044,29.9477],[122.2787,29.9416],[122.2283,29.9711],[122.1884,29.9832],[122.1696,29.9943],[122.1191,29.9912],[122.1109,30.0034],[122.098,30.0105],[122.0804,30.0085],[122.0781,30.0115],[122.0652,30.0125],[122.0324,29.9933],[122.0278,29.9964],[122.0254,29.9944],[122.0091,30.0269],[121.9915,30.0452],[121.981,30.0503],[121.974,30.0615],[121.9892,30.0746],[121.988,30.0787],[121.9775,30.0706],[121.9717,30.0747],[121.9787,30.0858],[121.9822,30.0868],[121.9822,30.0807],[121.9869,30.0797],[121.9857,30.103],[121.9588,30.1325],[121.9506,30.1518],[121.9342,30.1629],[121.9366,30.1731],[121.9424,30.1781],[121.9471,30.1771]]},{id:"daishan",name:"岱山岛",enName:"Daishan Is.",area:960.6,center:[122.1649,30.2893],geoPoints:[[122.1684,30.3529],[122.1743,30.3509],[122.1766,30.3469],[122.1754,30.3439],[122.1813,30.3388],[122.186,30.3398],[122.1848,30.3358],[122.1872,30.3338],[122.1848,30.3317],[122.1884,30.3317],[122.1895,30.3277],[122.1966,30.3328],[122.1989,30.3297],[122.2013,30.3338],[122.2036,30.3308],[122.2095,30.3348],[122.2083,30.3358],[122.213,30.3328],[122.2177,30.3348],[122.2224,30.3308],[122.2154,30.3277],[122.2154,30.3237],[122.2259,30.3075],[122.233,30.3055],[122.2388,30.3096],[122.2412,30.3045],[122.2377,30.3055],[122.2318,30.2994],[122.2294,30.3015],[122.2271,30.2974],[122.2224,30.2954],[122.2201,30.2974],[122.2165,30.2923],[122.2248,30.2802],[122.2283,30.2772],[122.2318,30.2782],[122.2224,30.261],[122.2212,30.2478],[122.2248,30.2448],[122.2236,30.2397],[122.2259,30.2367],[122.2165,30.2346],[122.2118,30.2407],[122.213,30.2357],[122.2048,30.2326],[122.2048,30.2377],[122.2107,30.2397],[122.1989,30.2397],[122.1966,30.2447],[122.1872,30.2488],[122.1472,30.2497],[122.1332,30.2548],[122.1167,30.2659],[122.1097,30.274],[122.1073,30.273],[122.1026,30.278],[122.0769,30.2861],[122.0698,30.2942],[122.0675,30.2922],[122.0546,30.2953],[122.0546,30.2983],[122.0488,30.3034],[122.0558,30.3054],[122.0605,30.3013],[122.0652,30.3033],[122.064,30.3054],[122.0675,30.3043],[122.0663,30.3084],[122.0722,30.3074],[122.0698,30.3033],[122.071,30.2973],[122.0839,30.2922],[122.0909,30.2962],[122.0898,30.3023],[122.1026,30.3063],[122.1073,30.3144],[122.1155,30.3195],[122.1191,30.3175],[122.1202,30.3215],[122.1261,30.3155],[122.1343,30.3205],[122.139,30.3165],[122.1449,30.3205],[122.1472,30.3175],[122.1519,30.3216],[122.1508,30.3246],[122.1731,30.3418],[122.1707,30.3438],[122.1731,30.3489]]},{id:"liuheng",name:"六横岛",enName:"Liuheng Is.",area:908.9,center:[122.1256,29.7264],geoPoints:[[122.1168,29.7931],[122.1226,29.7931],[122.1285,29.7829],[122.1308,29.7758],[122.1285,29.7687],[122.132,29.7667],[122.1355,29.7585],[122.1344,29.7555],[122.1555,29.7372],[122.1731,29.7311],[122.1943,29.7139],[122.1966,29.6996],[122.2048,29.6935],[122.1966,29.6905],[122.1943,29.6762],[122.1919,29.6721],[122.1837,29.667],[122.1861,29.6599],[122.1814,29.6609],[122.179,29.6589],[122.1802,29.6558],[122.1755,29.6548],[122.1731,29.6568],[122.1731,29.6629],[122.1778,29.666],[122.179,29.6721],[122.1755,29.6731],[122.1767,29.6772],[122.172,29.6802],[122.1661,29.6772],[122.1661,29.6721],[122.1626,29.669],[122.1637,29.665],[122.1614,29.665],[122.1602,29.6619],[122.1567,29.6639],[122.1532,29.6598],[122.1508,29.666],[122.1555,29.669],[122.1496,29.6751],[122.1367,29.6649],[122.1344,29.669],[122.1379,29.671],[122.1379,29.6781],[122.1355,29.6792],[122.1332,29.6751],[122.1285,29.6761],[122.1344,29.6822],[122.1203,29.7026],[122.1168,29.7005],[122.1156,29.7036],[122.1086,29.7036],[122.1097,29.7076],[122.105,29.7219],[122.0933,29.7249],[122.0921,29.7219],[122.0886,29.7219],[122.0722,29.7076],[122.0652,29.7127],[122.0488,29.7158],[122.0453,29.7219],[122.0535,29.729],[122.0523,29.7311],[122.0652,29.7575],[122.0675,29.7687],[122.0711,29.7717],[122.0675,29.7748],[122.0781,29.7839],[122.1039,29.785]]},{id:"jintang",name:"金塘岛",enName:"Jintang Is.",area:697.1,center:[121.8772,30.0274],geoPoints:[[121.8698,30.0889],[121.8733,30.0889],[121.878,30.0839],[121.8874,30.0839],[121.8839,30.0778],[121.8897,30.0737],[121.8944,30.0646],[121.8991,30.0626],[121.8979,30.0595],[121.9015,30.0555],[121.9097,30.0575],[121.912,30.0545],[121.9143,30.0575],[121.9179,30.0514],[121.9179,30.0332],[121.9225,30.024],[121.9225,30.0149],[121.9272,30.0088],[121.9272,30.0027],[121.919,29.9956],[121.9155,29.9956],[121.9003,29.9865],[121.8897,29.9845],[121.8721,29.9712],[121.8604,29.9702],[121.8569,29.9733],[121.8486,29.9743],[121.8486,29.9793],[121.8439,29.9874],[121.8392,29.9935],[121.8357,29.9935],[121.8357,29.9986],[121.8416,30.0027],[121.8404,30.0047],[121.8439,30.0077],[121.8428,30.0341],[121.8369,30.0432],[121.8392,30.0544],[121.8522,30.0696],[121.8475,30.0798],[121.8486,30.0859],[121.851,30.0879],[121.8663,30.0869]]},{id:"zhujiajian",name:"朱家尖岛",enName:"Zhujiajian Is.",area:591.2,center:[122.3801,29.9079],geoPoints:[[122.3454,29.9598],[122.3512,29.9506],[122.3617,29.9516],[122.3664,29.9557],[122.3688,29.9516],[122.3828,29.9475],[122.3875,29.9394],[122.3933,29.9404],[122.3969,29.9465],[122.4039,29.9435],[122.4062,29.9445],[122.4086,29.9465],[122.4051,29.9526],[122.4191,29.9465],[122.4133,29.9404],[122.4133,29.9364],[122.4191,29.9343],[122.4168,29.9282],[122.4215,29.9242],[122.425,29.9252],[122.4238,29.9222],[122.4156,29.9201],[122.4144,29.9232],[122.4027,29.9242],[122.4004,29.9201],[122.4074,29.913],[122.418,29.913],[122.4285,29.91],[122.4273,29.9059],[122.4238,29.9049],[122.4203,29.8998],[122.4227,29.8978],[122.4285,29.8998],[122.4215,29.8957],[122.4238,29.8937],[122.4273,29.8947],[122.4309,29.8907],[122.4273,29.8876],[122.4168,29.8896],[122.4109,29.8825],[122.4109,29.8795],[122.4144,29.8775],[122.4074,29.8795],[122.4027,29.8785],[122.3992,29.8744],[122.3969,29.8754],[122.391,29.8693],[122.3945,29.8632],[122.3898,29.8602],[122.391,29.8541],[122.4098,29.848],[122.4051,29.8439],[122.4062,29.8378],[122.4027,29.8368],[122.4098,29.8327],[122.4016,29.8327],[122.3969,29.8368],[122.3922,29.8358],[122.3887,29.8378],[122.3875,29.8358],[122.3816,29.8388],[122.3723,29.851],[122.377,29.8541],[122.3711,29.8561],[122.3699,29.8632],[122.3664,29.8653],[122.3723,29.8693],[122.377,29.8775],[122.377,29.8836],[122.3723,29.8856],[122.3734,29.8907],[122.3699,29.8968],[122.3606,29.8978],[122.3454,29.906],[122.3372,29.9131],[122.3395,29.9161],[122.3348,29.9161],[122.3243,29.9283],[122.3231,29.9324],[122.3278,29.9344],[122.3267,29.9385],[122.3395,29.9507]]},{id:"qushan",name:"衢山岛",enName:"Qushan Is.",area:560.2,center:[122.3451,30.4433],geoPoints:[[122.3687,30.4802],[122.3699,30.4761],[122.3746,30.4761],[122.3781,30.4731],[122.3711,30.4721],[122.3687,30.4701],[122.3699,30.4681],[122.3652,30.465],[122.3734,30.4559],[122.3793,30.457],[122.3828,30.4529],[122.3898,30.4529],[122.3933,30.4549],[122.3933,30.46],[122.3945,30.4559],[122.4003,30.458],[122.3992,30.4549],[122.4038,30.4519],[122.4144,30.4519],[122.4179,30.4458],[122.4261,30.4479],[122.4214,30.4428],[122.4214,30.4327],[122.4132,30.4347],[122.4121,30.4307],[122.4191,30.4277],[122.4238,30.4287],[122.4214,30.4256],[122.4261,30.4206],[122.425,30.4186],[122.4273,30.4165],[122.432,30.4186],[122.4332,30.4155],[122.425,30.4125],[122.405,30.4165],[122.4027,30.4226],[122.3968,30.4236],[122.3945,30.4276],[122.3898,30.4266],[122.3921,30.4206],[122.3898,30.4206],[122.3863,30.4266],[122.3804,30.4246],[122.3769,30.4186],[122.3734,30.4176],[122.3781,30.4256],[122.3757,30.4277],[122.3676,30.4236],[122.3664,30.4206],[122.3617,30.4206],[122.3617,30.4246],[122.357,30.4267],[122.3605,30.4287],[122.3605,30.4317],[122.3477,30.4317],[122.3477,30.4358],[122.343,30.4328],[122.3465,30.4267],[122.3418,30.4186],[122.3383,30.4257],[122.3266,30.4277],[122.3196,30.4227],[122.3219,30.4197],[122.3208,30.4166],[122.3243,30.4156],[122.3184,30.4146],[122.3149,30.4197],[122.3126,30.4146],[122.3056,30.4157],[122.3044,30.4197],[122.3067,30.4227],[122.3044,30.4248],[122.3009,30.4217],[122.2892,30.4217],[122.2857,30.4248],[122.2775,30.4248],[122.2845,30.4288],[122.2845,30.4329],[122.281,30.4349],[122.281,30.4399],[122.2775,30.443],[122.2775,30.45],[122.281,30.45],[122.2833,30.4531],[122.2786,30.4581],[122.2751,30.4763],[122.2868,30.4783],[122.2939,30.4672],[122.2962,30.4682],[122.3056,30.4641],[122.3126,30.4722],[122.3173,30.4672],[122.3196,30.4702],[122.3243,30.4671],[122.3266,30.4692],[122.3254,30.4651],[122.329,30.4631],[122.336,30.4661],[122.3383,30.4621],[122.3418,30.4621],[122.3453,30.4661],[122.3442,30.4631],[122.3488,30.459],[122.3594,30.4661],[122.3558,30.4681],[122.3652,30.4701],[122.364,30.4731],[122.3687,30.4741]]},{id:"taohua",name:"桃花岛",enName:"Taohua Is.",area:356.2,center:[122.2727,29.8176],geoPoints:[[122.2377,29.8492],[122.2518,29.8472],[122.2576,29.8492],[122.2682,29.8431],[122.2787,29.8471],[122.2881,29.841],[122.2963,29.84],[122.2963,29.8349],[122.3033,29.8319],[122.3044,29.8278],[122.3126,29.8318],[122.3138,29.8257],[122.3173,29.8237],[122.3126,29.8227],[122.3044,29.8278],[122.3044,29.8237],[122.2963,29.8237],[122.2916,29.8156],[122.2951,29.8115],[122.3044,29.8115],[122.3091,29.8085],[122.3056,29.8054],[122.3068,29.8034],[122.3009,29.8024],[122.3009,29.7973],[122.308,29.7922],[122.3115,29.7851],[122.315,29.7871],[122.322,29.782],[122.3208,29.7779],[122.3103,29.779],[122.3115,29.7718],[122.3068,29.7708],[122.3068,29.7739],[122.3021,29.7759],[122.2998,29.78],[122.2974,29.779],[122.2927,29.7851],[122.2869,29.7871],[122.2869,29.7831],[122.2846,29.7831],[122.2775,29.7861],[122.2658,29.7953],[122.2647,29.7994],[122.2506,29.8055],[122.2424,29.8177],[122.2436,29.8197],[122.2353,29.8268],[122.2271,29.8268],[122.226,29.8299],[122.2283,29.8309],[122.2189,29.836],[122.2236,29.8431]]},{id:"meishan",name:"梅山岛",enName:"Meishan Is.",area:332.8,center:[121.9824,29.7867],geoPoints:[[122.0208,29.8237],[122.0254,29.8227],[122.0289,29.8186],[122.0289,29.8084],[122.0208,29.8013],[122.0208,29.7942],[122.0173,29.7881],[121.9939,29.7658],[121.9237,29.7517],[121.9237,29.7548],[121.9378,29.7731],[121.9775,29.8076],[122.0056,29.8207]]},{id:"changtu",name:"大长涂山",enName:"Dachangtu Is.",area:284.4,center:[122.3515,30.2535],geoPoints:[[122.3945,30.276],[122.4015,30.274],[122.398,30.2689],[122.4039,30.2659],[122.4039,30.2568],[122.4062,30.2547],[122.4086,30.2598],[122.4074,30.2568],[122.4132,30.2547],[122.4109,30.2436],[122.4074,30.2416],[122.4062,30.2436],[122.4004,30.2426],[122.398,30.2406],[122.405,30.2365],[122.4015,30.2314],[122.4004,30.2335],[122.3933,30.2294],[122.3922,30.2365],[122.3957,30.2395],[122.391,30.2446],[122.3863,30.2446],[122.3828,30.2406],[122.3781,30.2416],[122.3816,30.2436],[122.3793,30.2456],[122.3828,30.2466],[122.3816,30.2487],[122.384,30.2507],[122.3758,30.2507],[122.3793,30.2578],[122.3734,30.2618],[122.3711,30.2618],[122.3664,30.2558],[122.3605,30.2608],[122.357,30.2598],[122.357,30.2558],[122.3535,30.2527],[122.357,30.2436],[122.35,30.2406],[122.3488,30.2457],[122.3453,30.2467],[122.3418,30.2416],[122.343,30.2376],[122.3372,30.2376],[122.3372,30.2396],[122.3325,30.2417],[122.3278,30.2366],[122.3301,30.2356],[122.3243,30.2346],[122.3255,30.2356],[122.3196,30.2376],[122.3161,30.2427],[122.3103,30.2387],[122.3103,30.2427],[122.3067,30.2437],[122.3009,30.2387],[122.3021,30.2336],[122.2915,30.2397],[122.2892,30.2336],[122.2822,30.2306],[122.2763,30.2377],[122.2728,30.2387],[122.2798,30.2458],[122.3114,30.2498],[122.3149,30.2528],[122.3208,30.267],[122.3278,30.268],[122.3266,30.271],[122.329,30.274],[122.3325,30.269],[122.3348,30.271],[122.3453,30.2679],[122.3594,30.273],[122.3711,30.273],[122.3781,30.2699]]},{id:"daxie",name:"大榭岛",enName:"Daxie Is.",area:271.1,center:[121.9589,29.9218],geoPoints:[[121.9623,29.956],[121.9647,29.957],[121.9635,29.9539],[121.9658,29.9499],[121.974,29.9437],[121.9764,29.9387],[121.9822,29.9346],[121.9822,29.9325],[121.9962,29.9213],[121.9939,29.9142],[121.9939,29.9051],[121.988,29.9021],[121.9822,29.9021],[121.974,29.8991],[121.9565,29.8991],[121.9495,29.895],[121.9436,29.8951],[121.9389,29.8981],[121.9308,29.9083],[121.9226,29.9317],[121.9389,29.9428],[121.9495,29.9458],[121.9565,29.9529],[121.9612,29.9539]]},{id:"majishan",name:"泗礁 · 马迹山",enName:"Sijiao & Majishan",area:212,center:[122.4659,30.7144],geoPoints:[[122.4343,30.7473],[122.4414,30.7474],[122.4449,30.7454],[122.4461,30.7433],[122.4425,30.7433],[122.4566,30.7313],[122.4613,30.7313],[122.4602,30.7273],[122.4672,30.7233],[122.4649,30.7192],[122.4684,30.7162],[122.4766,30.7142],[122.479,30.7122],[122.4907,30.7122],[122.4931,30.7143],[122.5001,30.7143],[122.5025,30.7163],[122.5025,30.7213],[122.5072,30.7224],[122.5095,30.7173],[122.5142,30.7163],[122.5166,30.7184],[122.5154,30.7214],[122.5201,30.7224],[122.5236,30.7264],[122.526,30.7244],[122.5307,30.7244],[122.5319,30.7224],[122.5295,30.7204],[122.5272,30.7204],[122.526,30.7184],[122.5225,30.7204],[122.5201,30.7174],[122.5225,30.7103],[122.5307,30.7083],[122.533,30.7063],[122.5283,30.7013],[122.5248,30.7043],[122.5201,30.7033],[122.5213,30.7053],[122.5178,30.7083],[122.5142,30.7053],[122.5084,30.7073],[122.506,30.7052],[122.506,30.7012],[122.4989,30.7012],[122.5013,30.7052],[122.4978,30.7092],[122.4954,30.7092],[122.486,30.7001],[122.4825,30.7062],[122.4696,30.7041],[122.459,30.697],[122.4602,30.695],[122.4578,30.693],[122.4555,30.694],[122.4555,30.698],[122.4531,30.7001],[122.4508,30.7001],[122.4496,30.698],[122.4461,30.699],[122.4437,30.697],[122.4437,30.692],[122.4437,30.694],[122.4378,30.696],[122.4378,30.698],[122.4343,30.7],[122.4308,30.698],[122.4308,30.695],[122.4285,30.693],[122.4308,30.6869],[122.4261,30.6869],[122.4226,30.6889],[122.4226,30.694],[122.4285,30.697],[122.4238,30.699],[122.4238,30.702],[122.4261,30.7071],[122.4296,30.7071],[122.4367,30.7121],[122.4367,30.7161],[122.4402,30.7192],[122.4378,30.7262],[122.439,30.7312],[122.4414,30.7333],[122.4367,30.7383],[122.4308,30.7383],[122.4308,30.7433],[122.4238,30.7423],[122.4238,30.7453],[122.4273,30.7433]]},{id:"xiushan",name:"秀山岛",enName:"Xiushan Is.",area:207.1,center:[122.167,30.1751],geoPoints:[[122.1719,30.2022],[122.1696,30.1991],[122.1743,30.1981],[122.1719,30.1951],[122.1731,30.1931],[122.1778,30.1931],[122.179,30.1951],[122.1919,30.1951],[122.1978,30.1921],[122.2118,30.1921],[122.2036,30.187],[122.206,30.185],[122.2025,30.186],[122.1978,30.184],[122.1989,30.182],[122.1966,30.1809],[122.2025,30.1779],[122.2013,30.1759],[122.1989,30.1779],[122.1954,30.1769],[122.1954,30.1789],[122.1931,30.1799],[122.186,30.1759],[122.1884,30.1718],[122.1837,30.1748],[122.1813,30.1728],[122.1813,30.1698],[122.179,30.1698],[122.1778,30.1667],[122.1837,30.1637],[122.1754,30.1606],[122.179,30.1586],[122.1778,30.1576],[122.1754,30.1596],[122.1743,30.1576],[122.1707,30.1586],[122.1684,30.1556],[122.1707,30.1535],[122.1637,30.1424],[122.1613,30.1434],[122.1578,30.1414],[122.1473,30.1494],[122.1437,30.1555],[122.1426,30.1626],[122.1402,30.1656],[122.1402,30.1707],[122.1426,30.1717],[122.1414,30.1788],[122.1461,30.1859],[122.1449,30.189],[122.1484,30.193],[122.1543,30.194],[122.1613,30.2001],[122.1637,30.1991]]},{id:"xiazhi",name:"虾峙岛",enName:"Xiazhi Is.",area:156.1,center:[122.2515,29.757],geoPoints:[[122.2224,29.7841],[122.2412,29.7841],[122.2412,29.7811],[122.2436,29.779],[122.2518,29.778],[122.2541,29.776],[122.2518,29.7739],[122.2518,29.7699],[122.2471,29.7719],[122.2436,29.7709],[122.2447,29.7678],[122.2482,29.7668],[122.2412,29.7638],[122.2447,29.7607],[122.2424,29.7587],[122.2436,29.7567],[122.2506,29.7546],[122.2529,29.7556],[122.2506,29.7526],[122.2518,29.7516],[122.2553,29.7495],[122.2588,29.7516],[122.2647,29.7485],[122.267,29.7495],[122.2752,29.7455],[122.2799,29.7454],[122.281,29.7434],[122.2881,29.7434],[122.2892,29.7505],[122.2927,29.7495],[122.2951,29.7464],[122.2974,29.7475],[122.3033,29.7444],[122.2974,29.7424],[122.2928,29.7444],[122.2904,29.7424],[122.2951,29.7383],[122.2986,29.7403],[122.3068,29.7403],[122.3056,29.7342],[122.3021,29.7342],[122.2974,29.7373],[122.2939,29.7342],[122.2869,29.7363],[122.2869,29.7332],[122.2834,29.7322],[122.2834,29.7281],[122.2775,29.7343],[122.2752,29.7332],[122.2705,29.7394],[122.267,29.7363],[122.2647,29.7394],[122.2576,29.7404],[122.2565,29.7383],[122.2588,29.7353],[122.2541,29.7363],[122.2506,29.7414],[122.2471,29.7414],[122.2354,29.7505],[122.233,29.7536],[122.2354,29.7556],[122.233,29.7577],[122.2283,29.7566],[122.2248,29.7627],[122.2213,29.7607],[122.2224,29.7617],[122.2178,29.7668],[122.2189,29.7688],[122.2154,29.7688],[122.2131,29.7709],[122.2131,29.7749]]},{id:"yangshan",name:"洋山港",enName:"Yangshan Port",area:153.1,center:[122.0825,30.6231],geoPoints:[[122.0569,30.6477],[122.0616,30.6466],[122.0628,30.6436],[122.0663,30.6456],[122.0686,30.6426],[122.0757,30.6416],[122.0733,30.6386],[122.0839,30.6305],[122.0956,30.6254],[122.1014,30.6254],[122.1061,30.6234],[122.1073,30.6174],[122.1097,30.6154],[122.1214,30.6113],[122.1308,30.6144],[122.1284,30.6124],[122.1284,30.6003],[122.0991,30.6043],[122.0991,30.6073],[122.1038,30.6063],[122.1073,30.6103],[122.1073,30.6144],[122.1026,30.6164],[122.0944,30.6123],[122.0944,30.6073],[122.0921,30.6043],[122.0862,30.6063],[122.0768,30.6134],[122.0745,30.6124],[122.0698,30.6174],[122.0429,30.6356],[122.0429,30.6386],[122.0382,30.6427],[122.0488,30.6446],[122.0534,30.6436]]},{id:"cezi",name:"册子岛",enName:"Cezi Is.",area:128.1,center:[121.9345,30.0947],geoPoints:[[121.9378,30.1163],[121.9424,30.1163],[121.9483,30.1112],[121.9553,30.1092],[121.9565,30.1041],[121.9506,30.098],[121.953,30.096],[121.953,30.0909],[121.9424,30.0768],[121.9436,30.0717],[121.9401,30.0686],[121.9331,30.0707],[121.9261,30.0697],[121.9261,30.0717],[121.9296,30.0747],[121.9296,30.0798],[121.9272,30.0839],[121.919,30.089],[121.912,30.0879],[121.9108,30.092],[121.9085,30.094],[121.9073,30.093],[121.9073,30.0971],[121.9179,30.1072],[121.9225,30.1082],[121.9296,30.1062],[121.9307,30.1092],[121.9272,30.1102]]},{id:"dengbu",name:"登步岛",enName:"Dengbu Is.",area:127,center:[122.3077,29.8701],geoPoints:[[122.2974,29.8847],[122.2986,29.8827],[122.3056,29.8837],[122.3173,29.8786],[122.329,29.8806],[122.3348,29.8846],[122.3407,29.8796],[122.343,29.8795],[122.3395,29.8755],[122.3372,29.8765],[122.3337,29.8725],[122.3348,29.8684],[122.3384,29.8653],[122.336,29.8663],[122.3313,29.8633],[122.3232,29.8633],[122.3208,29.8582],[122.3126,29.8562],[122.3103,29.8573],[122.3079,29.8552],[122.3056,29.8562],[122.3009,29.8542],[122.2904,29.8563],[122.281,29.8624],[122.2787,29.8756],[122.2892,29.8817],[122.2962,29.8827]]},{id:"islet_18",name:"",enName:"",area:115.8,center:[122.2758,30.2586],geoPoints:[[122.2646,30.2721],[122.295,30.2721],[122.295,30.267],[122.2974,30.264],[122.3009,30.264],[122.3067,30.267],[122.3067,30.2619],[122.3114,30.2599],[122.3114,30.2559],[122.3103,30.2538],[122.2927,30.2539],[122.2752,30.2509],[122.2693,30.2488],[122.2634,30.2428],[122.2611,30.2428],[122.2564,30.2387],[122.2529,30.2387],[122.2506,30.2407],[122.2506,30.2559],[122.2564,30.2681],[122.2599,30.2711]]},{id:"putuoshan",name:"普陀山",enName:"Putuoshan Is.",area:107.4,center:[122.386,30.0039],geoPoints:[[122.4004,30.0348],[122.4027,30.0338],[122.4015,30.0328],[122.4051,30.0287],[122.3992,30.0277],[122.3992,30.0247],[122.3933,30.0216],[122.3969,30.0196],[122.3957,30.0125],[122.398,30.0105],[122.4015,30.0125],[122.4051,30.0074],[122.4097,30.0095],[122.4121,30.0064],[122.4133,30.0074],[122.4133,30.0054],[122.4074,30.0013],[122.4027,30.0024],[122.4015,30.0044],[122.3922,30.0034],[122.3875,29.9973],[122.3875,29.9922],[122.3851,29.9892],[122.3863,29.9851],[122.391,29.9841],[122.3887,29.9821],[122.3887,29.979],[122.391,29.977],[122.3875,29.975],[122.3887,29.977],[122.3863,29.98],[122.3828,29.98],[122.3805,29.976],[122.3793,29.978],[122.3758,29.977],[122.3641,29.9851],[122.3641,29.9872],[122.3664,29.9851],[122.3699,29.9861],[122.3734,30.0034],[122.3711,30.0054],[122.3723,30.0085],[122.3758,30.0074],[122.3781,30.0095],[122.3781,30.0156],[122.3758,30.0186],[122.3781,30.0176],[122.3805,30.0206],[122.3758,30.0257],[122.3805,30.0247],[122.3863,30.0267],[122.3922,30.0237]]},{id:"changbai",name:"长白岛",enName:"Changbai Is.",area:99.7,center:[122.0363,30.1847],geoPoints:[[122.0394,30.2022],[122.0488,30.2021],[122.0605,30.192],[122.0593,30.1839],[122.0488,30.1799],[122.0418,30.1728],[122.0313,30.1667],[122.0254,30.1657],[122.0207,30.1698],[122.0196,30.1678],[122.0196,30.1698],[122.0219,30.1708],[122.0126,30.187],[122.0149,30.1891],[122.0231,30.188],[122.0254,30.1911],[122.0219,30.1951],[122.0254,30.1971],[122.0254,30.1951],[122.0289,30.1941],[122.0313,30.1981],[122.0371,30.1961],[122.0406,30.2001]]},{id:"dayushan",name:"大鱼山",enName:"Dayushan Is.",area:71.3,center:[121.9637,30.3181],geoPoints:[[121.9752,30.345],[121.9775,30.345],[121.9775,30.342],[121.9798,30.34],[121.9822,30.343],[121.9833,30.341],[121.9787,30.3359],[121.9798,30.3309],[121.974,30.3299],[121.9717,30.3278],[121.9728,30.3218],[121.9681,30.3198],[121.9681,30.3147],[121.9717,30.3127],[121.9693,30.3107],[121.9693,30.3046],[121.953,30.2915],[121.9506,30.2955],[121.9518,30.3026],[121.9494,30.3087],[121.9541,30.3117],[121.9518,30.3137],[121.9471,30.3127],[121.9471,30.3168],[121.953,30.3158],[121.9565,30.3188],[121.9588,30.3218],[121.9576,30.3289],[121.96,30.3329],[121.9658,30.3349],[121.9693,30.3319],[121.9717,30.3339],[121.9717,30.339],[121.9752,30.342]]},{id:"fodu",name:"佛渡岛",enName:"Fodu Is.",area:70,center:[122.0213,29.7418],geoPoints:[[122.0313,29.7617],[122.0383,29.7565],[122.0383,29.7474],[122.0243,29.7403],[122.0254,29.7383],[122.0219,29.7332],[122.0231,29.72],[122.0161,29.7169],[122.0126,29.718],[122.0103,29.7231],[122.0103,29.7281],[122.0126,29.7312],[122.0103,29.7332],[122.0114,29.7403],[122.0079,29.7444],[122.0091,29.7495],[122.0208,29.7576]]},{id:"changzhi",name:"长峙岛",enName:"Changzhi Is.",area:66.4,center:[122.1671,29.9744],geoPoints:[[122.159,29.9902],[122.1637,29.9903],[122.1684,29.9842],[122.1755,29.9781],[122.179,29.9771],[122.1802,29.974],[122.1931,29.9629],[122.1907,29.9588],[122.179,29.9598],[122.1708,29.9679],[122.1555,29.974],[122.1508,29.974],[122.1496,29.972],[122.1473,29.974],[122.1379,29.973],[122.1379,29.977],[122.1484,29.9801]]},{id:"yuanshan",name:"元山岛",enName:"Yuanshan Is.",area:64.3,center:[122.231,29.7015],geoPoints:[[122.2248,29.72],[122.2307,29.72],[122.233,29.718],[122.2318,29.7149],[122.226,29.7139],[122.2236,29.7119],[122.226,29.7098],[122.2236,29.7058],[122.2248,29.7037],[122.2271,29.7037],[122.2307,29.6997],[122.2354,29.7017],[122.2377,29.6976],[122.2424,29.6976],[122.2483,29.6926],[122.2553,29.6926],[122.2565,29.6905],[122.2764,29.6905],[122.2775,29.6885],[122.2729,29.6885],[122.2717,29.6803],[122.2693,29.6803],[122.2705,29.6834],[122.2658,29.6895],[122.2588,29.6885],[122.2447,29.6926],[122.2412,29.6864],[122.2377,29.6905],[122.233,29.6895],[122.2213,29.6997],[122.2131,29.7007],[122.2095,29.7037],[122.2072,29.7037],[122.2048,29.7078],[122.2025,29.7078],[122.206,29.7098],[122.2037,29.7169],[122.2095,29.7169],[122.2131,29.7129],[122.2201,29.7149],[122.2201,29.7129],[122.2225,29.7119],[122.226,29.7149],[122.2236,29.718]]},{id:"aoshan",name:"岙山岛",enName:"Aoshan Is.",area:53.7,center:[122.2375,29.9541],geoPoints:[[122.213,29.969],[122.2166,29.969],[122.2447,29.9569],[122.2529,29.9498],[122.2682,29.9426],[122.2717,29.9396],[122.2717,29.9365],[122.2518,29.9457],[122.2494,29.9447],[122.2412,29.9467],[122.2224,29.9538],[122.213,29.9629]]},{id:"damao",name:"大猫岛",enName:"Damao Is.",area:53.4,center:[122.0383,29.9512],geoPoints:[[122.0395,29.9669],[122.0418,29.9639],[122.0476,29.9649],[122.0523,29.9567],[122.05,29.9537],[122.05,29.9496],[122.043,29.9405],[122.0371,29.9344],[122.0348,29.9344],[122.0301,29.9405],[122.0266,29.9405],[122.0266,29.9476],[122.0289,29.9497],[122.0243,29.9537],[122.0266,29.9578],[122.0313,29.9588],[122.0395,29.9649]]},{id:"islet_27",name:"",enName:"",area:53.1,center:[122.7735,30.7165],geoPoints:[[122.7754,30.7304],[122.786,30.7304],[122.793,30.7254],[122.7918,30.7204],[122.7883,30.7234],[122.7848,30.7234],[122.7801,30.7203],[122.7778,30.7163],[122.7789,30.7143],[122.7813,30.7143],[122.7789,30.7123],[122.7801,30.7083],[122.7836,30.7062],[122.7825,30.7032],[122.7848,30.7012],[122.7836,30.7002],[122.7801,30.7022],[122.7778,30.6982],[122.7742,30.7002],[122.7754,30.7042],[122.7731,30.7052],[122.7731,30.7093],[122.7696,30.7123],[122.766,30.7103],[122.7625,30.7113],[122.7567,30.7062],[122.7543,30.7062],[122.7531,30.7103],[122.7531,30.7143],[122.759,30.7153],[122.7602,30.7203],[122.7649,30.7233],[122.7696,30.7213],[122.7731,30.7244],[122.7719,30.7254]]},{id:"islet_28",name:"",enName:"",area:49.4,center:[122.5598,30.6641],geoPoints:[[122.5554,30.6812],[122.5577,30.6772],[122.5659,30.6731],[122.5659,30.6701],[122.573,30.6651],[122.5823,30.6671],[122.5765,30.6631],[122.5777,30.6601],[122.5601,30.66],[122.5589,30.656],[122.5671,30.649],[122.5601,30.65],[122.5565,30.655],[122.5518,30.655],[122.5507,30.653],[122.5471,30.656],[122.5436,30.655],[122.5448,30.659],[122.5495,30.659],[122.5448,30.6661],[122.5471,30.6681],[122.553,30.6691],[122.5542,30.6721],[122.5518,30.6772],[122.5565,30.6792]]},{id:"zhairuoshan",name:"摘箬山",enName:"Zhairuoshan Is.",area:49.1,center:[122.147,29.9574],geoPoints:[[122.1508,29.9679],[122.1567,29.9679],[122.1637,29.9598],[122.1614,29.9557],[122.1614,29.9507],[122.1508,29.9486],[122.1355,29.9486],[122.1285,29.9557],[122.1285,29.9587]]},{id:"islet_30",name:"",enName:"",area:42.4,center:[122.0674,30.5888],geoPoints:[[122.0675,30.5972],[122.078,30.5972],[122.0792,30.5942],[122.0827,30.5942],[122.085,30.5962],[122.0874,30.5942],[122.0757,30.5892],[122.0792,30.5831],[122.0722,30.5771],[122.0698,30.5781],[122.0675,30.5761],[122.0558,30.5872],[122.0534,30.5862],[122.0511,30.5902],[122.0511,30.5932],[122.0534,30.5952]]},{id:"shulanghu",name:"鼠浪湖岛",enName:"Shulanghu Is.",area:37.6,center:[122.4654,30.4276],geoPoints:[[122.4637,30.4419],[122.4649,30.4419],[122.4649,30.4378],[122.4661,30.4368],[122.4684,30.4389],[122.4696,30.4378],[122.4684,30.4328],[122.4755,30.4267],[122.4743,30.4237],[122.4766,30.4217],[122.4802,30.4237],[122.4825,30.4278],[122.4837,30.4258],[122.4802,30.4227],[122.4813,30.4197],[122.4766,30.4197],[122.4755,30.4156],[122.4731,30.4156],[122.4731,30.4177],[122.4684,30.4207],[122.4661,30.4186],[122.4637,30.4186],[122.4555,30.4267],[122.452,30.4247],[122.4484,30.4247],[122.4461,30.4277],[122.4473,30.4287],[122.4484,30.4277],[122.4496,30.4287],[122.4555,30.4287],[122.4567,30.4297],[122.4555,30.4328]]},{id:"islet_32",name:"",enName:"",area:36.7,center:[122.8184,30.7214],geoPoints:[[122.8106,30.7355],[122.8118,30.7345],[122.8106,30.7315],[122.8165,30.7295],[122.8176,30.7274],[122.8212,30.7285],[122.8235,30.7315],[122.8259,30.7295],[122.827,30.7244],[122.8306,30.7204],[122.8306,30.7184],[122.827,30.7164],[122.827,30.7144],[122.8317,30.7104],[122.8317,30.7053],[122.8306,30.7043],[122.8317,30.7033],[122.8294,30.7043],[122.8282,30.7073],[122.8259,30.7073],[122.8259,30.7124],[122.8212,30.7184],[122.8176,30.7174],[122.8094,30.7194],[122.8083,30.7174],[122.8059,30.7174],[122.8012,30.7224],[122.8012,30.7244],[122.8047,30.7214],[122.8059,30.7224],[122.8047,30.7264],[122.8094,30.7304]]},{id:"lujiashi",name:"鲁家峙",enName:"Lujiashi Is.",area:36.2,center:[122.298,29.9353],geoPoints:[[122.2986,29.9446],[122.3056,29.9446],[122.3091,29.9416],[122.3091,29.9324],[122.3044,29.9263],[122.2962,29.9264],[122.2939,29.9284],[122.2927,29.9274],[122.2881,29.9284],[122.2845,29.9355],[122.2845,29.9386],[122.2939,29.9416]]},{id:"panzhi",name:"盘峙岛",enName:"Panzhi Is.",area:32.9,center:[122.0747,29.989],geoPoints:[[122.071,30.0024],[122.0722,30.0003],[122.0757,30.0003],[122.0769,29.9973],[122.0874,29.9882],[122.0874,29.9851],[122.0757,29.9811],[122.0722,29.976],[122.0687,29.976],[122.0675,29.9932],[122.0652,29.9973]]},{id:"islet_35",name:"",enName:"",area:32.7,center:[122.6805,30.8509],geoPoints:[[122.6736,30.8633],[122.6794,30.8562],[122.6829,30.8562],[122.6818,30.8542],[122.6865,30.8502],[122.6888,30.8502],[122.6911,30.8522],[122.69,30.8552],[122.6935,30.8532],[122.6958,30.8552],[122.6993,30.8522],[122.6993,30.8492],[122.6981,30.8482],[122.6923,30.8512],[122.6911,30.8502],[122.6923,30.8472],[122.69,30.8431],[122.6865,30.8442],[122.6841,30.8422],[122.6818,30.8422],[122.6794,30.8452],[122.6748,30.8442],[122.6724,30.8462],[122.6701,30.8462],[122.6713,30.8472],[122.6701,30.8482],[122.6678,30.8482],[122.6642,30.8512],[122.6619,30.8512],[122.6642,30.8522],[122.6678,30.8502],[122.6736,30.8522],[122.6713,30.8542],[122.6701,30.8583],[122.6713,30.8623]]},{id:"islet_36",name:"",enName:"",area:31.3,center:[122.3296,30.5181],geoPoints:[[122.3383,30.5297],[122.3406,30.5297],[122.3395,30.5267],[122.3418,30.5246],[122.3383,30.5236],[122.3395,30.5216],[122.3395,30.5146],[122.3406,30.5135],[122.3383,30.5136],[122.336,30.5115],[122.3406,30.5085],[122.3395,30.5075],[122.336,30.5095],[122.3313,30.5095],[122.3289,30.5116],[122.3254,30.5116],[122.3231,30.5136],[122.3149,30.5166],[122.3137,30.5197],[122.3149,30.5227],[122.3289,30.5216],[122.3325,30.5247],[122.3348,30.5247]]},{id:"islet_37",name:"",enName:"",area:29.4,center:[121.8329,30.0751],geoPoints:[[121.8216,30.0858],[121.824,30.0828],[121.8275,30.0848],[121.8322,30.0808],[121.8345,30.0818],[121.8369,30.0787],[121.8404,30.0798],[121.8416,30.0788],[121.8404,30.0757],[121.8463,30.0717],[121.8463,30.0686],[121.8439,30.0666],[121.8369,30.0666],[121.8287,30.0716],[121.8263,30.0716],[121.824,30.0696],[121.8204,30.0706],[121.8251,30.0747],[121.8193,30.0848]]},{id:"islet_38",name:"",enName:"",area:28.1,center:[122.1866,30.2242],geoPoints:[[122.1813,30.2326],[122.1837,30.2316],[122.1872,30.2326],[122.1895,30.2295],[122.1931,30.2296],[122.1954,30.2275],[122.1942,30.2255],[122.1989,30.2245],[122.1966,30.2215],[122.1989,30.2204],[122.1989,30.2184],[122.1919,30.2164],[122.1872,30.2174],[122.1848,30.2164],[122.1848,30.2204],[122.1825,30.2224],[122.1754,30.2184],[122.1754,30.2224],[122.1766,30.2234],[122.1754,30.2245],[122.1766,30.2275],[122.1754,30.2295]]},{id:"islet_39",name:"",enName:"",area:25.7,center:[122.113,29.972],geoPoints:[[122.1109,29.9821],[122.1203,29.979],[122.1226,29.976],[122.1191,29.9719],[122.1203,29.9699],[122.1179,29.9658],[122.1203,29.9648],[122.1179,29.9628],[122.1156,29.9638],[122.1074,29.9628],[122.105,29.9658],[122.1062,29.976]]},{id:"dongfushan",name:"东福山",enName:"Dongfushan Is.",area:25.2,center:[122.766,30.1356],geoPoints:[[122.7567,30.1445],[122.7661,30.1405],[122.7684,30.1425],[122.7708,30.1415],[122.7731,30.1374],[122.7813,30.1303],[122.7766,30.1303],[122.7755,30.1293],[122.7719,30.1303],[122.7661,30.1293],[122.7637,30.1303],[122.7626,30.1273],[122.7555,30.1354],[122.7567,30.1384],[122.7555,30.1435]]},{id:"mayi",name:"蚂蚁岛",enName:"Mayi Is.",area:24.2,center:[122.2582,29.8723],geoPoints:[[122.2529,29.8787],[122.2623,29.8776],[122.267,29.8736],[122.2693,29.8736],[122.2717,29.8695],[122.2682,29.8665],[122.2564,29.8665],[122.2553,29.8654],[122.2447,29.8746],[122.2459,29.8776],[122.2506,29.8766]]},{id:"islet_42",name:"",enName:"",area:22.8,center:[121.6802,29.5496],geoPoints:[[121.6822,29.5572],[121.6833,29.5562],[121.688,29.5562],[121.6903,29.5531],[121.6939,29.5531],[121.6903,29.549],[121.6915,29.547],[121.6903,29.546],[121.688,29.5449],[121.6868,29.547],[121.6833,29.547],[121.6751,29.5429],[121.674,29.544],[121.6693,29.544],[121.6693,29.546],[121.6669,29.548],[121.6646,29.548],[121.6716,29.5521],[121.6763,29.5521]]},{id:"miaozihu",name:"庙子湖岛",enName:"Miaozihu Is.",area:22,center:[122.6801,30.1996],geoPoints:[[122.6701,30.2105],[122.6713,30.2094],[122.6772,30.2094],[122.6807,30.2074],[122.6807,30.2054],[122.6842,30.2023],[122.6853,30.2033],[122.6865,30.2023],[122.6877,30.1922],[122.6888,30.1912],[122.6865,30.1841],[122.6853,30.1841],[122.6853,30.1881],[122.6842,30.1892],[122.6853,30.1932],[122.683,30.1952],[122.6795,30.1952],[122.6783,30.1932],[122.6772,30.1942],[122.676,30.1983],[122.6725,30.2013],[122.6701,30.2064]]},{id:"islet_44",name:"",enName:"",area:21.8,center:[122.4161,30.6788],geoPoints:[[122.4132,30.6869],[122.4179,30.6869],[122.4191,30.6859],[122.4202,30.6869],[122.4214,30.6859],[122.4191,30.6849],[122.4191,30.6809],[122.4202,30.6799],[122.4226,30.6819],[122.4296,30.6768],[122.4214,30.6728],[122.4179,30.6728],[122.4132,30.6748],[122.4109,30.6728],[122.405,30.6738],[122.4073,30.6768],[122.4062,30.6778],[122.4085,30.6819]]},{id:"islet_45",name:"",enName:"",area:21.1,center:[122.6421,30.2031],geoPoints:[[122.6351,30.2146],[122.6362,30.2125],[122.6374,30.2136],[122.6421,30.2135],[122.6456,30.2115],[122.6456,30.2044],[122.6479,30.2004],[122.6479,30.1933],[122.6491,30.1923],[122.6479,30.1902],[122.6468,30.1913],[122.6433,30.1903],[122.6421,30.1913],[122.6421,30.1953],[122.6386,30.1973],[122.6409,30.2014],[122.6386,30.2024],[122.6362,30.2075],[122.6327,30.2085],[122.6351,30.2105]]},{id:"islet_46",name:"",enName:"",area:20.2,center:[121.5705,29.5274],geoPoints:[[121.5627,29.5348],[121.5615,29.5359],[121.5639,29.5328],[121.5721,29.5349],[121.5744,29.5318],[121.5733,29.5287],[121.5744,29.5277],[121.5768,29.5287],[121.578,29.5257],[121.585,29.5267],[121.5826,29.5237],[121.5838,29.5206],[121.5815,29.5206],[121.5791,29.5226],[121.5756,29.5226],[121.5733,29.5186],[121.5709,29.5186],[121.5733,29.5226],[121.5686,29.5267],[121.5662,29.5257],[121.565,29.5277],[121.5615,29.5257],[121.5556,29.5267]]},{id:"islet_47",name:"",enName:"",area:20.1,center:[122.4862,30.2268],geoPoints:[[122.4766,30.2336],[122.4778,30.2326],[122.4837,30.2326],[122.4837,30.2296],[122.4861,30.2275],[122.4896,30.2316],[122.4919,30.2296],[122.4966,30.2286],[122.4978,30.2276],[122.4955,30.2245],[122.4978,30.2225],[122.4966,30.2195],[122.4884,30.2215],[122.4861,30.2235],[122.4814,30.2225],[122.479,30.2265],[122.4767,30.2255],[122.4743,30.2305],[122.4708,30.2295],[122.4719,30.2315],[122.4743,30.2316]]},{id:"islet_48",name:"",enName:"",area:19.4,center:[122.0827,29.9486],geoPoints:[[122.0839,29.9577],[122.0886,29.9547],[122.0874,29.9536],[122.0874,29.9475],[122.0921,29.9435],[122.0792,29.9404],[122.0757,29.9465],[122.0757,29.9536]]},{id:"islet_49",name:"",enName:"",area:18.4,center:[122.23,30.228],geoPoints:[[122.2259,30.2347],[122.2318,30.2347],[122.2353,30.2316],[122.2388,30.2276],[122.2388,30.2225],[122.24,30.2215],[122.2377,30.2205],[122.233,30.2235],[122.2318,30.2225],[122.2259,30.2235],[122.2236,30.2266],[122.2165,30.2255],[122.2189,30.2255],[122.2212,30.2276],[122.2212,30.2316],[122.2248,30.2326]]},{id:"islet_50",name:"",enName:"",area:18.2,center:[122.1868,29.4228],geoPoints:[[122.1966,29.4316],[122.2013,29.4276],[122.1966,29.4235],[122.199,29.4214],[122.1943,29.4245],[122.1919,29.4225],[122.1931,29.4204],[122.1919,29.4184],[122.1873,29.4184],[122.1837,29.4214],[122.1826,29.4184],[122.179,29.4173],[122.1779,29.4122],[122.1767,29.4122],[122.1755,29.4132],[122.179,29.4184],[122.1743,29.4214],[122.1743,29.4234],[122.1779,29.4245],[122.1767,29.4265],[122.1814,29.4255],[122.1814,29.4235],[122.1837,29.4224],[122.1884,29.4265],[122.1873,29.4275],[122.1884,29.4286],[122.1908,29.4255],[122.1943,29.4265],[122.1955,29.4276],[122.1943,29.4296]]},{id:"islet_51",name:"",enName:"",area:18,center:[122.2629,30.5208],geoPoints:[[122.2634,30.5288],[122.2716,30.5268],[122.2704,30.5248],[122.2693,30.5258],[122.2681,30.5248],[122.2704,30.5227],[122.2681,30.5207],[122.2693,30.5167],[122.2646,30.5137],[122.2634,30.5147],[122.254,30.5157],[122.2552,30.5177],[122.254,30.5207]]},{id:"islet_52",name:"",enName:"",area:17.8,center:[122.1321,30.2188],geoPoints:[[122.1308,30.2244],[122.1379,30.2244],[122.139,30.2224],[122.1426,30.2234],[122.1472,30.2193],[122.1437,30.2203],[122.1414,30.2183],[122.1402,30.2193],[122.1355,30.2183],[122.1332,30.2132],[122.1308,30.2143],[122.1249,30.2112],[122.1226,30.2112],[122.1238,30.2132],[122.1226,30.2193]]},{id:"islet_53",name:"",enName:"",area:17.3,center:[122.4552,30.7517],geoPoints:[[122.4472,30.7594],[122.4519,30.7564],[122.4613,30.7565],[122.4649,30.7545],[122.4625,30.7534],[122.4649,30.7504],[122.4602,30.7464],[122.4555,30.7454],[122.4508,30.7474],[122.4484,30.7464],[122.4472,30.7504],[122.4496,30.7534],[122.4472,30.7554],[122.4484,30.7564]]},{id:"islet_54",name:"",enName:"",area:16.8,center:[122.0246,30.656],geoPoints:[[122.0102,30.6609],[122.0114,30.6599],[122.0195,30.6598],[122.0207,30.6608],[122.0219,30.6598],[122.023,30.6608],[122.0254,30.6588],[122.0382,30.6547],[122.0371,30.6537],[122.0394,30.6507],[122.0277,30.6518],[122.0207,30.6548],[122.0125,30.6558],[122.0102,30.6568]]},{id:"islet_55",name:"",enName:"",area:15.9,center:[122.0097,29.9111],geoPoints:[[122.0056,29.9183],[122.0137,29.9142],[122.0161,29.9152],[122.0149,29.9121],[122.0184,29.9111],[122.0173,29.906],[122.0114,29.905],[122.0032,29.9081],[122.0021,29.9152]]},{id:"islet_56",name:"",enName:"",area:14.4,center:[122.2071,29.4371],geoPoints:[[122.206,29.4419],[122.2072,29.4408],[122.2096,29.4419],[122.2131,29.4388],[122.2178,29.4388],[122.2213,29.4358],[122.2201,29.4368],[122.219,29.4337],[122.2166,29.4337],[122.2166,29.4358],[122.2143,29.4368],[122.2119,29.4337],[122.2084,29.4357],[122.206,29.4337],[122.2025,29.4368],[122.2013,29.4337],[122.1978,29.4327],[122.1943,29.4378],[122.1966,29.4378],[122.199,29.4398],[122.2013,29.4388],[122.2025,29.4408]]},{id:"bailian",name:"白莲山",enName:"Bailian Islets",area:13.8,center:[122.184,29.7943],geoPoints:[[122.1778,29.7993],[122.186,29.7952],[122.1896,29.7983],[122.1954,29.7932],[122.1931,29.7912],[122.1931,29.7891],[122.1896,29.7902],[122.1884,29.7891],[122.186,29.7912],[122.1778,29.7922],[122.1708,29.7972],[122.172,29.7983],[122.1755,29.7962]]},{id:"baisha",name:"白沙山",enName:"Baishashan Is.",area:13.7,center:[122.4527,29.9401],geoPoints:[[122.4532,29.9506],[122.4555,29.9496],[122.4543,29.9476],[122.4567,29.9446],[122.4496,29.9405],[122.452,29.9385],[122.4567,29.9385],[122.4555,29.9354],[122.4626,29.9304],[122.4579,29.9314],[122.4555,29.9334],[122.452,29.9334],[122.4508,29.9313],[122.4485,29.9334],[122.4496,29.9344],[122.4485,29.9364],[122.4496,29.9395],[122.4461,29.9425],[122.4485,29.9445],[122.4485,29.9476]]},{id:"islet_59",name:"",enName:"",area:13.4,center:[122.0237,29.6178],geoPoints:[[122.0231,29.6263],[122.0266,29.6253],[122.0278,29.6263],[122.0278,29.6212],[122.0313,29.6171],[122.0278,29.6171],[122.0255,29.6151],[122.0266,29.6141],[122.0243,29.61],[122.0208,29.609],[122.0173,29.611],[122.0208,29.6141],[122.0196,29.6161],[122.0208,29.6171],[122.0184,29.6182],[122.0208,29.6202],[122.0184,29.6212],[122.0231,29.6243]]},{id:"xifeng",name:"西峰岛",enName:"Xifeng Is.",area:12.8,center:[122.3658,29.8377],geoPoints:[[122.3641,29.845],[122.3688,29.845],[122.3699,29.8439],[122.3641,29.8399],[122.3641,29.8378],[122.3653,29.8368],[122.3711,29.8378],[122.3735,29.8358],[122.3723,29.8348],[122.3735,29.8328],[122.3723,29.8297],[122.3653,29.8317],[122.3629,29.8348],[122.3629,29.8378],[122.3606,29.8399],[122.3559,29.8399],[122.3547,29.8389],[122.3582,29.8419],[122.3571,29.844],[122.3629,29.8419]]},{id:"islet_61",name:"",enName:"",area:12.2,center:[122.6219,30.8227],geoPoints:[[122.6163,30.8282],[122.6175,30.8282],[122.6186,30.8252],[122.621,30.8272],[122.6222,30.8252],[122.6257,30.8252],[122.6303,30.8231],[122.6339,30.8181],[122.6303,30.8171],[122.6292,30.8181],[122.6245,30.8181],[122.6186,30.8242],[122.6151,30.8252],[122.6104,30.8221],[122.6058,30.8222],[122.6058,30.8232],[122.6081,30.8222],[122.6116,30.8252],[122.6116,30.8272],[122.6151,30.8262]]},{id:"qingbang",name:"青浜岛",enName:"Qingbang Is.",area:12,center:[122.7036,30.2016],geoPoints:[[122.7064,30.2114],[122.7075,30.2114],[122.7064,30.2104],[122.7075,30.2063],[122.7064,30.2043],[122.7052,30.2053],[122.704,30.2043],[122.704,30.1993],[122.7064,30.1982],[122.7087,30.1942],[122.7087,30.1911],[122.7064,30.1932],[122.704,30.1922],[122.7029,30.1932],[122.704,30.1962],[122.6994,30.1972],[122.6994,30.2023],[122.6982,30.2033],[122.6994,30.2053],[122.7029,30.2063],[122.7005,30.2094]]},{id:"islet_63",name:"",enName:"",area:11.9,center:[122.1895,29.8157],geoPoints:[[122.186,29.8227],[122.1884,29.8217],[122.1907,29.8227],[122.1896,29.8207],[122.1954,29.8176],[122.1966,29.8146],[122.1954,29.8156],[122.1931,29.8136],[122.1931,29.8115],[122.1966,29.8085],[122.1896,29.8095],[122.1825,29.8156],[122.1825,29.8176],[122.1802,29.8186],[122.186,29.8186],[122.1872,29.8196]]},{id:"islet_64",name:"",enName:"",area:11.8,center:[122.0142,29.8872],geoPoints:[[122.0091,29.8929],[122.0126,29.8918],[122.0196,29.8928],[122.0196,29.8867],[122.0138,29.8796],[122.0102,29.8807],[122.0102,29.8878],[122.0091,29.8888],[122.0102,29.8908]]},{id:"islet_65",name:"",enName:"",area:11.3,center:[122.2057,29.7261],geoPoints:[[122.2001,29.7312],[122.2072,29.7271],[122.2095,29.7281],[122.2107,29.7261],[122.2154,29.7261],[122.2166,29.7241],[122.2154,29.722],[122.2119,29.721],[122.2084,29.7231],[122.2048,29.723],[122.1943,29.7291],[122.1943,29.7302],[122.199,29.7302]]},{id:"islet_66",name:"",enName:"",area:11.1,center:[122.1658,29.8047],geoPoints:[[122.1684,29.8094],[122.1743,29.8044],[122.1719,29.8023],[122.1637,29.7993],[122.1579,29.8043],[122.1579,29.8064],[122.1614,29.8084],[122.1649,29.8074]]},{id:"islet_67",name:"",enName:"",area:10.9,center:[122.2829,30.6453],geoPoints:[[122.2845,30.6518],[122.288,30.6518],[122.288,30.6498],[122.2903,30.6478],[122.2892,30.6437],[122.288,30.6427],[122.2857,30.6437],[122.281,30.6397],[122.274,30.6407],[122.2763,30.6448],[122.2857,30.6468],[122.2845,30.6488],[122.281,30.6498],[122.281,30.6508]]},{id:"islet_68",name:"",enName:"",area:10.9,center:[121.9701,30.0968],geoPoints:[[121.9682,30.102],[121.9728,30.102],[121.9763,30.098],[121.9763,30.0949],[121.9693,30.0899],[121.9635,30.098],[121.9635,30.1],[121.967,30.1]]},{id:"islet_69",name:"",enName:"",area:10.4,center:[121.9836,29.5069],geoPoints:[[121.9857,29.5123],[121.9939,29.5062],[121.9974,29.5072],[121.9998,29.5051],[121.9963,29.5062],[121.9904,29.5052],[121.9892,29.5072],[121.9881,29.5062],[121.9834,29.5082],[121.9799,29.5082],[121.9787,29.5062],[121.9811,29.5042],[121.9787,29.5042],[121.9764,29.5021],[121.9776,29.5001],[121.9764,29.5001],[121.9752,29.5032],[121.9729,29.5021],[121.9729,29.5072],[121.9776,29.5062],[121.9799,29.5103],[121.9834,29.5103]]},{id:"islet_70",name:"",enName:"",area:10.3,center:[122.5295,30.6686],geoPoints:[[122.5201,30.6741],[122.5213,30.673],[122.5283,30.6741],[122.533,30.668],[122.5401,30.665],[122.5401,30.663],[122.5366,30.662],[122.5307,30.668],[122.526,30.666],[122.5189,30.673]]},{id:"islet_71",name:"",enName:"",area:10,center:[121.9651,30.0592],geoPoints:[[121.9635,30.0656],[121.9682,30.0645],[121.9693,30.0534],[121.9635,30.0534],[121.9612,30.0554],[121.9612,30.0635]]},{id:"islet_72",name:"",enName:"",area:9.3,center:[122.6445,30.8223],geoPoints:[[122.6397,30.8292],[122.6444,30.8261],[122.6455,30.8271],[122.6455,30.8251],[122.6502,30.8221],[122.6561,30.8211],[122.6514,30.8201],[122.6491,30.8211],[122.6467,30.8191],[122.6455,30.8201],[122.6432,30.8171],[122.6374,30.8191],[122.6385,30.8211],[122.642,30.8221]]},{id:"islet_73",name:"",enName:"",area:8.8,center:[122.1912,29.7627],geoPoints:[[122.1896,29.7678],[122.1954,29.7668],[122.1943,29.7658],[122.1966,29.7617],[122.1954,29.7586],[122.1907,29.7576],[122.1872,29.7596],[122.186,29.7586],[122.1872,29.7657]]},{id:"islet_74",name:"",enName:"",area:8.7,center:[121.5982,29.5057],geoPoints:[[121.5991,29.5104],[121.6014,29.5094],[121.6084,29.5104],[121.6084,29.5094],[121.6002,29.5043],[121.5955,29.5033],[121.5897,29.4982],[121.5885,29.5002],[121.5909,29.5012],[121.5932,29.5053]]},{id:"islet_75",name:"",enName:"",area:8.3,center:[122.4468,29.9551],geoPoints:[[122.4449,29.9598],[122.4496,29.9588],[122.4532,29.9537],[122.4438,29.9506],[122.4426,29.9516],[122.4438,29.9537],[122.4414,29.9547],[122.4414,29.9577]]},{id:"islet_76",name:"",enName:"",area:8.2,center:[122.0053,29.4112],geoPoints:[[121.9986,29.4144],[122.0056,29.4143],[122.0079,29.4123],[122.0115,29.4133],[122.0126,29.4123],[122.0115,29.4082],[122.0079,29.4092],[122.0068,29.4072],[122.0044,29.4092],[122.0009,29.4082],[121.9986,29.4113]]},{id:"islet_77",name:"",enName:"",area:7.6,center:[122.387,30.7568],geoPoints:[[122.3863,30.7634],[122.3886,30.7634],[122.3898,30.7614],[122.3874,30.7453],[122.3863,30.7493],[122.3886,30.7524],[122.3827,30.7604],[122.3827,30.7624]]},{id:"islet_78",name:"",enName:"",area:7.6,center:[122.0446,29.9859],geoPoints:[[122.0441,29.9913],[122.0476,29.9902],[122.0476,29.9852],[122.05,29.9831],[122.0465,29.9811],[122.0395,29.9842],[122.0406,29.9882]]},{id:"islet_79",name:"",enName:"",area:7.4,center:[122.7781,30.7899],geoPoints:[[122.7719,30.7938],[122.7731,30.7908],[122.7789,30.7928],[122.7836,30.7928],[122.786,30.7908],[122.7836,30.7898],[122.7836,30.7878],[122.7801,30.7888],[122.7766,30.7858],[122.7719,30.7888],[122.7707,30.7908]]},{id:"islet_80",name:"",enName:"",area:7,center:[122.1307,29.9674],geoPoints:[[122.1273,29.9709],[122.1308,29.9689],[122.1355,29.9699],[122.139,29.9669],[122.1332,29.9648],[122.125,29.9648],[122.125,29.9699]]},{id:"islet_81",name:"",enName:"",area:7,center:[121.9736,29.343],geoPoints:[[121.9776,29.3501],[121.9799,29.3501],[121.9741,29.3471],[121.9717,29.344],[121.9729,29.342],[121.9787,29.3399],[121.9764,29.3369],[121.9741,29.3369],[121.9717,29.3379],[121.9729,29.3399],[121.9694,29.343],[121.9671,29.343],[121.9717,29.3481]]},{id:"islet_82",name:"",enName:"",area:6.7,center:[122.216,29.6376],geoPoints:[[122.2154,29.6426],[122.2166,29.6416],[122.2154,29.6406],[122.2166,29.6365],[122.2225,29.6396],[122.2248,29.6365],[122.2225,29.6376],[122.2154,29.6335],[122.2119,29.6345],[122.2095,29.6386]]},{id:"islet_83",name:"",enName:"",area:6.3,center:[122.3213,29.8352],geoPoints:[[122.3173,29.842],[122.3185,29.842],[122.3173,29.84],[122.3185,29.8389],[122.3196,29.84],[122.3243,29.8359],[122.3267,29.8298],[122.3243,29.8318],[122.3232,29.8288],[122.322,29.8298],[122.3185,29.8349],[122.3185,29.8379],[122.315,29.841]]},{id:"islet_84",name:"",enName:"",area:6.3,center:[122.2171,29.6909],geoPoints:[[122.2131,29.6935],[122.2166,29.6925],[122.2213,29.6925],[122.2225,29.6936],[122.2248,29.6895],[122.2189,29.6905],[122.2154,29.6874],[122.2131,29.6874],[122.2131,29.6905],[122.2072,29.6935],[122.2095,29.6925]]},{id:"islet_85",name:"",enName:"",area:6.3,center:[122.1491,29.6158],geoPoints:[[122.1508,29.6212],[122.1543,29.6201],[122.1508,29.615],[122.152,29.613],[122.1473,29.611],[122.1449,29.613],[122.1414,29.612],[122.1485,29.6161],[122.1473,29.6181]]},{id:"islet_86",name:"",enName:"",area:6.2,center:[122.1856,29.4618],geoPoints:[[122.1884,29.4673],[122.1896,29.4673],[122.1884,29.4653],[122.1908,29.4643],[122.1884,29.4633],[122.1872,29.4602],[122.1896,29.4582],[122.1861,29.4571],[122.1849,29.4602],[122.1837,29.4592],[122.179,29.4592],[122.1802,29.4612],[122.1849,29.4632],[122.1825,29.4643]]},{id:"islet_87",name:"",enName:"",area:6,center:[122.3306,30.5975],geoPoints:[[122.3383,30.6023],[122.3348,30.5963],[122.3219,30.5943],[122.3231,30.5963],[122.3254,30.5963],[122.3324,30.6003],[122.336,30.6003]]},{id:"islet_88",name:"",enName:"",area:6,center:[122.2273,29.739],geoPoints:[[122.2236,29.7434],[122.2283,29.7424],[122.233,29.7363],[122.2271,29.7343],[122.2248,29.7393],[122.2213,29.7414]]},{id:"islet_89",name:"",enName:"",area:5.8,center:[122.2253,29.8073],geoPoints:[[122.2236,29.8116],[122.2271,29.8085],[122.2295,29.8085],[122.2295,29.8065],[122.233,29.8034],[122.2307,29.8055],[122.2224,29.8044],[122.2201,29.8065],[122.2201,29.8085]]},{id:"islet_90",name:"",enName:"",area:5.7,center:[121.992,29.8966],geoPoints:[[121.9916,29.9],[121.9939,29.9],[121.9962,29.898],[121.9974,29.8959],[121.9962,29.8939],[121.9904,29.8939],[121.9857,29.896],[121.9857,29.897]]},{id:"xifushan",name:"西福山",enName:"Xifushan Is.",area:5.6,center:[122.7167,30.1769],geoPoints:[[122.7181,30.184],[122.7181,30.18],[122.7216,30.1759],[122.7181,30.1749],[122.7169,30.1719],[122.7146,30.1719],[122.7122,30.178],[122.7169,30.179],[122.7169,30.183]]},{id:"islet_92",name:"",enName:"",area:5.6,center:[121.8606,30.1125],geoPoints:[[121.8592,30.1193],[121.8627,30.1173],[121.8616,30.1153],[121.8651,30.1102],[121.8604,30.1082],[121.8569,30.1082],[121.8569,30.1112],[121.8616,30.1153],[121.8592,30.1173]]},{id:"islet_93",name:"",enName:"",area:5.1,center:[121.9256,30.3142],geoPoints:[[121.9284,30.3188],[121.9319,30.3178],[121.9284,30.3158],[121.9272,30.3118],[121.9237,30.3097],[121.9214,30.3128],[121.919,30.3128],[121.9225,30.3138],[121.9237,30.3158],[121.926,30.3158]]},{id:"islet_94",name:"",enName:"",area:5.1,center:[122.0074,29.8997],geoPoints:[[122.0032,29.902],[122.0079,29.901],[122.0126,29.902],[122.0126,29.9],[122.0091,29.8969],[122.0067,29.8979],[122.0032,29.8969]]},{id:"islet_95",name:"",enName:"",area:4.9,center:[122.139,30.6172],geoPoints:[[122.1437,30.6215],[122.1449,30.6204],[122.1402,30.6164],[122.1425,30.6144],[122.1331,30.6154],[122.1331,30.6174],[122.1366,30.6174],[122.1378,30.6194],[122.139,30.6184]]},{id:"islet_96",name:"",enName:"",area:4.9,center:[122.3029,29.8955],geoPoints:[[122.3033,29.8979],[122.3056,29.8979],[122.3091,29.8938],[122.2986,29.8939],[122.2962,29.8949],[122.2962,29.8959]]},{id:"islet_97",name:"",enName:"",area:4.9,center:[122.2324,29.6792],geoPoints:[[122.2283,29.6854],[122.2342,29.6803],[122.2342,29.6783],[122.2377,29.6773],[122.2365,29.6752],[122.2354,29.6763],[122.233,29.6742],[122.2307,29.6763],[122.2295,29.6783],[122.2307,29.6813],[122.2283,29.6834],[122.2295,29.6844]]},{id:"islet_98",name:"",enName:"",area:4.8,center:[122.3602,30.595],geoPoints:[[122.3547,30.5983],[122.3523,30.5993],[122.3535,30.6023],[122.3547,30.6023],[122.3535,30.6003]]},{id:"islet_99",name:"",enName:"",area:4.7,center:[122.4234,30.6212],geoPoints:[[122.4214,30.6254],[122.4226,30.6244],[122.4273,30.6255],[122.4273,30.6234],[122.4249,30.6224],[122.4273,30.6204],[122.4249,30.6204],[122.4214,30.6174],[122.4214,30.6144],[122.4202,30.6154]]},{id:"islet_100",name:"",enName:"",area:4.6,center:[122.3086,30.498],geoPoints:[[122.2997,30.5025],[122.3009,30.5015],[122.3032,30.5035],[122.302,30.5005],[122.3056,30.4985],[122.3079,30.4995],[122.3102,30.4964],[122.3137,30.4974],[122.3196,30.4974],[122.3208,30.4964],[122.3161,30.4974],[122.3102,30.4944],[122.3079,30.4964],[122.3056,30.4965],[122.3032,30.4995],[122.3009,30.4995]]},{id:"islet_101",name:"",enName:"",area:4.4,center:[122.7634,30.7955],geoPoints:[[122.7613,30.7978],[122.7672,30.7978],[122.7684,30.7958],[122.766,30.7938],[122.7613,30.7938],[122.759,30.7918],[122.7602,30.7938],[122.759,30.7968]]},{id:"islet_102",name:"",enName:"",area:4.4,center:[122.088,29.9805],geoPoints:[[122.0886,29.9841],[122.0921,29.9821],[122.0921,29.98],[122.0898,29.978],[122.0851,29.978],[122.0827,29.981],[122.0863,29.981]]},{id:"islet_103",name:"",enName:"",area:4.4,center:[122.004,29.2345],geoPoints:[[122.0091,29.2377],[122.0115,29.2387],[122.008,29.2356],[122.0068,29.2326],[121.9986,29.2326],[121.9974,29.2336],[122.001,29.2346],[122.0021,29.2367],[122.0068,29.2356]]},{id:"islet_104",name:"",enName:"",area:4.3,center:[122.0542,29.9444],geoPoints:[[122.0547,29.9486],[122.057,29.9486],[122.0558,29.9476],[122.057,29.9425],[122.0547,29.9405],[122.0523,29.9405],[122.0511,29.9456]]},{id:"islet_105",name:"",enName:"",area:4.2,center:[122.1356,29.9859],geoPoints:[[122.1355,29.9882],[122.1402,29.9882],[122.1367,29.9821],[122.1344,29.9851],[122.1297,29.9861]]},{id:"islet_106",name:"",enName:"",area:4.1,center:[121.6233,30.6125],geoPoints:[[121.6271,30.6177],[121.6259,30.6137],[121.6271,30.6127],[121.6318,30.6127],[121.6236,30.6107],[121.6142,30.6107],[121.6154,30.6117],[121.6165,30.6107],[121.6189,30.6127],[121.6201,30.6117],[121.6247,30.6127]]},{id:"islet_107",name:"",enName:"",area:4.1,center:[122.3256,30.2275],geoPoints:[[122.3266,30.2305],[122.329,30.2305],[122.3278,30.2285],[122.329,30.2255],[122.3278,30.2244],[122.3255,30.2255],[122.3243,30.2234],[122.3243,30.2275],[122.3196,30.2285]]},{id:"islet_108",name:"",enName:"",area:4.1,center:[122.0695,29.9603],geoPoints:[[122.0687,29.9658],[122.0722,29.9648],[122.0699,29.9618],[122.071,29.9587],[122.0699,29.9537],[122.0675,29.9597]]},{id:"islet_109",name:"",enName:"",area:4,center:[122.5131,30.6471],geoPoints:[[122.5095,30.6508],[122.5119,30.6509],[122.5166,30.6468],[122.5178,30.6418],[122.5166,30.6418],[122.5166,30.6448],[122.5142,30.6468],[122.5107,30.6448],[122.5095,30.6458],[122.5107,30.6478]]},{id:"islet_110",name:"",enName:"",area:4,center:[121.5812,29.5365],geoPoints:[[121.5815,29.54],[121.585,29.5369],[121.5826,29.5339],[121.578,29.5338],[121.578,29.5379]]},{id:"islet_111",name:"",enName:"",area:3.9,center:[122.0997,30.0005],geoPoints:[[122.0968,30.0034],[122.1015,30.0034],[122.1027,29.9973],[122.0992,29.9973],[122.0956,30.0024]]},{id:"islet_112",name:"",enName:"",area:3.9,center:[122.2344,29.6623],geoPoints:[[122.2271,29.6661],[122.2318,29.663],[122.233,29.664],[122.2365,29.662],[122.2389,29.663],[122.2389,29.661],[122.2412,29.659],[122.2354,29.66],[122.233,29.663],[122.2295,29.663],[122.226,29.6651]]},{id:"islet_113",name:"",enName:"",area:3.9,center:[121.9808,29.4752],geoPoints:[[121.9752,29.4787],[121.9776,29.4787],[121.9799,29.4766],[121.9822,29.4776],[121.9822,29.4736],[121.9869,29.4725],[121.9869,29.4715],[121.9834,29.4715],[121.9799,29.4736]]},{id:"islet_114",name:"",enName:"",area:3.8,center:[122.4684,30.4098],geoPoints:[[122.4708,30.4126],[122.4719,30.4126],[122.4708,30.4065],[122.4684,30.4085],[122.4649,30.4075],[122.4661,30.4095],[122.4637,30.4116],[122.4684,30.4106]]},{id:"islet_115",name:"",enName:"",area:3.8,center:[122.5218,30.2308],geoPoints:[[122.5272,30.2337],[122.5284,30.2327],[122.5272,30.2317],[122.5248,30.2327],[122.5213,30.2297],[122.5225,30.2276],[122.5201,30.2256],[122.5213,30.2297],[122.5178,30.2307],[122.5166,30.2327],[122.526,30.2327]]},{id:"islet_116",name:"",enName:"",area:3.8,center:[121.6563,29.5383],geoPoints:[[121.6553,29.5409],[121.6588,29.5409],[121.6623,29.5368],[121.6588,29.5358],[121.6553,29.5389],[121.6482,29.5369],[121.6482,29.5379],[121.6541,29.5389]]},{id:"islet_117",name:"",enName:"",area:3.7,center:[122.7876,30.7828],geoPoints:[[122.7848,30.7868],[122.7883,30.7858],[122.7895,30.7838],[122.7883,30.7818],[122.7918,30.7787],[122.7883,30.7787],[122.7871,30.7817],[122.7848,30.7807],[122.786,30.7828]]},{id:"islet_118",name:"",enName:"",area:3.7,center:[122.3619,30.2811],geoPoints:[[122.3711,30.2841],[122.3699,30.2821],[122.3605,30.2791],[122.3547,30.2801],[122.3559,30.2811],[122.3547,30.2821],[122.3582,30.2821],[122.3629,30.2801]]},{id:"islet_119",name:"",enName:"",area:3.7,center:[122.0779,30.2099],geoPoints:[[122.0769,30.2132],[122.0804,30.2122],[122.0792,30.2061],[122.0745,30.2082]]},{id:"islet_120",name:"",enName:"",area:3.7,center:[121.6151,29.5383],geoPoints:[[121.6119,29.54],[121.619,29.54],[121.6201,29.5379],[121.6108,29.5359]]},{id:"islet_121",name:"",enName:"",area:3.6,center:[121.7438,29.6031],geoPoints:[[121.7477,29.606],[121.7501,29.605],[121.7465,29.6019],[121.7418,29.6019],[121.7395,29.5999],[121.7383,29.6009],[121.7395,29.603]]},{id:"islet_122",name:"",enName:"",area:3.6,center:[122.175,29.4056],geoPoints:[[122.1743,29.4081],[122.1767,29.4081],[122.179,29.4061],[122.179,29.4041],[122.1696,29.4041]]},{id:"islet_123",name:"",enName:"",area:3.4,center:[121.8533,30.1012],geoPoints:[[121.8486,30.1031],[121.8498,30.1021],[121.851,30.1031],[121.858,30.1021],[121.8557,30.0991],[121.8522,30.099]]},{id:"islet_124",name:"",enName:"",area:3.4,center:[122.0002,29.6284],geoPoints:[[122.0009,29.6325],[122.0033,29.6304],[122.0033,29.6284],[121.9986,29.6243],[121.9962,29.6254]]},{id:"islet_125",name:"",enName:"",area:3.3,center:[122.4446,29.9718],geoPoints:[[122.4473,29.976],[122.4449,29.9679],[122.4414,29.9719],[122.4426,29.974],[122.4461,29.974]]},{id:"islet_126",name:"",enName:"",area:3.1,center:[122.4226,30.0385],geoPoints:[[122.4226,30.0429],[122.4238,30.0379],[122.4262,30.0359],[122.425,30.0348],[122.4203,30.0369],[122.4203,30.0409]]},{id:"islet_127",name:"",enName:"",area:3.1,center:[122.427,30.0296],geoPoints:[[122.4273,30.0338],[122.4285,30.0328],[122.4273,30.0298],[122.4309,30.0267],[122.4297,30.0257],[122.4238,30.0287]]},{id:"islet_128",name:"",enName:"",area:3.1,center:[122.0019,29.3446],geoPoints:[[121.9986,29.347],[122.0021,29.347],[122.0068,29.3429],[122.0044,29.3419],[121.9986,29.3439],[121.9998,29.345],[121.9974,29.346]]},{id:"islet_129",name:"",enName:"",area:3,center:[122.1236,30.3367],geoPoints:[[122.1226,30.3387],[122.1285,30.3367],[122.1214,30.3347],[122.1191,30.3367]]},{id:"islet_130",name:"",enName:"",area:3,center:[121.9653,29.8938],geoPoints:[[121.9717,29.895],[121.9752,29.894],[121.9553,29.893],[121.9588,29.894],[121.9705,29.894]]},{id:"sanxingshan",name:"三星山",enName:"Sanxingshan Is.",area:2.8,center:[122.4887,30.4137],geoPoints:[[122.486,30.4167],[122.4884,30.4167],[122.4931,30.4127],[122.4896,30.4126],[122.4884,30.4106],[122.486,30.4116],[122.4872,30.4136]]},{id:"islet_132",name:"",enName:"",area:2.8,center:[122.585,30.2024],geoPoints:[[122.5871,30.2075],[122.5859,30.2055],[122.5859,30.1984],[122.5847,30.1984],[122.5824,30.2004],[122.5847,30.2035],[122.5836,30.2045]]},{id:"islet_133",name:"",enName:"",area:2.7,center:[121.7217,30.5745],geoPoints:[[121.7242,30.5783],[121.7254,30.5772],[121.7242,30.5742],[121.7183,30.5712],[121.7172,30.5722],[121.7183,30.5742],[121.7219,30.5742]]},{id:"islet_134",name:"",enName:"",area:2.7,center:[122.4994,30.4117],geoPoints:[[122.499,30.4137],[122.5025,30.4127],[122.5037,30.4107],[122.5025,30.4097],[122.5001,30.4117],[122.4954,30.4096],[122.4954,30.4117]]}],Fa=Math.PI/180,ca=180/Math.PI,ji={lon0:122.1,lat0:30.06,worldPerDegLon:294.3},yr=ji.worldPerDegLon*ca;function c2(i){return Math.log(Math.tan(Math.PI*.25+i*Fa*.5))}const h2=c2(ji.lat0),$p=111.3195*Math.cos(ji.lat0*Fa)/ji.worldPerDegLon,Kp=$p/1.852;function h(i,e=0,t=0){return i+e/60+t/3600}function ne(i,e){return[+((i-ji.lon0)*Fa*yr).toFixed(2),+(-(c2(e)-h2)*yr).toFixed(2)]}function Jp(i,e){const t=ji.lon0+i/yr*ca,n=h2-e/yr,s=(2*Math.atan(Math.exp(n))-Math.PI*.5)*ca;return{lon:t,lat:s}}function cc(i,e){const t=e?i>=0?"E":"W":i>=0?"N":"S",n=Math.abs(i),s=Math.floor(n),r=(n-s)*60,o=Math.floor(r),a=Math.round((r-o)*60),l=a===60?o+1:o,c=a===60?0:a;return`${s}°${String(l).padStart(2,"0")}′${String(c).padStart(2,"0")}″${t}`}function Ie(i){return i.map(([e,t])=>ne(e,t))}const[ha,ua]=ne(Mr.west,Mr.north),[da,fa]=ne(Mr.east,Mr.south);+(da-ha).toFixed(2),+(fa-ua).toFixed(2),+((ha+da)*.5).toFixed(2),+((ua+fa)*.5).toFixed(2);const ri={minX:Math.floor(ha)-10,maxX:Math.ceil(da)+10,minZ:Math.floor(ua)-10,maxZ:Math.ceil(fa)+10},Qp=[{id:"donghuo",name:"东霍山",enName:"Donghuoshan Is.",area:8,center:[121.662,30.185],geoPoints:[[121.653,30.192],[121.671,30.19],[121.673,30.178],[121.655,30.179]]},{id:"waiyangan",name:"外洋鞍岛",enName:"Waiyangan Is.",area:7,center:[122.528,29.856],geoPoints:[[122.52,29.862],[122.536,29.861],[122.537,29.85],[122.522,29.85]]},{id:"zhongkuai",name:"中块岛",enName:"Zhongkuai Is.",area:8,center:[122.972,30.452],geoPoints:[[122.963,30.459],[122.981,30.458],[122.982,30.445],[122.965,30.446]]}],em=new Set(["xifeng","baisha","lujiashi","panzhi","changzhi","damao","zhairuoshan","aoshan","bailian","yuanshan","sanxingshan","miaozihu","qingbang","xifushan"]),Oa=[...jp,...Qp].map(i=>{const e=i.geoPoints.map(([S,v])=>ne(S,v)),[t,n]=ne(i.center[0],i.center[1]);let s=1/0,r=-1/0,o=1/0,a=-1/0;for(const[S,v]of e)S<s&&(s=S),S>r&&(r=S),v<o&&(o=v),v>a&&(a=v);const l=i.name||"",c=i.enName||"",u=em.has(i.id),p=i.id==="mainland_ningbo"||i.id==="shanghai_nanhui",m=i.id==="zhoushan",f=p||m?1.5:i.area>180?1.3:i.area>25?1.12:.9,_=m?7.8:p?7.4:Math.min(6.4,1.4+Math.sqrt(i.area)*.17),x=m?105:p?90:i.area<12?0:Math.min(40,Math.max(2,Math.floor(i.area/20))),g=[];if(m)g.push([...ne(122.02,30.095),15,6],[...ne(122.14,30.075),18,7.2],[...ne(122.25,30.045),16,6.4],[...ne(122.29,29.995),11,4.8]);else if(i.id==="mainland_ningbo")g.push([...ne(121.66,29.85),32,7],[...ne(121.84,29.84),22,6],[...ne(121.99,29.87),15,5],[...ne(121.65,29.55),28,6.6]);else if(i.area>=70){const S=Math.min(12,Math.max(3.5,Math.sqrt(i.area)*.36));g.push([t,n,S,_*.8])}const d=[];m?d.push({...(()=>{const S=ne(122.09,30.02);return{x:S[0],z:S[1]}})(),count:10,spread:6},{...(()=>{const S=ne(122.28,29.975);return{x:S[0],z:S[1]}})(),count:12,spread:6},{...(()=>{const S=ne(122.17,30.055);return{x:S[0],z:S[1]}})(),count:9,spread:6}):i.id==="mainland_ningbo"?d.push({...(()=>{const S=ne(121.74,29.94);return{x:S[0],z:S[1]}})(),count:14,spread:9},{...(()=>{const S=ne(121.88,29.89);return{x:S[0],z:S[1]}})(),count:10,spread:8}):i.area>=160&&d.push({x:t,z:n,count:Math.min(7,Math.floor(i.area/110)),spread:3.8});const T=i.id==="mainland_ningbo"?ne(121.84,29.87):[t,n];return{id:i.id,name:l,enName:c,isFineLabel:u,area:i.area,labelPos:T,baseHeight:f,peakHeight:_,hillCenters:g,treeCount:x,townClusters:d,points:e,bbox:{minX:s,maxX:r,minZ:o,maxZ:a}}}),u2=[{id:"jintang_bridge",name:"金塘跨海大桥",enName:"Jintang Bridge",start:ne(121.835,30.012),end:ne(121.725,29.985),deckHeight:7.2,pylonRatios:[.32,.68],width:2.4},{id:"xihoumen_bridge",name:"西堠门大桥",enName:"Xihoumen Bridge",start:ne(121.895,30.068),end:ne(121.918,30.088),deckHeight:7.6,pylonRatios:[.28,.72],width:2.2},{id:"taoyaomen_bridge",name:"桃夭门大桥",enName:"Taoyaomen Bridge",start:ne(121.944,30.098),end:ne(121.964,30.102),deckHeight:4.8,pylonRatios:[.5],width:2},{id:"zhoudai_bridge",name:"舟岱大桥",enName:"Zhoudai Bridge",start:ne(122.145,30.135),end:ne(122.165,30.245),deckHeight:7.4,pylonRatios:[.35,.68],width:2.3},{id:"zhujiajian_bridge",name:"朱家尖跨海大桥",enName:"Zhujiajian Bridge",start:ne(122.332,29.958),end:ne(122.356,29.942),deckHeight:4.5,pylonRatios:[.5],width:1.9},{id:"daxie_bridge",name:"大榭跨海大桥",enName:"Daxie Bridge",start:ne(121.948,29.908),end:ne(121.948,29.892),deckHeight:3.2,pylonRatios:[.5],width:1.8},{id:"donghai_bridge",name:"东海大桥",enName:"Donghai Bridge",start:ne(122.055,30.635),end:ne(121.885,30.865),deckHeight:6.4,pylonRatios:[.35,.7],width:2.2}],yt=[{id:"zhoushan_1",name:"舟山 1 号 · 老塘山泊位",enName:"Zhoushan Berth 1# · Laotangshan",shortName:"舟山1# · 老塘山",enShortName:"ZS 1# · Laotangshan",terminal:"舟山老塘山港区",type:"container",shipPos:[-23,26.2],shipHeading:0,quayPos:[-23,22],gangwayLand:[-23,21.4],gangwayShip:[-23,24.8],inspectionStart:[-2,13.8],shoreLeaveZone:{x:-25,z:16.8,r:3.6},craneX:[-26.2,-19.8],craneZ:20.4,craneRot:Math.PI,approachPoint:[-23,31.8],departPoint:[-23,33.2],tugHome:[-33,24.5]},{id:"zhoushan_2",name:"舟山 2 号 · 定海集装箱泊位",enName:"Zhoushan Berth 2# · Dinghai",shortName:"舟山2# · 定海",enShortName:"ZS 2# · Dinghai",terminal:"舟山定海深水港区",type:"container",shipPos:[-10,26.2],shipHeading:0,quayPos:[-10,22],gangwayLand:[-10,21.4],gangwayShip:[-10,24.8],inspectionStart:[-2,13.8],shoreLeaveZone:{x:-12,z:16.8,r:3.8},craneX:[-13.2,-6.8],craneZ:20.4,craneRot:Math.PI,approachPoint:[-10,31.8],departPoint:[-10,33.2],tugHome:[-33,24.5]},{id:"zhoushan_3",name:"舟山 3 号 · 临港超大型泊位",enName:"Zhoushan Berth 3# · Lingang ULCS",shortName:"舟山3# · 临港",enShortName:"ZS 3# · Lingang",terminal:"舟山临港超大型码头",type:"ulcs",shipPos:[3,26.2],shipHeading:0,quayPos:[3,22],gangwayLand:[3,21.4],gangwayShip:[3,24.8],inspectionStart:[-2,13.8],shoreLeaveZone:{x:6,z:16.8,r:3.8},craneX:[-.2,6.2],craneZ:20.4,craneRot:Math.PI,approachPoint:[3,31.8],departPoint:[3,33.2],tugHome:[26,24.5]},{id:"zhoushan_4",name:"舟山 4 号 · 沈家门东港泊位",enName:"Zhoushan Berth 4# · Shenjiamen",shortName:"舟山4# · 沈家门",enShortName:"ZS 4# · Shenjiamen",terminal:"舟山沈家门深水港区",type:"container",shipPos:[16,26.2],shipHeading:0,quayPos:[16,22],gangwayLand:[16,21.4],gangwayShip:[16,24.8],inspectionStart:[1,13.8],shoreLeaveZone:{x:18,z:16.8,r:3.6},craneX:[12.8,19.2],craneZ:20.4,craneRot:Math.PI,approachPoint:[14,31.8],departPoint:[14,33.2],tugHome:[26,24.5]}],d2=[{id:"bunk_tiaozhoumen",name:"条帚门保税锚地 (8锚位)",enName:"Tiaozhoumen Bunkering (8 Berths)",kind:"bunkering",color:4110474,fillOpacity:.22,center:ne(h(122,17,15),h(29,38,45)),points:Ie([[h(122,18,59.9),h(29,40,43.6)],[h(122,20,5.5),h(29,40,15.2)],[h(122,18,32.4),h(29,37,9.2)],[h(122,15,16.8),h(29,37,8.2)],[h(122,13,58.2),h(29,37,32.7)]])},{id:"bunk_xzm_north",name:"虾峙门北保税锚地 (3锚位)",enName:"Xiazhimen North Bunkering (3 Berths)",kind:"bunkering",color:4110474,fillOpacity:.22,center:ne(h(122,21,48),h(29,45,30)),points:Ie([[h(122,20,33),h(29,46,30)],[h(122,23,3),h(29,46,30)],[h(122,23,3),h(29,44,30)],[h(122,20,33),h(29,44,30)]])},{id:"bunk_mazhi_1",name:"马峙1#保税锚地 (44锚位)",enName:"Mazhi 1# Bunkering (44 Berths)",kind:"bunkering",color:4110474,fillOpacity:.24,center:ne(h(122,14,36),h(29,54,45)),points:Ie([[h(122,12,42),h(29,55,30)],[h(122,16,30),h(29,55,30)],[h(122,16,30),h(29,54,0)],[h(122,12,42),h(29,54,0)]])},{id:"bunk_mazhi_2",name:"马峙2#锚地",enName:"Mazhi 2# Anch.",kind:"bunkering",color:4110474,fillOpacity:.2,center:ne(h(122,12,55),h(29,52,55)),points:Ie([[h(122,12,30),h(29,53,20)],[h(122,13,30),h(29,53,20)],[h(122,13,30),h(29,52,30)],[h(122,12,12),h(29,52,30)]])},{id:"bunk_xiushandong",name:"秀山东保税锚地 (25锚位)",enName:"Xiushandong Bunkering (25 Berths)",kind:"bunkering",color:4110474,fillOpacity:.22,center:ne(h(122,15,18),h(30,9,4)),points:Ie([[h(122,13,19),h(30,10,15)],[h(122,17,18),h(30,10,15)],[h(122,17,18),h(30,7,54)],[h(122,13,19),h(30,7,54)]])},{id:"bunk_qushan",name:"衢山临时保税锚地 (4锚位)",enName:"Qushan Temp Bunkering (4 Berths)",kind:"bunkering",color:4110474,fillOpacity:.22,center:ne(h(122,29,0),h(30,27,30)),points:Ie([[h(122,27,36),h(30,28,0)],[h(122,30,24),h(30,28,0)],[h(122,30,24),h(30,27,0)],[h(122,27,36),h(30,27,0)]])},{id:"anch_xzm_south",name:"虾峙门南锚地",enName:"Xiazhimen South Anch.",kind:"anchorage",color:13199544,fillOpacity:.16,center:ne(h(122,21,10),h(29,42,25)),points:Ie([[h(122,19,30),h(29,43,25)],[h(122,23,0),h(29,42,40)],[h(122,23,0),h(29,41,40)],[h(122,19,30),h(29,41,40)]])},{id:"fulimen_corridor",name:"福利门外口禁抛锚区 (29°46.5′–48.0′N)",enName:"Fulimen Outer No-Anchoring Zone",kind:"corridor",color:15114044,fillOpacity:.14,center:ne(h(122,29,0),h(29,47,15)),points:Ie([[h(122,22,30),h(29,48,0)],[h(122,38,0),h(29,48,0)],[h(122,38,0),h(29,46,30)],[h(122,22,30),h(29,46,30)]])},{id:"turning_area",name:"转向区 (29°37′N–29°43′N)",enName:"TURNING AREA (29°37′N–43′N)",kind:"turning",color:4114664,fillOpacity:.2,center:ne(h(122,49,0),h(29,40,0)),points:Ie([[h(122,37,0),h(29,43,0)],[h(123,1,0),h(29,43,0)],[h(123,1,0),h(29,37,0)],[h(122,37,0),h(29,37,0)]])}],tm=[{id:"bunk_pair_tzm",anchorageZh:"条帚门保税锚地 2#锚位",anchorageEn:"Tiaozhoumen Bunkering Berth 2#",pos:ne(h(122,18,25),h(29,38,55)),heading:-Math.PI*.72,receiverType:"bulk"},{id:"bunk_pair_xzm_n",anchorageZh:"虾峙门北保税锚地 2#锚位",anchorageEn:"Xiazhimen North Bunkering Berth 2#",pos:ne(h(122,21,50),h(29,45,50)),heading:-Math.PI*.78,receiverType:"container"},{id:"bunk_pair_mazhi",anchorageZh:"马峙1#保税锚地",anchorageEn:"Mazhi 1# Bunkering Anchorage",pos:ne(h(122,14,40),h(29,54,48)),heading:-Math.PI*.85,receiverType:"container"},{id:"bunk_pair_xiushan",anchorageZh:"秀山东保税锚地",anchorageEn:"Xiushandong Bunkering Anchorage",pos:ne(h(122,15,25),h(30,9,5)),heading:-Math.PI*.75,receiverType:"bulk"},{id:"bunk_pair_qushan",anchorageZh:"衢山临时保税锚地 3#锚位",anchorageEn:"Qushan Temp Bunkering Berth 3#",pos:ne(h(122,29,15),h(30,27,32)),heading:-Math.PI*.75,receiverType:"ulcs"}];function pt(i,e,t,n,s,r,o,a,l=null,c=0){const[u,p]=ne(s,r);return{id:i,name:e,enName:t,category:n,facility:l,x:u,z:p,rot:c,desc:o,enDesc:a}}const nm=[pt("mk_bunk_tzm","条帚门保税锚地 (8锚位)","Tiaozhoumen Bunkering (8)","bunkering",h(122,17,15),h(29,38,45),"32.8km² · 8 个保税燃油加注锚位；吃水<18m 走条帚门口外推荐航线右侧，吃水>18m 走虾峙门深水航槽；大潮汛禁用 1# 锚位。","32.8km² · 8 bonded bunkering berths. Draft <18m use Tiaozhoumen Recommended Route; >18m use Xiazhimen Deep-Water Channel."),pt("mk_bunk_xzm_n","虾峙门北保税锚地 (3锚位)","Xiazhimen N. Bunkering (3)","bunkering",h(122,21,48),h(29,45,30),"14.89km² · 水深 17–24m · 3 个保税加油锚位；进出经福利门航道（29°46.5′–48.0′N 禁止抛锚走廊）往返东/外航路。","14.89km² · 17–24m depth · 3 bonded berths. Enter/exit via Fulimen Fairway (29°46.5′–48.0′N no-anchoring corridor)."),pt("mk_bunk_mazhi","马峙保税锚地 (44+4锚位)","Mazhi Bunkering (44+4)","bunkering",h(122,14,36),h(29,54,45),"沈家门港区核心保税加油锚地（1# 44锚位 + 2# 4锚位，水深 9–41m）；起锚前15分钟报 VHF 14。","Shenjiamen core bunkering anchorage (1# 44 + 2# 4 berths, 9–41m). Report on VHF 14 15 min before weighing anchor."),pt("mk_bunk_xiushan","秀山东保税锚地 (25锚位)","Xiushandong Bunkering (25)","bunkering",h(122,15,18),h(30,9,4),"马岙港区开放水域 27.6km² · 25 个锚位（水深 6–21m）；经马岙口外/灌门/龟山航门进出。","Ma’ao open anchorage 27.6km² · 25 berths (6–21m). Access via Ma’ao/Guanmen/Guishan channels."),pt("mk_bunk_qushan","衢山临时保税锚地 (4锚位)","Qushan Bunkering (4)","bunkering",h(122,29,0),h(30,27,30),"衢山岛东、鼠浪湖北 8.29km² · 水深 21.6–32.1m · 允许 3000DWT+「舟山船型」供油船作业；全程守听 VHF 16 / 12。","East of Qushan / north of Shulanghu · 8.29km² (21.6–32.1m). 3000DWT+ Zhoushan-type tankers permitted; watch VHF 16 / 12."),pt("mk_l1_line","L1 报告线 · VHF 08","L1 Reporting Line · VHF 08","report",h(122,46,53),h(29,40,52),"2026 L1 报告线（VHF 08）：进出桃花岛—虾峙岛（虾峙门深水航道）与条帚门口外海域 6 点连线报告线（29°46′30.6″N/122°19′19.2″E → 122°48′45.0″E → 29°33′45.1″N/122°44′34.4″E → 122°19′42.1″E → 29°37′32.7″N/122°13′58.2″E → 29°41′19.7″N/122°17′23.7″E），标注位于虾峙门进港航线交汇点。","2026 L1 Reporting Line (VHF 08): 6-point outer reporting boundary enclosing Xiazhimen (Taohua–Xiazhi Is. approach) & Tiaozhoumen fairways; badge placed at the Xiazhimen fairway crossing."),pt("mk_l2_line","L2 报告线 · VHF 13","L2 Reporting Line · VHF 13","report",h(121,58,30),h(29,43,35),"2026 L2 报告线（VHF 13）：29°43′15.6″N/121°53′16.2″E、温州峙灯桩与鸦鹊礁灯桩连线（象山港/梅山/双屿门南口）。","2026 L2 Reporting Line (VHF 13): Line joining 29°43′15.6″N/121°53′16.2″E, Wenzhouzhi Light Beacon & Yaquejiao Light Beacon (Meishan / Shuangyumen approach)."),pt("mk_l3_line","L3 报告线 · VHF 06","L3 Reporting Line · VHF 06","report",h(121,44,44),h(29,58,53),"2026 L3 报告线（VHF 06）：甬江口北导流堤灯桩与长跳嘴灯桩连线（镇海甬江口门）。","2026 L3 Reporting Line (VHF 06): Line joining Yongjiang North Training Wall Light Beacon and Changtiaozui Light Beacon (Yongjiang Estuary)."),pt("mk_l4_line","L4 报告线 · VHF 06","L4 Reporting Line · VHF 06","report",h(121,42,30),h(30,6,8),"2026 L4 报告线（VHF 06）：30°05′12.0″N/121°35′54.0″E 与 30°07′03.0″N/121°49′15.0″E 连线（镇海/金塘大桥北口）。","2026 L4 Reporting Line (VHF 06): Line from 30°05′12.0″N/121°35′54.0″E to 30°07′03.0″N/121°49′15.0″E (north of Zhenhai / Jintang Bridge)."),pt("mk_l5","L5 报告线 · VHF 11","L5 Reporting Line · VHF 11","report",h(121,52,38),h(30,8,32),"2026 L5 报告线（VHF 11）：小菜花灯桩（30°07′03.0″N/121°49′15.0″E）与舟山岛西端（30°10′00″N/121°56′00″E）连线（西堠门北口）。","2026 L5 Reporting Line (VHF 11): Line joining Xiaocaihua Light Beacon (30°07′03″N/121°49′15″E) and Zhoushan Island West Tip (30°10′00″N/121°56′00″E)."),pt("mk_z5","Z5 报告线 · VHF 67","Z5 Reporting Line · VHF 67","report",h(122,2,0),h(30,24,56),"2026 Z5 报告线（VHF 67）：30°25′00″N/121°35′27″E 与小黄沙南角（30°24′52.8″N/122°18′19.8″E）连线。","2026 Z5 Reporting Line (VHF 67): Line from 30°25′00″N/121°35′27″E to Xiaohuangsha South Cape (30°24′52.8″N/122°18′19.8″E)."),pt("mk_tzm_route","条帚门深水航道 · -20.1m","Tiaozhoumen Deep-Water (-20.1m)","buoy",h(122,19,10),h(29,41,20),"条帚门口外深水航道（宽390m，底标高-20.1m）及推荐航线：北侧进港、南侧出港，过 122°24.0′E 禁追越。","Tiaozhoumen Outer Deep-Water Channel (390m wide, -20.1m) & Recommended Route: North inbound, south outbound."),pt("mk_turning","转向区 (29°37′–43′N)","TURNING AREA (29°37′–43′N)","zone",h(122,55,0),h(29,40,0),"经东航路/外航路进出虾峙门/条帚门的所有船舶须在 29°37.0′N–29°43.0′N 转向区大角度转向汇入航道！","All East/Outer Route vessels approaching Xiazhimen/Tiaozhoumen must turn at a wide angle inside LAT 29°37.0′N–29°43.0′N Turning Area!"),pt("mk_fulimen","福利门航道 (登步/西峰—朱家尖)","Fulimen Fairway (Dengbu/Xifeng–Zhujiajian)","service",122.362,29.862,"福利门水道/航道：北起沈家门东口，穿行登步岛与朱家尖岛之间，南经西峰岛与朱家尖岛中间（乌沙门）延伸至 29°46.5′N–29°48.0′N 外口禁抛锚走廊，连接虾峙门北保税锚地与东/外航路。","Fulimen Fairway / Waterway: Threads NNW–SSE between Dengbu Island & Zhujiajian Island, then between Xifeng Island & Zhujiajian Island (Wushamen), curving east into the 29°46.5′–48.0′N corridor toward East/Outer Routes."),pt("mk_no_overtake","122°24.0′E 禁止追越线","122°24.0′E No-Overtaking","buoy",h(122,24,0),h(29,43,30),"虾峙门/条帚门进港船舶驶过东经 122°24.0′E 后严禁追越前船！","Inbound vessels MUST NOT overtake after passing 122°24.0′E!"),pt("mk_rt_outer","外航路 (宽3nm)","Outer Route (3nm)","route",h(123,2,0),h(30,15,0),"浙江沿海主要公共航路① 外航路（中线两侧各3海里）：30°44.0′N/123°16.0′E → 30°10.0′N/123°00.0′E → 28°53.0′N/122°35.0′E。大型船舶建议走外航路及海礁以东。","Zhejiang Public Route ① Outer Route (3nm each side): 30°44.0′N/123°16.0′E → 30°10.0′N/123°00.0′E → 28°53.0′N/122°35.0′E. Recommended for large ships east of Haijiao."),pt("mk_rt_outer_br","外航路支线 (1.5nm)","Outer Route Branch (1.5nm)","route",h(123,0,0),h(30,36,0),"浙江沿海主要公共航路② 外航路支线（长江口—外甩礁，两侧各1.5海里）：30°47.0′N/123°00.0′E → 30°10.0′N/123°00.0′E，服务进出长江口与浙北港口船舶。","Zhejiang Public Route ② Outer Route Branch (1.5nm each side): 30°47.0′N/123°00.0′E → 30°10.0′N/123°00.0′E, serving Changjiangkou & Northern Zhejiang ports."),pt("mk_rt_east","东航路 (宽2nm)","East Route (2nm)","route",h(122,37,0),h(30,12,0),"浙江沿海主要公共航路③ 东航路（中线两侧各2海里）：30°51.6′N/122°32.0′E → 30°40.2′N/122°37.9′E → 30°12.0′N/122°36.5′E → 29°39.4′N/122°40.85′E。公共航路内禁抛锚！","Zhejiang Public Route ③ East Route (2nm each side): 30°51.6′N/122°32.0′E → 30°40.2′N/122°37.9′E → 30°12.0′N/122°36.5′E → 29°39.4′N/122°40.85′E. No anchoring!"),pt("mk_rt_east_br","东航路支线 (1nm)","East Route Branch (1nm)","route",h(122,23,0),h(30,38,0),"浙江沿海主要公共航路④ 东航路支线（两侧各1海里）：30°49.0′N/122°19.5′E → 30°38.0′N/122°21.5′E → 30°29.5′N/122°37.3′E。","Zhejiang Public Route ④ East Route Branch (1nm each side): 30°49.0′N/122°19.5′E → 30°38.0′N/122°21.5′E → 30°29.5′N/122°37.3′E."),pt("mk_rt_west","西航路 (宽1nm)","West Route (1nm)","route",h(122,5,0),h(29,36,0),"浙江沿海主要公共航路⑤ 西航路（两侧各1海里）：经洋山—鱼腥脑—西堠门—螺头水道—佛渡—双屿门南下浙江沿海，进入核心港区须遵守宁波舟山港定线制。","Zhejiang Public Route ⑤ West Route (1nm each side): Yangshan → Yuxingnao → Xihoumen → Luotou → Fodu → South Zhejiang coast."),pt("mk_rt_west_br","西航路支线 (金塘大桥)","West Route Branch (Jintang)","route",h(121,47,30),h(30,9,0),"浙江沿海主要公共航路⑥ 西航路支线（鱼腥脑—金塘大桥—土泥门，两侧各0.5海里）：30°21.2′N/121°46.4′E 经金塘大桥主通航孔接入4号警戒区。","Zhejiang Public Route ⑥ West Route Branch (0.5nm each side): Yuxingnao → Jintang Bridge → Tunimen → Precautionary Area 4."),pt("mk_rt_north","舟山北部进港航路 (金山/洋山/马迹山)","Zhoushan N. Approach (Jinshan/Yangshan)","route",h(121,56,0),h(30,32,0),"浙江沿海主要公共航路⑦ 舟山北部进港航路：由马迹山进港航道、洋山港主航道与杭州湾金山航道组成。","Zhejiang Public Route ⑦ Northern Approach of Zhoushan: Majishan Entrance Fairway, Yangshan Main Fairway & Jinshan Fairway."),pt("mk_rt_nc","舟山中北部进港航路 (蛇移门南)","Zhoushan N-Central (Sheyimen S.)","route",h(122,41,0),h(30,21,30),"浙江沿海主要公共航路⑧ 舟山中北部进港航路：蛇移门南航道（30°20.35′N/122°56.5′E）西行经舟山中部港区西航道北段接入鱼腥脑。","Zhejiang Public Route ⑧ North-Central Approach: Sheyimen South Fairway → West Channel (North Section) to Yuxingnao."),pt("mk_rt_central","舟山中部进港航路 (马岙/灌门/龟山)","Zhoushan Central (Ma’ao/Guanmen)","route",h(122,26,0),h(30,5,30),"浙江沿海主要公共航路⑨ 舟山中部进港航路：马岙口外公共段分岔经灌门航道、龟山航门航道、长白水道及西航道南段，服务秀山东保税锚地与中部港区。","Zhejiang Public Route ⑨ Central Approach: Ma’ao Outer Segment → Guanmen / Guishan Hangmen / Changbai Channel → Yuxingnao.")],Xn={pilotBoardingXiazhimen:(()=>{const[i,e]=ne(h(122,22,30),h(29,43,45));return{x:i,z:e,name:"虾峙门引水登轮点 (L1)",enName:"Xiazhimen Pilot Stn (L1)"}})(),pilotBoardingJintang:(()=>{const[i,e]=ne(h(121,51,30),h(30,10,0));return{x:i,z:e,name:"西堠门引水登轮点 (L5)",enName:"Xihoumen Pilot Stn (L5)"}})(),lighthouseMain:(()=>{const[i,e]=ne(122.39,29.875);return{x:i,z:e,name:"东海导航灯塔"}})(),lighthouseXiazhi:(()=>{const[i,e]=ne(122.275,29.748);return{x:i,z:e,name:"虾峙岛Racon灯塔"}})()},im=[{id:"xiazhimen_in",name:"No.0/1/2 TSS · 虾峙门进港 (L1北侧)",enName:"No.0/1/2 TSS · Xiazhimen Inbound (L1)",direction:"in",color:"#c9404b",points:Ie([[h(122,49,30),h(29,41,15)],[h(122,46,54),h(29,41,15)],[h(122,34,54),h(29,41,15)],[h(122,31,22),h(29,41,36)],[h(122,19,50),h(29,44,36)],[h(122,16,0),h(29,47,25)],[h(122,11,45),h(29,51,20)],[h(122,10,30),h(29,54,25)],[h(122,9,0),h(29,55,22)]])},{id:"xiazhimen_out",name:"No.0/1/2 TSS · 虾峙门出港 (L1南侧)",enName:"No.0/1/2 TSS · Xiazhimen Outbound (L1)",direction:"out",color:"#b53445",points:Ie([[h(122,8,40),h(29,54,50)],[h(122,10,0),h(29,54,0)],[h(122,11,15),h(29,51,5)],[h(122,15,40),h(29,47,0)],[h(122,19,30),h(29,44,0)],[h(122,31,10),h(29,41,0)],[h(122,34,54),h(29,40,30)],[h(122,46,54),h(29,40,30)],[h(122,49,30),h(29,40,30)]])},{id:"tiaozhoumen_rec",name:"L2 条帚门推荐航线 & No.13–18 TSS",enName:"L2 Tiaozhoumen Route & No.13–18 TSS",direction:"both",color:"#d48d3b",points:Ie([[h(122,48,0),h(29,36,48)],[h(122,45,30),h(29,36,48)],[h(122,34,54),h(29,36,48)],[h(122,31,4),h(29,41,22)],[h(122,19,6),h(29,41,20)],[h(122,13,2),h(29,43,56)],[h(122,10,42),h(29,45,2)],[h(122,8,0),h(29,48,18)],[h(122,11,30),h(29,51,18)]])},{id:"fodu_no17",name:"No.17 TSS · 佛渡/双屿门航道",enName:"No.17 TSS · Fodu / Shuangyumen",direction:"both",color:"#b8684d",points:Ie([[h(122,8,0),h(29,48,18)],[h(122,3,48),h(29,47,0)],[h(121,59,0),h(29,45,0)]])},{id:"luotou_west",name:"No.3/4/5 TSS · 螺头水道（西行）",enName:"No.3/4/5 TSS · Luotou Channel (W)",direction:"in",color:"#c9404b",points:Ie([[h(122,9,0),h(29,55,36)],[h(122,7,12),h(29,55,42)],[h(122,1,35),h(29,55,42)],[h(122,0,30),h(29,56,36)],[h(121,58,0),h(29,58,36)]])},{id:"luotou_east",name:"No.3/4/5 TSS · 螺头水道（东行）",enName:"No.3/4/5 TSS · Luotou Channel (E)",direction:"out",color:"#b53445",points:Ie([[h(121,57,45),h(29,58,10)],[h(122,0,15),h(29,56,10)],[h(122,1,35),h(29,55,8)],[h(122,7,12),h(29,55,8)],[h(122,9,0),h(29,55,0)]])},{id:"jintang_north",name:"No.9–12 TSS · 金塘西堠门（北行）",enName:"No.9–12 TSS · Xihoumen (N)",direction:"out",color:"#c9404b",points:Ie([[h(121,58,0),h(29,58,36)],[h(121,56,18),h(30,1,30)],[h(121,54,48),h(30,4,24)],[h(121,51,35),h(30,10,0)],[h(121,49,0),h(30,17,0)],[h(121,50,0),h(30,23,30)],[h(121,57,0),h(30,31,0)]])},{id:"jintang_south",name:"No.9–12 TSS · 金塘西堠门（南行）",enName:"No.9–12 TSS · Xihoumen (S)",direction:"in",color:"#b53445",points:Ie([[h(121,55,40),h(30,31,0)],[h(121,48,0),h(30,23,30)],[h(121,47,30),h(30,17,0)],[h(121,50,50),h(30,10,0)],[h(121,54,10),h(30,4,15)],[h(121,55,35),h(30,1,20)],[h(121,57,25),h(29,58,18)]])},{id:"jintang_west_north",name:"No.6–8 TSS · 金塘大桥主航道（北行）",enName:"No.6–8 TSS · Jintang Bridge (N)",direction:"out",color:"#c9404b",points:Ie([[h(121,48,30),h(29,59,48)],[h(121,48,20),h(30,3,30)],[h(121,47,55),h(30,9,24)],[h(121,48,0),h(30,17,0)]])},{id:"jintang_west_south",name:"No.6–8 TSS · 金塘大桥主航道（南行）",enName:"No.6–8 TSS · Jintang Bridge (S)",direction:"in",color:"#b53445",points:Ie([[h(121,46,50),h(30,17,0)],[h(121,46,55),h(30,9,24)],[h(121,47,15),h(30,3,30)],[h(121,47,25),h(29,59,48)]])},{id:"tss_no24",name:"2026 No.24 TSS（东航路十字分道）",enName:"2026 No.24 TSS (East Route Grid)",direction:"both",color:"#d45288",points:Ie([[h(122,38,54),h(29,43,54)],[h(122,38,54),h(29,33,42)]])},{id:"outer_route",name:"外航路 Outer Route（宽3nm · 禁抛锚）",enName:"Outer Route (3nm each side · No Anchoring)",direction:"both",color:"#c84ec8",points:Ie([[h(123,16,0),h(30,44,0)],[h(123,0,0),h(30,10,0)],[h(122,51,15),h(29,40,0)],[h(122,42,45),h(29,14,0)]])},{id:"outer_route_branch",name:"外航路支线 Outer Route Branch（宽1.5nm）",enName:"Outer Route Branch (1.5nm each side)",direction:"both",color:"#c84ec8",points:Ie([[h(123,0,0),h(30,47,0)],[h(123,0,0),h(30,10,0)]])},{id:"east_route",name:"东航路 East Route（宽2nm · 禁抛锚）",enName:"East Route (2nm each side · No Anchoring)",direction:"both",color:"#d44ab8",points:Ie([[h(122,32,0),h(30,51,36)],[h(122,37,54),h(30,40,12)],[h(122,36,30),h(30,12,0)],[h(122,40,51),h(29,39,24)],[h(122,23,45),h(29,14,0)]])},{id:"east_route_branch",name:"东航路支线 East Route Branch（宽1nm）",enName:"East Route Branch (1nm each side)",direction:"both",color:"#d44ab8",points:Ie([[h(122,19,30),h(30,49,0)],[h(122,21,30),h(30,38,0)],[h(122,37,18),h(30,29,30)]])},{id:"west_route",name:"西航路 West Route（宽1nm）",enName:"West Route (1nm each side)",direction:"both",color:"#346be0",points:Ie([[h(122,18,18),h(30,48,30)],[h(122,11,6),h(30,32,48)],[h(121,57,54),h(30,31,12)],[h(121,46,24),h(30,21,12)],[h(121,52,48),h(30,7,0)],[h(121,53,59),h(30,5,6)],[h(121,54,39),h(30,4,12)],[h(121,55,28),h(30,3,22)],[h(121,56,20),h(30,2,17)],[h(121,58,24),h(29,58,18)],[h(122,1,35),h(29,55,22)],[h(122,7,43),h(29,55,22)],[h(122,9,6),h(29,52,48)],[h(122,7,34),h(29,50,38)],[h(122,3,47),h(29,46,55)],[h(122,3,40),h(29,45,49)],[h(122,2,52),h(29,44,4)],[h(122,1,49),h(29,42,36)],[h(122,6,42),h(29,33,54)],[h(122,6,42),h(29,14,0)]])},{id:"west_route_branch",name:"西航路支线（鱼腥脑—金塘大桥—土泥门）",enName:"West Route Branch (Yuxingnao–Jintang Bridge)",direction:"both",color:"#4686eb",points:Ie([[h(121,46,24),h(30,21,12)],[h(121,48,12),h(30,6,0)],[h(121,48,27),h(29,59,42)],[h(121,50,36),h(29,57,54)],[h(121,51,36),h(29,57,24)],[h(121,56,0),h(29,57,42)],[h(121,58,24),h(29,58,18)]])},{id:"north_majishan",name:"舟山北部进港航路 · 马迹山进港航道",enName:"Zhoushan N. Approach · Majishan Entrance Fairway",direction:"both",color:"#2f96c4",points:Ie([[h(123,3,42),h(30,15,42)],[h(122,30,36),h(30,37,12)],[h(122,24,48),h(30,39,43)],[h(122,20,12),h(30,42,0)]])},{id:"north_yangshan_jinshan",name:"舟山北部进港航路 · 洋山港主航道 / 金山航道",enName:"Zhoushan N. Approach · Yangshan & Jinshan Fairway",direction:"both",color:"#2f96c4",points:Ie([[h(122,44,27),h(30,28,13)],[h(122,25,30),h(30,31,36)],[h(122,12,6),h(30,33,28)],[h(122,11,6),h(30,32,48)],[h(121,42,41),h(30,29,22)],[h(121,21,34),h(30,33,42)]])},{id:"nc_sheyimen",name:"舟山中北部进港航路 · 蛇移门南航道 / 西航道北段",enName:"Zhoushan N-Central · Sheyimen South & West Channel (N)",direction:"both",color:"#e08b36",points:Ie([[h(122,56,30),h(30,20,21)],[h(122,41,12),h(30,20,21)],[h(122,36,54),h(30,22,27)],[h(122,18,42),h(30,22,23)],[h(122,1,18),h(30,22,33)],[h(121,52,0),h(30,23,48)],[h(121,46,24),h(30,21,12)]])},{id:"central_guanmen",name:"舟山中部进港航路 · 马岙口外 / 灌门航道 / 西航道南段",enName:"Zhoushan Central · Ma’ao / Guanmen / West Channel (S)",direction:"both",color:"#3bb2c9",points:Ie([[h(122,34,55),h(30,2,5)],[h(122,20,8),h(30,7,16)],[h(122,11,11),h(30,7,13)],[h(122,9,49),h(30,7,16)],[h(122,7,35),h(30,9,27)],[h(122,5,20),h(30,10,4)],[h(122,4,52),h(30,10,36)],[h(122,4,52),h(30,11,16)],[h(122,3,30),h(30,12,24)],[h(121,55,30),h(30,15,48)],[h(121,49,30),h(30,17,0)],[h(121,46,24),h(30,21,12)]])},{id:"central_guishan",name:"舟山中部进港航路 · 龟山航门航道",enName:"Zhoushan Central · Guishan Hangmen Fairway",direction:"both",color:"#3bb2c9",points:Ie([[h(122,20,8),h(30,7,16)],[h(122,17,28),h(30,11,1)],[h(122,15,14),h(30,12,40)],[h(122,14,25),h(30,12,47)],[h(122,11,13),h(30,12,42)],[h(122,9,45),h(30,12,46)],[h(122,5,25),h(30,11,46)],[h(122,4,52),h(30,11,16)]])},{id:"central_changbai",name:"舟山中部进港航路 · 长白水道",enName:"Zhoushan Central · Changbai Channel",direction:"both",color:"#3bb2c9",points:Ie([[h(122,4,52),h(30,10,36)],[h(122,3,45),h(30,9,26)],[h(122,1,37),h(30,9,26)],[h(122,0,11),h(30,10,2)]])},{id:"fulimen_strait",name:"福利门航道（登步岛/西峰岛—朱家尖岛）",enName:"Fulimen Fairway (Dengbu/Xifeng–Zhujiajian)",direction:"both",color:"#f0a63a",points:Ie([[122.332,29.904],[122.352,29.885],[122.356,29.875],[122.354,29.865],[122.364,29.855],[122.372,29.845],[122.376,29.838],[122.384,29.826],[122.39,29.805],[122.395,29.7875],[122.642,29.7875],[122.9,29.7875]])},{id:"fulimen_xzm_branch",name:"福利门外口支线（接虾峙门北保税锚地）",enName:"Fulimen Branch to Xiazhimen N. Bunkering",direction:"both",color:"#e69f3c",points:Ie([[122.395,29.7875],[122.372,29.782],[h(122,21,50),h(29,46,30)]])}],sm=[{id:"line_l1",name:"L1报告线 (VHF 08)",color:15222904,points:Ie([[h(122,19,19.2),h(29,46,30.6)],[h(122,48,45),h(29,46,36.4)],[h(122,46,53.1),h(29,40,52)],[h(122,44,34.4),h(29,33,45.1)],[h(122,19,42.1),h(29,33,39.9)],[h(122,13,58.2),h(29,37,32.7)],[h(122,17,23.7),h(29,41,19.7)]])},{id:"line_l2",name:"L2报告线 (VHF 13)",color:15222904,points:Ie([[h(121,53,16.2),h(29,43,15.6)],[h(122,1,20),h(29,43,22)],[h(122,3,45),h(29,45,18)]])},{id:"line_l3",name:"L3报告线 (VHF 06)",color:15222904,points:Ie([[h(121,44,18),h(29,59,26)],[h(121,45,10),h(29,58,20)]])},{id:"line_l4",name:"L4报告线 (VHF 06)",color:15222904,points:Ie([[h(121,35,54),h(30,5,12)],[h(121,49,15),h(30,7,3)]])},{id:"line_l5",name:"L5报告线 (VHF 11)",color:15222904,points:Ie([[h(121,49,15),h(30,7,3)],[h(121,56,0),h(30,10,0)]])},{id:"line_z5",name:"Z5报告线 (VHF 67)",color:12744936,points:Ie([[h(121,35,27),h(30,25,0)],[h(122,18,19.8),h(30,24,52.8)]])},{id:"line_no_overtake",color:3903210,points:Ie([[h(122,24,0),h(29,46,30)],[h(122,24,0),h(29,41,0)]])}],f2=[(()=>{const[i,e]=ne(h(122,11,30),h(29,51,18));return{id:"zone_1",name:"1号警戒区",enName:"Precautionary Area 1",x:i,z:e,radius:6.5}})(),(()=>{const[i,e]=ne(h(122,9,0),h(29,55,6));return{id:"zone_2",name:"2号警戒区",enName:"Precautionary Area 2",x:i,z:e,radius:7.2}})(),(()=>{const[i,e]=ne(h(122,0,30),h(29,56,24));return{id:"zone_3",name:"3号警戒区",enName:"Precautionary Area 3",x:i,z:e,radius:5.5}})(),(()=>{const[i,e]=ne(h(121,58,0),h(29,58,24));return{id:"zone_4",name:"4号警戒区",enName:"Precautionary Area 4",x:i,z:e,radius:6.8}})(),(()=>{const[i,e]=ne(h(121,48,24),h(29,59,48));return{id:"zone_5",name:"5号警戒区",enName:"Precautionary Area 5",x:i,z:e,radius:6.2}})(),(()=>{const[i,e]=ne(h(122,3,48),h(29,47,0));return{id:"zone_6",name:"6号警戒区",enName:"Precautionary Area 6",x:i,z:e,radius:5.5}})(),(()=>{const[i,e]=ne(h(122,8,0),h(29,48,18));return{id:"zone_7",name:"7号警戒区",enName:"Precautionary Area 7",x:i,z:e,radius:5.8}})(),(()=>{const[i,e]=ne(h(121,48,0),h(30,17,0));return{id:"zone_8",name:"8号警戒区 (鱼腥脑)",enName:"Precautionary Area 8",x:i,z:e,radius:6.5}})(),(()=>{const[i,e]=ne(h(121,49,45),h(30,23,45));return{id:"zone_9",name:"9号警戒区",enName:"Precautionary Area 9",x:i,z:e,radius:6.2}})()],rm=[{id:"amb_turning_l1_to_xihoumen",name:"转向区→L1虾峙门→螺头→西堠门",waypoints:Ie([[h(122,41,0),h(29,32,0)],[h(122,41,30),h(29,40,30)],[h(122,31,22),h(29,41,36)],[h(122,19,50),h(29,44,36)],[h(122,16,0),h(29,47,25)],[h(122,11,45),h(29,51,20)],[h(122,10,30),h(29,54,25)],[h(122,9,0),h(29,55,36)],[h(122,1,35),h(29,55,42)],[h(121,58,0),h(29,58,36)],[h(121,54,48),h(30,4,24)],[h(121,51,35),h(30,10,0)],[h(121,49,0),h(30,20,0)]])},{id:"amb_xihoumen_to_l1_turning",name:"西堠门→螺头→L1虾峙门→转向区",waypoints:Ie([[h(121,48,0),h(30,22,0)],[h(121,50,50),h(30,10,0)],[h(121,54,10),h(30,4,15)],[h(121,57,25),h(29,58,18)],[h(122,1,35),h(29,55,8)],[h(122,9,0),h(29,55,0)],[h(122,11,15),h(29,51,5)],[h(122,15,40),h(29,47,0)],[h(122,19,30),h(29,44,0)],[h(122,31,10),h(29,41,0)],[h(122,46,0),h(29,40,20)],[h(122,52,0),h(29,36,0)]])},{id:"amb_turning_l2_to_jintang",name:"转向区→L2条帚门→螺头→金塘大桥",waypoints:Ie([[h(122,47,0),h(29,39,0)],[h(122,31,4),h(29,41,28)],[h(122,19,6),h(29,41,26)],[h(122,13,2),h(29,43,56)],[h(122,8,0),h(29,48,18)],[h(122,11,30),h(29,51,18)],[h(122,9,0),h(29,55,36)],[h(122,1,35),h(29,55,42)],[h(121,54,0),h(29,58,30)],[h(121,48,30),h(29,59,48)],[h(121,48,20),h(30,3,30)],[h(121,47,55),h(30,15,0)]])},{id:"amb_east_route_sb",name:"东航路南下干线",waypoints:Ie([[h(122,35,0),h(30,45,0)],[h(122,37,54),h(30,40,12)],[h(122,36,30),h(30,12,0)],[h(122,40,51),h(29,39,24)],[h(122,28,30),h(29,20,0)]])},{id:"amb_outer_route_nb",name:"外航路北上干线",waypoints:Ie([[h(122,45,0),h(29,20,0)],[h(122,52,0),h(29,40,0)],[h(123,0,0),h(30,10,0)],[h(123,13,0),h(30,38,0)]])},{id:"amb_fulimen_bunker",name:"福利门航道保税供油船航线（登步/西峰—朱家尖）",waypoints:Ie([[122.332,29.904],[122.356,29.875],[122.354,29.865],[122.376,29.838],[122.388,29.812],[122.395,29.7875],[122.58,29.7875],[122.66,29.7875]])},{id:"amb_yangshan_jinshan",name:"舟山北部进港航路（洋山-金山航道）",waypoints:Ie([[h(122,44,27),h(30,28,13)],[h(122,25,30),h(30,31,36)],[h(122,11,6),h(30,32,48)],[h(121,42,41),h(30,29,22)]])},{id:"amb_west_route_sb",name:"西航路南北干线",waypoints:Ie([[h(122,18,18),h(30,48,30)],[h(122,11,6),h(30,32,48)],[h(121,57,54),h(30,31,12)],[h(121,46,24),h(30,21,12)],[h(121,54,39),h(30,4,12)],[h(121,58,24),h(29,58,18)],[h(122,1,35),h(29,55,22)],[h(122,7,43),h(29,55,22)],[h(122,3,47),h(29,46,55)],[h(122,6,42),h(29,33,54)],[h(122,6,42),h(29,18,0)]])},{id:"amb_sheyimen_nc",name:"舟山中北部进港航路（蛇移门南航道）",waypoints:Ie([[h(122,56,30),h(30,20,21)],[h(122,36,54),h(30,22,27)],[h(122,18,42),h(30,22,23)],[h(122,1,18),h(30,22,33)],[h(121,46,24),h(30,21,12)]])},{id:"amb_central_guanmen",name:"舟山中部进港航路（马岙—灌门）",waypoints:Ie([[h(122,34,55),h(30,2,5)],[h(122,20,8),h(30,7,16)],[h(122,9,49),h(30,7,16)],[h(122,4,52),h(30,11,16)],[h(121,55,30),h(30,15,48)],[h(121,46,24),h(30,21,12)]])}];function pa(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const o=t[s][0],a=t[s][1],l=t[r][0],c=t[r][1];a>e!=c>e&&i<(l-o)*(e-a)/(c-a+1e-9)+o&&(n=!n)}return n}function om(i,e,t){let n=1/0;for(let r=0,o=t.length-1;r<t.length;o=r++){const a=t[o][0],l=t[o][1],c=t[r][0],u=t[r][1],p=c-a,m=u-l,f=i-a,_=e-l,x=p*p+m*m+1e-9,g=Math.max(0,Math.min(1,(f*p+_*m)/x)),d=a+p*g,T=l+m*g,S=i-d,v=e-T,L=S*S+v*v;L<n&&(n=L)}const s=Math.sqrt(n);return pa(i,e,t)?-s:s}function am(i,e){let t=24;for(const n of Oa){const s=n.bbox;if(s){const o=i<s.minX?s.minX-i:i>s.maxX?i-s.maxX:0,a=e<s.minZ?s.minZ-e:e>s.maxZ?e-s.maxZ:0;if(o*o+a*a>=t*t)continue}const r=om(i,e,n.points);r<t&&(t=r)}return t}function lm(i,e){let t=1/0;for(const n of u2){const[s,r]=n.start,[o,a]=n.end,l=o-s,c=a-r,u=i-s,p=e-r,m=l*l+c*c+1e-9,f=Math.max(0,Math.min(1,(u*l+p*c)/m)),_=s+l*f,x=r+c*f,g=Math.hypot(i-_,e-x);g<t&&(t=g)}return t}function dn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function fn(i,e=1,t=1,n=!0){const s=new lu(i);return s.wrapS=fs,s.wrapT=fs,s.repeat.set(e,t),n&&(s.colorSpace=Ht),s.anisotropy=4,s.needsUpdate=!0,s}function cm(){const i={};{const e=dn(256,256),t=e.getContext("2d");t.fillStyle="#9b9e99",t.fillRect(0,0,256,256);for(let n=0;n<1600;n++){const s=Math.random()*256,r=Math.random()*256,o=95+Math.floor(Math.random()*40);t.fillStyle=`rgba(${o},${o},${o-4},0.28)`,t.fillRect(s,r,2,2)}t.strokeStyle="rgba(42,46,48,0.45)",t.lineWidth=2;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();t.strokeStyle="rgba(218, 185, 114, 0.55)",t.lineWidth=3,t.setLineDash([12,10]),t.beginPath(),t.moveTo(0,32),t.lineTo(256,32),t.stroke(),t.beginPath(),t.moveTo(0,224),t.lineTo(256,224),t.stroke(),i.quayApron=fn(e,4,2)}{const e=dn(256,128),t=e.getContext("2d");t.fillStyle="#6c6d68",t.fillRect(0,0,256,128);for(let s=0;s<8;s++){const r=s*16,o=s%2*20;for(let a=-20;a<276;a+=40){const l=92+Math.floor(Math.random()*26);t.fillStyle=`rgb(${l},${l-2},${l-6})`,t.fillRect(a+o+1,r+1,38,14)}}t.fillStyle="#c8a355",t.fillRect(0,0,256,10),t.fillStyle="#2c2f33";for(let s=0;s<256;s+=24)t.fillRect(s,0,10,10);const n=t.createLinearGradient(0,74,0,128);n.addColorStop(0,"rgba(34,54,48,0)"),n.addColorStop(.55,"rgba(34,58,48,0.55)"),n.addColorStop(1,"rgba(22,36,34,0.85)"),t.fillStyle=n,t.fillRect(0,74,256,54),i.seawall=fn(e,8,1)}{const e=dn(128,64),t=e.getContext("2d");t.fillStyle="#d8d8d6",t.fillRect(0,0,128,64);for(let n=2;n<126;n+=6)t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(n,4,2,56),t.fillStyle="rgba(255,255,255,0.20)",t.fillRect(n+2,4,1,56);t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(0,0,128,4),t.fillRect(0,60,128,4),t.fillStyle="rgba(255,255,255,0.72)",t.fillRect(92,12,24,6),t.fillRect(98,22,18,3),i.container=fn(e,1,1)}{const e=dn(256,128),t=e.getContext("2d");t.fillStyle="#c4ccd4",t.fillRect(0,0,256,86),t.strokeStyle="rgba(20,28,36,0.18)",t.lineWidth=1;for(let n=16;n<86;n+=18)t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();t.fillStyle="#ebe6d8",t.fillRect(0,84,256,5),t.fillStyle="#8b322c",t.fillRect(0,89,256,39);for(let n=0;n<36;n++){const s=Math.random()*256;t.fillStyle="rgba(255,245,230,0.08)",t.fillRect(s,20,2,62)}t.fillStyle="rgba(245,240,228,0.8)";for(let n=44;n<82;n+=10)t.fillRect(28,n,7,2),t.fillRect(222,n,7,2);i.shipHull=fn(e,1,1)}{const e=dn(256,256),t=e.getContext("2d");t.fillStyle="#cfc5b4",t.fillRect(0,0,256,256);for(let n=0;n<600;n++)t.fillStyle=`rgba(90,82,70,${Math.random()*.08})`,t.fillRect(Math.random()*256,Math.random()*256,4,4);t.fillStyle="#a89f8f";for(let n=0;n<256;n+=64)t.fillRect(0,n,256,5);for(let n=0;n<4;n++)for(let s=0;s<4;s++){const r=14+s*60,o=14+n*64,a=Math.random()>.22;if(t.fillStyle="#3a342e",t.fillRect(r-2,o-2,38,42),a){const l=t.createLinearGradient(r,o,r,o+38);l.addColorStop(0,"#ffe3a3"),l.addColorStop(1,"#e89d4c"),t.fillStyle=l}else t.fillStyle="#2d3c49";t.fillRect(r,o,34,38),t.fillStyle="#3c3630",t.fillRect(r+16,o,2,38),t.fillRect(r,o+18,34,2)}i.buildingFacade=fn(e,1,1)}{const e=dn(256,256),t=e.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,256);for(let n=0;n<4;n++)for(let s=0;s<4;s++){const r=14+s*60,o=14+n*64;t.fillStyle="#f5be6e",t.fillRect(r+2,o+2,30,34)}i.buildingEmissive=fn(e,1,1)}{const e=dn(256,256),t=e.getContext("2d");t.fillStyle="#6c8a5a",t.fillRect(0,0,256,256);for(let n=0;n<1800;n++){const s=Math.random()*256,r=Math.random()*256,o=2+Math.random()*7,a=Math.random();a<.45?t.fillStyle="rgba(84,116,68,0.34)":a<.8?t.fillStyle="rgba(132,150,94,0.28)":t.fillStyle="rgba(162,152,120,0.24)",t.beginPath(),t.arc(s,r,o,0,Math.PI*2),t.fill()}i.islandGrass=fn(e,8,8)}{const e=dn(128,256),t=e.getContext("2d"),n=6,s=256/n;for(let r=0;r<n;r++)t.fillStyle=r%2===0?"#a9382e":"#e6decb",t.fillRect(0,r*s,128,s);t.strokeStyle="rgba(40,32,26,0.16)";for(let r=0;r<256;r+=10)t.beginPath(),t.moveTo(0,r),t.lineTo(128,r),t.stroke();i.lighthouse=fn(e,1,1)}{const e=dn(128,128),t=e.getContext("2d"),n=t.createRadialGradient(64,64,6,64,64,60);n.addColorStop(0,"rgba(8, 14, 20, 0.58)"),n.addColorStop(.55,"rgba(8, 14, 20, 0.28)"),n.addColorStop(1,"rgba(8, 14, 20, 0.0)"),t.fillStyle=n,t.fillRect(0,0,128,128),i.contactShadow=fn(e,1,1,!1)}{const e=dn(128,128),t=e.getContext("2d"),n=t.createRadialGradient(64,64,4,64,64,58);n.addColorStop(0,"rgba(235, 245, 246, 0.72)"),n.addColorStop(.5,"rgba(195, 222, 226, 0.35)"),n.addColorStop(1,"rgba(195, 222, 226, 0.0)"),t.fillStyle=n,t.fillRect(0,0,128,128),i.wakeFoam=fn(e,1,1)}{const e=dn(128,64),t=e.getContext("2d");for(let n=0;n<128;n+=16)t.fillStyle=n/16%2===0?"#a83c32":"#ece4d2",t.fillRect(n,0,16,64);i.awning=fn(e,1,1)}return i}function hm(i=256){const e=new Uint8Array(i*i*4),{minX:t,maxX:n,minZ:s,maxZ:r}=ri,o=n-t,a=r-s;for(let c=0;c<i;c++){const u=c/(i-1),p=s+u*a;for(let m=0;m<i;m++){const f=m/(i-1),_=t+f*o,x=am(_,p),g=Math.max(0,Math.min(1,x/16)),d=x>-.3&&x<2.5?Math.max(0,1-Math.abs(x-.5)/2):0,T=lm(_,p),S=Math.max(0,Math.min(1,T/4.2)),v=(c*i+m)*4;e[v]=Math.round(g*255),e[v+1]=Math.round(d*255),e[v+2]=Math.round(S*255),e[v+3]=255}}const l=new ru(e,i,i,on);return l.magFilter=rn,l.minFilter=rn,l.wrapS=Nn,l.wrapT=Nn,l.needsUpdate=!0,l}function um(){const i=hm(192),e={uTime:{value:0},uBathyTex:{value:i},uWorldMin:{value:new te(ri.minX,ri.minZ)},uWorldSize:{value:new te(ri.maxX-ri.minX,ri.maxZ-ri.minZ)},uDeepColor:{value:new Oe("#206282")},uShallowColor:{value:new Oe("#4db6ad")},uSeabedColor:{value:new Oe("#a89e7c")},uSpecColor:{value:new Oe("#d4ecf5")},uSkyHorizon:{value:new Oe("#b6d4e3")},uSunColor:{value:new Oe("#fff2d4")},uSunDir:{value:new P(.52,.55,.64).normalize()},uFogColor:{value:new Oe("#a8c9db")},uFogDensity:{value:85e-5},uOpacity:{value:.94},uWarmReflectStrength:{value:.28},uPortLights:{value:[new P(-14,4,22.5),new P(3,4,22.5),new P(20,4,22.5),new P(37,4,22.5),new P(94,12,64.6),new P(10,5,11)]}},t=`
    uniform float uTime;
    varying vec3 vWorldPos;
    varying vec2 vUv;

    void main() {
      vUv = uv;
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      float swell = sin(worldPos.x * 0.08 + uTime * 0.9) * 0.075
                  + cos(worldPos.z * 0.11 - uTime * 0.72) * 0.065;
      worldPos.y += swell;
      vWorldPos = worldPos.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `,n=`
    uniform float uTime;
    uniform sampler2D uBathyTex;
    uniform vec2 uWorldMin;
    uniform vec2 uWorldSize;
    uniform vec3 uDeepColor;
    uniform vec3 uShallowColor;
    uniform vec3 uSeabedColor;
    uniform vec3 uSpecColor;
    uniform vec3 uSkyHorizon;
    uniform vec3 uSunColor;
    uniform vec3 uSunDir;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uOpacity;
    uniform float uWarmReflectStrength;
    uniform vec3 uPortLights[6];

    varying vec3 vWorldPos;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 3; i++) {
        v += a * noise(p);
        p = p * 2.07 + vec2(17.1, 9.2);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 bathyUv = clamp((vWorldPos.xz - uWorldMin) / uWorldSize, 0.0, 1.0);
      vec4 bathy = texture2D(uBathyTex, bathyUv);
      float vDepth = bathy.r;
      float vFoam = bathy.g;
      float vBridgeShade = bathy.b; // 0 = directly under bridge arch, 1 = open sky

      // Animated normal from multi-octave sea ripples
      vec2 p1 = vWorldPos.xz * 0.23 + vec2(uTime * 0.26, uTime * 0.15);
      vec2 p2 = vWorldPos.xz * 0.46 - vec2(uTime * 0.20, -uTime * 0.28);
      float h1 = fbm(p1);
      float h2 = fbm(p2);
      float eps = 0.18;
      float hx = fbm(p1 + vec2(eps, 0.0)) + fbm(p2 + vec2(eps, 0.0)) * 0.6;
      float hz = fbm(p1 + vec2(0.0, eps)) + fbm(p2 + vec2(0.0, eps)) * 0.6;
      float h0 = h1 + h2 * 0.6;
      vec3 N = normalize(vec3((h0 - hx) * 1.15, 1.0, (h0 - hz) * 1.15));
      vec3 V = normalize(cameraPosition - vWorldPos);

      // === FiniYang Core Beer-Lambert Depth Absorption + Bridge Occlusion + Shallow Pebble Blend ===
      float depthNorm = clamp(1.0 - exp(-vDepth * 2.55), 0.0, 1.0);
      vec3 col = mix(uShallowColor, uDeepColor, depthNorm * 0.88);
      float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
      col = mix(col, uSpecColor * 0.72, fresnel * 0.24 * vBridgeShade);
      col *= mix(0.28, 1.0, vBridgeShade);
      float shallowAlpha = smoothstep(0.0, 0.18, vDepth);
      float pebble = fbm(vWorldPos.xz * 1.05);
      vec3 seabedCol = uSeabedColor * (0.76 + 0.45 * pebble);
      col = mix(seabedCol, col, mix(0.36, uOpacity, shallowAlpha));

      // Horizon sky reflection & warm moon/sun specular glint
      col = mix(col, uSkyHorizon * 0.86, clamp(fresnel * 0.52 * vBridgeShade, 0.0, 0.6));
      vec3 H = normalize(uSunDir + V);
      float spec = pow(max(dot(N, H), 0.0), 86.0);
      col += uSunColor * spec * 0.62 * vBridgeShade;

      // Shimmering warm golden reflections from port floodlights, ship lamps & lighthouse
      vec3 warmLightCol = vec3(1.0, 0.76, 0.42);
      for (int i = 0; i < 6; i++) {
        vec2 dVec = vWorldPos.xz - uPortLights[i].xz;
        float dist = length(dVec);
        float atten = 1.0 / (1.0 + dist * dist * 0.0085);
        float shimmer = pow(max(0.0, 0.62 + 0.56 * sin(dist * 1.15 - uTime * 2.3 + h1 * 7.2)), 2.5);
        col += warmLightCol * atten * shimmer * uWarmReflectStrength * (0.65 + 0.35 * fresnel);
      }

      // Animated shoreline surf foam hugging islands and seawalls
      float shoreWave = sin(vDepth * 26.0 - uTime * 2.1 + h1 * 4.4);
      float foam = vFoam * smoothstep(0.16, 0.84, shoreWave * 0.5 + 0.52 + (1.0 - vDepth * 5.5) * 0.35);
      foam = clamp(foam * (0.65 + 0.35 * h2), 0.0, 0.85);
      vec3 foamColor = mix(vec3(0.78, 0.87, 0.88), uSunColor * 0.94, 0.24);
      col = mix(col, foamColor, foam * 0.65);

      // Distance cool sea mist matching scene fog
      float camDist = length(cameraPosition - vWorldPos);
      float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
      col = mix(col, uFogColor, clamp(fogFactor, 0.0, 0.92));

      gl_FragColor = vec4(col, 1.0);
    }
  `,s=new On(1680,1520,168,168);s.rotateX(-Math.PI/2);const r=new vn({uniforms:e,vertexShader:t,fragmentShader:n,side:Un}),o=new Q(s,r);return o.position.set(70,0,-30),o.name="ocean",{mesh:o,uniforms:e}}const gn={containerColors:[10435377,2902630,12618302,3826507,13880248,5662838,9130806],roofColors:[9387569,3493219,7031867,4938840],hullColors:[2043195,2504775,3222060,1848636,3680292]};function p2(i,e,t=e,n=.55){const s=new On(e*2,t*2);s.rotateX(-Math.PI/2);const r=new tt({map:i.contactShadow,transparent:!0,opacity:n,depthWrite:!1}),o=new Q(s,r);return o.position.y=.04,o}function dm(i){const e=new xt;e.name="archipelago";const t=new Ce({color:9341823,roughness:.88,metalness:.04}),n=new Ce({map:i.islandGrass,roughness:.84,metalness:.02}),s=new Ce({color:6047284,roughness:.9}),r=[new Ce({color:4746822,roughness:.82}),new Ce({color:5997138,roughness:.82}),new Ce({color:4021826,roughness:.85})];function o(l=1){const c=new xt,u=new Q(new Ct(.11*l,.17*l,.9*l,5),s);u.position.y=.45*l,u.castShadow=!0,c.add(u);const p=r[Math.floor(Math.random()*r.length)];for(let m=0;m<3;m++){const f=(.85-m*.22)*l,_=(.95-m*.14)*l,x=new Q(new jt(f,_,7),p);x.position.y=(1.05+m*.56)*l,x.rotation.y=m*.7,x.castShadow=!0,x.receiveShadow=!0,c.add(x)}return c}function a(l,c,u){let p=l.baseHeight;if(l.id==="zhoushan"&&c>-34&&c<28&&u>1&&u<24)return 1.6;for(const[m,f,_,x]of l.hillCenters){const g=Math.hypot(c-m,u-f);if(g<_){const d=Math.cos(g/_*Math.PI*.5);p+=x*d*d}}return p}for(const l of Oa){const c=new bs;l.points.forEach(([R,C],I)=>{I===0?c.moveTo(R,-C):c.lineTo(R,-C)}),c.closePath();const u=l.area<18?.12:l.area<80?.25:.45,p=l.area<18?.18:.35,m=new vs(c,{depth:l.baseHeight+1.4,bevelEnabled:!0,bevelThickness:p,bevelSize:u,bevelSegments:l.area<40?1:2});m.rotateX(-Math.PI/2);const f=new Q(m,t);f.position.y=-1.4,f.receiveShadow=!0,f.castShadow=l.area>=25,e.add(f);const _=new vs(c,{depth:.22,bevelEnabled:!1});_.rotateX(-Math.PI/2);const x=new Q(_,n);x.position.y=l.baseHeight+.24,x.receiveShadow=!0,e.add(x);for(const[R,C,I,b]of l.hillCenters){const M=b>5.5?3:2;for(let N=0;N<M;N++){const z=1-N*.3,B=new Ct(I*z*.42,I*z*.78,b*.42,9),V=new Q(B,N===0?n:r[1]);V.position.set(R+(N%2===0?.6:-.8),l.baseHeight+.3+N*b*.27,C+N*.5),V.scale.set(1,1,.85+N*.08),V.rotation.y=N*.9,V.castShadow=!0,V.receiveShadow=!0,e.add(V)}}let g=1/0,d=-1/0,T=1/0,S=-1/0;for(const[R,C]of l.points)R<g&&(g=R),R>d&&(d=R),C<T&&(T=C),C>S&&(S=C);let v=0,L=0;for(;v<l.treeCount&&L<l.treeCount*6;){L++;const R=g+Math.random()*(d-g),C=T+Math.random()*(S-T);if(!pa(R,C,l.points)||l.id==="zhoushan"&&R>-34&&R<28&&C>0&&C<25)continue;const I=a(l,R,C),b=o(.95+Math.random()*.8);b.position.set(R,I+.25,C),e.add(b),v++}for(const R of l.townClusters)for(let C=0;C<R.count;C++){const I=R.x+(Math.random()-.5)*R.spread*1.8,b=R.z+(Math.random()-.5)*R.spread*1.4;if(!pa(I,b,l.points)||l.id==="zhoushan"&&I>-34&&I<28&&b>0&&b<24)continue;const M=fm(i,.9+Math.random()*.65);M.position.set(I,l.baseHeight+.45,b),M.rotation.y=Math.random()*Math.PI*2,e.add(M)}}return e}function fm(i,e=1){const t=new xt,n=(1.3+Math.random()*.9)*e,s=(1.1+Math.random()*.9)*e,r=(1.1+Math.random()*.7)*e,o=new Ce({map:i.buildingFacade,emissive:new Oe(16758876),emissiveMap:i.buildingEmissive,emissiveIntensity:.75,roughness:.8}),a=new Q(new Ue(n,s,r),o);a.position.y=s*.5,a.castShadow=!0,a.receiveShadow=!0,t.add(a);const l=gn.roofColors[Math.floor(Math.random()*gn.roofColors.length)],c=new Ce({color:l,roughness:.82}),u=new Q(new jt(Math.max(n,r)*.78,s*.55,4),c);return u.position.y=s+s*.25,u.rotation.y=Math.PI/4,u.castShadow=!0,t.add(u),t}function pm(){const i=new xt;i.name="bridges";const e=[],t=new Ce({color:13156530,roughness:.78}),n=new Ce({color:3883336,roughness:.88}),s=new tt({color:10134700,transparent:!0,opacity:.7}),r=new tt({color:7198363}),o=new tt({color:16769692});for(const a of u2){const l=new xt,c=a.end[0]-a.start[0],u=a.end[1]-a.start[1],p=Math.hypot(c,u),m=Math.atan2(c,u);l.position.set((a.start[0]+a.end[0])*.5,0,(a.start[1]+a.end[1])*.5),l.rotation.y=m;const f=12;for(let g=0;g<f;g++){const d=g/f-.5,T=(g+1)/f-.5,S=(d+T)*.5,v=2+Math.cos(S*Math.PI)*(a.deckHeight-2),L=new Q(new Ue(a.width,.55,p/f+.15),n);L.position.set(0,v,S*p),L.castShadow=!0,L.receiveShadow=!0,l.add(L)}const _=new Q(new Vt(.24,6,6),r);_.position.set(0,a.deckHeight-.5,0),l.add(_);for(const g of a.pylonRatios){const d=(g-.5)*p,T=a.deckHeight+7.5,S=new Q(new Ue(.55,T,.65),t);S.position.set(-a.width*.55,T*.5-1,d),S.castShadow=!0,l.add(S);const v=S.clone();v.position.x=a.width*.55,l.add(v);const L=new Q(new Ue(a.width*1.4,.55,.6),t);if(L.position.set(0,T-2,d),l.add(L),a.pylonRatios.length>=2)for(let R=-3;R<=3;R++){if(R===0)continue;const C=d+R*2.1,I=2+Math.cos(C/p*Math.PI)*(a.deckHeight-2),b=new P(0,T-1.6,d),M=new P(0,I+.2,C),N=b.distanceTo(M),z=new Q(new Ct(.035,.035,N,4),s);z.position.copy(b).add(M).multiplyScalar(.5),z.quaternion.setFromUnitVectors(new P(0,1,0),M.clone().sub(b).normalize()),l.add(z)}}const x=a.pylonRatios.length>=2?4:2;for(let g=0;g<x;g++){const d=new Q(new Ue(.35,.26,.68),o);l.add(d),e.push({mesh:d,len:p,deckHeight:a.deckHeight,dir:g%2===0?1:-1,laneX:g%2===0?.52:-.52,t:Math.random(),speed:.08+Math.random()*.04})}i.add(l)}return{group:i,bridgeCars:e}}function mm(i){const e=new xt,t=[],n=[{pos:Xn.lighthouseMain,scale:1.25},{pos:Xn.lighthouseXiazhi,scale:.92}],s=new Ce({color:4554101,roughness:.45,metalness:.48}),r=new Ce({color:3813928,roughness:.5,metalness:.6}),o=new tt({color:16770723});for(const a of n){const l=new xt;l.position.set(a.pos.x,1.65,a.pos.z);const c=new Q(new Ct(1.85,2.25,1.4,10),new Ce({color:7367780,roughness:.88}));c.position.y=.7,c.castShadow=!0,l.add(c);const u=new Q(new Ct(1.05,1.55,7.8,14),new Ce({map:i.lighthouse,roughness:.72}));u.position.y=5.2,u.castShadow=!0,l.add(u);const p=new Q(new Ct(1.45,1.25,.35,12),r);p.position.y=9.2,l.add(p);const m=new Q(new Ct(.92,.92,1.35,12),o);m.position.y=10,l.add(m);const f=new Q(new Vt(.98,12,8,0,Math.PI*2,0,Math.PI*.55),s);f.position.y=10.62,l.add(f);const _=new Q(new jt(.12,.85,6),new Ce({color:12753752,metalness:.7,roughness:.3}));_.position.y=11.7,l.add(_);const x=new xt;x.position.y=10;const g=new jt(4.2,30,18,1,!0);g.translate(0,-15,0),g.rotateX(Math.PI/2);const d=new tt({color:16764787,transparent:!0,opacity:.1,side:It,depthWrite:!1,blending:vo}),T=new Q(g,d);T.rotation.x=.08,x.add(T);const S=new Xu(16763764,3.6,30,1.3);x.add(S),l.add(x),l.scale.setScalar(a.scale),e.add(l),t.push({pivot:x,mat:d,light:S,speed:a.scale>1?.42:-.56})}return{group:e,beams:t}}function gm(){const i=new xt;i.name="tssOverlay";const e=[];for(const t of im){const n=t.points.map(([p,m])=>new P(p,.28,m)),s=new Ca(n),r=s.getPoints(72),o=new wt().setFromPoints(r),a=new Ks({color:new Oe(t.color),dashSize:2.8,gapSize:1.5,transparent:!0,opacity:.85}),l=new Ys(o,a);l.computeLineDistances(),i.add(l);const c=Math.max(2,Math.floor(s.getLength()/30)),u=new tt({color:new Oe(t.color),transparent:!0,opacity:.82,side:It,depthWrite:!1});for(let p=1;p<=c;p++){const m=p/(c+1),f=s.getPointAt(m),_=s.getTangentAt(m),x=new Q(new jt(1.15,2.8,3),u);x.rotation.x=Math.PI/2,x.position.set(f.x,.3,f.z),x.rotation.z=-Math.atan2(_.x,_.z),x.scale.set(1,1,.1),i.add(x)}if(t.id==="xiazhimen_in"||t.id==="luotou_west"||t.id==="jintang_north")for(let m=1;m<=5;m++){const f=m/6,_=s.getPointAt(f),x=s.getTangentAt(f),g=new P(-x.z,0,x.x).normalize(),d=m%2===0?1:-1,T=_.x+g.x*d*4.2,S=_.z+g.z*d*4.2,v=d>0,L=_m(v);L.group.position.set(T,.08,S),i.add(L.group),e.push({...L,phase:Math.random()*Math.PI*2})}}for(const t of f2){const n=new Ss(t.radius-.35,t.radius,36);n.rotateX(-Math.PI/2);const s=new tt({color:t.id.startsWith("pilot")?14267244:13194350,transparent:!0,opacity:.5,side:It,depthWrite:!1}),r=new Q(n,s);r.position.set(t.x,.28,t.z),i.add(r)}for(const t of sm){const n=t.points.map(([r,o])=>new P(r,.34,o)),s=new Ys(new wt().setFromPoints(n),new Ks({color:t.color,dashSize:2.6,gapSize:1.4,transparent:!0,opacity:.96}));if(s.computeLineDistances(),i.add(s),t.id.startsWith("line_l")||t.id==="line_z5"){const r=new tt({color:t.color,transparent:!0,opacity:.9});for(const o of n){const a=new Q(new Na(.42,0),r);a.position.set(o.x,.48,o.z),a.scale.set(1,.5,1),i.add(a)}}}for(const t of d2){const n=t.color||5940968,s=[...t.points,t.points[0]].map(([c,u])=>new P(c,.3,u)),r=new Ys(new wt().setFromPoints(s),new Ks({color:n,dashSize:t.kind==="forbidden"?3.2:2.4,gapSize:t.kind==="forbidden"?1.2:1.6,transparent:!0,opacity:t.kind==="forbidden"?.96:.9}));r.computeLineDistances(),i.add(r);const o=new bs;t.points.forEach(([c,u],p)=>{p===0?o.moveTo(c,-u):o.lineTo(c,-u)}),o.closePath();const a=new La(o);a.rotateX(-Math.PI/2);const l=new Q(a,new tt({color:n,transparent:!0,opacity:t.fillOpacity??.15,side:It,depthWrite:!1}));if(l.position.y=.25,i.add(l),t.kind==="forbidden"&&t.points.length>=4){const c=t.points[0],u=t.points[1],p=t.points[2],m=t.points[3];for(const[f,_]of[[c,p],[u,m]]){const x=new Ys(new wt().setFromPoints([new P(f[0],.23,f[1]),new P(_[0],.23,_[1])]),new Ks({color:16734802,dashSize:2.5,gapSize:2,transparent:!0,opacity:.72}));x.computeLineDistances(),i.add(x)}}}return{group:i,buoys:e}}function _m(i){const e=new xt,t=i?11877428:3505495,n=i?16739934:7202461,s=new Q(new Ct(.18,.36,.7,6),new Ce({color:t,roughness:.6}));s.position.y=.25,e.add(s);const r=new tt({color:n}),o=new Q(new Vt(.15,6,6),r);return o.position.y=.72,e.add(o),{group:e,lampMat:r,baseColor:new Oe(n)}}function Pi(i,e,t={}){const n=new xt;let s=9.5,r=2.4,o=new P(0,1.35,1.25);const a=[];let l=null,c=null;if(i==="container"||i==="ulcs"){const f=i==="ulcs"?1.24:t.scale||1;s=9.8*f,r=2.45*f;const _=t.hullColor||gn.hullColors[Math.floor(Math.random()*gn.hullColors.length)],x=new Ce({map:e.shipHull,color:_,roughness:.62,metalness:.22}),g=new bs,d=s*.5,T=r*.5;g.moveTo(-d,-T*.85),g.lineTo(d*.58,-T),g.quadraticCurveTo(d*.92,-T*.75,d,0),g.quadraticCurveTo(d*.92,T*.75,d*.58,T),g.lineTo(-d,T*.85),g.closePath();const S=new vs(g,{depth:1.35*f,bevelEnabled:!0,bevelThickness:.12,bevelSize:.08,bevelSegments:1});S.rotateX(Math.PI/2);const v=new Q(S,x);v.position.y=1.05*f,v.castShadow=!0,v.receiveShadow=!0,n.add(v);const L=new Q(new Ue(s*.76,.12,r*.92),new Ce({color:4542294,roughness:.85}));L.position.set(-s*.06,1.12*f,0),n.add(L);const R=new Ce({color:15130576,roughness:.65}),C=new Q(new Ue(1.7*f,2.55*f,r*.88),R);C.position.set(-s*.32,(1.1+1.25)*f,0),C.castShadow=!0,n.add(C);const I=new Q(new Ue(1.76*f,.34*f,r*.96),new tt({color:16766340}));I.position.set(-s*.32,(1.1+2.18)*f,0),n.add(I);const b=new Q(new Ct(.28*f,.38*f,1.2*f,6),new Ce({color:t.funnelColor||10893615,roughness:.55}));b.position.set(-s*.42,(1.1+2.5)*f,0),n.add(b);const M=i==="ulcs"?4:3,N=2,z=i==="ulcs"?3:2,B=new Ue(1.25*f,.52*f,.84*f);for(let W=0;W<M;W++)for(let $=0;$<N;$++)for(let G=0;G<z;G++){const he=gn.containerColors[(W*3+$+G)%gn.containerColors.length],de=new Q(B,new Ce({map:e.container,color:he,roughness:.62,metalness:.2})),ye=-s*.12+W*1.42*f,Ve=($===0?-.48:.48)*f,Qe=(1.42+G*.54)*f;de.position.set(ye,Qe,Ve),de.castShadow=!0,n.add(de),a.push(de)}const V=new Q(new Vt(.14,6,6),new tt({color:16734798}));V.position.set(-s*.3,3.6*f,-r*.52),n.add(V);const q=new Q(new Vt(.14,6,6),new tt({color:6283404}));q.position.set(-s*.3,3.6*f,r*.52),n.add(q),c=hc(),c.visible=!1,n.add(c),o.set(-s*.14,1.25*f,r*.5)}else if(i==="bulk"){const f=t.scale||1.05;s=9.4*f,r=2.4*f;const _=new Ce({map:e.shipHull,color:3877930,roughness:.68}),x=new Q(new Ue(s*.84,1.3*f,r),_);x.position.y=.65*f,x.castShadow=!0,n.add(x);const g=new Q(new jt(r*.68,s*.24,4),_);g.rotation.z=-Math.PI/2,g.rotation.x=Math.PI/4,g.position.set(s*.5,.65*f,0),n.add(g);const d=new Ce({color:8273971,roughness:.78});for(let v=0;v<4;v++){const L=new Q(new Ue(1.35*f,.38*f,r*.68),d);L.position.set(-s*.15+v*1.55*f,1.42*f,0),n.add(L),a.push(L)}const T=new Q(new Ue(1.6*f,2.2*f,r*.85),new Ce({color:14933197,roughness:.68}));T.position.set(-s*.35,2.1*f,0),T.castShadow=!0,n.add(T);const S=new Q(new Ue(1.65*f,.32*f,r*.9),new tt({color:16766340}));S.position.set(-s*.35,2.85*f,0),n.add(S),c=hc(),c.visible=!1,n.add(c)}else if(i==="pilot"){s=2.9,r=1;const f=new Q(new Ue(2.3,.55,.95),new Ce({color:14248743,roughness:.45,metalness:.18}));f.position.y=.25,f.castShadow=!0,n.add(f);const _=new Q(new jt(.65,.9,4),new Ce({color:14248743,roughness:.45}));_.rotation.z=-Math.PI/2,_.rotation.x=Math.PI/4,_.position.set(1.5,.25,0),n.add(_);const x=new Q(new Ue(1.2,.58,.72),new Ce({color:15788764,roughness:.5}));x.position.set(-.15,.78,0),n.add(x);const g=new Q(new Ue(1.24,.22,.76),new tt({color:16769180}));g.position.set(-.15,.85,0),n.add(g),l=new tt({color:16757575});const d=new Q(new Vt(.16,6,6),l);d.position.set(-.15,1.24,0),n.add(d)}else if(i==="tug"){s=3,r=1.25;const f=new Q(new Ue(2.6,.65,1.2),new Ce({color:10367530,roughness:.58}));f.position.y=.28,f.castShadow=!0,n.add(f);const _=new Q(new Ct(.58,.58,.5,8),new Ce({color:2237480,roughness:.9}));_.position.set(1.25,.34,0),n.add(_);const x=new Q(new Ue(1.1,.95,.86),new Ce({color:15459283,roughness:.6}));x.position.set(.1,.98,0),n.add(x);const g=new Q(new Ue(1.14,.24,.9),new tt({color:16767626}));g.position.set(.1,1.2,0),n.add(g);for(const d of[-.26,.26]){const T=new Q(new Ct(.11,.13,.7,6),new Ce({color:3093819}));T.position.set(-.65,.9,d),n.add(T)}}else if(i==="border_boat"||i==="msa_boat"){s=3.5,r=1.05;const f=i==="msa_boat",_=new Q(new Ue(2.8,.58,1),new Ce({color:15723232,roughness:.45}));_.position.y=.26,_.castShadow=!0,n.add(_);const x=new Q(new jt(.68,1,4),new Ce({color:15723232,roughness:.45}));x.rotation.z=-Math.PI/2,x.rotation.x=Math.PI/4,x.position.set(1.85,.26,0),n.add(x);const g=new Q(new Ue(2.2,.18,1.04),new Ce({color:f?2512010:1979735,roughness:.4}));g.position.set(.1,.36,0),n.add(g);const d=new Q(new Ue(1.45,.65,.78),new Ce({color:16052454,roughness:.45}));d.position.set(-.15,.85,0),n.add(d),l=new tt({color:f?6797311:16734810});const T=new Q(new Ue(.18,.14,.56),l);T.position.set(.05,1.28,0),n.add(T)}else if(i==="bunker_tanker"){s=5.4,r=1.45;const f=new Q(new Ue(4.4,.72,1.4),new Ce({color:2239542,roughness:.55}));f.position.y=.34,f.castShadow=!0,n.add(f);const _=new Q(new jt(.88,1.25,4),new Ce({color:2239542,roughness:.55}));_.rotation.z=-Math.PI/2,_.rotation.x=Math.PI/4,_.position.set(2.75,.34,0),n.add(_);const x=new Q(new Ue(3.2,.16,1.22),new Ce({color:10368045,roughness:.62}));x.position.set(.35,.74,0),n.add(x);for(const S of[-.28,.28]){const v=new Q(new Ct(.06,.06,2.7,6),new Ce({color:15130576,roughness:.4,metalness:.35}));v.rotation.z=Math.PI/2,v.position.set(.35,.88,S),n.add(v)}const g=new Q(new Ue(1.1,1.1,1.15),new Ce({color:15788764,roughness:.55}));g.position.set(-1.55,1.12,0),g.castShadow=!0,n.add(g);const d=new Q(new Ue(1.14,.22,1.2),new tt({color:16766340}));d.position.set(-1.55,1.42,0),n.add(d),l=new tt({color:5691802});const T=new Q(new Vt(.14,6,6),l);T.position.set(-1.55,1.82,0),n.add(T)}else{s=4.2,r=1.25;const f=new Q(new Ue(3.4,.65,1.2),new Ce({color:3689305,roughness:.7}));f.position.y=.28,n.add(f);const _=new Q(new jt(.75,1,4),new Ce({color:3689305}));_.rotation.z=-Math.PI/2,_.rotation.x=Math.PI/4,_.position.set(2.1,.28,0),n.add(_);const x=new Q(new Ue(1,.9,.95),new Ce({color:15130315}));x.position.set(-.9,.9,0),n.add(x);const g=new Q(new Vt(.12,6,6),new tt({color:16766340}));g.position.set(-.9,1.5,0),n.add(g)}const u=new On(s*1.15,r*1.35);u.rotateX(-Math.PI/2);const p=new tt({map:e.wakeFoam,transparent:!0,opacity:.42,depthWrite:!1}),m=new Q(u,p);return m.position.set(-s*.52,.08,0),n.add(m),{group:n,length:s,width:r,containerMeshes:a,gangwayGroup:c,gangwayAnchor:o,beaconMat:l,wakeMat:p}}function hc(){const i=new xt,e=new Ce({color:14077888,roughness:.55,metalness:.45}),t=new Ce({color:12753752,roughness:.5,metalness:.5}),n=new Q(new Ue(.65,.08,3.6),e);n.position.set(0,0,1.8),i.add(n);for(const r of[-.32,.32]){const o=new Q(new Ue(.05,.32,3.6),t);o.position.set(r,.18,1.8),i.add(o)}const s=new Q(new Vt(.11,6,6),new tt({color:16769692}));return s.position.set(0,.42,.25),i.add(s),i}const uc={pilot:{label:"引水员",enLabel:"Pilot",body:1914199,vest:14248743,hat:16052196,legs:1582392},agent:{label:"船代",enLabel:"Agent",body:15460058,vest:14198844,hat:2964038,legs:2765887},border:{label:"边防查验",enLabel:"Border",body:1716301,vest:2509688,hat:1718886,legs:1385014},customs:{label:"海关卫检",enLabel:"Customs",body:15133934,vest:3038030,hat:14069852,legs:2767679},msa:{label:"海事执法",enLabel:"MSA",body:2245483,vest:15460060,hat:15920868,legs:1846077},crew:{label:"外轮船员",enLabel:"Crew",body:3892096,vest:10896954,hat:12754533,legs:2831936},worker:{label:"码头工人",enLabel:"Docker",body:4543585,vest:13929260,hat:14725692,legs:2962748}};function xm(i,e){const t=uc[i]||uc.crew,n=new xt,s=new Ce({color:14726546,roughness:.8}),r=new Ce({color:t.body,roughness:.72}),o=new Ce({color:t.vest,roughness:.65}),a=new Ce({color:t.hat,roughness:.55}),l=new Ce({color:t.legs,roughness:.8});n.add(p2(e,.34,.34,.5));const c=new Q(new Ue(.14,.38,.14),l);c.position.set(-.09,.22,0),n.add(c);const u=new Q(new Ue(.14,.38,.14),l);u.position.set(.09,.22,0),n.add(u);const p=new Q(new Ue(.32,.42,.2),r);p.position.y=.6,p.castShadow=!0,n.add(p);const m=new Q(new Ue(.34,.26,.22),o);m.position.y=.62,n.add(m);const f=new Q(new Ue(.11,.34,.11),r);f.position.set(-.22,.58,0),n.add(f);const _=new Q(new Ue(.11,.34,.11),r);_.position.set(.22,.58,0),n.add(_);const x=new Q(new Vt(.15,8,8),s);x.position.y=.94,n.add(x);const g=new Q(new Ct(.16,.17,.11,8),a);if(g.position.y=1.07,n.add(g),i==="agent"||i==="border"||i==="customs"){const d=new Q(new Ue(.16,.22,.04),new Ce({color:15393487,roughness:.6}));d.position.set(.24,.52,.14),d.rotation.x=-.45,n.add(d)}return n.scale.setScalar(1.32),{group:n,leftLeg:c,rightLeg:u,leftArm:f,rightArm:_,role:i}}function dc(i,e){const t=new xt,n=i==="truck";if(t.add(p2(e,n?1.4:.95,.6,.45)),n){const s=new Q(new Ue(.75,.68,.72),new Ce({color:12749368,roughness:.55}));s.position.set(.95,.45,0),s.castShadow=!0,t.add(s);const r=new Q(new Ue(2.2,.22,.74),new Ce({color:2896440,roughness:.8}));r.position.set(-.35,.24,0),t.add(r);const o=gn.containerColors[Math.floor(Math.random()*gn.containerColors.length)],a=new Q(new Ue(1.9,.68,.72),new Ce({map:e.container,color:o,roughness:.65}));a.position.set(-.35,.68,0),a.castShadow=!0,t.add(a)}else{const s=i==="border_car"?2046560:i==="customs_car"?2774089:15065040,r=new Q(new Ue(1.45,.46,.74),new Ce({color:s,roughness:.48}));r.position.y=.34,r.castShadow=!0,t.add(r);const o=new Q(new Ue(.85,.32,.66),new Ce({color:15788764,roughness:.5}));if(o.position.set(-.08,.68,0),t.add(o),i!=="agent_car"){const a=new Q(new Ue(.14,.1,.44),new tt({color:i==="border_car"?16734810:6797311}));a.position.set(.02,.89,0),t.add(a)}}return t}function vm(){const i=new xt,e={uTopColor:{value:new Oe("#132132")},uMidColor:{value:new Oe("#2c4157")},uHorizonColor:{value:new Oe("#8e6e58")},uSunDir:{value:new P(.55,.22,-.77).normalize()}},t=new vn({uniforms:e,side:Bt,depthWrite:!1,vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      varying vec3 vWorldDir;
      void main() {
        float h = clamp(vWorldDir.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.24, h));
        col = mix(col, uTopColor, smoothstep(0.22, 0.72, h));
        float sunAmt = max(dot(vWorldDir, uSunDir), 0.0);
        col += vec3(0.95, 0.72, 0.45) * pow(sunAmt, 14.0) * 0.42;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),n=new Q(new Vt(620,24,16),t);i.add(n);const s=new Q(new Vt(5.6,16,16),new tt({color:16051416}));s.position.set(165,165,-280),i.add(s);const r=new tt({color:6060945,transparent:!0,opacity:.48,fog:!1});for(let l=0;l<18;l++){const c=l/18*Math.PI*2,u=365+l%3*28,p=new Q(new jt(38+l%4*14,20+l%3*10,5),r);p.position.set(Math.cos(c)*u,6,Math.sin(c)*u),p.scale.set(1.8,1,.7),p.rotation.y=c,i.add(p)}const o=[],a=new tt({color:15262421,side:It});for(let l=0;l<14;l++){const c=new xt,u=new Q(new On(.55,.16),a);u.position.x=-.26;const p=new Q(new On(.55,.16),a);p.position.x=.26,c.add(u,p),i.add(c),o.push({group:c,wL:u,wR:p,cx:(Math.random()-.5)*90,cz:(Math.random()-.5)*65,r:12+Math.random()*24,y:12+Math.random()*14,angle:Math.random()*Math.PI*2,speed:.18+Math.random()*.18})}return{group:i,skyUniforms:e,moon:s,birds:o}}const fc=[{name:"中远海运舟山号",en:"M/V COSCO ZHOUSHAN",flag:"🇨🇳 中国",flagEn:"🇨🇳 China",type:"container",teu:14500,draft:"14.2m"},{name:"马士基宁波号",en:"M/V MAERSK NINGBO",flag:"🇩🇰 丹麦",flagEn:"🇩🇰 Denmark",type:"ulcs",teu:20500,draft:"15.8m"},{name:"东方东海号",en:"M/V ORIENTAL HORIZON",flag:"🇭🇰 中国香港",flagEn:"🇭🇰 Hong Kong",type:"container",teu:11800,draft:"13.4m"},{name:"太平洋星辰号",en:"M/V PACIFIC STAR",flag:"🇸🇬 新加坡",flagEn:"🇸🇬 Singapore",type:"bulk",teu:6800,draft:"12.6m"},{name:"地中海金塘号",en:"M/V MSC JINTANG",flag:"🇵🇦 巴拿马",flagEn:"🇵🇦 Panama",type:"ulcs",teu:23e3,draft:"19.4m"},{name:"达飞穿山号",en:"M/V CMA CHUANSHAN",flag:"🇫🇷 法国",flagEn:"🇫🇷 France",type:"container",teu:16200,draft:"14.8m"},{name:"海洋网联六横号",en:"M/V ONE LIUHENG",flag:"🇯🇵 日本",flagEn:"🇯🇵 Japan",type:"container",teu:13900,draft:"14.0m"},{name:"长荣螺头号",en:"M/V EVER LUOTOU",flag:"🇱🇷 利比里亚",flagEn:"🇱🇷 Liberia",type:"bulk",teu:8400,draft:"13.1m"},{name:"浙海兴港号",en:"M/V ZHEHAI PORT",flag:"🇨🇳 中国",flagEn:"🇨🇳 China",type:"container",teu:9600,draft:"12.8m"}];function Sm(i,e){const t=yt.find(n=>n.id===i);return e==="jintang"?[ne(h(121,51,30),h(30,10,0)),ne(h(121,54,15),h(30,4,15)),ne(h(121,57,30),h(29,58,20)),ne(h(122,1,35),h(29,55,40)),[-2,37],t.approachPoint]:[ne(h(122,22,30),h(29,43,45)),ne(h(122,19,50),h(29,44,36)),ne(h(122,16,0),h(29,47,25)),ne(h(122,11,45),h(29,51,20)),ne(h(122,10,30),h(29,54,25)),ne(h(122,9,0),h(29,55,36)),[-2,37],t.approachPoint]}function Mm(i,e){const t=yt.find(n=>n.id===i);return e==="jintang"?[t.departPoint,[-2,37.5],ne(h(121,58,0),h(29,58,36)),ne(h(121,54,48),h(30,4,24)),ne(h(121,51,35),h(30,10,0))]:[t.departPoint,[-2,37.5],ne(h(122,8,40),h(29,54,50)),ne(h(122,11,15),h(29,51,5)),ne(h(122,15,40),h(29,47,0)),ne(h(122,19,30),h(29,44,0)),ne(h(122,22,30),h(29,43,10))]}function nr(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}class ym{constructor(e,t,n,s,r){this.scene=e,this.textures=t,this.cranes=n,this.audio=s,this.onLog=r.onLog||(()=>{}),this.onStatsChange=r.onStatsChange||(()=>{}),this.rootGroup=new xt,this.rootGroup.name="simulationEntities",this.scene.add(this.rootGroup),this.ships=[],this.ambientShips=[],this.bunkeringPairs=[],this.serviceBoats=[],this.people=[],this.vehicles=[],this.fairwayIntruder=null,this.selectedShipId=null,this.autoDispatch=!1,this.simTime=0,this.nextShipCounter=1,this.spawnTimer=14,this.intruderTimer=28,this.stats={score:1280,teuHandled:18400,shipsCleared:3,inspectionsDone:9,anomaliesCaught:1,activeShips:0,berthsUsed:0},this.berthOccupancy={};for(const o of yt)this.berthOccupancy[o.id]=null;this._initAmbientTraffic(),this._initBunkeringOperations(),this._log("VTS · 2026","VTS · 2026","宁波舟山港 2026 船舶定线制与 5 大保税船燃锚地 1:1 海图沙盘就绪；点击海面锚地或报告线可飞抵查看航法。","2026 Ningbo-Zhoushan Ships’ Routeing & 5 Bonded Bunkering Anchorages 1:1 Atlas ready. Click any chart pin to inspect.")}_log(e,t,n,s){this.onLog({srcZh:e,srcEn:t,msgZh:n,msgEn:s})}_initServiceFleet(){const e=[{id:"pilot_1",name:"舟港引 1 号",enName:"Pilot Boat 1",type:"pilot",home:[27.5,25.4],speed:16.5},{id:"pilot_2",name:"舟港引 2 号",enName:"Pilot Boat 2",type:"pilot",home:[-34,25.4],speed:16.5},{id:"tug_1",name:"舟港拖 18 号",enName:"Zhoushan Tug 18",type:"tug",home:[-31,25.4],speed:9},{id:"tug_2",name:"舟港拖 9 号",enName:"Zhoushan Tug 9",type:"tug",home:[24.5,25.4],speed:9},{id:"border_1",name:"中国边检 3301",enName:"China Border 3301",type:"border_boat",home:[-28.5,25.4],speed:14.5},{id:"msa_1",name:"海巡 0718",enName:"Haixun 0718 (MSA)",type:"msa_boat",home:[-26,25.4],speed:15.5}];for(const t of e){const n=Pi(t.type,this.textures);n.group.position.set(t.home[0],.05,t.home[1]),n.group.rotation.y=-Math.PI*.5,this.rootGroup.add(n.group),this.serviceBoats.push({...t,mesh:n.group,beaconMat:n.beaconMat,wakeMat:n.wakeMat,x:t.home[0],z:t.home[1],heading:Math.PI*.5,busy:!1,task:null})}}_initAmbientTraffic(){[{routeIdx:0,progress:.12,type:"container",speed:3.4,scale:.92},{routeIdx:0,progress:.58,type:"bulk",speed:2.9,scale:.95},{routeIdx:1,progress:.22,type:"container",speed:3.6,scale:.96},{routeIdx:1,progress:.76,type:"feeder",speed:4.1,scale:1},{routeIdx:2,progress:.28,type:"bulk",speed:3.2,scale:.92},{routeIdx:3,progress:.35,type:"ulcs",speed:3.5,scale:.9},{routeIdx:3,progress:.78,type:"container",speed:3.6,scale:.92},{routeIdx:4,progress:.25,type:"ulcs",speed:3.8,scale:.94},{routeIdx:4,progress:.68,type:"bulk",speed:3.3,scale:.92},{routeIdx:5,progress:.42,type:"bunker_tanker",speed:3.8,scale:1},{routeIdx:6,progress:.52,type:"container",speed:4,scale:.92},{routeIdx:7,progress:.35,type:"bulk",speed:3.3,scale:.9},{routeIdx:8,progress:.5,type:"container",speed:3.6,scale:.9},{routeIdx:9,progress:.4,type:"feeder",speed:4.1,scale:.95}].forEach((t,n)=>{const s=rm[t.routeIdx];if(!s)return;const r=s.waypoints.map(([l,c])=>new P(l,0,c)),o=new Ca(r),a=Pi(t.type,this.textures,{scale:t.scale});this.rootGroup.add(a.group),this.ambientShips.push({id:`amb_${n}`,routeName:s.name,curve:o,length:o.getLength(),t:t.progress,speed:t.speed,mesh:a.group,wakeMat:a.wakeMat})})}_initBunkeringOperations(){for(const e of tm){const t=new xt;t.position.set(e.pos[0],.06,e.pos[1]),t.rotation.y=-e.heading;const n=Pi(e.receiverType,this.textures,{scale:.92});n.wakeMat&&(n.wakeMat.opacity=.03),t.add(n.group);const s=Pi("bunker_tanker",this.textures);s.group.position.set(.3,0,2.25),s.wakeMat&&(s.wakeMat.opacity=.03),t.add(s.group);const r=new Q(new Ct(.06,.06,1.5,6),new Ce({color:14854203,roughness:.5}));r.rotation.x=Math.PI/2,r.position.set(.5,1.15,1.25),t.add(r),this.rootGroup.add(t),this.bunkeringPairs.push({...e,group:t,beaconMat:s.beaconMat,phase:Math.random()*Math.PI*2})}}_initQuayLife(){[[[-28,19.5],[-14,19.5],[-14,16.5],[-28,16.5]],[[-11,19.5],[4,19.5],[4,16.5],[-11,16.5]],[[7,19.5],[21,19.5],[21,16.5],[7,16.5]],[[-7,13.5],[3,13.5],[3,18.2],[-7,18.2]]].forEach(n=>{this._spawnPerson("worker",n,{loop:!0,speed:1.65+Math.random()*.45,y:1.92})}),[[[-28,17.8],[21,17.8],[21,16.4],[-28,16.4]],[[20,16.4],[-27,16.4],[-27,17.8],[20,17.8]],[[-15,17.8],[14,17.8],[14,16.4],[-15,16.4]]].forEach(n=>{const s=dc("truck",this.textures);s.position.set(n[0][0],1.92,n[0][1]),this.rootGroup.add(s),this.vehicles.push({mesh:s,waypoints:n,wpIdx:1,speed:4.4,loop:!0,temporary:!1})})}_seedInitialScenario(){const e=this._createManagedShip({berthId:"zhoushan_2",state:"INSPECTION",pos:[...yt[1].shipPos],heading:yt[1].shipHeading,pilotOnboard:!1,agentDone:!1,borderDone:!1,customsDone:!1});this.berthOccupancy.zhoushan_2=e.id,this._deployGangway(e,yt[1]),this.selectedShipId=e.id;const t=this._createManagedShip({berthId:"zhoushan_3",state:"CARGO_OPS",pos:[...yt[2].shipPos],heading:yt[2].shipHeading,agentDone:!0,borderDone:!0,customsDone:!0,cargoProgress:.3});this.berthOccupancy.zhoushan_3=t.id,this._deployGangway(t,yt[2]),this._spawnCrewShoreLeave(t,yt[2]);const n=[Xn.pilotBoardingXiazhimen.x,Xn.pilotBoardingXiazhimen.z];this._createManagedShip({entryGate:"xiazhimen",state:"WAITING_PILOT",pos:n,heading:-Math.PI*.78});const s=ne(h(122,16,0),h(29,47,25)),r=this._createManagedShip({berthId:"zhoushan_1",entryGate:"xiazhimen",state:"INBOUND_TRANSIT",pos:s,heading:-Math.PI*.68,pilotOnboard:!0});this.berthOccupancy.zhoushan_1=r.id,r.waypoints=[ne(h(122,11,45),h(29,51,20)),ne(h(122,10,30),h(29,54,25)),ne(h(122,9,0),h(29,55,36)),[-2,37],yt[0].approachPoint],r.wpIdx=0,this._log("VTS · VHF 08","VTS · VHF 08","2026宁波舟山港定线制与5大保税锚地联检沙盘上线：舟山2#外轮待联检，虾峙门L1外轮候引水（过122°24′E禁止追越）。","2026 Ningbo-Zhoushan VTS online: ZS 2# awaiting Joint Inspection; vessel at Xiazhimen L1 requesting Pilot (No overtaking past 122°24′E)."),this._emitStats()}_createManagedShip(e={}){const t=fc[(this.nextShipCounter-1)%fc.length],n=`ship_${this.nextShipCounter++}`,s=Pi(t.type,this.textures,{hullColor:gn.hullColors[this.nextShipCounter%gn.hullColors.length]}),r=new Ss(s.length*.56,s.length*.62,36);r.rotateX(-Math.PI/2);const o=new tt({color:15122034,transparent:!0,opacity:.85,side:It,depthWrite:!1}),a=new Q(r,o);a.position.y=.2,a.visible=!1,s.group.add(a);const l=e.pos||ne(h(122,42,0),h(29,40,30)),c=e.heading!==void 0?e.heading:Math.PI*.82;s.group.position.set(l[0],.08,l[1]),s.group.rotation.y=-c,s.group.traverse(p=>{p.userData.shipId=n}),this.rootGroup.add(s.group);const u={id:n,name:t.name,enName:t.en,imo:`IMO ${97e5+this.nextShipCounter*137}`,flag:t.flag,flagEn:t.flagEn,type:t.type,teu:t.teu,draft:t.draft,entryGate:e.entryGate||(Math.random()<.75?"xiazhimen":"jintang"),berthId:e.berthId||null,state:e.state||"APPROACHING_PILOT",x:l[0],z:l[1],heading:c,speed:0,maxSpeed:t.type==="ulcs"?4.4:5.1,waypoints:e.waypoints||[],wpIdx:0,pilotOnboard:!!e.pilotOnboard,agentDone:!!e.agentDone,agentInProgress:!1,borderDone:!!e.borderDone,borderInProgress:!1,customsDone:!!e.customsDone,customsInProgress:!1,hasAnomaly:Math.random()<.35,cargoProgress:e.cargoProgress||0,waitTimer:0,crewSpawned:!1,crewEntities:[],mesh:s.group,selectRing:a,gangwayGroup:s.gangwayGroup,wakeMat:s.wakeMat,containerMeshes:s.containerMeshes};return u.state==="APPROACHING_PILOT"&&(u.entryGate==="jintang"?u.waypoints=[ne(h(121,48,0),h(30,17,0)),[Xn.pilotBoardingJintang.x,Xn.pilotBoardingJintang.z]]:u.waypoints=[ne(h(122,31,22),h(29,41,36)),[Xn.pilotBoardingXiazhimen.x,Xn.pilotBoardingXiazhimen.z]]),this.ships.push(u),u}_deployGangway(e,t){if(!e.gangwayGroup)return;e.gangwayGroup.visible=!0;const n=t.gangwayLand[0]-e.x,s=t.gangwayLand[1]-e.z,r=Math.cos(e.heading),o=Math.sin(e.heading),a=n*r+s*o,l=-n*o+s*r,c=Math.atan2(a,l);e.gangwayGroup.position.set(0,1.35,0),e.gangwayGroup.rotation.set(.12,c,0)}_retractGangway(e){e.gangwayGroup&&(e.gangwayGroup.visible=!1)}getShipById(e){return this.ships.find(t=>t.id===e)||null}selectShip(e){this.selectedShipId=e;for(const t of this.ships)t.selectRing.visible=t.id===e}dispatchPilot(e=this.selectedShipId){let t=this.getShipById(e);if((!t||t.state!=="WAITING_PILOT"&&t.state!=="WAITING_OUTBOUND_PILOT")&&(t=this.ships.find(r=>r.state==="WAITING_PILOT"||r.state==="WAITING_OUTBOUND_PILOT")),!t)return this._log("引水站","Pilot Station","当前暂无候引船舶，引水艇在舟山基地待命。","No vessels waiting for pilotage. Pilot boats on standby."),!1;const n=this.serviceBoats.find(r=>r.type==="pilot"&&!r.busy);if(!n)return this._log("引水站","Pilot Station","两艘引水艇均在执行登轮任务，请稍候。","Both pilot boats are currently on assignment."),!1;this.selectShip(t.id),this.audio.playVhfChirp();const s=t.state==="WAITING_OUTBOUND_PILOT";return t.state="PILOT_BOARDING",s?this._log("引水站","Pilot Station",`${n.name} 正前往泊位协助 ${t.name} 离港引航。`,`${n.enName} proceeding to berth for ${t.enName} outbound pilotage.`):this._log("引水站","Pilot Station",`${n.name} 已出航，全速前往接送引水员登轮 ${t.name}。`,`${n.enName} dispatched to embark harbor pilot onto ${t.enName}.`),n.busy=!0,n.task={mode:s?"outbound_pilot":"inbound_pilot",targetShip:t,phase:"going",timer:0},this._emitStats(),!0}dispatchBerth(e=this.selectedShipId){let t=this.getShipById(e);if((!t||t.state!=="WAITING_BERTH")&&(t=this.ships.find(r=>r.state==="WAITING_BERTH")),!t)return this._log("VTS","VTS","当前暂无已完成引水登轮、等待分配泊位的船舶。","No piloted vessel waiting for berth assignment."),!1;const n=yt.find(r=>!this.berthOccupancy[r.id]);if(!n)return this._log("VTS","VTS","舟山核心港区 4 个深水泊位已满，请先完成在泊船舶装卸与离港。","All 4 Zhoushan deep-water berths occupied."),!1;this.selectShip(t.id),this.audio.playVhfChirp(),this.berthOccupancy[n.id]=t.id,t.berthId=n.id,t.state="INBOUND_TRANSIT",t.waypoints=Sm(n.id,t.entryGate),t.wpIdx=0;const s=t.entryGate==="jintang"?"VHF 11":"VHF 08";return this._log(`VTS · ${s}`,`VTS · ${s}`,`准予 ${t.name} 沿 2026 定线制进港（过 122°24′E 禁追越），分配至【${n.name}】。`,`${t.enName} cleared inbound via 2026 TSS (no overtaking past 122°24′E) to [${n.enName}].`),this._emitStats(),!0}dispatchAgent(e=this.selectedShipId){let t=this.getShipById(e);if((!t||t.state!=="INSPECTION"||t.agentDone||t.agentInProgress)&&(t=this.ships.find(s=>s.state==="INSPECTION"&&!s.agentDone&&!s.agentInProgress)),!t)return this._log("船代中心","Ship Agency","当前暂无待办代理手续的靠泊船舶。","No berthed vessels awaiting shipping agent formalities."),!1;const n=yt.find(s=>s.id===t.berthId);return this.selectShip(t.id),this.audio.playVhfChirp(),t.agentInProgress=!0,this._log("船代中心","Ship Agency",`外轮代理携带概况表与船员名单登轮 ${t.name}（${n.shortName}）办理进港申报。`,`Shipping Agent boarding ${t.enName} (${n.enShortName}) with arrival manifest & crew list.`),this._spawnTemporaryVehicle("agent_car",n.inspectionStart,n.gangwayLand,9.5),this._spawnBoardingTeam("agent",1,t,n,7,()=>{t.agentDone=!0,t.agentInProgress=!1,this.stats.inspectionsDone++,this.stats.score+=180,this.audio.playClearanceBell(),this._log("船代中心","Ship Agency",`${t.name} 代理单证交接完毕，船代已离轮。`,`${t.enName} agency documents cleared; agent disembarked.`),this._checkInspectionComplete(t),this._emitStats()}),this._emitStats(),!0}dispatchBorder(e=this.selectedShipId){let t=this.getShipById(e);if((!t||t.state!=="INSPECTION"||t.borderDone||t.borderInProgress)&&(t=this.ships.find(r=>r.state==="INSPECTION"&&!r.borderDone&&!r.borderInProgress)),!t)return this._log("中国边检","Border Insp.","当前暂无待边防查船的在泊外轮。","No berthed vessels awaiting Border Inspection."),!1;const n=yt.find(r=>r.id===t.berthId);this.selectShip(t.id),this.audio.playVhfChirp(),t.borderInProgress=!0,this._log("中国边检","Border Insp.",`边防检查执勤队已出发，对 ${t.name}（${n.shortName}）实施登轮查船与人证对照。`,`China Border Inspection team & patrol boat boarding ${t.enName} (${n.enShortName}) for crew verification.`);const s=this.serviceBoats.find(r=>r.type==="border_boat"&&!r.busy);return s&&(s.busy=!0,s.task={mode:"border_patrol",targetShip:t,phase:"going",timer:0}),this._spawnTemporaryVehicle("border_car",n.inspectionStart,n.gangwayLand,10.5),this._spawnBoardingTeam("border",2,t,n,8.2,()=>{t.borderDone=!0,t.borderInProgress=!1,this.stats.inspectionsDone++,t.hasAnomaly?(this.stats.anomaliesCaught++,this.stats.score+=420,this._log("中国边检","Border Insp.",`【查获异常】边防查船在 ${t.name} 发现 1 名船员证件过期并完成处置！+420 奖励。`,`[ALERT] Border Inspection resolved 1 expired crew seaman book on ${t.enName}! +420 pts.`)):(this.stats.score+=220,this._log("中国边检","Border Insp.",`${t.name} 边防查船与人证对照完毕，准予船员下地休整。`,`${t.enName} Border Inspection cleared; crew shore leave authorized.`)),this.audio.playClearanceBell(),this._checkInspectionComplete(t),this._emitStats()}),this._emitStats(),!0}dispatchCustoms(e=this.selectedShipId){let t=this.getShipById(e);if((!t||t.state!=="INSPECTION"||t.customsDone||t.customsInProgress)&&(t=this.ships.find(s=>s.state==="INSPECTION"&&!s.customsDone&&!s.customsInProgress)),!t)return this._log("海关卫检","Customs","当前暂无待海关查验与卫生检疫的靠泊船舶。","No berthed vessels awaiting Customs & Quarantine."),!1;const n=yt.find(s=>s.id===t.berthId);return this.selectShip(t.id),this.audio.playVhfChirp(),t.customsInProgress=!0,this._log("海关卫检","Customs",`海关与卫生检疫人员登轮 ${t.name}（${n.shortName}），开展卫生检疫与舱单核查。`,`Customs & Quarantine officers boarding ${t.enName} (${n.enShortName}) for health & manifest check.`),this._spawnTemporaryVehicle("customs_car",n.inspectionStart,n.gangwayLand,10),this._spawnBoardingTeam("customs",2,t,n,7.6,()=>{t.customsDone=!0,t.customsInProgress=!1,this.stats.inspectionsDone++,this.stats.score+=220,this.audio.playClearanceBell(),this._log("海关卫检","Customs",`${t.name} 卫生检疫合格，海关准予开舱装卸作业！`,`${t.enName} quarantine passed; Customs cleared for STS crane cargo operations!`),this._checkInspectionComplete(t),this._emitStats()}),this._emitStats(),!0}dispatchMSA(){const e=this.serviceBoats.find(t=>t.type==="msa_boat"&&!t.busy);if(!e)return this._log("浙江海事","China MSA","海巡 0718 正在定线制航道与保税锚地巡航执法中。","Haixun 0718 is already on TSS & anchorage patrol."),!1;if(this.audio.playVhfChirp(),this.fairwayIntruder)e.busy=!0,e.task={mode:"msa_intercept",targetPos:[this.fairwayIntruder.x,this.fairwayIntruder.z],phase:"going",timer:0},this._log("浙江海事","China MSA","海巡 0718 紧急出动，前往拦截违规滞留定线制航道的船舶！","Haixun 0718 dispatched to intercept rogue vessel obstructing the 2026 TSS!");else{const t=this.ships.find(n=>n.state==="INSPECTION"||n.state==="CARGO_OPS");e.busy=!0,e.task={mode:"msa_patrol",targetPos:t?[t.x,t.z+4.8]:ne(h(122,14,0),h(29,54,40)),phase:"going",timer:0},this._log("浙江海事 · VHF 14","MSA · VHF 14",t?`海巡 0718 前往 ${t.name} 开展海事安全监督（PSC）与马峙锚地秩序巡查。`:"海巡 0718 出航巡视 1/2 号警戒区、螺头水道及马峙保税船燃锚地秩序。",t?`Haixun 0718 conducting PSC inspection at ${t.enName} & Mazhi Bunkering Anchorage.`:"Haixun 0718 patrolling Precautionary Areas 1/2, Luotou TSS & Mazhi Bunkering Anchorage.")}return!0}_checkInspectionComplete(e){if(e.state==="INSPECTION"&&e.agentDone&&e.borderDone&&e.customsDone){e.state="CARGO_OPS";const t=yt.find(n=>n.id===e.berthId);this._log("联检中心","Joint Hub",`【联检全项放行】${e.name} 岸桥开始装卸集装箱，外轮船员经舷梯下地休整！`,`[ALL CLEARED] ${e.enName} STS cranes active; crew walking down gangway for shore leave!`),this._spawnCrewShoreLeave(e,t)}}_spawnPerson(e,t,n={}){const s=xm(e,this.textures),r=t[0],o=r.length>=3?r[2]:n.y||1.88;s.group.position.set(r[0],o,r[1]),this.rootGroup.add(s.group);const a={...s,waypoints:t,wpIdx:1,speed:n.speed||2.1,loop:!!n.loop,lingerAtMid:n.lingerAtMid||0,lingerWpIndex:n.lingerWpIndex??-1,lingerTimer:0,walkPhase:Math.random()*Math.PI*2,onFinish:n.onFinish||null,baseY:n.y||1.88,shipId:n.shipId||null,done:!1};return this.people.push(a),a}_spawnBoardingTeam(e,t,n,s,r,o){for(let a=0;a<t;a++){const l=(a-(t-1)*.5)*.65,c=[s.inspectionStart[0]+l,s.inspectionStart[1],1.88],u=[s.gangwayLand[0]+l*.4,s.gangwayLand[1],1.88],p=[n.x+l*.8,n.z,1.55],m=[n.x+Math.cos(n.heading)*2.2,n.z+Math.sin(n.heading)*2.2,1.55],f=[c,u,p,m,p,u,c];this._spawnPerson(e,f,{speed:2.35,lingerWpIndex:3,lingerAtMid:r,shipId:n.id,onFinish:a===0?o:null})}}_spawnCrewShoreLeave(e,t){if(e.crewSpawned)return;e.crewSpawned=!0;const n=t.shoreLeaveZone;for(let s=0;s<4;s++){const r=s/4*Math.PI*2+.4,o=[n.x+Math.cos(r)*n.r*.7,n.z+Math.sin(r)*n.r*.6,1.88],a=[n.x+Math.cos(r+1.6)*n.r*.9,n.z+Math.sin(r+1.6)*n.r*.7,1.88],l=[t.gangwayLand[0]+(s-1.5)*.9,t.gangwayLand[1]+1.6,1.88],c=[[e.x,e.z,1.55],[t.gangwayLand[0],t.gangwayLand[1],1.88],l,o,a,l],u=this._spawnPerson("crew",c,{loop:!1,speed:1.5+Math.random()*.35,lingerWpIndex:3,lingerAtMid:6+Math.random()*6,shipId:e.id,onFinish:()=>{e.state==="CARGO_OPS"&&(u.done=!1,u.waypoints=[l,o,a,l],u.wpIdx=1,u.lingerTimer=3)}});e.crewEntities.push(u)}}_recallCrewToShip(e,t){for(const n of e.crewEntities)n.done||(n.loop=!1,n.lingerAtMid=0,n.lingerTimer=0,n.onFinish=null,n.waypoints=[[n.group.position.x,n.group.position.z,1.88],[t.gangwayLand[0],t.gangwayLand[1],1.88],[e.x,e.z,1.55]],n.wpIdx=1,n.speed=2.6);e.crewEntities=[]}_spawnTemporaryVehicle(e,t,n,s){const r=dc(e,this.textures);r.position.set(t[0],1.92,t[1]),this.rootGroup.add(r);const o=[n[0],n[1]-2.2];this.vehicles.push({mesh:r,waypoints:[t,o,t],wpIdx:1,speed:4.8,loop:!1,temporary:!0,pauseAtIdx:1,pauseTimer:s})}update(e){const t=Math.min(e,.08);this.simTime+=t,this._updateAmbientTraffic(t),this._updateBunkeringPairs()}_updateAmbientTraffic(e){for(const t of this.ambientShips){t.t=(t.t+t.speed*e/t.length)%1;const n=t.curve.getPointAt(t.t),s=t.curve.getTangentAt(t.t);t.mesh.position.set(n.x,.06+Math.sin(this.simTime*1.8+t.t*20)*.05,n.z),t.mesh.rotation.y=-Math.atan2(s.z,s.x),t.wakeMat&&(t.wakeMat.opacity=.34+.08*Math.sin(this.simTime*4+t.t*15))}}_updateBunkeringPairs(){for(const e of this.bunkeringPairs)if(e.group.position.y=.06+Math.sin(this.simTime*1.5+e.phase)*.045,e.beaconMat){const t=Math.sin(this.simTime*3+e.phase)>0;e.beaconMat.color.setHex(t?5693594:2779465)}}_updateManagedShips(e){var t;for(let n=this.ships.length-1;n>=0;n--){const s=this.ships[n],r=Math.sin(this.simTime*1.6+n*1.7)*.05;if(s.state==="APPROACHING_PILOT"||s.state==="INBOUND_TRANSIT"||s.state==="OUTBOUND_TRANSIT"||s.state==="DEPARTING_SEA"){const o=s.waypoints[s.wpIdx];if(o){const a=o[0]-s.x,l=o[1]-s.z,c=Math.hypot(a,l),u=Math.atan2(l,a);s.heading=nr(s.heading,u,Math.min(1,e*2.2)),s.speed=Wn.lerp(s.speed,s.maxSpeed,e*1.8),c<2.2?(s.wpIdx++,s.wpIdx>=s.waypoints.length&&this._onShipRouteEnd(s)):(s.x+=Math.cos(s.heading)*s.speed*e,s.z+=Math.sin(s.heading)*s.speed*e)}}else if(s.state==="BERTHING"){const o=yt.find(u=>u.id===s.berthId),a=o.shipPos[0]-s.x,l=o.shipPos[1]-s.z,c=Math.hypot(a,l);s.x+=a*Math.min(1,e*.9),s.z+=l*Math.min(1,e*.9),s.heading=nr(s.heading,o.shipHeading,Math.min(1,e*1.8)),s.speed=c*.6,c<.25&&Math.abs(nr(s.heading,o.shipHeading,1)-s.heading)<.08&&(s.x=o.shipPos[0],s.z=o.shipPos[1],s.heading=o.shipHeading,s.speed=0,s.pilotOnboard=!1,s.state="INSPECTION",this._deployGangway(s,o),this.audio.playShipHorn(),this._log("靠泊报告","Berth Report",`${s.name} 已在【${o.name}】系缆完毕并放下舷梯！请依次派遣船代、边防查船、海关卫检。`,`${s.enName} all fast at [${o.enName}] with gangway deployed! Dispatch Agent, Border & Customs.`),this._emitStats())}else if(s.state==="CARGO_OPS"){s.speed=0,s.cargoProgress=Math.min(1,s.cargoProgress+e*.036),this.stats.teuHandled+=Math.round(e*120);const o=s.containerMeshes.length;if(s.containerMeshes.forEach((a,l)=>{const c=l/o*.85;a.visible=s.cargoProgress<.5?l%2===0||c<s.cargoProgress*1.6:!0}),s.cargoProgress>=1){s.state="WAITING_OUTBOUND_PILOT";const a=yt.find(l=>l.id===s.berthId);this._recallCrewToShip(s,a),this._retractGangway(s),this._log("码头调度","Terminal Ops",`${s.name} 装卸完毕，船员已全部返船收起舷梯，请求【1 派引水艇】离港引航！`,`${s.enName} cargo complete, crew embarked & gangway stowed. Requesting [1 Pilot Boat] for departure!`),this._emitStats()}}else s.speed=Wn.lerp(s.speed,0,e*3),s.waitTimer+=e;if(s.mesh.position.set(s.x,.08+r,s.z),s.mesh.rotation.y=-s.heading,s.wakeMat&&(s.wakeMat.opacity=Math.min(.48,s.speed*.11)),s.selectRing.visible){const o=1+.04*Math.sin(this.simTime*4);s.selectRing.scale.setScalar(o)}s.state==="DEPARTING_SEA"&&(Math.abs(s.x)>250||Math.abs(s.z)>220)&&(this.rootGroup.remove(s.mesh),this.ships.splice(n,1),this.selectedShipId===s.id&&(this.selectedShipId=((t=this.ships[0])==null?void 0:t.id)||null),this._emitStats())}}_onShipRouteEnd(e){if(e.state==="APPROACHING_PILOT"){e.state="WAITING_PILOT",e.speed=0;const t=e.entryGate==="jintang",n=t?"VHF 11":"VHF 08";this._log(n,n,`${e.name} 已通过 ${t?"L5 西堠门":"L1 虾峙门"}报告线并抵达引水点，请求【1 派引水艇】登轮！`,`${e.enName} crossed ${t?"L5 Xihoumen":"L1 Xiazhimen"} Line at Pilot Station. Requesting [1 Pilot Boat]!`),this._emitStats()}else if(e.state==="INBOUND_TRANSIT"){e.state="BERTHING";const t=this.serviceBoats.find(n=>n.type==="tug"&&!n.busy);t&&(t.busy=!0,t.task={mode:"tug_escort",targetShip:e,phase:"going",timer:0}),this._log("拖轮中心","Tug Dispatch",`港口拖轮已就位，正协助 ${e.name} 缓缓靠泊舟山深水码头。`,`Harbor tugboat alongside, assisting ${e.enName} to berth at Zhoushan Terminal.`),this._emitStats()}else if(e.state==="OUTBOUND_TRANSIT"){e.state="PILOT_DISEMBARK",e.speed=0;const t=this.serviceBoats.find(n=>n.type==="pilot"&&!n.busy);t?(t.busy=!0,t.task={mode:"disembark_pilot",targetShip:e,phase:"going",timer:0},this._log("引水站","Pilot Station",`${t.name} 前往外海接送 ${e.name} 引水员离轮。`,`${t.enName} heading out to disembark pilot from ${e.enName}.`)):this._completeShipDeparture(e),this._emitStats()}}_completeShipDeparture(e){e.state="DEPARTING_SEA",e.pilotOnboard=!1,e.waypoints=e.entryGate==="jintang"?[ne(h(121,50,0),h(30,32,0))]:[ne(h(122,46,0),h(29,40,20)),ne(h(123,2,0),h(29,40,20))],e.wpIdx=0,this.stats.shipsCleared++,this.stats.score+=650,this.audio.playShipHorn(),this._log("VTS · VHF 08","VTS · VHF 08",`【离港圆满】${e.name} 引水已离轮，正经转向区（29°37′–43′N）安全汇入东/外航路！+650 积分。`,`[CLEARED] ${e.enName} pilot disembarked; exiting via Turning Area (29°37′–43′N) to East/Outer Route! +650 pts.`),this._emitStats()}_updateServiceBoats(e){var t;for(const n of this.serviceBoats){if(n.beaconMat){const c=Math.sin(this.simTime*(n.busy?12:3))>0;n.beaconMat.color.setHex(n.type==="pilot"?c?16762967:9066524:n.type==="border_boat"?c?16733268:5217023:c?6797311:2509939)}if(!n.busy||!n.task){n.mesh.position.set(n.x,.05+Math.sin(this.simTime*2.2)*.04,n.z),n.wakeMat&&(n.wakeMat.opacity=.04);continue}const s=n.task;let r=n.home;if(s.phase==="going")s.targetShip?r=[s.targetShip.x+2.6,s.targetShip.z+2.4]:s.targetPos&&(r=s.targetPos);else if(s.phase==="working"){s.timer+=e,s.targetShip&&(n.x=Wn.lerp(n.x,s.targetShip.x+2.4,e*2.5),n.z=Wn.lerp(n.z,s.targetShip.z+2.2,e*2.5));const c=s.mode==="tug_escort"?4.5:2.6;(s.timer>=c||s.mode==="tug_escort"&&((t=s.targetShip)==null?void 0:t.state)!=="BERTHING")&&(this._finishServiceBoatWork(n,s),s.phase="returning"),n.mesh.position.set(n.x,.05,n.z),n.wakeMat&&(n.wakeMat.opacity=.18);continue}const o=r[0]-n.x,a=r[1]-n.z;if(Math.hypot(o,a)<1.6)s.phase==="going"?(s.phase="working",s.timer=0):(n.x=n.home[0],n.z=n.home[1],n.busy=!1,n.task=null);else{const c=Math.atan2(a,o);n.heading=nr(n.heading,c,Math.min(1,e*5)),n.x+=Math.cos(n.heading)*n.speed*e,n.z+=Math.sin(n.heading)*n.speed*e}n.mesh.position.set(n.x,.06,n.z),n.mesh.rotation.y=-n.heading,n.wakeMat&&(n.wakeMat.opacity=.45)}}_finishServiceBoatWork(e,t){const n=t.targetShip;if(t.mode==="inbound_pilot"&&n)n.pilotOnboard=!0,n.state="WAITING_BERTH",this.stats.score+=150,this.audio.playClearanceBell(),this._log("引水登轮","Pilot Onboard",`引水员已安全登轮 ${n.name}！请按【2 靠泊拖轮】引导进港。`,`Harbor pilot embarked on ${n.enName}! Press [2 Berth·Tug] to clear inbound.`),this._emitStats();else if(t.mode==="outbound_pilot"&&n){n.pilotOnboard=!0;const s=n.berthId;this.berthOccupancy[s]=null,n.state="OUTBOUND_TRANSIT",n.waypoints=Mm(s,n.entryGate),n.wpIdx=0,this.audio.playShipHorn(),this._log("离港引航","Outbound Pilot",`引水员已就位，${n.name} 解缆离泊，沿 L1 出港南侧航道驶向转向区。`,`Pilot onboard; ${n.enName} casting off via L1 outbound south lane toward Turning Area.`),this._emitStats()}else t.mode==="disembark_pilot"&&n?this._completeShipDeparture(n):t.mode==="msa_intercept"&&this.fairwayIntruder?(this.rootGroup.remove(this.fairwayIntruder.mesh),this.fairwayIntruder=null,this.stats.score+=400,this.stats.anomaliesCaught++,this.audio.playClearanceBell(),this._log("浙江海事","China MSA","海巡 0718 成功处置违章占用定线制航道船舶，航道恢复畅通！+400 积分。","Haixun 0718 cleared the TSS fairway violation! Channel clear. +400 pts."),this._emitStats()):t.mode==="msa_patrol"&&(this.stats.score+=120,this.audio.playClearanceBell(),this._log("浙江海事","China MSA","海巡 0718 完成 2026 定线制航道与保税船燃锚地安全巡航。+120 积分。","Haixun 0718 completed 2026 TSS & Bonded Bunkering Anchorage safety patrol. +120 pts."),this._emitStats())}_updateCranes(e){for(const t of this.cranes){const n=this.berthOccupancy[t.berthId],s=n?this.getShipById(n):null;if(!!(s&&s.state==="CARGO_OPS")){t.phase+=e*1.15;const o=(t.phase+t.phaseOffset)%(Math.PI*2),a=Math.sin(o);t.trolley.position.z=-2.6+a*2.7;const c=Math.abs(a)>.72?-1.45:-.15;t.hoistGroup.position.y=Wn.lerp(t.hoistGroup.position.y,c,e*3.5),t.cargoBox.visible=Math.cos(o)>0}else t.trolley.position.z=Wn.lerp(t.trolley.position.z,-1.2,e*1.5),t.hoistGroup.position.y=Wn.lerp(t.hoistGroup.position.y,0,e*2),t.cargoBox.visible=!1}}_updatePeople(e){for(let t=this.people.length-1;t>=0;t--){const n=this.people[t];if(n.done){this.rootGroup.remove(n.group),this.people.splice(t,1);continue}if(n.lingerTimer>0){n.lingerTimer-=e,n.leftLeg.rotation.x*=.85,n.rightLeg.rotation.x*=.85,n.leftArm.rotation.x*=.85,n.rightArm.rotation.x*=.85;continue}const s=n.waypoints[n.wpIdx];if(!s){n.onFinish&&n.onFinish(),!n.loop&&n.wpIdx>=n.waypoints.length&&(n.done=!0);continue}const r=s[0],o=s[1],a=s.length>=3?s[2]:n.baseY,l=r-n.group.position.x,c=a-n.group.position.y,u=o-n.group.position.z,p=Math.hypot(l,u);if(p<.25)n.wpIdx===n.lingerWpIndex&&n.lingerAtMid>0&&(n.lingerTimer=n.lingerAtMid,n.lingerAtMid=0),n.wpIdx++,n.wpIdx>=n.waypoints.length&&(n.loop?n.wpIdx=0:(n.onFinish&&n.onFinish(),n.wpIdx>=n.waypoints.length&&(n.done=!0)));else{const m=Math.min(p,n.speed*e);n.group.position.x+=l/p*m,n.group.position.z+=u/p*m,n.group.position.y+=c*Math.min(1,e*4.5),n.group.rotation.y=Math.atan2(l,u),n.walkPhase+=e*n.speed*5.2;const f=Math.sin(n.walkPhase)*.55;n.leftLeg.rotation.x=f,n.rightLeg.rotation.x=-f,n.leftArm.rotation.x=-f*.75,n.rightArm.rotation.x=f*.75}}}_updateVehicles(e){for(let t=this.vehicles.length-1;t>=0;t--){const n=this.vehicles[t];if(n.pauseTimer>0&&n.wpIdx===n.pauseAtIdx+1){n.pauseTimer-=e;continue}const s=n.waypoints[n.wpIdx];if(!s){n.temporary&&(this.rootGroup.remove(n.mesh),this.vehicles.splice(t,1));continue}const r=s[0]-n.mesh.position.x,o=s[1]-n.mesh.position.z,a=Math.hypot(r,o);a<.45?(n.wpIdx++,n.wpIdx>=n.waypoints.length&&(n.loop?n.wpIdx=0:n.temporary&&(this.rootGroup.remove(n.mesh),this.vehicles.splice(t,1)))):(n.mesh.position.x+=r/a*n.speed*e,n.mesh.position.z+=o/a*n.speed*e,n.mesh.rotation.y=-Math.atan2(o,r))}}_updateSpawnerAndEvents(e){if(this.spawnTimer-=e,this.spawnTimer<=0&&this.ships.length<5){this.spawnTimer=20+Math.random()*10;const t=Math.random()<.3,n=t?ne(h(121,48,0),h(30,23,0)):ne(h(122,46,0),h(29,41,15)),s=this._createManagedShip({entryGate:t?"jintang":"xiazhimen",state:"APPROACHING_PILOT",pos:n});this._log(t?"VTS · VHF 11":"VTS · VHF 08",t?"VTS · VHF 11":"VTS · VHF 08",t?`雷达发现外轮 ${s.name}（${s.flag}）经鱼腥脑驶向 L5 西堠门引水点。`:`雷达发现外轮 ${s.name}（${s.flag}）在转向区（29°37′–43′N）转向汇入 L1 虾峙门进港航道。`,t?`Radar detects ${s.enName} (${s.flagEn}) approaching L5 Xihoumen Pilot Station.`:`Radar detects ${s.enName} (${s.flagEn}) turning inside Turning Area (29°37′–43′N) into L1 Xiazhimen.`),this._emitStats()}if(this.intruderTimer-=e,this.intruderTimer<=0&&!this.fairwayIntruder){this.intruderTimer=55;const t=Pi("feeder",this.textures),[n,s]=ne(h(122,5,0)+(Math.random()-.5)*.04,h(29,55,22));t.group.position.set(n,.08,s);const r=new Ss(2.8,3.3,24);r.rotateX(-Math.PI/2);const o=new Q(r,new tt({color:15099992,transparent:!0,opacity:.78,side:It}));o.position.y=.22,t.group.add(o),this.rootGroup.add(t.group),this.fairwayIntruder={x:n,z:s,mesh:t.group,ring:o},this._log("海事预警","VTS WARNING","【定线制预警】小型船舶违规滞留螺头水道 No.3 TSS 内！请按【6 海事巡航】派海巡艇劝离。","[TSS ALERT] Rogue vessel obstructing Luotou No.3 TSS! Press [6 MSA Patrol] to clear fairway."),this._emitStats()}if(this.fairwayIntruder){this.fairwayIntruder.mesh.rotation.y+=e*.4;const t=1+.12*Math.sin(this.simTime*5);this.fairwayIntruder.ring.scale.setScalar(t)}}_runAutoVTS(){if(Math.floor(this.simTime*2)===this._lastAutoTick)return;this._lastAutoTick=Math.floor(this.simTime*2);const e=this.ships.find(s=>s.state==="WAITING_PILOT"||s.state==="WAITING_OUTBOUND_PILOT");if(e){this.dispatchPilot(e.id);return}const t=this.ships.find(s=>s.state==="WAITING_BERTH");if(t&&yt.some(s=>!this.berthOccupancy[s.id])){this.dispatchBerth(t.id);return}const n=this.ships.find(s=>s.state==="INSPECTION");if(n){if(!n.agentDone&&!n.agentInProgress){this.dispatchAgent(n.id);return}if(!n.borderDone&&!n.borderInProgress){this.dispatchBorder(n.id);return}if(!n.customsDone&&!n.customsInProgress){this.dispatchCustoms(n.id);return}}this.fairwayIntruder&&this.dispatchMSA()}_emitStats(){this.stats.activeShips=this.ships.length,this.stats.berthsUsed=Object.values(this.berthOccupancy).filter(Boolean).length,this.onStatsChange({...this.stats})}}class Em{constructor(){this.ctx=null,this.muted=!0,this.ambienceGain=null,this.initialized=!1}init(){if(this.initialized)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.initialized=!0;const t=this.ctx.sampleRate*3,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);let r=0;for(let l=0;l<t;l++){const c=Math.random()*2-1;s[l]=(r+.02*c)/1.02,r=s[l],s[l]*=2.4}const o=this.ctx.createBufferSource();o.buffer=n,o.loop=!0;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=340,this.ambienceGain=this.ctx.createGain(),this.ambienceGain.gain.value=0,o.connect(a),a.connect(this.ambienceGain),this.ambienceGain.connect(this.ctx.destination),o.start()}toggleMute(){return this.initialized||this.init(),this.muted=!this.muted,this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),this.ambienceGain&&this.ctx&&this.ambienceGain.gain.setTargetAtTime(this.muted?0:.06,this.ctx.currentTime,.25),this.muted}playVhfChirp(){if(this.muted||!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(1180,e),t.frequency.exponentialRampToValueAtTime(860,e+.08),n.gain.setValueAtTime(.055,e),n.gain.exponentialRampToValueAtTime(.001,e+.11),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.12)}playShipHorn(){if(this.muted||!this.ctx)return;const e=this.ctx.currentTime;for(const t of[98,147]){const n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),r=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(t,e),s.type="lowpass",s.frequency.value=320,r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.045,e+.18),r.gain.exponentialRampToValueAtTime(.001,e+1.35),n.connect(s),s.connect(r),r.connect(this.ctx.destination),n.start(e),n.stop(e+1.4)}}playClearanceBell(){if(this.muted||!this.ctx)return;const e=this.ctx.currentTime;[659.25,880].forEach((n,s)=>{const r=e+s*.11,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(.05,r),a.gain.exponentialRampToValueAtTime(8e-4,r+.55),o.connect(a),a.connect(this.ctx.destination),o.start(r),o.stop(r+.58)})}}let $i="zh";const ma=new Set;function m2(){return $i}function bm(i){if(!(i!=="zh"&&i!=="en")&&$i!==i){$i=i,document.documentElement.lang=i==="zh"?"zh-CN":"en";for(const e of ma)e(i)}}function g2(){return bm($i==="zh"?"en":"zh"),$i}function Tm(i){return ma.add(i),()=>ma.delete(i)}function Ms(i,e){return $i==="en"&&e||i}const ut={pageTitle:{zh:"宁波舟山港船舶报告制",en:"SHIPS’ ROUTEING SYSTEM FOR NINGBOZHOUSHAN PORT"},brandTitle:{zh:"宁波舟山港船舶报告制",en:"SHIPS’ ROUTEING SYSTEM FOR NINGBOZHOUSHAN PORT"},brandSub:{zh:"2026船舶定线制 · 5大保税船燃锚地 · 1:1经纬度海图沙盘",en:"2026 Ships’ Routeing · 5 Bonded Bunkering Anchorages · 1:1 Chart"},tabs:{overview:{zh:"全港海图",en:"Chart"},xiazhimen:{zh:"L1·L2与转向区",en:"L1·L2 Zone"},north:{zh:"北部保税锚地",en:"North Anchorages"},jintang:{zh:"金塘西堠门",en:"Jintang"}},btns:{pins:{zh:"锚地/报告线",en:"Pins"},pinsTitle:{zh:"显示/隐藏5大保税锚地、转向区与报告线标注",en:"Toggle 5 Bonded Bunkering Anchorages, Turning Area & Reporting Lines"},tss:{zh:"2026定线",en:"TSS"},tssTitle:{zh:"显示/隐藏2026船舶定线制、警戒区与转向区",en:"Toggle 2026 TSS, Precautionary Areas & Turning Area"},guide:{zh:"2026航法指南",en:"2026 Guide"},guideTitle:{zh:"查看2026定线制、L1/L2进出港与5大保税锚地指南",en:"Open 2026 Routing, L1/L2 Approach & 5 Bunkering Anchorages Manual"},langToggle:{zh:"EN",en:"中文"},langTitle:{zh:"Switch to English / 切换英文界面",en:"切换至中文界面 / Switch to Chinese"},audioTitle:{zh:"开启/静音海浪与甚高频音效",en:"Mute / Unmute Ocean & VHF Audio"},fsTitle:{zh:"全屏模式",en:"Fullscreen Mode"},close:{zh:"关闭",en:"Close"}},lighting:{bright:{zh:"晴海明昼",en:"Daylight"},dusk:{zh:"暮色金晖",en:"Golden Dusk"},night:{zh:"深夜航标",en:"Night Beacons"}},hud:{vhfCh:{zh:"VHF 08/11/14/67",en:"VHF 08/11/14/67"},vhfTitle:{zh:"宁波舟山海事 VTS 报告与通联",en:"Ningbo-Zhoushan MSA VTS Radio"},footerStrip:{zh:"❖ 2026宁波舟山港定线制（No.0–24 TSS · L1/L2 · 东/外航路 · 转向区）· 5大保税船燃锚地 · WGS84 1:1等比例3D海图沙盘 ❖",en:"❖ 2026 Ningbo-Zhoushan Ships’ Routeing (No.0–24 TSS · L1/L2 · East/Outer Routes · Turning Area) · 5 Bonded Bunkering Anchorages · WGS84 1:1 ❖"}},modal:{title:{zh:"宁波舟山港船舶报告制 · 2026 航法与保税船燃锚地指南",en:"SHIPS’ ROUTEING SYSTEM FOR NINGBOZHOUSHAN PORT · 2026 Guide"},tabs:[{id:"publicRoutes",zh:"浙江沿海主要公共航路",en:"Zhejiang Public Routes"},{id:"tss2026",zh:"2026定线与报告制",en:"2026 TSS & VTS"},{id:"approach",zh:"L1/L2与转向区",en:"L1/L2 & Turning"},{id:"bunkering",zh:"5大保税船燃锚地",en:"5 Bunkering Areas"}],content:{publicRoutes:{zh:`
          <p><strong>《浙江沿海主要公共航路示意图（1 : 420,000）》核心航路体系（已按官方坐标 1:1 绘入 3D 海图）：</strong></p>
          <ul>
            <li><strong>① 外航路（宽 3nm） & ② 外航路支线（宽 1.5nm）</strong>：外航路 30°44.0′N/123°16.0′E → 30°10.0′N/123°00.0′E → 28°53.0′N/122°35.0′E；支线沿 123°00.0′E 连接长江口与外甩礁。大型船舶建议走外航路及<strong>海礁（30°44.1′N, 123°09.4′E）以东</strong>。</li>
            <li><strong>③ 东航路（宽 2nm） & ④ 东航路支线（宽 1nm）</strong>：东航路 30°51.6′N/122°32.0′E → 30°40.2′N/122°37.9′E → 30°12.0′N/122°36.5′E → 29°39.4′N/122°40.85′E；支线 30°49.0′N/122°19.5′E → 30°38.0′N/122°21.5′E → 30°29.5′N/122°37.3′E。</li>
            <li><strong>⑤ 西航路（宽 1nm） & ⑥ 西航路支线（宽 0.5nm）</strong>：西航路经洋山—鱼腥脑—西堠门—螺头水道—佛渡—双屿门南下浙江沿海；支线经鱼腥脑—金塘大桥—土泥门接入4号警戒区。</li>
            <li><strong>⑦ 舟山北部进港航路</strong>：马迹山进港航道（30°15.7′N/123°03.7′E 起）+ 洋山港主航道 + 杭州湾金山航道。</li>
            <li><strong>⑧ 舟山中北部进港航路</strong>：蛇移门南航道（30°20.35′N/122°56.5′E）西行经舟山中部港区西航道北段接入鱼腥脑。</li>
            <li><strong>⑨ 舟山中部进港航路</strong>：马岙口外公共段（30°02.09′N/122°34.92′E）分岔接入<strong>灌门航道</strong>、<strong>龟山航门航道</strong>、<strong>长白水道</strong>及西航道南段。</li>
          </ul>
          <p class="modal-tip">提示：点击海面任意航路或保税锚地标签即可一键飞抵该海域，并在左下角查看中英文航法说明。</p>
        `,en:`
          <p><strong>Main Public Routes Along the Coast of Zhejiang (1 : 420,000 · Plotted 1:1 in CGCS2000):</strong></p>
          <ul>
            <li><strong>① Outer Route (3nm each side) & ② Outer Route Branch (1.5nm)</strong>: 30°44.0′N/123°16.0′E → 30°10.0′N/123°00.0′E → 28°53.0′N/122°35.0′E; Branch runs along 123°00.0′E (Changjiangkou–Waishuaijiao). Large vessels advised to stay east of <strong>Haijiao (30°44.1′N, 123°09.4′E)</strong>.</li>
            <li><strong>③ East Route (2nm) & ④ East Route Branch (1nm)</strong>: 30°51.6′N/122°32.0′E → 30°40.2′N/122°37.9′E → 30°12.0′N/122°36.5′E → 29°39.4′N/122°40.85′E; Branch joins at 30°29.5′N/122°37.3′E.</li>
            <li><strong>⑤ West Route (1nm) & ⑥ West Route Branch (0.5nm)</strong>: Yangshan → Yuxingnao → Xihoumen → Luotou → Fodu → South Zhejiang coast; Branch routes via Yuxingnao → Jintang Bridge → Tunimen.</li>
            <li><strong>⑦ Zhoushan Northern Approach</strong>: Majishan Port Entrance Fairway + Yangshan Main Fairway + Jinshan Fairway (Hangzhou Bay).</li>
            <li><strong>⑧ Zhoushan North-Central Approach</strong>: Sheyimen South Fairway (30°20.35′N/122°56.5′E) → West Channel (North Section) to Yuxingnao.</li>
            <li><strong>⑨ Zhoushan Central Approach</strong>: Ma’ao Outer Segment (30°02.09′N/122°34.92′E) branching into <strong>Guanmen Fairway</strong>, <strong>Guishan Hangmen Fairway</strong>, <strong>Changbai Channel</strong> & West Channel (South Section).</li>
          </ul>
          <p class="modal-tip">Tip: Click any route or bonded bunkering anchorage pin on the 3D chart to fly there and inspect its official parameters.</p>
        `},ops:{zh:`
          <p>本沙盘依据《宁波舟山港船舶定线制（2026年）》《宁波舟山港船舶报告制（2026年）》及《舟山群岛水域保税船燃受注船舶进出锚地航法指引告知书（2025年11月）》构建，将舟山岛核心泊位、5大保税船燃加注锚地与外海定线制完整还原。</p>
          <ol>
            <li><strong>引水登轮（键 1）</strong>：外轮过 L1 报告线（VHF 08）或 L5 报告线（VHF 11）抵达引水点后，派<strong>引水艇</strong>送引水员登轮。</li>
            <li><strong>拖轮靠泊（键 2）</strong>：引水登轮后分配舟山岛南岸<strong>舟山 1#～4#</strong>泊位，外轮沿 2026 定线制进港，由<strong>港口拖轮</strong>护航靠泊并放下舷梯。</li>
            <li><strong>联检与代理上下（键 3 / 4 / 5）</strong>：靠泊后依次派<strong>船代登轮</strong>递交概况表与船员名单、<strong>边防查船</strong>（巡逻艇+边检官兵人证对照）、<strong>海关卫检</strong>开舱放行。</li>
            <li><strong>岸桥装卸与船员下地</strong>：三项联检放行后，岸桥开始装卸，外轮船员经舷梯下地到码头海员之家散步休整。</li>
            <li><strong>海事巡航（键 6）</strong>：当违规船舶滞留定线制航道时，按<strong>键 6</strong>派海巡 0718 拦截处置。</li>
          </ol>
          <p class="modal-tip">视角提示：点击顶部「L1·L2与转向区」可直观查看 2026 年新建 No.22/23/24 十字定线制、转向区、福利门航道与虾峙门北/条帚门保税锚地；点击海面任意锚地或船厂标注可一键飞抵并播报航法细则。</p>
        `,en:`
          <p>Built strictly from the official <em>Ships' Routeing System & Ship Reporting System for Ningbo-Zhoushan Port (2026)</em>, Zhejiang Coastal Public Routes Notices, L1/L2 Approach Diagrams, and the <em>Zhoushan Bonded Bunkering Anchorage Navigation Guide (Nov 2025)</em>.</p>
          <ol>
            <li><strong>Pilot Boarding (Key 1)</strong>: When inbound vessels report at L1 (VHF 08) or L5 (VHF 11) and arrive at the pilot station, dispatch a <strong>Pilot Boat</strong>.</li>
            <li><strong>Berth & Tug Escort (Key 2)</strong>: Assign one of the 4 deep-water berths on <strong>Zhoushan Island</strong>; vessels transit the 2026 TSS and berth with <strong>Tugboat</strong> escort & gangway deployment.</li>
            <li><strong>Joint Inspection (Keys 3 / 4 / 5)</strong>: Dispatch the <strong>Shipping Agent</strong> (manifest & crew list), <strong>China Border Inspection</strong> (patrol boat + boarding officers), and <strong>Customs & Quarantine</strong>.</li>
            <li><strong>STS Cranes & Crew Shore Leave</strong>: Once cleared, gantry cranes cycle containers while crew members walk down the gangway to stroll on the pier.</li>
            <li><strong>MSA Patrol (Key 6)</strong>: Dispatch <strong>Haixun 0718</strong> whenever rogue vessels obstruct the 2026 TSS fairway.</li>
          </ol>
          <p class="modal-tip">Tip: Click the "L1·L2 Zone" preset to inspect the 2026 No.22/23/24 offshore TSS grid, Turning Area (29°37'N–29°43'N), Fulimen Fairway, and Xiazhimen North / Tiaozhoumen Bunkering Anchorages. Click any chart pin to fly directly to it.</p>
        `},tss2026:{zh:`
          <p><strong>《宁波舟山港船舶定线制（2026年）》核心布局（CGCS2000 坐标系）：</strong></p>
          <ul>
            <li><strong>No.0 & No.1 通航分道（虾峙门深水航道 L1）</strong>：外航槽宽 440m、水深 -23.0m，走向 287°/107° → 310°/130°，经 1 号双向航路接入 <strong>1 号警戒区（29°51.3'N / 122°11.5'E）</strong>。</li>
            <li><strong>No.2～No.5 通航分道（螺头水道）</strong>：经 <strong>2 号警戒区（29°55.1'N / 122°09.0'E）</strong>沿 270°/090° 西行至 3 号、<strong>4 号警戒区（29°58.4'N / 121°58.0'E）</strong>。</li>
            <li><strong>No.6～No.12 通航分道（金塘大桥 & 西堠门大桥）</strong>：No.6–8 沿 121°48.2'E 经 5 号警戒区过金塘大桥主通航孔；No.9–12 经西堠门大桥（30°04.25'N / 121°54.6'E）通往北部鱼腥脑 No.19–20 及 8/9 号警戒区。</li>
            <li><strong>No.13～No.18 通航分道（条帚门深水航道 L2）</strong>：水深 -20.1m，297°/117° → 326°/146° 接入 <strong>7 号警戒区（29°48.3'N / 122°08.0'E）</strong>与 6 号警戒区（佛渡/双屿门）。</li>
            <li><strong>2026 外海新增 No.22 / No.23 / No.24 十字定线制</strong>：No.22（29°40.9'N 东西向连接虾峙门）、No.23（29°36.8'N 东西向连接条帚门）、No.24（122°38.9'E 南北向衔接东航路）。</li>
          </ul>
          <p><strong>2026 船舶报告制 6 条官方 VTS 报告线与守听频道：</strong></p>
          <ul>
            <li><strong>L1 报告线（VHF 08）</strong>：6 点连线围合虾峙门/条帚门口外海域（29°46′30.6″N/122°19′19.2″E → 29°46′36.4″N/122°48′45.0″E → 29°33′45.1″N/122°44′34.4″E → 29°33′39.9″N/122°19′42.1″E → 29°37′32.7″N/122°13′58.2″E → 29°41′19.7″N/122°17′23.7″E）。</li>
            <li><strong>L2 报告线（VHF 13）</strong>：29°43′15.6″N/121°53′16.2″E、温州峙灯桩与鸦鹊礁灯桩连线。</li>
            <li><strong>L3 报告线（VHF 06）</strong>：甬江口北导流堤灯桩与长跳嘴灯桩连线。</li>
            <li><strong>L4 报告线（VHF 06）</strong>：30°05′12.0″N/121°35′54.0″E 与 30°07′03.0″N/121°49′15.0″E 连线。</li>
            <li><strong>L5 报告线（VHF 11）</strong>：小菜花灯桩与舟山岛西端（30°10′00″N/121°56′00″E）连线。</li>
            <li><strong>Z5 报告线（VHF 67）</strong>：30°25′00″N/121°35′27″E 与小黄沙南角（30°24′52.8″N/122°18′19.8″E）连线。</li>
          </ul>
        `,en:`
          <p><strong>Ships' Routeing System for Ningbo-Zhoushan Port (2026 · CGCS2000):</strong></p>
          <ul>
            <li><strong>No.0 & No.1 TSS (Xiazhimen Deep-Water Channel · L1)</strong>: 440m wide, -23.0m depth, 287°/107° → 310°/130°, via No.1 Two-Way Route into <strong>Precautionary Area No.1 (29°51.3'N, 122°11.5'E)</strong>.</li>
            <li><strong>No.2–No.5 TSS (Luotou Channel)</strong>: Through <strong>Precautionary Area No.2 (29°55.1'N, 122°09.0'E)</strong> westbound 270°/090° to Precautionary Areas No.3 & <strong>No.4 (29°58.4'N, 121°58.0'E)</strong>.</li>
            <li><strong>No.6–No.12 TSS (Jintang & Xihoumen Bridges)</strong>: No.6–8 transit Jintang Bridge along 121°48.2'E via Area No.5; No.9–12 transit Xihoumen Bridge (30°04.25'N, 121°54.6'E) north toward Yuxingnao No.19–20 & Areas No.8/9.</li>
            <li><strong>No.13–No.18 TSS (Tiaozhoumen Deep-Water Channel · L2)</strong>: -20.1m depth, 297°/117° → 326°/146° into <strong>Precautionary Area No.7 (29°48.3'N, 122°08.0'E)</strong> & Area No.6 (Fodu/Shuangyumen).</li>
            <li><strong>2026 New Offshore Cross-Grid (No.22 / No.23 / No.24 TSS)</strong>: No.22 (E–W along 29°40.9'N to Xiazhimen), No.23 (E–W along 29°36.8'N to Tiaozhoumen), and No.24 (N–S along 122°38.9'E on East Route).</li>
          </ul>
          <p><strong>2026 Official VTS Reporting Lines & VHF Working Channels:</strong></p>
          <ul>
            <li><strong>L1 Line (VHF 08)</strong>: 6-point perimeter enclosing Xiazhimen/Tiaozhoumen outer waters (29°46′30.6″N/122°19′19.2″E → 122°48′45.0″E → 29°33′45.1″N/122°44′34.4″E → 122°19′42.1″E → 29°37′32.7″N/122°13′58.2″E → 29°41′19.7″N/122°17′23.7″E).</li>
            <li><strong>L2 Line (VHF 13)</strong>: 29°43′15.6″N/121°53′16.2″E → Wenzhouzhi Light Beacon → Yaquejiao Light Beacon.</li>
            <li><strong>L3 Line (VHF 06)</strong>: Yongjiang North Training Wall Light Beacon ↔ Changtiaozui Light Beacon.</li>
            <li><strong>L4 Line (VHF 06)</strong>: 30°05′12.0″N/121°35′54.0″E ↔ 30°07′03.0″N/121°49′15.0″E.</li>
            <li><strong>L5 Line (VHF 11)</strong>: Xiaocaihua Light Beacon ↔ Zhoushan Island West Tip (30°10′00″N/121°56′00″E).</li>
            <li><strong>Z5 Line (VHF 67)</strong>: 30°25′00″N/121°35′27″E ↔ Xiaohuangsha South Cape (30°24′52.8″N/122°18′19.8″E).</li>
          </ul>
        `},approach:{zh:`
          <p><strong>进出宁波舟山港三大公共航路与严禁事项（切勿抄近道）：</strong></p>
          <ul>
            <li><strong>① 东航路（East Route，中线两侧各 2 海里）</strong>：30°51.6'N/122°32.0'E → 30°40.2'N/122°37.9'E → 30°12.0'N/122°36.5'E → 29°39.4'N/122°40.85'E → 28°42.5'N/122°02.7'E。<strong>公共航路内严禁抛锚！</strong></li>
            <li><strong>② 外航路（Outer Route，中线两侧各 3 海里）</strong>：30°44.0'N/123°16.0'E → 30°10.0'N/123°00.0'E → 28°53.0'N/122°35.0'E。</li>
            <li><strong>③ 外航路以东 10 海里外海域</strong>：东行离港船推荐驶出外航路以东 10nm 后再转向。</li>
            <li><strong>转向区（Turning Area：29°37.0'N ～ 29°43.0'N）</strong>：南北行、西行进港船均须在此纬线区间大角度转向汇入 L1（虾峙门）或 L2（条帚门）进港航道。</li>
            <li><strong>L1 虾峙门进出航法</strong>：进港走深水航槽北侧，出港走南侧；<strong>吃水超过 19.0m</strong> 须提前向 VTS 申请走深水航槽；<strong>过 122°24.0'E 后严禁追越！</strong></li>
            <li><strong>L2 条帚门进出航法</strong>：推荐航线 29°41.33'N/122°19.10'E 至 29°41.37'N/122°31.06'E，北侧进港、南侧出港，过 122°24.0'E 禁止追越。</li>
          </ul>
        `,en:`
          <p><strong>Three Official Approaches to Ningbo-Zhoushan Port (DO NOT TAKE SHORTCUTS):</strong></p>
          <ul>
            <li><strong>① East Route (2nm each side of centerline)</strong>: 30°51.6'N/122°32.0'E → 30°40.2'N/122°37.9'E → 30°12.0'N/122°36.5'E → 29°39.4'N/122°40.85'E → 28°42.5'N/122°02.7'E. <strong>NO ANCHORING inside main public routes!</strong></li>
            <li><strong>② Outer Route (3nm each side of centerline)</strong>: 30°44.0'N/123°16.0'E → 30°10.0'N/123°00.0'E → 28°53.0'N/122°35.0'E.</li>
            <li><strong>③ 10nm East of Outer Route</strong>: Eastbound outbound vessels should keep 10nm east of the Outer Route before altering course.</li>
            <li><strong>Turning Area (LAT 29°37.0'N – 29°43.0'N)</strong>: Northbound, southbound & westbound inbound vessels must turn at a wide angle inside this band to join L1 (Xiazhimen) or L2 (Tiaozhoumen).</li>
            <li><strong>Xiazhimen "L1" Rules</strong>: Inbound on north side, outbound on south side. <strong>Draft > 19.0m</strong> requires VTS approval for Deep-Water Channel. <strong>NO OVERTAKING after passing 122°24.0'E!</strong></li>
            <li><strong>Tiaozhoumen "L2" Rules</strong>: Recommended route 29°41.33'N/122°19.10'E to 29°41.37'N/122°31.06'E (north side inbound, south side outbound); no overtaking past 122°24.0'E.</li>
          </ul>
        `},bunkering:{zh:`
          <p><strong>舟山群岛水域 5 大国际保税船燃加注锚地（2025年11月指引）：</strong></p>
          <ol>
            <li><strong>条帚门锚地（8 个加油锚位 · 32.8 km²）</strong>：5 点范围 29°37.1'N–29°40.7'N / 122°14.0'E–122°20.1'E。吃水 &lt;18m 走条帚门口外推荐航线右侧，吃水 &gt;18m 走虾峙门深水航槽；大潮汛禁用 1# 锚位。</li>
            <li><strong>虾峙门北锚地（3 个加油锚位 · 14.89 km² · 水深 17–24m）</strong>：29°44'30"N–29°46'30"N / 122°20'33"E–122°23'03"E。进出均须经<strong>福利门航道（29°46.5'N–29°48.0'N 禁止抛锚走廊）</strong>往返公共航路，过红灯会遇。</li>
            <li><strong>马峙锚地（1# 44 锚位 + 2# 4 锚位 · 沈家门港区 · 水深 9–41m）</strong>：1# 位于 29°54'00"N–29°55'30"N / 122°12'42"E–122°16'30"E。避开涨落急流进锚，绕过 3# 非开放临时待泊区；起锚前 15 分钟须经 <strong>VHF 14</strong> 报 VTS 同意。</li>
            <li><strong>秀山东锚地（25 个锚位 · 27.6 km² · 马岙港区 · 水深 6–21m）</strong>：30°07'54"N–30°10'15"N / 122°13'19"E–122°17'18"E。经马岙口外/灌门/龟山航门进出，须避离东南侧两处 30 万吨级大型修造船临时锚位。</li>
            <li><strong>衢山临时锚地（4 个锚位 · 8.29 km² · 鼠浪湖北 · 水深 21.6–32.1m）</strong>：30°27'00"N–30°28'00"N / 122°27'36"E–122°30'24"E。顶流进出并避让洋山检疫锚地与三星山北锚位；允许「舟山船型」或 3000DWT 以上供油船作业，全程守听 <strong>VHF 16 / 12</strong>。</li>
          </ol>
          <p class="modal-tip">安全铁律：受注船抛好锚后供油船方可进锚地；相邻锚位抛锚须间隔 30 分钟以上；沙盘中 5 大保税锚地均已实景部署「受注船 + 舟山船型保税供油船」舷靠加注作业！</p>
        `,en:`
          <p><strong>5 Official Zhoushan Bonded Marine Fuel Bunkering Anchorages (Nov 2025 Guide):</strong></p>
          <ol>
            <li><strong>Tiaozhoumen Outer Anchorage (8 Berths · 32.8 km²)</strong>: 5-pt polygon 29°37.1'N–29°40.7'N / 122°14.0'E–122°20.1'E. Draft &lt;18m use north/south sides of Tiaozhoumen Recommended Route; draft &gt;18m use Xiazhimen Deep-Water Channel. Berth 1# closed during spring tides.</li>
            <li><strong>Xiazhimen North Anchorage (3 Berths · 14.89 km² · 17–24m)</strong>: 29°44'30"N–29°46'30"N / 122°20'33"E–122°23'03"E. Enter/exit via <strong>Fulimen Fairway (29°46.5'N–29°48.0'N No-Anchoring Corridor)</strong> to East/Outer Route; pass port-to-port east of Shangpan Reef.</li>
            <li><strong>Mazhi Anchorage (1# 44 Berths + 2# 4 Berths · Shenjiamen · 9–41m)</strong>: 1# at 29°54'00"N–29°55'30"N / 122°12'42"E–122°16'30"E. Avoid max flood/ebb currents; bypass non-open 3# Waiting Area; report on <strong>VHF 14</strong> 15 min prior to weighing anchor.</li>
            <li><strong>Xiushandong Anchorage (25 Berths · 27.6 km² · 6–21m)</strong>: 30°07'54"N–30°10'15"N / 122°13'19"E–122°17'18"E. Access via Ma'ao / Guanmen / Guishan channels; keep clear of two 300k DWT shipyard temp berths to SE.</li>
            <li><strong>Qushan Temporary Anchorage (4 Berths · 8.29 km² · 21.6–32.1m)</strong>: 30°27'00"N–30°28'00"N / 122°27'36"E–122°30'24"E. Approach stemming tide, clear of Yangshan Quarantine & Sanxingshan North berths; 3000DWT+ "Zhoushan-Type" bunker tankers permitted; watch <strong>VHF 16 / 12</strong>.</li>
          </ol>
          <p class="modal-tip">Safety Rule: Bunker tanker enters only after receiving vessel is anchored (≥30 min spacing between adjacent berths). All 5 anchorages in the 3D scene feature live Ship-to-Ship (STS) bonded bunkering pairs!</p>
        `}}}},Ba={overview:{pos:[35,365,255],target:[36,0,-22]},xiazhimen:{pos:[118,134,228],target:[108,1,126]},north:{pos:[45,165,18],target:[45,1,-110]},jintang:{pos:[-78,65,82],target:[-62,2,10]}},za=[{id:"bright",fogColor:11061466,fogDensity:72e-5,hemiSky:15135996,hemiGround:8160114,hemiInt:1.65,sunColor:16774366,sunInt:2.35,sunPos:[110,145,95],fillInt:.78,beamOpacity:.03,skyTop:"#4e88b5",skyMid:"#8ec0db",skyHor:"#dce8ea",waterDeep:"#206282",waterShallow:"#4db6ad",warmReflect:.28},{id:"dusk",fogColor:3889520,fogDensity:95e-5,hemiSky:10470626,hemiGround:5199964,hemiInt:1.42,sunColor:16764040,sunInt:2.05,sunPos:[105,95,88],fillInt:.92,beamOpacity:.11,skyTop:"#1e354d",skyMid:"#466987",skyHor:"#bd9272",waterDeep:"#1d4d66",waterShallow:"#459e99",warmReflect:.88},{id:"night",fogColor:1254454,fogDensity:.0014,hemiSky:4746902,hemiGround:2239027,hemiInt:.88,sunColor:10931182,sunInt:1.15,sunPos:[80,105,85],fillInt:.62,beamOpacity:.17,skyTop:"#0a1626",skyMid:"#183047",skyHor:"#2f495f",waterDeep:"#0f283a",waterShallow:"#256268",warmReflect:1.35}],Sn=document.getElementById("canvas-container"),ir=document.getElementById("labels-layer"),Wt=new su;Wt.fog=new Ta(11061466,72e-5);const Kt=new Zt(44,Sn.clientWidth/Sn.clientHeight,.8,1500);Kt.position.set(...Ba.overview.pos);const Jt=new Dp({antialias:!0,powerPreference:"high-performance"});Jt.setSize(Sn.clientWidth,Sn.clientHeight);Jt.setPixelRatio(Math.min(window.devicePixelRatio,2));Jt.shadowMap.enabled=!0;Jt.shadowMap.type=Sc;Jt.toneMapping=yc;Jt.toneMappingExposure=1.24;Jt.outputColorSpace=Ht;Sn.appendChild(Jt.domElement);const Qt=new Fp(Kt,Jt.domElement);Qt.target.set(...Ba.overview.target);Qt.enableDamping=!0;Qt.dampingFactor=.065;Qt.maxPolarAngle=Math.PI*.465;Qt.minDistance=14;Qt.maxDistance=620;let sn=null;function _2(i,e,t=.85){sn={startPos:Kt.position.clone(),endPos:new P(...i),startTarget:Qt.target.clone(),endTarget:new P(...e),t:0,duration:t}}Qt.addEventListener("start",()=>{sn=null});const dr=new Gu(9024212,3884104,1.28);Wt.add(dr);const Gt=new n2(16237954,1.85);Gt.position.set(92,84,78);Gt.castShadow=!0;Gt.shadow.mapSize.set(2048,2048);Gt.shadow.camera.near=20;Gt.shadow.camera.far=540;const Rr=220;Gt.shadow.camera.left=-Rr;Gt.shadow.camera.right=Rr;Gt.shadow.camera.top=Rr;Gt.shadow.camera.bottom=-Rr;Gt.shadow.bias=-5e-4;Wt.add(Gt);const ka=new n2(7579852,.85);ka.position.set(-90,58,-80);Wt.add(ka);const Ha=cm(),Cn=um();Wt.add(Cn.mesh);const Fi=vm();Wt.add(Fi.group);const wm=dm(Ha);Wt.add(wm);const x2=pm();Wt.add(x2.group);const Va=mm(Ha);Wt.add(Va.group);const Ga=gm();Wt.add(Ga.group);const v2=new Em,fr=[];function S2(){const i=document.getElementById("vhf-log");i&&(i.innerHTML=fr.map(e=>{const t=Ms(e.srcZh,e.srcEn),n=Ms(e.msgZh,e.msgEn);return`<div class="vhf-entry"><span class="vhf-src">[${t}]</span>${n}</div>`}).join(""))}function M2(i){fr.unshift(i),fr.length>3&&fr.pop(),S2()}const Am=new ym(Wt,Ha,[],v2,{onLog:M2,onStatsChange:()=>{}});let pr=0;function y2(i){const e=za[i];Wt.fog.color.setHex(e.fogColor),Wt.fog.density=e.fogDensity,dr.color.setHex(e.hemiSky),dr.groundColor.setHex(e.hemiGround),dr.intensity=e.hemiInt,Gt.color.setHex(e.sunColor),Gt.intensity=e.sunInt,Gt.position.set(...e.sunPos),ka.intensity=e.fillInt,Fi.skyUniforms.uTopColor.value.set(e.skyTop),Fi.skyUniforms.uMidColor.value.set(e.skyMid),Fi.skyUniforms.uHorizonColor.value.set(e.skyHor),Fi.moon.visible=e.id!=="bright",Cn.uniforms.uFogColor.value.setHex(e.fogColor),Cn.uniforms.uFogDensity.value=e.fogDensity,Cn.uniforms.uDeepColor.value.set(e.waterDeep),Cn.uniforms.uShallowColor.value.set(e.waterShallow),Cn.uniforms.uSkyHorizon.value.set(e.skyHor),Cn.uniforms.uSunColor.value.setHex(e.sunColor),Cn.uniforms.uWarmReflectStrength.value=e.warmReflect;for(const s of Va.beams)s.mat.opacity=e.beamOpacity,s.light.intensity=e.id==="bright"?.6:3.2;const t=document.getElementById("btn-time"),n=ut.lighting[e.id];t&&n&&(t.textContent=Ms(n.zh,n.en))}y2(0);const Oi=[];let as=!0,mr=!0;function Rm(){for(const i of Oa){if(!i.name||!i.labelPos)continue;const e=document.createElement("div");e.className=`map-label island${i.isFineLabel?" fine-island":""}`,ir.appendChild(e),Oi.push({el:e,pos:new P(i.labelPos[0],i.peakHeight+2.2,i.labelPos[1]),type:"island",isFine:!!i.isFineLabel,zh:i.name,en:i.enName||i.name})}for(const i of f2){const e=document.createElement("div");e.className="map-label zone",ir.appendChild(e),Oi.push({el:e,pos:new P(i.x,1,i.z),type:"zone",zh:i.name,en:i.enName||i.name})}for(const i of d2){if(i.kind!=="anchorage")continue;const e=document.createElement("div");e.className="map-label zone",ir.appendChild(e),Oi.push({el:e,pos:new P(i.center[0],1.1,i.center[1]),type:"zone",zh:i.name,en:i.enName||i.name})}for(const i of nm){const e=document.createElement("div");e.className=`map-label shipxy-pin cat-${i.category}`;const t=document.createElement("span");t.className="pin-dot";const n=document.createElement("span");n.className="pin-text",e.append(t,n),e.addEventListener("click",s=>{s.stopPropagation(),_2([i.x+14,48,i.z+48],[i.x,1.5,i.z]),M2({srcZh:"2026海图标注",srcEn:"2026 Chart Pin",msgZh:`${i.name}：${i.desc}`,msgEn:`${i.enName}: ${i.enDesc}`})}),ir.appendChild(e),Oi.push({el:e,textEl:n,pos:new P(i.x,1.5,i.z),type:"shipxy",category:i.category,zh:i.name,en:i.enName,descZh:i.desc,descEn:i.enDesc})}}Rm();function Cm(){for(const i of Oi){const e=Ms(i.zh,i.en);i.textEl?(i.textEl.textContent=e,i.el.title=Ms(i.descZh,i.descEn)):i.el.textContent=e}}const sr=new P;function Pm(){const i=Sn.clientWidth,e=Sn.clientHeight,t=Kt.position.distanceTo(Qt.target);for(const n of Oi){if(n.isFine&&t>265){n.el.style.opacity="0",n.el.style.pointerEvents="none";continue}if(n.type==="zone"&&!as){n.el.style.opacity="0",n.el.style.pointerEvents="none";continue}if(n.type==="shipxy"&&!mr){n.el.style.opacity="0",n.el.style.pointerEvents="none";continue}sr.copy(n.pos).project(Kt),sr.z>1?(n.el.style.opacity="0",n.el.style.pointerEvents="none"):(n.el.style.opacity="1",n.type==="shipxy"&&(n.el.style.pointerEvents="auto"),n.el.style.left=`${(sr.x*.5+.5)*i}px`,n.el.style.top=`${(-sr.y*.5+.5)*e}px`)}}let fo="publicRoutes";function Wa(){const i=m2();document.getElementById("modal-title").textContent=ut.modal.title[i],document.getElementById("btn-close-help").textContent=ut.btns.close[i],document.getElementById("btn-modal-lang").textContent=ut.btns.langToggle[i];const e=document.getElementById("modal-tabs");e.innerHTML=ut.modal.tabs.map(t=>`<button class="modal-tab-btn ${t.id===fo?"active":""}" data-mtab="${t.id}">${t[i]}</button>`).join(""),e.querySelectorAll(".modal-tab-btn").forEach(t=>{t.addEventListener("click",()=>{fo=t.dataset.mtab,Wa()})}),document.getElementById("modal-body").innerHTML=ut.modal.content[fo][i]}function E2(){const i=m2();document.title=ut.pageTitle[i],document.getElementById("brand-title").innerHTML=ut.brandTitle[i],document.getElementById("brand-sub").textContent=ut.brandSub[i],document.querySelectorAll("#view-tabs .tab-btn").forEach(o=>{const a=o.dataset.view;ut.tabs[a]&&(o.textContent=ut.tabs[a][i])});const e=document.getElementById("btn-pins");e.textContent=ut.btns.pins[i],e.title=ut.btns.pinsTitle[i];const t=document.getElementById("btn-tss");t.textContent=ut.btns.tss[i],t.title=ut.btns.tssTitle[i];const n=za[pr].id;document.getElementById("btn-time").textContent=ut.lighting[n][i];const s=document.getElementById("btn-help");s.textContent=ut.btns.guide[i],s.title=ut.btns.guideTitle[i];const r=document.getElementById("btn-lang");r.textContent=ut.btns.langToggle[i],r.title=ut.btns.langTitle[i],document.getElementById("btn-audio").title=ut.btns.audioTitle[i],document.getElementById("btn-fullscreen").title=ut.btns.fsTitle[i],document.getElementById("lbl-vhf-ch").textContent=ut.hud.vhfCh[i],document.getElementById("lbl-vhf-title").textContent=ut.hud.vhfTitle[i],document.getElementById("lbl-footer-strip").textContent=ut.hud.footerStrip[i],Cm(),S2(),Wa()}Tm(()=>E2());const pc=new ju,po=new te,Nm=new Pn(new P(0,1,0),0),mo=new P,mc=document.getElementById("geo-coords");Jt.domElement.addEventListener("pointermove",i=>{if(!mc)return;const e=Jt.domElement.getBoundingClientRect();if(po.x=(i.clientX-e.left)/e.width*2-1,po.y=-((i.clientY-e.top)/e.height)*2+1,pc.setFromCamera(po,Kt),pc.ray.intersectPlane(Nm,mo)){const{lon:t,lat:n}=Jp(mo.x,mo.z);t>120&&t<125&&n>28&&n<32&&(mc.textContent=`${cc(t,!0)} · ${cc(n,!1)}`)}});const gc=document.getElementById("geo-scale-bar"),_c=document.getElementById("geo-scale-label"),go=new P,_o=new P,rr=new P;function Lm(){if(!gc||!_c)return;const i=Sn.clientWidth;rr.set(1,0,0).applyQuaternion(Kt.quaternion).setY(0).normalize(),rr.lengthSq()<.01&&rr.set(1,0,0),go.copy(Qt.target),_o.copy(Qt.target).addScaledVector(rr,10),go.project(Kt),_o.project(Kt);const e=Math.abs(_o.x-go.x)*.5*i;if(e<1)return;const t=e/10/Kp,n=[.5,1,2,5,10,20,30,50];let s=10;for(const a of n){const l=a*t;if(l>=44&&l<=108){s=a;break}l<44&&(s=a)}const r=Math.max(36,Math.min(110,Math.round(s*t)));gc.style.width=`${r}px`;const o=(s*1.852).toFixed(s<2?1:0);_c.textContent=`${s} nm / ${o} km`}document.querySelectorAll("#view-tabs .tab-btn").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("#view-tabs .tab-btn").forEach(t=>t.classList.remove("active")),i.classList.add("active");const e=Ba[i.dataset.view];e&&_2(e.pos,e.target)})});document.getElementById("btn-tss").addEventListener("click",i=>{as=!as,Ga.group.visible=as,i.currentTarget.classList.toggle("active",as)});document.getElementById("btn-pins").addEventListener("click",i=>{mr=!mr,i.currentTarget.classList.toggle("active",mr)});document.getElementById("btn-time").addEventListener("click",()=>{pr=(pr+1)%za.length,y2(pr)});document.getElementById("btn-lang").addEventListener("click",()=>g2());document.getElementById("btn-modal-lang").addEventListener("click",()=>g2());document.getElementById("btn-audio").addEventListener("click",i=>{const e=v2.toggleMute();i.currentTarget.textContent=e?"🔇":"🔊",i.currentTarget.classList.toggle("active",!e)});document.getElementById("btn-fullscreen").addEventListener("click",()=>{var i,e,t;document.fullscreenElement?(t=document.exitFullscreen)==null||t.call(document):(e=(i=document.documentElement).requestFullscreen)==null||e.call(i)});const ds=document.getElementById("help-modal");document.getElementById("btn-help").addEventListener("click",()=>{Wa(),ds.classList.remove("hidden")});document.getElementById("btn-close-help").addEventListener("click",()=>ds.classList.add("hidden"));ds.addEventListener("click",i=>{i.target===ds&&ds.classList.add("hidden")});window.addEventListener("resize",()=>{const i=Sn.clientWidth,e=Sn.clientHeight;Kt.aspect=i/e,Kt.updateProjectionMatrix(),Jt.setSize(i,e)});const xc=new Zu;let xo=0;function b2(){requestAnimationFrame(b2);const i=Math.min(xc.getDelta(),.08),e=xc.elapsedTime;Cn.uniforms.uTime.value=e,Am.update(i);for(const t of Va.beams)t.pivot.rotation.y+=i*t.speed;for(const t of Ga.buoys){const n=.45+.55*Math.max(0,Math.sin(e*2.6+t.phase));t.lampMat.color.copy(t.baseColor).multiplyScalar(n),t.group.position.y=.08+Math.sin(e*2+t.phase)*.05}for(const t of x2.bridgeCars){t.t=(t.t+i*t.speed*t.dir+1)%1;const n=t.t-.5,s=2+Math.cos(n*Math.PI)*(t.deckHeight-2)+.42;t.mesh.position.set(t.laneX,s,n*t.len)}for(const t of Fi.birds){t.angle+=i*t.speed,t.group.position.set(t.cx+Math.cos(t.angle)*t.r,t.y+Math.sin(e*1.5+t.angle)*.6,t.cz+Math.sin(t.angle)*t.r),t.group.rotation.y=-t.angle;const n=Math.sin(e*7.5+t.angle*3)*.45;t.wL.rotation.z=n,t.wR.rotation.z=-n}if(sn){sn.t+=i/sn.duration;const t=1-Math.pow(1-Math.min(1,sn.t),3);Kt.position.lerpVectors(sn.startPos,sn.endPos,t),Qt.target.lerpVectors(sn.startTarget,sn.endTarget,t),sn.t>=1&&(sn=null)}Qt.update(),Jt.render(Wt,Kt),Pm(),xo+=i,xo>=.25&&(xo=0,Lm())}E2();b2();
