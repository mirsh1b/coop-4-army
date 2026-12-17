(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const hl="180",rf=0,Ql=1,sf=2,wu=1,Ru=2,Qn=3,Ti=0,qt=1,kn=2,yi=0,yr=1,ec=2,tc=3,nc=4,of=5,Hi=100,af=101,lf=102,cf=103,uf=104,hf=200,ff=201,df=202,pf=203,pa=204,ma=205,mf=206,gf=207,_f=208,vf=209,xf=210,Mf=211,Sf=212,yf=213,Ef=214,ga=0,_a=1,va=2,Rr=3,xa=4,Ma=5,Sa=6,ya=7,fl=0,bf=1,Tf=2,Ei=0,Af=1,wf=2,Rf=3,Cf=4,Pf=5,Lf=6,Df=7,Cu=300,Cr=301,Pr=302,Ea=303,ba=304,vo=306,ro=1e3,Wi=1001,Ta=1002,Dn=1003,Uf=1004,Ts=1005,Hn=1006,Ro=1007,Xi=1008,Wn=1009,Pu=1010,Lu=1011,rs=1012,dl=1013,Ji=1014,ti=1015,xs=1016,pl=1017,ml=1018,ss=1020,Du=35902,Uu=35899,Iu=1021,Nu=1022,Ln=1023,os=1026,as=1027,Fu=1028,gl=1029,Ou=1030,_l=1031,vl=1033,Qs=33776,eo=33777,to=33778,no=33779,Aa=35840,wa=35841,Ra=35842,Ca=35843,Pa=36196,La=37492,Da=37496,Ua=37808,Ia=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Ha=37816,Va=37817,Ga=37818,Wa=37819,Xa=37820,qa=37821,$a=36492,Ya=36494,ja=36495,Ja=36283,Za=36284,Ka=36285,Qa=36286,If=3200,Nf=3201,xl=0,Ff=1,xi="",en="srgb",Lr="srgb-linear",so="linear",lt="srgb",nr=7680,ic=519,Of=512,Bf=513,zf=514,Bu=515,kf=516,Hf=517,Vf=518,Gf=519,rc=35044,sc="300 es",Vn=2e3,oo=2001;class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Co=Math.PI/180,el=180/Math.PI;function Or(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Wf(n,e){return(n%e+e)%e}function Po(n,e,t){return(1-t)*n+t*e}function Wr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ms{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3];const u=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==u||c!==d||f!==g){let m=1-a;const p=l*u+c*d+f*g+h*_,A=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const R=Math.sqrt(E),w=Math.atan2(R,p*A);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const y=a*A;if(l=l*m+u*y,c=c*m+d*y,f=f*m+g*y,h=h*m+_*y,m===1-a){const R=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=R,c*=R,f*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[o],u=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+f*h+l*d-c*u,e[t+1]=l*g+f*u+c*h-a*d,e[t+2]=c*g+f*d+a*u-l*h,e[t+3]=f*g-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),h=a(s/2),u=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"YXZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"ZXY":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"ZYX":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"YZX":this._x=u*f*h+c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h-u*d*g;break;case"XZY":this._x=u*f*h-c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*f,this.y=i+l*f+a*c-s*h,this.z=r+l*h+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lo.copy(this).projectOnVector(e),this.sub(Lo)}reflect(e){return this.sub(Lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lo=new U,oc=new Ms;class Xe{constructor(e,t,i,r,s,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],g=i[8],_=r[0],m=r[3],p=r[6],A=r[1],E=r[4],y=r[7],R=r[2],w=r[5],L=r[8];return s[0]=o*_+a*A+l*R,s[3]=o*m+a*E+l*w,s[6]=o*p+a*y+l*L,s[1]=c*_+f*A+h*R,s[4]=c*m+f*E+h*w,s[7]=c*p+f*y+h*L,s[2]=u*_+d*A+g*R,s[5]=u*m+d*E+g*w,s[8]=u*p+d*y+g*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*s,d=c*s-o*l,g=t*h+i*u+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*c-f*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(f*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Do.makeScale(e,t)),this}rotate(e){return this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Do=new Xe;function zu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xf(){const n=ao("canvas");return n.style.display="block",n}const ac={};function ls(n){n in ac||(ac[n]=!0,console.warn(n))}function qf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const lc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){const n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=ri(r.r),r.g=ri(r.g),r.b=ri(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Er(r.r),r.g=Er(r.g),r.b=Er(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?so:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:e,whitePoint:i,transfer:so,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}const it=$f();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ir;class Yf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=ao("canvas")),ir.width=e.width,ir.height=e.height;const r=ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ao("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ri(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ri(t[i]/255)*255):t[i]=ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jf=0;class Ml{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Uo(r[o].image)):s.push(Uo(r[o]))}else s=Uo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jf=0;const Io=new U;class $t extends Fr{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,i=Wi,r=Wi,s=Hn,o=Xi,a=Ln,l=Wn,c=$t.DEFAULT_ANISOTROPY,f=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Or(),this.name="",this.source=new Ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Io).x}get height(){return this.source.getSize(Io).y}get depth(){return this.source.getSize(Io).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Cu;$t.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,i=0,r=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(d+1)/2,R=(p+1)/2,w=(f+u)/4,L=(h+_)/4,T=(g+m)/4;return E>y&&E>R?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=w/i,s=L/i):y>R?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=T/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=L/s,r=T/s),this.set(i,r,s,t),this}let A=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(h-_)/A,this.z=(u-f)/A,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zf extends Fr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new $t(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ml(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends Zf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ku extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kf extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(s,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),As.copy(i.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),ws.subVectors(this.max,Xr),rr.subVectors(e.a,Xr),sr.subVectors(e.b,Xr),or.subVectors(e.c,Xr),hi.subVectors(sr,rr),fi.subVectors(or,sr),Li.subVectors(rr,or);let t=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-Li.z,Li.y,hi.z,0,-hi.x,fi.z,0,-fi.x,Li.z,0,-Li.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-Li.y,Li.x,0];return!No(t,rr,sr,or,ws)||(t=[1,0,0,0,1,0,0,0,1],!No(t,rr,sr,or,ws))?!1:(Rs.crossVectors(hi,fi),t=[Rs.x,Rs.y,Rs.z],No(t,rr,sr,or,ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new U,new U,new U,new U,new U,new U,new U,new U],An=new U,As=new Ss,rr=new U,sr=new U,or=new U,hi=new U,fi=new U,Li=new U,Xr=new U,ws=new U,Rs=new U,Di=new U;function No(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Di.fromArray(n,s);const a=r.x*Math.abs(Di.x)+r.y*Math.abs(Di.y)+r.z*Math.abs(Di.z),l=e.dot(Di),c=t.dot(Di),f=i.dot(Di);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Qf=new Ss,qr=new U,Fo=new U;class xo{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);const t=qr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Fo)),this.expandByPoint(qr.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Yn=new U,Oo=new U,Cs=new U,di=new U,Bo=new U,Ps=new U,zo=new U;class Hu{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Oo.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),di.copy(this.origin).sub(Oo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Cs),a=di.dot(this.direction),l=-di.dot(Cs),c=di.lengthSq(),f=Math.abs(1-o*o);let h,u,d,g;if(f>0)if(h=o*l-a,u=o*a-l,g=s*f,h>=0)if(u>=-g)if(u<=g){const _=1/f;h*=_,u*=_,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Oo).addScaledVector(Cs,u),d}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);const i=Yn.dot(this.direction),r=Yn.dot(Yn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,i,r,s){Bo.subVectors(t,e),Ps.subVectors(i,e),zo.crossVectors(Bo,Ps);let o=this.direction.dot(zo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,e);const l=a*this.direction.dot(Ps.crossVectors(di,Ps));if(l<0)return null;const c=a*this.direction.dot(Bo.cross(di));if(c<0||l+c>o)return null;const f=-a*di.dot(zo);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,i,r,s,o,a,l,c,f,h,u,d,g,_,m){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,f,h,u,d,g,_,m)}set(e,t,i,r,s,o,a,l,c,f,h,u,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),s=1/ar.setFromMatrixColumn(e,1).length(),o=1/ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*f,d=o*h,g=a*f,_=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*f,d=l*h,g=c*f,_=c*h;t[0]=u+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*f,d=l*h,g=c*f,_=c*h;t[0]=u-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*f,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*f,d=o*h,g=a*f,_=a*h;t[0]=l*f,t[4]=g*c-d,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=_-u*h,t[8]=g*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*h+g,t[10]=u-_*h}else if(e.order==="XZY"){const u=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+_,t[5]=o*f,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*f,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ed,e,td)}lookAt(e,t,i){const r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),pi.crossVectors(i,ln),pi.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),pi.crossVectors(i,ln)),pi.normalize(),Ls.crossVectors(ln,pi),r[0]=pi.x,r[4]=Ls.x,r[8]=ln.x,r[1]=pi.y,r[5]=Ls.y,r[9]=ln.y,r[2]=pi.z,r[6]=Ls.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],A=i[3],E=i[7],y=i[11],R=i[15],w=r[0],L=r[4],T=r[8],v=r[12],M=r[1],C=r[5],F=r[9],B=r[13],k=r[2],X=r[6],G=r[10],te=r[14],q=r[3],fe=r[7],xe=r[11],Ee=r[15];return s[0]=o*w+a*M+l*k+c*q,s[4]=o*L+a*C+l*X+c*fe,s[8]=o*T+a*F+l*G+c*xe,s[12]=o*v+a*B+l*te+c*Ee,s[1]=f*w+h*M+u*k+d*q,s[5]=f*L+h*C+u*X+d*fe,s[9]=f*T+h*F+u*G+d*xe,s[13]=f*v+h*B+u*te+d*Ee,s[2]=g*w+_*M+m*k+p*q,s[6]=g*L+_*C+m*X+p*fe,s[10]=g*T+_*F+m*G+p*xe,s[14]=g*v+_*B+m*te+p*Ee,s[3]=A*w+E*M+y*k+R*q,s[7]=A*L+E*C+y*X+R*fe,s[11]=A*T+E*F+y*G+R*xe,s[15]=A*v+E*B+y*te+R*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*h-r*c*h-s*a*u+i*c*u+r*a*d-i*l*d)+_*(+t*l*d-t*c*u+s*o*u-r*o*d+r*c*f-s*l*f)+m*(+t*c*h-t*a*d-s*o*h+i*o*d+s*a*f-i*c*f)+p*(-r*a*f-t*l*h+t*a*u+r*o*h-i*o*u+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],A=h*m*c-_*u*c+_*l*d-a*m*d-h*l*p+a*u*p,E=g*u*c-f*m*c-g*l*d+o*m*d+f*l*p-o*u*p,y=f*_*c-g*h*c+g*a*d-o*_*d-f*a*p+o*h*p,R=g*h*l-f*_*l-g*a*u+o*_*u+f*a*m-o*h*m,w=t*A+i*E+r*y+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/w;return e[0]=A*L,e[1]=(_*u*s-h*m*s-_*r*d+i*m*d+h*r*p-i*u*p)*L,e[2]=(a*m*s-_*l*s+_*r*c-i*m*c-a*r*p+i*l*p)*L,e[3]=(h*l*s-a*u*s-h*r*c+i*u*c+a*r*d-i*l*d)*L,e[4]=E*L,e[5]=(f*m*s-g*u*s+g*r*d-t*m*d-f*r*p+t*u*p)*L,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*L,e[7]=(o*u*s-f*l*s+f*r*c-t*u*c-o*r*d+t*l*d)*L,e[8]=y*L,e[9]=(g*h*s-f*_*s-g*i*d+t*_*d+f*i*p-t*h*p)*L,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*p+t*a*p)*L,e[11]=(f*a*s-o*h*s-f*i*c+t*h*c+o*i*d-t*a*d)*L,e[12]=R*L,e[13]=(f*_*r-g*h*r+g*i*u-t*_*u-f*i*m+t*h*m)*L,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*m-t*a*m)*L,e[15]=(o*h*r-f*a*r+f*i*l-t*h*l-o*i*u+t*a*u)*L,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,h=a+a,u=s*c,d=s*f,g=s*h,_=o*f,m=o*h,p=a*h,A=l*c,E=l*f,y=l*h,R=i.x,w=i.y,L=i.z;return r[0]=(1-(_+p))*R,r[1]=(d+y)*R,r[2]=(g-E)*R,r[3]=0,r[4]=(d-y)*w,r[5]=(1-(u+p))*w,r[6]=(m+A)*w,r[7]=0,r[8]=(g+E)*L,r[9]=(m-A)*L,r[10]=(1-(u+_))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ar.set(r[0],r[1],r[2]).length();const o=ar.set(r[4],r[5],r[6]).length(),a=ar.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],wn.copy(this);const c=1/s,f=1/o,h=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=f,wn.elements[5]*=f,wn.elements[6]*=f,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,t.setFromRotationMatrix(wn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Vn,l=!1){const c=this.elements,f=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Vn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===oo)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Vn,l=!1){const c=this.elements,f=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Vn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===oo)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ar=new U,wn=new vt,ed=new U(0,0,0),td=new U(1,1,1),pi=new U,Ls=new U,ln=new U,uc=new vt,hc=new Ms;class In{constructor(e=0,t=0,i=0,r=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hc.setFromEuler(this),this.setFromQuaternion(hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Vu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nd=0;const fc=new U,lr=new Ms,jn=new vt,Ds=new U,$r=new U,id=new U,rd=new Ms,dc=new U(1,0,0),pc=new U(0,1,0),mc=new U(0,0,1),gc={type:"added"},sd={type:"removed"},cr={type:"childadded",child:null},ko={type:"childremoved",child:null};class It extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new U,t=new In,i=new Ms,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new Xe}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(dc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ds.copy(e):Ds.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt($r,Ds,this.up):jn.lookAt(Ds,$r,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),lr.setFromRotationMatrix(jn),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),ko.child=e,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}It.DEFAULT_UP=new U(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new U,Jn=new U,Ho=new U,Zn=new U,ur=new U,hr=new U,_c=new U,Vo=new U,Go=new U,Wo=new U,Xo=new bt,qo=new bt,$o=new bt;class Pn{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Rn.subVectors(e,t),r.cross(Rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Rn.subVectors(r,t),Jn.subVectors(i,t),Ho.subVectors(e,t);const o=Rn.dot(Rn),a=Rn.dot(Jn),l=Rn.dot(Ho),c=Jn.dot(Jn),f=Jn.dot(Ho),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,d=(c*l-a*f)*u,g=(o*f-a*l)*u;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zn.x),l.addScaledVector(o,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Xo.setScalar(0),qo.setScalar(0),$o.setScalar(0),Xo.fromBufferAttribute(e,t),qo.fromBufferAttribute(e,i),$o.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Xo,s.x),o.addScaledVector(qo,s.y),o.addScaledVector($o,s.z),o}static isFrontFacing(e,t,i,r){return Rn.subVectors(i,t),Jn.subVectors(e,t),Rn.cross(Jn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Pn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;ur.subVectors(r,i),hr.subVectors(s,i),Vo.subVectors(e,i);const l=ur.dot(Vo),c=hr.dot(Vo);if(l<=0&&c<=0)return t.copy(i);Go.subVectors(e,r);const f=ur.dot(Go),h=hr.dot(Go);if(f>=0&&h<=f)return t.copy(r);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(ur,o);Wo.subVectors(e,s);const d=ur.dot(Wo),g=hr.dot(Wo);if(g>=0&&d<=g)return t.copy(s);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(hr,a);const m=f*g-d*h;if(m<=0&&h-f>=0&&d-g>=0)return _c.subVectors(s,r),a=(h-f)/(h-f+(d-g)),t.copy(r).addScaledVector(_c,a);const p=1/(m+_+u);return o=_*p,a=u*p,t.copy(i).addScaledVector(ur,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Yo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=Wf(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Yo(o,s,e+1/3),this.g=Yo(o,s,e),this.b=Yo(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=en){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const i=Gu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return it.workingToColorSpace(Bt.copy(this),e),Math.round(Ze(Bt.r*255,0,255))*65536+Math.round(Ze(Bt.g*255,0,255))*256+Math.round(Ze(Bt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Bt.copy(this),t);const i=Bt.r,r=Bt.g,s=Bt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=en){it.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,i=Bt.g,r=Bt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Us);const i=Po(mi.h,Us.h,t),r=Po(mi.s,Us.s,t),s=Po(mi.l,Us.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ye;Ye.NAMES=Gu;let od=0;class er extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=yr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pa&&(i.blendSrc=this.blendSrc),this.blendDst!==ma&&(i.blendDst=this.blendDst),this.blendEquation!==Hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ic&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Mo extends er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new U,Is=new me;let ad=0;class dn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rc,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Is.fromBufferAttribute(this,t),Is.applyMatrix3(e),this.setXY(t,Is.x,Is.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}}class Wu extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xu extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Yt extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ld=0;const _n=new vt,jo=new It,fr=new U,cn=new Ss,Yr=new Ss,Ut=new U;class pn extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zu(e)?Xu:Wu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return jo.lookAt(e),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(cn.min,Yr.min),cn.expandByPoint(Ut),Ut.addVectors(cn.max,Yr.max),cn.expandByPoint(Ut)):(cn.expandByPoint(Yr.min),cn.expandByPoint(Yr.max))}cn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ut.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(e,c),Ut.add(fr)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new U,l[T]=new U;const c=new U,f=new U,h=new U,u=new me,d=new me,g=new me,_=new U,m=new U;function p(T,v,M){c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,v),h.fromBufferAttribute(i,M),u.fromBufferAttribute(s,T),d.fromBufferAttribute(s,v),g.fromBufferAttribute(s,M),f.sub(c),h.sub(c),d.sub(u),g.sub(u);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(C),a[T].add(_),a[v].add(_),a[M].add(_),l[T].add(m),l[v].add(m),l[M].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let T=0,v=A.length;T<v;++T){const M=A[T],C=M.start,F=M.count;for(let B=C,k=C+F;B<k;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const E=new U,y=new U,R=new U,w=new U;function L(T){R.fromBufferAttribute(r,T),w.copy(R);const v=a[T];E.copy(v),E.sub(R.multiplyScalar(R.dot(v))).normalize(),y.crossVectors(w,v);const C=y.dot(l[T])<0?-1:1;o.setXYZW(T,E.x,E.y,E.z,C)}for(let T=0,v=A.length;T<v;++T){const M=A[T],C=M.start,F=M.count;for(let B=C,k=C+F;B<k;B+=3)L(e.getX(B+0)),L(e.getX(B+1)),L(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,f=new U,h=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*f;for(let p=0;p<f;p++)u[g++]=c[d++]}return new dn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vc=new vt,Ui=new Hu,Ns=new xo,xc=new U,Fs=new U,Os=new U,Bs=new U,Jo=new U,zs=new U,Mc=new U,ks=new U;class rn extends It{constructor(e=new pn,t=new Mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){zs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],h=s[l];f!==0&&(Jo.fromBufferAttribute(h,e),o?zs.addScaledVector(Jo,f):zs.addScaledVector(Jo.sub(t),f))}t.add(zs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ns.copy(i.boundingSphere),Ns.applyMatrix4(s),Ui.copy(e.ray).recast(e.near),!(Ns.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Ns,xc)===null||Ui.origin.distanceToSquared(xc)>(e.far-e.near)**2))&&(vc.copy(s).invert(),Ui.copy(e.ray).applyMatrix4(vc),!(i.boundingBox!==null&&Ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=A,R=E;y<R;y+=3){const w=a.getX(y),L=a.getX(y+1),T=a.getX(y+2);r=Hs(this,p,e,i,c,f,h,w,L,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const A=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);r=Hs(this,o,e,i,c,f,h,A,E,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=A,R=E;y<R;y+=3){const w=y,L=y+1,T=y+2;r=Hs(this,p,e,i,c,f,h,w,L,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const A=m,E=m+1,y=m+2;r=Hs(this,o,e,i,c,f,h,A,E,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function cd(n,e,t,i,r,s,o,a){let l;if(e.side===qt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ti,a),l===null)return null;ks.copy(a),ks.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ks);return c<t.near||c>t.far?null:{distance:c,point:ks.clone(),object:n}}function Hs(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Fs),n.getVertexPosition(l,Os),n.getVertexPosition(c,Bs);const f=cd(n,e,t,i,Fs,Os,Bs,Mc);if(f){const h=new U;Pn.getBarycoord(Mc,Fs,Os,Bs,h),r&&(f.uv=Pn.getInterpolatedAttribute(r,a,l,c,h,new me)),s&&(f.uv1=Pn.getInterpolatedAttribute(s,a,l,c,h,new me)),o&&(f.normal=Pn.getInterpolatedAttribute(o,a,l,c,h,new U),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new U,materialIndex:0};Pn.getNormal(Fs,Os,Bs,u.normal),f.face=u,f.barycoord=h}return f}class Br extends pn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(h,2));function g(_,m,p,A,E,y,R,w,L,T,v){const M=y/L,C=R/T,F=y/2,B=R/2,k=w/2,X=L+1,G=T+1;let te=0,q=0;const fe=new U;for(let xe=0;xe<G;xe++){const Ee=xe*C-B;for(let Ve=0;Ve<X;Ve++){const et=Ve*M-F;fe[_]=et*A,fe[m]=Ee*E,fe[p]=k,c.push(fe.x,fe.y,fe.z),fe[_]=0,fe[m]=0,fe[p]=w>0?1:-1,f.push(fe.x,fe.y,fe.z),h.push(Ve/L),h.push(1-xe/T),te+=1}}for(let xe=0;xe<T;xe++)for(let Ee=0;Ee<L;Ee++){const Ve=u+Ee+X*xe,et=u+Ee+X*(xe+1),ot=u+(Ee+1)+X*(xe+1),tt=u+(Ee+1)+X*xe;l.push(Ve,et,tt),l.push(et,ot,tt),q+=6}a.addGroup(d,q,v),d+=q,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Vt(n){const e={};for(let t=0;t<n.length;t++){const i=Dr(n[t]);for(const r in i)e[r]=i[r]}return e}function ud(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const hd={clone:Dr,merge:Vt};var fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class $u extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new U,Sc=new me,yc=new me;class Mn extends $u{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=el*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,yc),t.subVectors(yc,Sc)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Co*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const dr=-90,pr=1;class pd extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Mn(dr,pr,e,t);r.layers=this.layers,this.add(r);const s=new Mn(dr,pr,e,t);s.layers=this.layers,this.add(s);const o=new Mn(dr,pr,e,t);o.layers=this.layers,this.add(o);const a=new Mn(dr,pr,e,t);a.layers=this.layers,this.add(a);const l=new Mn(dr,pr,e,t);l.layers=this.layers,this.add(l);const c=new Mn(dr,pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Yu extends $t{constructor(e=[],t=Cr,i,r,s,o,a,l,c,f){super(e,t,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class md extends Zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Yu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Br(5,5,5),s=new li({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:yi});s.uniforms.tEquirect.value=t;const o=new rn(r,s),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Hn),new pd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class qi extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gd={type:"move"};class Zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new qi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Sl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new Sl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _d extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ko=new U,vd=new U,xd=new Xe;class Bi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ko.subVectors(i,t).cross(vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ko),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||xd.getNormalMatrix(e),r=this.coplanarPoint(Ko).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new xo,Md=new me(.5,.5),Vs=new U;class yl{constructor(e=new Bi,t=new Bi,i=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],h=s[5],u=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],A=s[12],E=s[13],y=s[14],R=s[15];if(r[0].setComponents(c-o,d-f,p-g,R-A).normalize(),r[1].setComponents(c+o,d+f,p+g,R+A).normalize(),r[2].setComponents(c+a,d+h,p+_,R+E).normalize(),r[3].setComponents(c-a,d-h,p-_,R-E).normalize(),i)r[4].setComponents(l,u,m,y).normalize(),r[5].setComponents(c-l,d-u,p-m,R-y).normalize();else if(r[4].setComponents(c-l,d-u,p-m,R-y).normalize(),t===Vn)r[5].setComponents(c+l,d+u,p+m,R+y).normalize();else if(t===oo)r[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);const t=Md.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Vs.x=r.normal.x>0?e.max.x:e.min.x,Vs.y=r.normal.y>0?e.max.y:e.min.y,Vs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ju extends er{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ec=new vt,tl=new Hu,Gs=new xo,Ws=new U;class Sd extends It{constructor(e=new pn,t=new ju){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(r),Gs.radius+=s,e.ray.intersectsSphere(Gs)===!1)return;Ec.copy(r).invert(),tl.copy(e.ray).applyMatrix4(Ec);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,_=d;g<_;g++){const m=c.getX(g);Ws.fromBufferAttribute(h,m),bc(Ws,m,l,r,e,t,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=u,_=d;g<_;g++)Ws.fromBufferAttribute(h,g),bc(Ws,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bc(n,e,t,i,r,s,o){const a=tl.distanceSqToPoint(n);if(a<t){const l=new U;tl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class yd extends $t{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ju extends $t{constructor(e,t,i=Ji,r,s,o,a=Dn,l=Dn,c,f=os,h=1){if(f!==os&&f!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ml(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zu extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class El extends pn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],u=[],d=[];let g=0;const _=[],m=i/2;let p=0;A(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function A(){const y=new U,R=new U;let w=0;const L=(t-e)/i;for(let T=0;T<=s;T++){const v=[],M=T/s,C=M*(t-e)+e;for(let F=0;F<=r;F++){const B=F/r,k=B*l+a,X=Math.sin(k),G=Math.cos(k);R.x=C*X,R.y=-M*i+m,R.z=C*G,h.push(R.x,R.y,R.z),y.set(X,L,G).normalize(),u.push(y.x,y.y,y.z),d.push(B,1-M),v.push(g++)}_.push(v)}for(let T=0;T<r;T++)for(let v=0;v<s;v++){const M=_[v][T],C=_[v+1][T],F=_[v+1][T+1],B=_[v][T+1];(e>0||v!==0)&&(f.push(M,C,B),w+=3),(t>0||v!==s-1)&&(f.push(C,F,B),w+=3)}c.addGroup(p,w,0),p+=w}function E(y){const R=g,w=new me,L=new U;let T=0;const v=y===!0?e:t,M=y===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),g++;const C=g;for(let F=0;F<=r;F++){const k=F/r*l+a,X=Math.cos(k),G=Math.sin(k);L.x=v*G,L.y=m*M,L.z=v*X,h.push(L.x,L.y,L.z),u.push(0,M,0),w.x=X*.5+.5,w.y=G*.5*M+.5,d.push(w.x,w.y),g++}for(let F=0;F<r;F++){const B=R+F,k=C+F;y===!0?f.push(k,k+1,B):f.push(k+1,k,B),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new El(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const f=i[r],u=i[r+1]-f,d=(o-f)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new me:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],o=[],a=new U,l=new vt;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const f=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ze(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ze(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class bl extends Xn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ed extends bl{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Tl(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,f,h){let u=(o-s)/c-(a-s)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;u*=f,d*=f,r(o,a,u,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Xs=new U,Qo=new Tl,ea=new Tl,ta=new Tl;class bd extends Xn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,f;this.closed||a>0?c=r[(a-1)%s]:(Xs.subVectors(r[0],r[1]).add(r[0]),c=Xs);const h=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Xs.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Qo.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,g,_,m),ea.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,g,_,m),ta.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,g,_,m)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),ea.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),ta.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(Qo.calc(l),ea.calc(l),ta.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tc(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Td(n,e){const t=1-n;return t*t*e}function Ad(n,e){return 2*(1-n)*n*e}function wd(n,e){return n*n*e}function Kr(n,e,t,i){return Td(n,e)+Ad(n,t)+wd(n,i)}function Rd(n,e){const t=1-n;return t*t*t*e}function Cd(n,e){const t=1-n;return 3*t*t*n*e}function Pd(n,e){return 3*(1-n)*n*n*e}function Ld(n,e){return n*n*n*e}function Qr(n,e,t,i,r){return Rd(n,e)+Cd(n,t)+Pd(n,i)+Ld(n,r)}class Ku extends Xn{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Qr(e,r.x,s.x,o.x,a.x),Qr(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dd extends Xn{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Qr(e,r.x,s.x,o.x,a.x),Qr(e,r.y,s.y,o.y,a.y),Qr(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qu extends Xn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ud extends Xn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eh extends Xn{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Kr(e,r.x,s.x,o.x),Kr(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Id extends Xn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Kr(e,r.x,s.x,o.x),Kr(e,r.y,s.y,o.y),Kr(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class th extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],f=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Tc(a,l.x,c.x,f.x,h.x),Tc(a,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new me().fromArray(r))}return this}}var nl=Object.freeze({__proto__:null,ArcCurve:Ed,CatmullRomCurve3:bd,CubicBezierCurve:Ku,CubicBezierCurve3:Dd,EllipseCurve:bl,LineCurve:Qu,LineCurve3:Ud,QuadraticBezierCurve:eh,QuadraticBezierCurve3:Id,SplineCurve:th});class Nd extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new nl[r.type]().fromJSON(r))}return this}}class Ac extends Nd{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Qu(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new eh(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Ku(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new th(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new bl(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class nh extends Ac{constructor(e){super(e),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Ac().fromJSON(r))}return this}}function Fd(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=ih(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Hd(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let f=-1/0,h=-1/0;for(let u=t;u<r;u+=t){const d=n[u],g=n[u+1];d<a&&(a=d),g<l&&(l=g),d>f&&(f=d),g>h&&(h=g)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return cs(s,o,t,a,l,c,0),o}function ih(n,e,t,i,r){let s;if(r===Kd(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=wc(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=wc(o/i|0,n[o],n[o+1],s);return s&&Ur(s,s.next)&&(hs(s),s=s.next),s}function Ki(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ur(t,t.next)||St(t.prev,t,t.next)===0)){if(hs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function cs(n,e,t,i,r,s,o){if(!n)return;!o&&s&&qd(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Bd(n,i,r,s):Od(n)){e.push(l.i,n.i,c.i),hs(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=zd(Ki(n),e),cs(n,e,t,i,r,s,2)):o===2&&kd(n,e,t,i,r,s):cs(Ki(n),e,t,i,r,s,1);break}}}function Od(n){const e=n.prev,t=n,i=n.next;if(St(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,f=Math.min(r,s,o),h=Math.min(a,l,c),u=Math.max(r,s,o),d=Math.max(a,l,c);let g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=h&&g.y<=d&&Jr(r,a,s,l,o,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bd(n,e,t,i){const r=n.prev,s=n,o=n.next;if(St(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,f=r.y,h=s.y,u=o.y,d=Math.min(a,l,c),g=Math.min(f,h,u),_=Math.max(a,l,c),m=Math.max(f,h,u),p=il(d,g,e,t,i),A=il(_,m,e,t,i);let E=n.prevZ,y=n.nextZ;for(;E&&E.z>=p&&y&&y.z<=A;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=m&&E!==r&&E!==o&&Jr(a,f,l,h,c,u,E.x,E.y)&&St(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Jr(a,f,l,h,c,u,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=m&&E!==r&&E!==o&&Jr(a,f,l,h,c,u,E.x,E.y)&&St(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=A;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Jr(a,f,l,h,c,u,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zd(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ur(i,r)&&sh(i,t,t.next,r)&&us(i,r)&&us(r,i)&&(e.push(i.i,t.i,r.i),hs(t),hs(t.next),t=n=r),t=t.next}while(t!==n);return Ki(t)}function kd(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jd(o,a)){let l=oh(o,a);o=Ki(o,o.next),l=Ki(l,l.next),cs(o,e,t,i,r,s,0),cs(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Hd(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=ih(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Yd(c))}r.sort(Vd);for(let s=0;s<r.length;s++)t=Gd(r[s],t);return t}function Vd(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Gd(n,e){const t=Wd(n,e);if(!t)return e;const i=oh(t,n);return Ki(i,i.next),Ki(t,t.next)}function Wd(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Ur(n,t))return t;do{if(Ur(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&rh(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);us(t,n)&&(h<f||h===f&&(t.x>o.x||t.x===o.x&&Xd(o,t)))&&(o=t,f=h)}t=t.next}while(t!==a);return o}function Xd(n,e){return St(n.prev,n,e.prev)<0&&St(e.next,n,n.next)<0}function qd(n,e,t,i){let r=n;do r.z===0&&(r.z=il(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,$d(r)}function $d(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function il(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Yd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function rh(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Jr(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&rh(n,e,t,i,r,s,o,a)}function jd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Jd(n,e)&&(us(n,e)&&us(e,n)&&Zd(n,e)&&(St(n.prev,n,e.prev)||St(n,e.prev,e))||Ur(n,e)&&St(n.prev,n,n.next)>0&&St(e.prev,e,e.next)>0)}function St(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ur(n,e){return n.x===e.x&&n.y===e.y}function sh(n,e,t,i){const r=$s(St(n,e,t)),s=$s(St(n,e,i)),o=$s(St(t,i,n)),a=$s(St(t,i,e));return!!(r!==s&&o!==a||r===0&&qs(n,t,e)||s===0&&qs(n,i,e)||o===0&&qs(t,n,i)||a===0&&qs(t,e,i))}function qs(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function $s(n){return n>0?1:n<0?-1:0}function Jd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function us(n,e){return St(n.prev,n,n.next)<0?St(n,e,n.next)>=0&&St(n,n.prev,e)>=0:St(n,e,n.prev)<0||St(n,n.next,e)<0}function Zd(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function oh(n,e){const t=rl(n.i,n.x,n.y),i=rl(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function wc(n,e,t,i){const r=rl(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function hs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kd(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Qd{static triangulate(e,t,i=2){return Fd(e,t,i)}}class vr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return vr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Rc(e),Cc(i,e);let o=e.length;t.forEach(Rc);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Cc(i,t[l]);const a=Qd.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Rc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Al extends pn{constructor(e=new nh([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Yt(r,3)),this.setAttribute("uv",new Yt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:ep;let E,y=!1,R,w,L,T;p&&(E=p.getSpacedPoints(f),y=!0,u=!1,R=p.computeFrenetFrames(f,!1),w=new U,L=new U,T=new U),u||(m=0,d=0,g=0,_=0);const v=a.extractPoints(c);let M=v.shape;const C=v.holes;if(!vr.isClockWise(M)){M=M.reverse();for(let ee=0,Z=C.length;ee<Z;ee++){const J=C[ee];vr.isClockWise(J)&&(C[ee]=J.reverse())}}function B(ee){const J=10000000000000001e-36;let j=ee[0];for(let ue=1;ue<=ee.length;ue++){const re=ue%ee.length,he=ee[re],ke=he.x-j.x,ze=he.y-j.y,b=ke*ke+ze*ze,x=Math.max(Math.abs(he.x),Math.abs(he.y),Math.abs(j.x),Math.abs(j.y)),O=J*x*x;if(b<=O){ee.splice(re,1),ue--;continue}j=he}}B(M),C.forEach(B);const k=C.length,X=M;for(let ee=0;ee<k;ee++){const Z=C[ee];M=M.concat(Z)}function G(ee,Z,J){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(Z,J)}const te=M.length;function q(ee,Z,J){let j,ue,re;const he=ee.x-Z.x,ke=ee.y-Z.y,ze=J.x-ee.x,b=J.y-ee.y,x=he*he+ke*ke,O=he*b-ke*ze;if(Math.abs(O)>Number.EPSILON){const W=Math.sqrt(x),Q=Math.sqrt(ze*ze+b*b),$=Z.x-ke/W,Pe=Z.y+he/W,ce=J.x-b/Q,we=J.y+ze/Q,Re=((ce-$)*b-(we-Pe)*ze)/(he*b-ke*ze);j=$+he*Re-ee.x,ue=Pe+ke*Re-ee.y;const se=j*j+ue*ue;if(se<=2)return new me(j,ue);re=Math.sqrt(se/2)}else{let W=!1;he>Number.EPSILON?ze>Number.EPSILON&&(W=!0):he<-Number.EPSILON?ze<-Number.EPSILON&&(W=!0):Math.sign(ke)===Math.sign(b)&&(W=!0),W?(j=-ke,ue=he,re=Math.sqrt(x)):(j=he,ue=ke,re=Math.sqrt(x/2))}return new me(j/re,ue/re)}const fe=[];for(let ee=0,Z=X.length,J=Z-1,j=ee+1;ee<Z;ee++,J++,j++)J===Z&&(J=0),j===Z&&(j=0),fe[ee]=q(X[ee],X[J],X[j]);const xe=[];let Ee,Ve=fe.concat();for(let ee=0,Z=k;ee<Z;ee++){const J=C[ee];Ee=[];for(let j=0,ue=J.length,re=ue-1,he=j+1;j<ue;j++,re++,he++)re===ue&&(re=0),he===ue&&(he=0),Ee[j]=q(J[j],J[re],J[he]);xe.push(Ee),Ve=Ve.concat(Ee)}let et;if(m===0)et=vr.triangulateShape(X,C);else{const ee=[],Z=[];for(let J=0;J<m;J++){const j=J/m,ue=d*Math.cos(j*Math.PI/2),re=g*Math.sin(j*Math.PI/2)+_;for(let he=0,ke=X.length;he<ke;he++){const ze=G(X[he],fe[he],re);Ue(ze.x,ze.y,-ue),j===0&&ee.push(ze)}for(let he=0,ke=k;he<ke;he++){const ze=C[he];Ee=xe[he];const b=[];for(let x=0,O=ze.length;x<O;x++){const W=G(ze[x],Ee[x],re);Ue(W.x,W.y,-ue),j===0&&b.push(W)}j===0&&Z.push(b)}}et=vr.triangulateShape(ee,Z)}const ot=et.length,tt=g+_;for(let ee=0;ee<te;ee++){const Z=u?G(M[ee],Ve[ee],tt):M[ee];y?(L.copy(R.normals[0]).multiplyScalar(Z.x),w.copy(R.binormals[0]).multiplyScalar(Z.y),T.copy(E[0]).add(L).add(w),Ue(T.x,T.y,T.z)):Ue(Z.x,Z.y,0)}for(let ee=1;ee<=f;ee++)for(let Z=0;Z<te;Z++){const J=u?G(M[Z],Ve[Z],tt):M[Z];y?(L.copy(R.normals[ee]).multiplyScalar(J.x),w.copy(R.binormals[ee]).multiplyScalar(J.y),T.copy(E[ee]).add(L).add(w),Ue(T.x,T.y,T.z)):Ue(J.x,J.y,h/f*ee)}for(let ee=m-1;ee>=0;ee--){const Z=ee/m,J=d*Math.cos(Z*Math.PI/2),j=g*Math.sin(Z*Math.PI/2)+_;for(let ue=0,re=X.length;ue<re;ue++){const he=G(X[ue],fe[ue],j);Ue(he.x,he.y,h+J)}for(let ue=0,re=C.length;ue<re;ue++){const he=C[ue];Ee=xe[ue];for(let ke=0,ze=he.length;ke<ze;ke++){const b=G(he[ke],Ee[ke],j);y?Ue(b.x,b.y+E[f-1].y,E[f-1].x+J):Ue(b.x,b.y,h+J)}}}Y(),ne();function Y(){const ee=r.length/3;if(u){let Z=0,J=te*Z;for(let j=0;j<ot;j++){const ue=et[j];Ae(ue[2]+J,ue[1]+J,ue[0]+J)}Z=f+m*2,J=te*Z;for(let j=0;j<ot;j++){const ue=et[j];Ae(ue[0]+J,ue[1]+J,ue[2]+J)}}else{for(let Z=0;Z<ot;Z++){const J=et[Z];Ae(J[2],J[1],J[0])}for(let Z=0;Z<ot;Z++){const J=et[Z];Ae(J[0]+te*f,J[1]+te*f,J[2]+te*f)}}i.addGroup(ee,r.length/3-ee,0)}function ne(){const ee=r.length/3;let Z=0;ye(X,Z),Z+=X.length;for(let J=0,j=C.length;J<j;J++){const ue=C[J];ye(ue,Z),Z+=ue.length}i.addGroup(ee,r.length/3-ee,1)}function ye(ee,Z){let J=ee.length;for(;--J>=0;){const j=J;let ue=J-1;ue<0&&(ue=ee.length-1);for(let re=0,he=f+m*2;re<he;re++){const ke=te*re,ze=te*(re+1),b=Z+j+ke,x=Z+ue+ke,O=Z+ue+ze,W=Z+j+ze;Ke(b,x,O,W)}}}function Ue(ee,Z,J){l.push(ee),l.push(Z),l.push(J)}function Ae(ee,Z,J){ut(ee),ut(Z),ut(J);const j=r.length/3,ue=A.generateTopUV(i,r,j-3,j-2,j-1);P(ue[0]),P(ue[1]),P(ue[2])}function Ke(ee,Z,J,j){ut(ee),ut(Z),ut(j),ut(Z),ut(J),ut(j);const ue=r.length/3,re=A.generateSideWallUV(i,r,ue-6,ue-3,ue-2,ue-1);P(re[0]),P(re[1]),P(re[3]),P(re[1]),P(re[2]),P(re[3])}function ut(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function P(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return tp(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new nl[r.type]().fromJSON(r)),new Al(i,e.options)}}const ep={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],f=e[r*3+1];return[new me(s,o),new me(a,l),new me(c,f)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[r*3],d=e[r*3+1],g=e[r*3+2],_=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-h),new me(u,1-g),new me(_,1-p)]:[new me(a,1-l),new me(f,1-h),new me(d,1-g),new me(m,1-p)]}};function tp(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class zr extends pn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,h=e/a,u=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<f;p++){const A=p*u-o;for(let E=0;E<c;E++){const y=E*h-s;g.push(y,-A,0),_.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){const E=A+c*p,y=A+c*(p+1),R=A+1+c*(p+1),w=A+1+c*p;d.push(E,y,w),d.push(y,R,w)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.width,e.height,e.widthSegments,e.heightSegments)}}class So extends pn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new U,u=new U,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const A=[],E=p/i;let y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const w=R/t;h.x=-e*Math.cos(r+w*s)*Math.sin(o+E*a),h.y=e*Math.cos(o+E*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+E*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(w+y,1-E),A.push(c++)}f.push(A)}for(let p=0;p<i;p++)for(let A=0;A<t;A++){const E=f[p][A+1],y=f[p][A],R=f[p+1][A],w=f[p+1][A+1];(p!==0||o>0)&&d.push(E,y,w),(p!==i-1||l<Math.PI)&&d.push(y,R,w)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fs extends er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class np extends er{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ip extends er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rp extends er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ah extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class sp extends ah{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const na=new vt,Pc=new U,Lc=new U;class op{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Pc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pc),Lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lc),t.updateMatrixWorld(),na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lh extends $u{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ap extends op{constructor(){super(new lh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lp extends ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new ap}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cp extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Dc(n,e,t,i){const r=up(i);switch(t){case Iu:return n*e;case Fu:return n*e/r.components*r.byteLength;case gl:return n*e/r.components*r.byteLength;case Ou:return n*e*2/r.components*r.byteLength;case _l:return n*e*2/r.components*r.byteLength;case Nu:return n*e*3/r.components*r.byteLength;case Ln:return n*e*4/r.components*r.byteLength;case vl:return n*e*4/r.components*r.byteLength;case Qs:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wa:case Ca:return Math.max(n,16)*Math.max(e,8)/4;case Aa:case Ra:return Math.max(n,8)*Math.max(e,8)/2;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case za:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Va:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $a:case Ya:case ja:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ja:case Za:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ka:case Qa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function up(n){switch(n){case Wn:case Pu:return{byteLength:1,components:1};case rs:case Lu:case xs:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Ji:case dl:case ti:return{byteLength:4,components:1};case Du:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);function ch(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function hp(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<h.length;d++){const g=h[u],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Np=`#define PI 3.141592653589793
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
} // validated`,Fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,im=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,hm=`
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jm=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,x0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,b0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,w0=`#define LAMBERT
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,N0=`#define STANDARD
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
}`,F0=`#define STANDARD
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
}`,O0=`#define TOON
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
}`,B0=`#define TOON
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
}`,z0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,G0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:fp,alphahash_pars_fragment:dp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:xp,batching_pars_vertex:Mp,batching_vertex:Sp,begin_vertex:yp,beginnormal_vertex:Ep,bsdfs:bp,iridescence_fragment:Tp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Up,color_vertex:Ip,common:Np,cube_uv_reflection_fragment:Fp,defaultnormal_vertex:Op,displacementmap_pars_vertex:Bp,displacementmap_vertex:zp,emissivemap_fragment:kp,emissivemap_pars_fragment:Hp,colorspace_fragment:Vp,colorspace_pars_fragment:Gp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:rm,envmap_vertex:Yp,fog_vertex:jp,fog_pars_vertex:Jp,fog_fragment:Zp,fog_pars_fragment:Kp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:em,lights_lambert_fragment:tm,lights_lambert_pars_fragment:nm,lights_pars_begin:im,lights_toon_fragment:sm,lights_toon_pars_fragment:om,lights_phong_fragment:am,lights_phong_pars_fragment:lm,lights_physical_fragment:cm,lights_physical_pars_fragment:um,lights_fragment_begin:hm,lights_fragment_maps:fm,lights_fragment_end:dm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:xm,map_particle_fragment:Mm,map_particle_pars_fragment:Sm,metalnessmap_fragment:ym,metalnessmap_pars_fragment:Em,morphinstance_vertex:bm,morphcolor_vertex:Tm,morphnormal_vertex:Am,morphtarget_pars_vertex:wm,morphtarget_vertex:Rm,normal_fragment_begin:Cm,normal_fragment_maps:Pm,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Um,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Om,iridescence_pars_fragment:Bm,opaque_fragment:zm,packing:km,premultiplied_alpha_fragment:Hm,project_vertex:Vm,dithering_fragment:Gm,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Ym,shadowmap_vertex:jm,shadowmask_pars_fragment:Jm,skinbase_vertex:Zm,skinning_pars_vertex:Km,skinning_vertex:Qm,skinnormal_vertex:e0,specularmap_fragment:t0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:r0,transmission_fragment:s0,transmission_pars_fragment:o0,uv_pars_fragment:a0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:u0,background_vert:h0,background_frag:f0,backgroundCube_vert:d0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:_0,depth_frag:v0,distanceRGBA_vert:x0,distanceRGBA_frag:M0,equirect_vert:S0,equirect_frag:y0,linedashed_vert:E0,linedashed_frag:b0,meshbasic_vert:T0,meshbasic_frag:A0,meshlambert_vert:w0,meshlambert_frag:R0,meshmatcap_vert:C0,meshmatcap_frag:P0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:U0,meshphong_frag:I0,meshphysical_vert:N0,meshphysical_frag:F0,meshtoon_vert:O0,meshtoon_frag:B0,points_vert:z0,points_frag:k0,shadow_vert:H0,shadow_frag:V0,sprite_vert:G0,sprite_frag:W0},pe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Bn={basic:{uniforms:Vt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Vt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Vt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Vt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Vt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Vt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Vt([pe.points,pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Vt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Vt([pe.common,pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Vt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Vt([pe.sprite,pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Vt([pe.common,pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Vt([pe.lights,pe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Bn.physical={uniforms:Vt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Ys={r:0,b:0,g:0},Ni=new In,X0=new vt;function q0(n,e,t,i,r,s,o){const a=new Ye(0);let l=s===!0?0:1,c,f,h=null,u=0,d=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function _(E){let y=!1;const R=g(E);R===null?p(a,l):R&&R.isColor&&(p(R,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,y){const R=g(y);R&&(R.isCubeTexture||R.mapping===vo)?(f===void 0&&(f=new rn(new Br(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Dr(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Ni.copy(y.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),f.material.uniforms.envMap.value=R,f.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(Ni)),f.material.toneMapped=it.getTransfer(R.colorSpace)!==lt,(h!==R||u!==R.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=R,u=R.version,d=n.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new rn(new zr(2,2),new li({name:"BackgroundMaterial",uniforms:Dr(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=it.getTransfer(R.colorSpace)!==lt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||u!==R.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=R,u=R.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(Ys,qu(n)),i.buffers.color.setClear(Ys.r,Ys.g,Ys.b,y,o)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:m,dispose:A}}function $0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(M,C,F,B,k){let X=!1;const G=h(B,F,C);s!==G&&(s=G,c(s.object)),X=d(M,B,F,k),X&&g(M,B,F,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(M,C,F,B),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function f(M){return n.deleteVertexArray(M)}function h(M,C,F){const B=F.wireframe===!0;let k=i[M.id];k===void 0&&(k={},i[M.id]=k);let X=k[C.id];X===void 0&&(X={},k[C.id]=X);let G=X[B];return G===void 0&&(G=u(l()),X[B]=G),G}function u(M){const C=[],F=[],B=[];for(let k=0;k<t;k++)C[k]=0,F[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,C,F,B){const k=s.attributes,X=C.attributes;let G=0;const te=F.getAttributes();for(const q in te)if(te[q].location>=0){const xe=k[q];let Ee=X[q];if(Ee===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),xe===void 0||xe.attribute!==Ee||Ee&&xe.data!==Ee.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function g(M,C,F,B){const k={},X=C.attributes;let G=0;const te=F.getAttributes();for(const q in te)if(te[q].location>=0){let xe=X[q];xe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor));const Ee={};Ee.attribute=xe,xe&&xe.data&&(Ee.data=xe.data),k[q]=Ee,G++}s.attributes=k,s.attributesNum=G,s.index=B}function _(){const M=s.newAttributes;for(let C=0,F=M.length;C<F;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){const F=s.newAttributes,B=s.enabledAttributes,k=s.attributeDivisors;F[M]=1,B[M]===0&&(n.enableVertexAttribArray(M),B[M]=1),k[M]!==C&&(n.vertexAttribDivisor(M,C),k[M]=C)}function A(){const M=s.newAttributes,C=s.enabledAttributes;for(let F=0,B=C.length;F<B;F++)C[F]!==M[F]&&(n.disableVertexAttribArray(F),C[F]=0)}function E(M,C,F,B,k,X,G){G===!0?n.vertexAttribIPointer(M,C,F,k,X):n.vertexAttribPointer(M,C,F,B,k,X)}function y(M,C,F,B){_();const k=B.attributes,X=F.getAttributes(),G=C.defaultAttributeValues;for(const te in X){const q=X[te];if(q.location>=0){let fe=k[te];if(fe===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),fe!==void 0){const xe=fe.normalized,Ee=fe.itemSize,Ve=e.get(fe);if(Ve===void 0)continue;const et=Ve.buffer,ot=Ve.type,tt=Ve.bytesPerElement,Y=ot===n.INT||ot===n.UNSIGNED_INT||fe.gpuType===dl;if(fe.isInterleavedBufferAttribute){const ne=fe.data,ye=ne.stride,Ue=fe.offset;if(ne.isInstancedInterleavedBuffer){for(let Ae=0;Ae<q.locationSize;Ae++)p(q.location+Ae,ne.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ae=0;Ae<q.locationSize;Ae++)m(q.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Ae=0;Ae<q.locationSize;Ae++)E(q.location+Ae,Ee/q.locationSize,ot,xe,ye*tt,(Ue+Ee/q.locationSize*Ae)*tt,Y)}else{if(fe.isInstancedBufferAttribute){for(let ne=0;ne<q.locationSize;ne++)p(q.location+ne,fe.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ne=0;ne<q.locationSize;ne++)m(q.location+ne);n.bindBuffer(n.ARRAY_BUFFER,et);for(let ne=0;ne<q.locationSize;ne++)E(q.location+ne,Ee/q.locationSize,ot,xe,Ee*tt,Ee/q.locationSize*ne*tt,Y)}}else if(G!==void 0){const xe=G[te];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(q.location,xe);break;case 3:n.vertexAttrib3fv(q.location,xe);break;case 4:n.vertexAttrib4fv(q.location,xe);break;default:n.vertexAttrib1fv(q.location,xe)}}}}A()}function R(){T();for(const M in i){const C=i[M];for(const F in C){const B=C[F];for(const k in B)f(B[k].object),delete B[k];delete C[F]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const C=i[M.id];for(const F in C){const B=C[F];for(const k in B)f(B[k].object),delete B[k];delete C[F]}delete i[M.id]}function L(M){for(const C in i){const F=i[C];if(F[M.id]===void 0)continue;const B=F[M.id];for(const k in B)f(B[k].object),delete B[k];delete F[M.id]}}function T(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:A}}function Y0(n,e,t){let i;function r(c){i=c}function s(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let g=0;g<h;g++)d+=f[g];t.update(d,i,1)}function l(c,f,h,u){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],f[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=f[_]*u[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function j0(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==Ln&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const T=L===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Wn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ti&&!T)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:R,maxSamples:w}}function J0(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Bi,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?f(null):c();else{const A=s?0:i,E=A*4;let y=p.clippingState||null;l.value=y,y=f(g,u,E,d);for(let R=0;R!==E;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=d;E!==_;++E,y+=4)o.copy(h[E]).applyMatrix4(A,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Z0(n){let e=new WeakMap;function t(o,a){return a===Ea?o.mapping=Cr:a===ba&&(o.mapping=Pr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ea||a===ba)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new md(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const xr=4,Uc=[.125,.215,.35,.446,.526,.582],Vi=20,ia=new lh,Ic=new Ye;let ra=null,sa=0,oa=0,aa=!1;const zi=(1+Math.sqrt(5))/2,mr=1/zi,Nc=[new U(-zi,mr,0),new U(zi,mr,0),new U(-mr,0,zi),new U(mr,0,zi),new U(0,zi,-mr),new U(0,zi,mr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],K0=new U;class Fc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=K0}=s;ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ra,sa,oa),this._renderer.xr.enabled=aa,e.scissorTest=!1,js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cr||e.mapping===Pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:xs,format:Ln,colorSpace:Lr,depthBuffer:!1},r=Oc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(s)),this._blurMaterial=eg(s,e,t)}return r}_compileMaterial(e){const t=new rn(this._lodPlanes[0],e);this._renderer.compile(t,ia)}_sceneToCubeUV(e,t,i,r,s){const l=new Mn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ic),h.toneMapping=Ei,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new Mo({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),m=new rn(new Br,_);let p=!1;const A=e.background;A?A.isColor&&(_.color.copy(A),e.background=null,p=!0):(_.color.copy(Ic),p=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[E],s.y,s.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[E]));const R=this._cubeSize;js(r,y*R,E>2?R:0,R,R),h.setRenderTarget(r),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=A}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Cr||e.mapping===Pr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new rn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;js(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ia)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Nc[(r-s-1)%Nc.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new rn(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Vi-1),_=s/g,m=isFinite(s)?1+Math.floor(f*_):Vi;m>Vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);const p=[];let A=0;for(let L=0;L<Vi;++L){const T=L/_,v=Math.exp(-T*T/2);p.push(v),L===0?A+=v:L<m&&(A+=2*v)}for(let L=0;L<p.length;L++)p[L]=p[L]/A;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:E}=this;u.dTheta.value=g,u.mipInt.value=E-i;const y=this._sizeLods[r],R=3*y*(r>E-xr?r-E+xr:0),w=4*(this._cubeSize-y);js(t,R,w,3*y,2*y),l.setRenderTarget(t),l.render(h,ia)}}function Q0(n){const e=[],t=[],i=[];let r=n;const s=n-xr+1+Uc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-xr?l=Uc[o-n+xr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,g=6,_=3,m=2,p=1,A=new Float32Array(_*g*d),E=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let w=0;w<d;w++){const L=w%3*2/3-1,T=w>2?0:-1,v=[L,T,0,L+2/3,T,0,L+2/3,T+1,0,L,T,0,L+2/3,T+1,0,L,T+1,0];A.set(v,_*g*w),E.set(u,m*g*w);const M=[w,w,w,w,w,w];y.set(M,p*g*w)}const R=new pn;R.setAttribute("position",new dn(A,_)),R.setAttribute("uv",new dn(E,m)),R.setAttribute("faceIndex",new dn(y,p)),e.push(R),r>xr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Oc(n,e,t){const i=new Zi(n,e,t);return i.texture.mapping=vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function js(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function eg(n,e,t){const i=new Float32Array(Vi),r=new U(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wl(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Bc(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function zc(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function tg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ea||l===ba,f=l===Cr||l===Pr;if(c||f){let h=e.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Fc(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new Fc(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ng(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ls("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ig(n,e,t,i){const r={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];const d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(h){const u=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const A=d.array;_=d.version;for(let E=0,y=A.length;E<y;E+=3){const R=A[E+0],w=A[E+1],L=A[E+2];u.push(R,w,w,L,L,R)}}else if(g!==void 0){const A=g.array;_=g.version;for(let E=0,y=A.length/3-1;E<y;E+=3){const R=E+0,w=E+1,L=E+2;u.push(R,w,w,L,L,R)}}else return;const m=new(zu(u)?Xu:Wu)(u,1);m.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function f(h){const u=s.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function rg(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*o),t.update(d,i,1)}function c(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,u*o,g),t.update(d,i,g))}function f(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function h(u,d,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,_,0,g);let p=0;for(let A=0;A<g;A++)p+=d[A]*_[A];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function sg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function og(n,e,t){const i=new WeakMap,r=new bt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let v=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let E=0;d===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let y=a.attributes.position.count*E,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*R*4*h),L=new ku(w,y,R,h);L.type=ti,L.needsUpdate=!0;const T=E*4;for(let M=0;M<h;M++){const C=m[M],F=p[M],B=A[M],k=y*R*4*M;for(let X=0;X<C.count;X++){const G=X*T;d===!0&&(r.fromBufferAttribute(C,X),w[k+G+0]=r.x,w[k+G+1]=r.y,w[k+G+2]=r.z,w[k+G+3]=0),g===!0&&(r.fromBufferAttribute(F,X),w[k+G+4]=r.x,w[k+G+5]=r.y,w[k+G+6]=r.z,w[k+G+7]=0),_===!0&&(r.fromBufferAttribute(B,X),w[k+G+8]=r.x,w[k+G+9]=r.y,w[k+G+10]=r.z,w[k+G+11]=B.itemSize===4?r.w:1)}}u={count:h,texture:L,size:new me(y,R)},i.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function ag(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const uh=new $t,kc=new Ju(1,1),hh=new ku,fh=new Kf,dh=new Yu,Hc=[],Vc=[],Gc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function kr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Hc[r];if(s===void 0&&(s=new Float32Array(r),Hc[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yo(n,e){let t=Vc[e];t===void 0&&(t=new Int32Array(e),Vc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function hg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function fg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Xc.set(i),n.uniformMatrix2fv(this.addr,!1,Xc),Lt(t,i)}}function dg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Wc.set(i),n.uniformMatrix3fv(this.addr,!1,Wc),Lt(t,i)}}function pg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Gc.set(i),n.uniformMatrix4fv(this.addr,!1,Gc),Lt(t,i)}}function mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function _g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function xg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Eg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(kc.compareFunction=Bu,s=kc):s=uh,t.setTexture2D(e||s,r)}function bg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fh,r)}function Tg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||dh,r)}function Ag(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||hh,r)}function wg(n){switch(n){case 5126:return lg;case 35664:return cg;case 35665:return ug;case 35666:return hg;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return Mg;case 36295:return Sg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(n,e){n.uniform1fv(this.addr,e)}function Cg(n,e){const t=kr(e,this.size,2);n.uniform2fv(this.addr,t)}function Pg(n,e){const t=kr(e,this.size,3);n.uniform3fv(this.addr,t)}function Lg(n,e){const t=kr(e,this.size,4);n.uniform4fv(this.addr,t)}function Dg(n,e){const t=kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ug(n,e){const t=kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ig(n,e){const t=kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ng(n,e){n.uniform1iv(this.addr,e)}function Fg(n,e){n.uniform2iv(this.addr,e)}function Og(n,e){n.uniform3iv(this.addr,e)}function Bg(n,e){n.uniform4iv(this.addr,e)}function zg(n,e){n.uniform1uiv(this.addr,e)}function kg(n,e){n.uniform2uiv(this.addr,e)}function Hg(n,e){n.uniform3uiv(this.addr,e)}function Vg(n,e){n.uniform4uiv(this.addr,e)}function Gg(n,e,t){const i=this.cache,r=e.length,s=yo(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||uh,s[o])}function Wg(n,e,t){const i=this.cache,r=e.length,s=yo(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fh,s[o])}function Xg(n,e,t){const i=this.cache,r=e.length,s=yo(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||dh,s[o])}function qg(n,e,t){const i=this.cache,r=e.length,s=yo(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||hh,s[o])}function $g(n){switch(n){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Ig;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class Yg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wg(t.type)}}class jg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}}class Jg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const la=/(\w+)(\])?(\[|\.)?/g;function qc(n,e){n.seq.push(e),n.map[e.id]=e}function Zg(n,e,t){const i=n.name,r=i.length;for(la.lastIndex=0;;){const s=la.exec(i),o=la.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){qc(t,c===void 0?new Yg(a,n,e):new jg(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Jg(a),qc(t,h)),t=h}}}class io{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Zg(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function $c(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Kg=37297;let Qg=0;function e_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Yc=new Xe;function t_(n){it._getMatrix(Yc,it.workingColorSpace,n);const e=`mat3( ${Yc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case so:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+e_(n.getShaderSource(e),a)}else return s}function n_(n,e){const t=t_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i_(n,e){let t;switch(e){case Af:t="Linear";break;case wf:t="Reinhard";break;case Rf:t="Cineon";break;case Cf:t="ACESFilmic";break;case Lf:t="AgX";break;case Df:t="Neutral";break;case Pf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Js=new U;function r_(){it.getLuminanceCoefficients(Js);const n=Js.x.toFixed(4),e=Js.y.toFixed(4),t=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function o_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function a_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Zr(n){return n!==""}function Jc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(n){return n.replace(l_,u_)}const c_=new Map;function u_(n,e){let t=je[e];if(t===void 0){const i=c_.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return sl(t)}const h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(n){return n.replace(h_,f_)}function f_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function d_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function p_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Pr:e="ENVMAP_TYPE_CUBE";break;case vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Pr&&(e="ENVMAP_MODE_REFRACTION"),e}function g_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fl:e="ENVMAP_BLENDING_MULTIPLY";break;case bf:e="ENVMAP_BLENDING_MIX";break;case Tf:e="ENVMAP_BLENDING_ADD";break}return e}function __(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function v_(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=d_(t),c=p_(t),f=m_(t),h=g_(t),u=__(t),d=s_(t),g=o_(s),_=r.createProgram();let m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),p.length>0&&(p+=`
`)):(m=[Qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[Qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?je.tonemapping_pars_fragment:"",t.toneMapping!==Ei?i_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,n_("linearToOutputTexel",t.outputColorSpace),r_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),o=sl(o),o=Jc(o,t),o=Zc(o,t),a=sl(a),a=Jc(a,t),a=Zc(a,t),o=Kc(o),a=Kc(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=A+m+o,y=A+p+a,R=$c(r,r.VERTEX_SHADER,E),w=$c(r,r.FRAGMENT_SHADER,y);r.attachShader(_,R),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function L(C){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(_)||"",B=r.getShaderInfoLog(R)||"",k=r.getShaderInfoLog(w)||"",X=F.trim(),G=B.trim(),te=k.trim();let q=!0,fe=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,R,w);else{const xe=jc(r,R,"vertex"),Ee=jc(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+xe+`
`+Ee)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||te==="")&&(fe=!1);fe&&(C.diagnostics={runnable:q,programLog:X,vertexShader:{log:G,prefix:m},fragmentShader:{log:te,prefix:p}})}r.deleteShader(R),r.deleteShader(w),T=new io(r,_),v=a_(r,_)}let T;this.getUniforms=function(){return T===void 0&&L(this),T};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,Kg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let x_=0;class M_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new S_(e),t.set(e,i)),i}}class S_{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}}function y_(n,e,t,i,r,s,o){const a=new Vu,l=new M_,c=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,M,C,F,B){const k=F.fog,X=B.geometry,G=v.isMeshStandardMaterial?F.environment:null,te=(v.isMeshStandardMaterial?t:e).get(v.envMap||G),q=te&&te.mapping===vo?te.image.height:null,fe=g[v.type];v.precision!==null&&(d=r.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ee=xe!==void 0?xe.length:0;let Ve=0;X.morphAttributes.position!==void 0&&(Ve=1),X.morphAttributes.normal!==void 0&&(Ve=2),X.morphAttributes.color!==void 0&&(Ve=3);let et,ot,tt,Y;if(fe){const rt=Bn[fe];et=rt.vertexShader,ot=rt.fragmentShader}else et=v.vertexShader,ot=v.fragmentShader,l.update(v),tt=l.getVertexShaderID(v),Y=l.getFragmentShaderID(v);const ne=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Ue=B.isInstancedMesh===!0,Ae=B.isBatchedMesh===!0,Ke=!!v.map,ut=!!v.matcap,P=!!te,ee=!!v.aoMap,Z=!!v.lightMap,J=!!v.bumpMap,j=!!v.normalMap,ue=!!v.displacementMap,re=!!v.emissiveMap,he=!!v.metalnessMap,ke=!!v.roughnessMap,ze=v.anisotropy>0,b=v.clearcoat>0,x=v.dispersion>0,O=v.iridescence>0,W=v.sheen>0,Q=v.transmission>0,$=ze&&!!v.anisotropyMap,Pe=b&&!!v.clearcoatMap,ce=b&&!!v.clearcoatNormalMap,we=b&&!!v.clearcoatRoughnessMap,Re=O&&!!v.iridescenceMap,se=O&&!!v.iridescenceThicknessMap,ve=W&&!!v.sheenColorMap,Oe=W&&!!v.sheenRoughnessMap,De=!!v.specularMap,ge=!!v.specularColorMap,Ge=!!v.specularIntensityMap,D=Q&&!!v.transmissionMap,le=Q&&!!v.thicknessMap,de=!!v.gradientMap,be=!!v.alphaMap,oe=v.alphaTest>0,K=!!v.alphaHash,Ce=!!v.extensions;let He=Ei;v.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(He=n.toneMapping);const ht={shaderID:fe,shaderType:v.type,shaderName:v.name,vertexShader:et,fragmentShader:ot,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&B._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&B.instanceColor!==null,instancingMorph:Ue&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Lr,alphaToCoverage:!!v.alphaToCoverage,map:Ke,matcap:ut,envMap:P,envMapMode:P&&te.mapping,envMapCubeUVHeight:q,aoMap:ee,lightMap:Z,bumpMap:J,normalMap:j,displacementMap:u&&ue,emissiveMap:re,normalMapObjectSpace:j&&v.normalMapType===Ff,normalMapTangentSpace:j&&v.normalMapType===xl,metalnessMap:he,roughnessMap:ke,anisotropy:ze,anisotropyMap:$,clearcoat:b,clearcoatMap:Pe,clearcoatNormalMap:ce,clearcoatRoughnessMap:we,dispersion:x,iridescence:O,iridescenceMap:Re,iridescenceThicknessMap:se,sheen:W,sheenColorMap:ve,sheenRoughnessMap:Oe,specularMap:De,specularColorMap:ge,specularIntensityMap:Ge,transmission:Q,transmissionMap:D,thicknessMap:le,gradientMap:de,opaque:v.transparent===!1&&v.blending===yr&&v.alphaToCoverage===!1,alphaMap:be,alphaTest:oe,alphaHash:K,combine:v.combine,mapUv:Ke&&_(v.map.channel),aoMapUv:ee&&_(v.aoMap.channel),lightMapUv:Z&&_(v.lightMap.channel),bumpMapUv:J&&_(v.bumpMap.channel),normalMapUv:j&&_(v.normalMap.channel),displacementMapUv:ue&&_(v.displacementMap.channel),emissiveMapUv:re&&_(v.emissiveMap.channel),metalnessMapUv:he&&_(v.metalnessMap.channel),roughnessMapUv:ke&&_(v.roughnessMap.channel),anisotropyMapUv:$&&_(v.anisotropyMap.channel),clearcoatMapUv:Pe&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(v.sheenRoughnessMap.channel),specularMapUv:De&&_(v.specularMap.channel),specularColorMapUv:ge&&_(v.specularColorMap.channel),specularIntensityMapUv:Ge&&_(v.specularIntensityMap.channel),transmissionMapUv:D&&_(v.transmissionMap.channel),thicknessMapUv:le&&_(v.thicknessMap.channel),alphaMapUv:be&&_(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(j||ze),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Ke||be),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ve,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:Ke&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===lt,decodeVideoTextureEmissive:re&&v.emissiveMap.isVideoTexture===!0&&it.getTransfer(v.emissiveMap.colorSpace)===lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===kn,flipSided:v.side===qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ce&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&v.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(A(M,v),E(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function A(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function E(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){const M=g[v.type];let C;if(M){const F=Bn[M];C=hd.clone(F.uniforms)}else C=v.uniforms;return C}function R(v,M){let C;for(let F=0,B=f.length;F<B;F++){const k=f[F];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new v_(n,M,v,s),f.push(C)),C}function w(v){if(--v.usedTimes===0){const M=f.indexOf(v);f[M]=f[f.length-1],f.pop(),v.destroy()}}function L(v){l.remove(v)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:w,releaseShaderCache:L,programs:f,dispose:T}}function E_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function b_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function eu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,u,d,g,_,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,u,d,g,_,m){const p=o(h,u,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,u,d,g,_,m){const p=o(h,u,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||b_),i.length>1&&i.sort(u||eu),r.length>1&&r.sort(u||eu)}function f(){for(let h=e,u=n.length;h<u;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:f,sort:c}}function T_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new tu,n.set(i,[o])):r>=s.length?(o=new tu,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function A_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ye};break;case"SpotLight":t={position:new U,direction:new U,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function w_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let R_=0;function C_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function P_(n){const e=new A_,t=w_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,s=new vt,o=new vt;function a(c){let f=0,h=0,u=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,A=0,E=0,y=0,R=0,w=0,L=0;c.sort(C_);for(let v=0,M=c.length;v<M;v++){const C=c[v],F=C.color,B=C.intensity,k=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=F.r*B,h+=F.g*B,u+=F.b*B;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],B);L++}else if(C.isDirectionalLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const te=C.shadow,q=t.get(C);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=C.shadow.matrix,A++}i.directional[d]=G,d++}else if(C.isSpotLight){const G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(F).multiplyScalar(B),G.distance=k,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[_]=G;const te=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,te.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[_]=te.matrix,C.castShadow){const q=t.get(C);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=X,y++}_++}else if(C.isRectAreaLight){const G=e.get(C);G.color.copy(F).multiplyScalar(B),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=G,m++}else if(C.isPointLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const te=C.shadow,q=t.get(C);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,q.shadowCameraNear=te.camera.near,q.shadowCameraFar=te.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=C.shadow.matrix,E++}i.point[g]=G,g++}else if(C.isHemisphereLight){const G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(B),G.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==A||T.numPointShadows!==E||T.numSpotShadows!==y||T.numSpotMaps!==R||T.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=y+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=L,T.directionalLength=d,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=A,T.numPointShadows=E,T.numSpotShadows=y,T.numSpotMaps=R,T.numLightProbes=L,i.version=R_++)}function l(c,f){let h=0,u=0,d=0,g=0,_=0;const m=f.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const E=c[p];if(E.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(E.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(E.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function nu(n){const e=new P_(n),t=[],i=[];function r(f){c.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function L_(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new nu(n),e.set(r,[a])):s>=o.length?(a=new nu(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`;function I_(n,e,t){let i=new yl;const r=new me,s=new me,o=new bt,a=new ip({depthPacking:Nf}),l=new rp,c={},f=t.maxTextureSize,h={[Ti]:qt,[qt]:Ti,[kn]:kn},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:D_,fragmentShader:U_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new pn;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new rn(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let p=this.type;this.render=function(w,L,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const v=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),F=n.state;F.setBlending(yi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=p!==Qn&&this.type===Qn,k=p===Qn&&this.type!==Qn;for(let X=0,G=w.length;X<G;X++){const te=w[X],q=te.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const fe=q.getFrameExtents();if(r.multiply(fe),s.copy(q.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/fe.x),r.x=s.x*fe.x,q.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/fe.y),r.y=s.y*fe.y,q.mapSize.y=s.y)),q.map===null||B===!0||k===!0){const Ee=this.type!==Qn?{minFilter:Dn,magFilter:Dn}:{};q.map!==null&&q.map.dispose(),q.map=new Zi(r.x,r.y,Ee),q.map.texture.name=te.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();const xe=q.getViewportCount();for(let Ee=0;Ee<xe;Ee++){const Ve=q.getViewport(Ee);o.set(s.x*Ve.x,s.y*Ve.y,s.x*Ve.z,s.y*Ve.w),F.viewport(o),q.updateMatrices(te,Ee),i=q.getFrustum(),y(L,T,q.camera,te,this.type)}q.isPointLightShadow!==!0&&this.type===Qn&&A(q,T),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,M,C)};function A(w,L){const T=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Zi(r.x,r.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(L,null,T,u,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(L,null,T,d,_,null)}function E(w,L,T,v){let M=null;const C=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const F=M.uuid,B=L.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let X=k[B];X===void 0&&(X=M.clone(),k[B]=X,L.addEventListener("dispose",R)),M=X}if(M.visible=L.visible,M.wireframe=L.wireframe,v===Qn?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:h[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=n.properties.get(M);F.light=T}return M}function y(w,L,T,v,M){if(w.visible===!1)return;if(w.layers.test(L.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Qn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const B=e.update(w),k=w.material;if(Array.isArray(k)){const X=B.groups;for(let G=0,te=X.length;G<te;G++){const q=X[G],fe=k[q.materialIndex];if(fe&&fe.visible){const xe=E(w,fe,v,M);w.onBeforeShadow(n,w,L,T,B,xe,q),n.renderBufferDirect(T,null,B,xe,w,q),w.onAfterShadow(n,w,L,T,B,xe,q)}}}else if(k.visible){const X=E(w,k,v,M);w.onBeforeShadow(n,w,L,T,B,X,null),n.renderBufferDirect(T,null,B,X,w,null),w.onAfterShadow(n,w,L,T,B,X,null)}}const F=w.children;for(let B=0,k=F.length;B<k;B++)y(F[B],L,T,v,M)}function R(w){w.target.removeEventListener("dispose",R);for(const T in c){const v=c[T],M=w.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}const N_={[ga]:_a,[va]:Sa,[xa]:ya,[Rr]:Ma,[_a]:ga,[Sa]:va,[ya]:xa,[Ma]:Rr};function F_(n,e){function t(){let D=!1;const le=new bt;let de=null;const be=new bt(0,0,0,0);return{setMask:function(oe){de!==oe&&!D&&(n.colorMask(oe,oe,oe,oe),de=oe)},setLocked:function(oe){D=oe},setClear:function(oe,K,Ce,He,ht){ht===!0&&(oe*=He,K*=He,Ce*=He),le.set(oe,K,Ce,He),be.equals(le)===!1&&(n.clearColor(oe,K,Ce,He),be.copy(le))},reset:function(){D=!1,de=null,be.set(-1,0,0,0)}}}function i(){let D=!1,le=!1,de=null,be=null,oe=null;return{setReversed:function(K){if(le!==K){const Ce=e.get("EXT_clip_control");K?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),le=K;const He=oe;oe=null,this.setClear(He)}},getReversed:function(){return le},setTest:function(K){K?ne(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(K){de!==K&&!D&&(n.depthMask(K),de=K)},setFunc:function(K){if(le&&(K=N_[K]),be!==K){switch(K){case ga:n.depthFunc(n.NEVER);break;case _a:n.depthFunc(n.ALWAYS);break;case va:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case xa:n.depthFunc(n.EQUAL);break;case Ma:n.depthFunc(n.GEQUAL);break;case Sa:n.depthFunc(n.GREATER);break;case ya:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=K}},setLocked:function(K){D=K},setClear:function(K){oe!==K&&(le&&(K=1-K),n.clearDepth(K),oe=K)},reset:function(){D=!1,de=null,be=null,oe=null,le=!1}}}function r(){let D=!1,le=null,de=null,be=null,oe=null,K=null,Ce=null,He=null,ht=null;return{setTest:function(rt){D||(rt?ne(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(rt){le!==rt&&!D&&(n.stencilMask(rt),le=rt)},setFunc:function(rt,qn,Fn){(de!==rt||be!==qn||oe!==Fn)&&(n.stencilFunc(rt,qn,Fn),de=rt,be=qn,oe=Fn)},setOp:function(rt,qn,Fn){(K!==rt||Ce!==qn||He!==Fn)&&(n.stencilOp(rt,qn,Fn),K=rt,Ce=qn,He=Fn)},setLocked:function(rt){D=rt},setClear:function(rt){ht!==rt&&(n.clearStencil(rt),ht=rt)},reset:function(){D=!1,le=null,de=null,be=null,oe=null,K=null,Ce=null,He=null,ht=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,A=null,E=null,y=null,R=null,w=null,L=new Ye(0,0,0),T=0,v=!1,M=null,C=null,F=null,B=null,k=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,te=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=te>=1):q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=te>=2);let fe=null,xe={};const Ee=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),et=new bt().fromArray(Ee),ot=new bt().fromArray(Ve);function tt(D,le,de,be){const oe=new Uint8Array(4),K=n.createTexture();n.bindTexture(D,K),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<de;Ce++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(le+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return K}const Y={};Y[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(Rr),J(!1),j(Ql),ne(n.CULL_FACE),ee(yi);function ne(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function ye(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function Ue(D,le){return h[D]!==le?(n.bindFramebuffer(D,le),h[D]=le,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ae(D,le){let de=d,be=!1;if(D){de=u.get(le),de===void 0&&(de=[],u.set(le,de));const oe=D.textures;if(de.length!==oe.length||de[0]!==n.COLOR_ATTACHMENT0){for(let K=0,Ce=oe.length;K<Ce;K++)de[K]=n.COLOR_ATTACHMENT0+K;de.length=oe.length,be=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,be=!0);be&&n.drawBuffers(de)}function Ke(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const ut={[Hi]:n.FUNC_ADD,[af]:n.FUNC_SUBTRACT,[lf]:n.FUNC_REVERSE_SUBTRACT};ut[cf]=n.MIN,ut[uf]=n.MAX;const P={[hf]:n.ZERO,[ff]:n.ONE,[df]:n.SRC_COLOR,[pa]:n.SRC_ALPHA,[xf]:n.SRC_ALPHA_SATURATE,[_f]:n.DST_COLOR,[mf]:n.DST_ALPHA,[pf]:n.ONE_MINUS_SRC_COLOR,[ma]:n.ONE_MINUS_SRC_ALPHA,[vf]:n.ONE_MINUS_DST_COLOR,[gf]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[Sf]:n.ONE_MINUS_CONSTANT_COLOR,[yf]:n.CONSTANT_ALPHA,[Ef]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(D,le,de,be,oe,K,Ce,He,ht,rt){if(D===yi){_===!0&&(ye(n.BLEND),_=!1);return}if(_===!1&&(ne(n.BLEND),_=!0),D!==of){if(D!==m||rt!==v){if((p!==Hi||y!==Hi)&&(n.blendEquation(n.FUNC_ADD),p=Hi,y=Hi),rt)switch(D){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ec:n.blendFunc(n.ONE,n.ONE);break;case tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ec:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}A=null,E=null,R=null,w=null,L.set(0,0,0),T=0,m=D,v=rt}return}oe=oe||le,K=K||de,Ce=Ce||be,(le!==p||oe!==y)&&(n.blendEquationSeparate(ut[le],ut[oe]),p=le,y=oe),(de!==A||be!==E||K!==R||Ce!==w)&&(n.blendFuncSeparate(P[de],P[be],P[K],P[Ce]),A=de,E=be,R=K,w=Ce),(He.equals(L)===!1||ht!==T)&&(n.blendColor(He.r,He.g,He.b,ht),L.copy(He),T=ht),m=D,v=!1}function Z(D,le){D.side===kn?ye(n.CULL_FACE):ne(n.CULL_FACE);let de=D.side===qt;le&&(de=!de),J(de),D.blending===yr&&D.transparent===!1?ee(yi):ee(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const be=D.stencilWrite;a.setTest(be),be&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),re(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function j(D){D!==rf?(ne(n.CULL_FACE),D!==C&&(D===Ql?n.cullFace(n.BACK):D===sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),C=D}function ue(D){D!==F&&(G&&n.lineWidth(D),F=D)}function re(D,le,de){D?(ne(n.POLYGON_OFFSET_FILL),(B!==le||k!==de)&&(n.polygonOffset(le,de),B=le,k=de)):ye(n.POLYGON_OFFSET_FILL)}function he(D){D?ne(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function ke(D){D===void 0&&(D=n.TEXTURE0+X-1),fe!==D&&(n.activeTexture(D),fe=D)}function ze(D,le,de){de===void 0&&(fe===null?de=n.TEXTURE0+X-1:de=fe);let be=xe[de];be===void 0&&(be={type:void 0,texture:void 0},xe[de]=be),(be.type!==D||be.texture!==le)&&(fe!==de&&(n.activeTexture(de),fe=de),n.bindTexture(D,le||Y[D]),be.type=D,be.texture=le)}function b(){const D=xe[fe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(D){et.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function Oe(D){ot.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ot.copy(D))}function De(D,le){let de=c.get(le);de===void 0&&(de=new WeakMap,c.set(le,de));let be=de.get(D);be===void 0&&(be=n.getUniformBlockIndex(le,D.name),de.set(D,be))}function ge(D,le){const be=c.get(le).get(D);l.get(le)!==be&&(n.uniformBlockBinding(le,be,D.__bindingPointIndex),l.set(le,be))}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},fe=null,xe={},h={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,A=null,E=null,y=null,R=null,w=null,L=new Ye(0,0,0),T=0,v=!1,M=null,C=null,F=null,B=null,k=null,et.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:ye,bindFramebuffer:Ue,drawBuffers:Ae,useProgram:Ke,setBlending:ee,setMaterial:Z,setFlipSided:J,setCullFace:j,setLineWidth:ue,setPolygonOffset:re,setScissorTest:he,activeTexture:ke,bindTexture:ze,unbindTexture:b,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:Re,texImage3D:se,updateUBOMapping:De,uniformBlockBinding:ge,texStorage2D:ce,texStorage3D:we,texSubImage2D:W,texSubImage3D:Q,compressedTexSubImage2D:$,compressedTexSubImage3D:Pe,scissor:ve,viewport:Oe,reset:Ge}}function O_(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return d?new OffscreenCanvas(b,x):ao("canvas")}function _(b,x,O){let W=1;const Q=ze(b);if((Q.width>O||Q.height>O)&&(W=O/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const $=Math.floor(W*Q.width),Pe=Math.floor(W*Q.height);h===void 0&&(h=g($,Pe));const ce=x?g($,Pe):h;return ce.width=$,ce.height=Pe,ce.getContext("2d").drawImage(b,0,0,$,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Pe+")."),ce}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){n.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(b,x,O,W,Q=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let $=x;if(x===n.RED&&(O===n.FLOAT&&($=n.R32F),O===n.HALF_FLOAT&&($=n.R16F),O===n.UNSIGNED_BYTE&&($=n.R8)),x===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.R8UI),O===n.UNSIGNED_SHORT&&($=n.R16UI),O===n.UNSIGNED_INT&&($=n.R32UI),O===n.BYTE&&($=n.R8I),O===n.SHORT&&($=n.R16I),O===n.INT&&($=n.R32I)),x===n.RG&&(O===n.FLOAT&&($=n.RG32F),O===n.HALF_FLOAT&&($=n.RG16F),O===n.UNSIGNED_BYTE&&($=n.RG8)),x===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RG8UI),O===n.UNSIGNED_SHORT&&($=n.RG16UI),O===n.UNSIGNED_INT&&($=n.RG32UI),O===n.BYTE&&($=n.RG8I),O===n.SHORT&&($=n.RG16I),O===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGB8UI),O===n.UNSIGNED_SHORT&&($=n.RGB16UI),O===n.UNSIGNED_INT&&($=n.RGB32UI),O===n.BYTE&&($=n.RGB8I),O===n.SHORT&&($=n.RGB16I),O===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGBA8UI),O===n.UNSIGNED_SHORT&&($=n.RGBA16UI),O===n.UNSIGNED_INT&&($=n.RGBA32UI),O===n.BYTE&&($=n.RGBA8I),O===n.SHORT&&($=n.RGBA16I),O===n.INT&&($=n.RGBA32I)),x===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){const Pe=Q?so:it.getTransfer(W);O===n.FLOAT&&($=n.RGBA32F),O===n.HALF_FLOAT&&($=n.RGBA16F),O===n.UNSIGNED_BYTE&&($=Pe===lt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(b,x){let O;return b?x===null||x===Ji||x===ss?O=n.DEPTH24_STENCIL8:x===ti?O=n.DEPTH32F_STENCIL8:x===rs&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ji||x===ss?O=n.DEPTH_COMPONENT24:x===ti?O=n.DEPTH_COMPONENT32F:x===rs&&(O=n.DEPTH_COMPONENT16),O}function R(b,x){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Dn&&b.minFilter!==Hn?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function w(b){const x=b.target;x.removeEventListener("dispose",w),T(x),x.isVideoTexture&&f.delete(x)}function L(b){const x=b.target;x.removeEventListener("dispose",L),M(x)}function T(b){const x=i.get(b);if(x.__webglInit===void 0)return;const O=b.source,W=u.get(O);if(W){const Q=W[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&v(b),Object.keys(W).length===0&&u.delete(O)}i.remove(b)}function v(b){const x=i.get(b);n.deleteTexture(x.__webglTexture);const O=b.source,W=u.get(O);delete W[x.__cacheKey],o.memory.textures--}function M(b){const x=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(x.__webglFramebuffer[W]))for(let Q=0;Q<x.__webglFramebuffer[W].length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[W][Q]);else n.deleteFramebuffer(x.__webglFramebuffer[W]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[W])}else{if(Array.isArray(x.__webglFramebuffer))for(let W=0;W<x.__webglFramebuffer.length;W++)n.deleteFramebuffer(x.__webglFramebuffer[W]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let W=0;W<x.__webglColorRenderbuffer.length;W++)x.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=b.textures;for(let W=0,Q=O.length;W<Q;W++){const $=i.get(O[W]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(O[W])}i.remove(b)}let C=0;function F(){C=0}function B(){const b=C;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),C+=1,b}function k(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function X(b,x){const O=i.get(b);if(b.isVideoTexture&&he(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&O.__version!==b.version){const W=b.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,b,x);return}}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+x)}function G(b,x){const O=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Y(O,b,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+x)}function te(b,x){const O=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Y(O,b,x);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+x)}function q(b,x){const O=i.get(b);if(b.version>0&&O.__version!==b.version){ne(O,b,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+x)}const fe={[ro]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[Ta]:n.MIRRORED_REPEAT},xe={[Dn]:n.NEAREST,[Uf]:n.NEAREST_MIPMAP_NEAREST,[Ts]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[Ro]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Ee={[Of]:n.NEVER,[Gf]:n.ALWAYS,[Bf]:n.LESS,[Bu]:n.LEQUAL,[zf]:n.EQUAL,[Vf]:n.GEQUAL,[kf]:n.GREATER,[Hf]:n.NOTEQUAL};function Ve(b,x){if(x.type===ti&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Hn||x.magFilter===Ro||x.magFilter===Ts||x.magFilter===Xi||x.minFilter===Hn||x.minFilter===Ro||x.minFilter===Ts||x.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,fe[x.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,fe[x.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,fe[x.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,xe[x.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,xe[x.minFilter]),x.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Ee[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Dn||x.minFilter!==Ts&&x.minFilter!==Xi||x.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function et(b,x){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",w));const W=x.source;let Q=u.get(W);Q===void 0&&(Q={},u.set(W,Q));const $=k(x);if($!==b.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[$].usedTimes++;const Pe=Q[b.__cacheKey];Pe!==void 0&&(Q[b.__cacheKey].usedTimes--,Pe.usedTimes===0&&v(x)),b.__cacheKey=$,b.__webglTexture=Q[$].texture}return O}function ot(b,x,O){return Math.floor(Math.floor(b/O)/x)}function tt(b,x,O,W){const $=b.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,O,W,x.data);else{$.sort((se,ve)=>se.start-ve.start);let Pe=0;for(let se=1;se<$.length;se++){const ve=$[Pe],Oe=$[se],De=ve.start+ve.count,ge=ot(Oe.start,x.width,4),Ge=ot(ve.start,x.width,4);Oe.start<=De+1&&ge===Ge&&ot(Oe.start+Oe.count-1,x.width,4)===ge?ve.count=Math.max(ve.count,Oe.start+Oe.count-ve.start):(++Pe,$[Pe]=Oe)}$.length=Pe+1;const ce=n.getParameter(n.UNPACK_ROW_LENGTH),we=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let se=0,ve=$.length;se<ve;se++){const Oe=$[se],De=Math.floor(Oe.start/4),ge=Math.ceil(Oe.count/4),Ge=De%x.width,D=Math.floor(De/x.width),le=ge,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Ge,D,le,de,O,W,x.data)}b.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,we),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function Y(b,x,O){let W=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(W=n.TEXTURE_3D);const Q=et(b,x),$=x.source;t.bindTexture(W,b.__webglTexture,n.TEXTURE0+O);const Pe=i.get($);if($.version!==Pe.__version||Q===!0){t.activeTexture(n.TEXTURE0+O);const ce=it.getPrimaries(it.workingColorSpace),we=x.colorSpace===xi?null:it.getPrimaries(x.colorSpace),Re=x.colorSpace===xi||ce===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let se=_(x.image,!1,r.maxTextureSize);se=ke(x,se);const ve=s.convert(x.format,x.colorSpace),Oe=s.convert(x.type);let De=E(x.internalFormat,ve,Oe,x.colorSpace,x.isVideoTexture);Ve(W,x);let ge;const Ge=x.mipmaps,D=x.isVideoTexture!==!0,le=Pe.__version===void 0||Q===!0,de=$.dataReady,be=R(x,se);if(x.isDepthTexture)De=y(x.format===as,x.type),le&&(D?t.texStorage2D(n.TEXTURE_2D,1,De,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,De,se.width,se.height,0,ve,Oe,null));else if(x.isDataTexture)if(Ge.length>0){D&&le&&t.texStorage2D(n.TEXTURE_2D,be,De,Ge[0].width,Ge[0].height);for(let oe=0,K=Ge.length;oe<K;oe++)ge=Ge[oe],D?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ge.width,ge.height,ve,Oe,ge.data):t.texImage2D(n.TEXTURE_2D,oe,De,ge.width,ge.height,0,ve,Oe,ge.data);x.generateMipmaps=!1}else D?(le&&t.texStorage2D(n.TEXTURE_2D,be,De,se.width,se.height),de&&tt(x,se,ve,Oe)):t.texImage2D(n.TEXTURE_2D,0,De,se.width,se.height,0,ve,Oe,se.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,De,Ge[0].width,Ge[0].height,se.depth);for(let oe=0,K=Ge.length;oe<K;oe++)if(ge=Ge[oe],x.format!==Ln)if(ve!==null)if(D){if(de)if(x.layerUpdates.size>0){const Ce=Dc(ge.width,ge.height,x.format,x.type);for(const He of x.layerUpdates){const ht=ge.data.subarray(He*Ce/ge.data.BYTES_PER_ELEMENT,(He+1)*Ce/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,He,ge.width,ge.height,1,ve,ht)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,se.depth,ve,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,De,ge.width,ge.height,se.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,se.depth,ve,Oe,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,De,ge.width,ge.height,se.depth,0,ve,Oe,ge.data)}else{D&&le&&t.texStorage2D(n.TEXTURE_2D,be,De,Ge[0].width,Ge[0].height);for(let oe=0,K=Ge.length;oe<K;oe++)ge=Ge[oe],x.format!==Ln?ve!==null?D?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,ge.width,ge.height,ve,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,De,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ge.width,ge.height,ve,Oe,ge.data):t.texImage2D(n.TEXTURE_2D,oe,De,ge.width,ge.height,0,ve,Oe,ge.data)}else if(x.isDataArrayTexture)if(D){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,De,se.width,se.height,se.depth),de)if(x.layerUpdates.size>0){const oe=Dc(se.width,se.height,x.format,x.type);for(const K of x.layerUpdates){const Ce=se.data.subarray(K*oe/se.data.BYTES_PER_ELEMENT,(K+1)*oe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,ve,Oe,Ce)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,Oe,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,se.width,se.height,se.depth,0,ve,Oe,se.data);else if(x.isData3DTexture)D?(le&&t.texStorage3D(n.TEXTURE_3D,be,De,se.width,se.height,se.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,Oe,se.data)):t.texImage3D(n.TEXTURE_3D,0,De,se.width,se.height,se.depth,0,ve,Oe,se.data);else if(x.isFramebufferTexture){if(le)if(D)t.texStorage2D(n.TEXTURE_2D,be,De,se.width,se.height);else{let oe=se.width,K=se.height;for(let Ce=0;Ce<be;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,De,oe,K,0,ve,Oe,null),oe>>=1,K>>=1}}else if(Ge.length>0){if(D&&le){const oe=ze(Ge[0]);t.texStorage2D(n.TEXTURE_2D,be,De,oe.width,oe.height)}for(let oe=0,K=Ge.length;oe<K;oe++)ge=Ge[oe],D?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ve,Oe,ge):t.texImage2D(n.TEXTURE_2D,oe,De,ve,Oe,ge);x.generateMipmaps=!1}else if(D){if(le){const oe=ze(se);t.texStorage2D(n.TEXTURE_2D,be,De,oe.width,oe.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Oe,se)}else t.texImage2D(n.TEXTURE_2D,0,De,ve,Oe,se);m(x)&&p(W),Pe.__version=$.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ne(b,x,O){if(x.image.length!==6)return;const W=et(b,x),Q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+O);const $=i.get(Q);if(Q.version!==$.__version||W===!0){t.activeTexture(n.TEXTURE0+O);const Pe=it.getPrimaries(it.workingColorSpace),ce=x.colorSpace===xi?null:it.getPrimaries(x.colorSpace),we=x.colorSpace===xi||Pe===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Re=x.isCompressedTexture||x.image[0].isCompressedTexture,se=x.image[0]&&x.image[0].isDataTexture,ve=[];for(let K=0;K<6;K++)!Re&&!se?ve[K]=_(x.image[K],!0,r.maxCubemapSize):ve[K]=se?x.image[K].image:x.image[K],ve[K]=ke(x,ve[K]);const Oe=ve[0],De=s.convert(x.format,x.colorSpace),ge=s.convert(x.type),Ge=E(x.internalFormat,De,ge,x.colorSpace),D=x.isVideoTexture!==!0,le=$.__version===void 0||W===!0,de=Q.dataReady;let be=R(x,Oe);Ve(n.TEXTURE_CUBE_MAP,x);let oe;if(Re){D&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ge,Oe.width,Oe.height);for(let K=0;K<6;K++){oe=ve[K].mipmaps;for(let Ce=0;Ce<oe.length;Ce++){const He=oe[Ce];x.format!==Ln?De!==null?D?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce,0,0,He.width,He.height,De,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce,Ge,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce,0,0,He.width,He.height,De,ge,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce,Ge,He.width,He.height,0,De,ge,He.data)}}}else{if(oe=x.mipmaps,D&&le){oe.length>0&&be++;const K=ze(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ge,K.width,K.height)}for(let K=0;K<6;K++)if(se){D?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ve[K].width,ve[K].height,De,ge,ve[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,ve[K].width,ve[K].height,0,De,ge,ve[K].data);for(let Ce=0;Ce<oe.length;Ce++){const ht=oe[Ce].image[K].image;D?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce+1,0,0,ht.width,ht.height,De,ge,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce+1,Ge,ht.width,ht.height,0,De,ge,ht.data)}}else{D?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,De,ge,ve[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,De,ge,ve[K]);for(let Ce=0;Ce<oe.length;Ce++){const He=oe[Ce];D?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce+1,0,0,De,ge,He.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce+1,Ge,De,ge,He.image[K])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),$.__version=Q.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ye(b,x,O,W,Q,$){const Pe=s.convert(O.format,O.colorSpace),ce=s.convert(O.type),we=E(O.internalFormat,Pe,ce,O.colorSpace),Re=i.get(x),se=i.get(O);if(se.__renderTarget=x,!Re.__hasExternalTextures){const ve=Math.max(1,x.width>>$),Oe=Math.max(1,x.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,we,ve,Oe,x.depth,0,Pe,ce,null):t.texImage2D(Q,$,we,ve,Oe,0,Pe,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Q,se.__webglTexture,0,ue(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Q,se.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(b,x,O){if(n.bindRenderbuffer(n.RENDERBUFFER,b),x.depthBuffer){const W=x.depthTexture,Q=W&&W.isDepthTexture?W.type:null,$=y(x.stencilBuffer,Q),Pe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=ue(x);re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,$,x.width,x.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,b)}else{const W=x.textures;for(let Q=0;Q<W.length;Q++){const $=W[Q],Pe=s.convert($.format,$.colorSpace),ce=s.convert($.type),we=E($.internalFormat,Pe,ce,$.colorSpace),Re=ue(x);O&&re(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,we,x.width,x.height):re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,we,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,we,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(x.depthTexture);W.__renderTarget=x,(!W.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const Q=W.__webglTexture,$=ue(x);if(x.depthTexture.format===os)re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(x.depthTexture.format===as)re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ke(b){const x=i.get(b),O=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const W=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),W){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=W}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const W=b.texture.mipmaps;W&&W.length>0?Ae(x.__webglFramebuffer[0],b):Ae(x.__webglFramebuffer,b)}else if(O){x.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[W]),x.__webglDepthbuffer[W]===void 0)x.__webglDepthbuffer[W]=n.createRenderbuffer(),Ue(x.__webglDepthbuffer[W],b,!1);else{const Q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else{const W=b.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ue(x.__webglDepthbuffer,b,!1);else{const Q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(b,x,O){const W=i.get(b);x!==void 0&&ye(W.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ke(b)}function P(b){const x=b.texture,O=i.get(b),W=i.get(x);b.addEventListener("dispose",L);const Q=b.textures,$=b.isWebGLCubeRenderTarget===!0,Pe=Q.length>1;if(Pe||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=x.version,o.memory.textures++),$){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let we=0;we<x.mipmaps.length;we++)O.__webglFramebuffer[ce][we]=n.createFramebuffer()}else O.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)O.__webglFramebuffer[ce]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ce=0,we=Q.length;ce<we;ce++){const Re=i.get(Q[ce]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&re(b)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const we=Q[ce];O.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);const Re=s.convert(we.format,we.colorSpace),se=s.convert(we.type),ve=E(we.internalFormat,Re,se,we.colorSpace,b.isXRRenderTarget===!0),Oe=ue(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ve,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,x);for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)ye(O.__webglFramebuffer[ce][we],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we);else ye(O.__webglFramebuffer[ce],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ce=0,we=Q.length;ce<we;ce++){const Re=Q[ce],se=i.get(Re);let ve=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ve=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,se.__webglTexture),Ve(ve,Re),ye(O.__webglFramebuffer,b,Re,n.COLOR_ATTACHMENT0+ce,ve,0),m(Re)&&p(ve)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ce=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,W.__webglTexture),Ve(ce,x),x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)ye(O.__webglFramebuffer[we],b,x,n.COLOR_ATTACHMENT0,ce,we);else ye(O.__webglFramebuffer,b,x,n.COLOR_ATTACHMENT0,ce,0);m(x)&&p(ce),t.unbindTexture()}b.depthBuffer&&Ke(b)}function ee(b){const x=b.textures;for(let O=0,W=x.length;O<W;O++){const Q=x[O];if(m(Q)){const $=A(b),Pe=i.get(Q).__webglTexture;t.bindTexture($,Pe),p($),t.unbindTexture()}}}const Z=[],J=[];function j(b){if(b.samples>0){if(re(b)===!1){const x=b.textures,O=b.width,W=b.height;let Q=n.COLOR_BUFFER_BIT;const $=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(b),ce=x.length>1;if(ce)for(let Re=0;Re<x.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const we=b.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<x.length;Re++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const se=i.get(x[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,O,W,0,0,O,W,Q,n.NEAREST),l===!0&&(Z.length=0,J.length=0,Z.push(n.COLOR_ATTACHMENT0+Re),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Z.push($),J.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Re=0;Re<x.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const se=i.get(x[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const x=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ue(b){return Math.min(r.maxSamples,b.samples)}function re(b){const x=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function he(b){const x=o.render.frame;f.get(b)!==x&&(f.set(b,x),b.update())}function ke(b,x){const O=b.colorSpace,W=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Lr&&O!==xi&&(it.getTransfer(O)===lt?(W!==Ln||Q!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function ze(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=te,this.setTextureCube=q,this.rebindTextures=ut,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=re}function B_(n,e){function t(i,r=xi){let s;const o=it.getTransfer(r);if(i===Wn)return n.UNSIGNED_BYTE;if(i===pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pu)return n.BYTE;if(i===Lu)return n.SHORT;if(i===rs)return n.UNSIGNED_SHORT;if(i===dl)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===xs)return n.HALF_FLOAT;if(i===Iu)return n.ALPHA;if(i===Nu)return n.RGB;if(i===Ln)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===Fu)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===Ou)return n.RG;if(i===_l)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===Qs||i===eo||i===to||i===no)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Qs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Qs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Aa||i===wa||i===Ra||i===Ca)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Aa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ra)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pa||i===La||i===Da)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pa||i===La)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Da)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ua||i===Ia||i===Na||i===Fa||i===Oa||i===Ba||i===za||i===ka||i===Ha||i===Va||i===Ga||i===Wa||i===Xa||i===qa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ua)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ia)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Na)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fa)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oa)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ba)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===za)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ka)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ha)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Va)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ga)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wa)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xa)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qa)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$a||i===Ya||i===ja)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$a)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ya)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ja)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ja||i===Za||i===Ka||i===Qa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ja)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Za)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`;class H_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new li({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new zr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V_ extends Fr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new H_,p={},A=t.getContextAttributes();let E=null,y=null;const R=[],w=[],L=new me;let T=null;const v=new Mn;v.viewport=new bt;const M=new Mn;M.viewport=new bt;const C=[v,M],F=new cp;let B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=R[Y];return ne===void 0&&(ne=new Zo,R[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=R[Y];return ne===void 0&&(ne=new Zo,R[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=R[Y];return ne===void 0&&(ne=new Zo,R[Y]=ne),ne.getHandSpace()};function X(Y){const ne=w.indexOf(Y.inputSource);if(ne===-1)return;const ye=R[ne];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,c||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",te);for(let Y=0;Y<R.length;Y++){const ne=w[Y];ne!==null&&(w[Y]=null,R[Y].disconnect(ne))}B=null,k=null,m.reset();for(const Y in p)delete p[Y];e.setRenderTarget(E),d=null,u=null,h=null,r=null,y=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",G),r.addEventListener("inputsourceschange",te),A.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ue=null,Ae=null;A.depth&&(Ae=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=A.stencil?as:os,Ue=A.stencil?ss:Ji);const Ke={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Ke),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Zi(u.textureWidth,u.textureHeight,{format:Ln,type:Wn,depthTexture:new Ju(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Zi(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),tt.setContext(r),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(Y){for(let ne=0;ne<Y.removed.length;ne++){const ye=Y.removed[ne],Ue=w.indexOf(ye);Ue>=0&&(w[Ue]=null,R[Ue].disconnect(ye))}for(let ne=0;ne<Y.added.length;ne++){const ye=Y.added[ne];let Ue=w.indexOf(ye);if(Ue===-1){for(let Ke=0;Ke<R.length;Ke++)if(Ke>=w.length){w.push(ye),Ue=Ke;break}else if(w[Ke]===null){w[Ke]=ye,Ue=Ke;break}if(Ue===-1)break}const Ae=R[Ue];Ae&&Ae.connect(ye)}}const q=new U,fe=new U;function xe(Y,ne,ye){q.setFromMatrixPosition(ne.matrixWorld),fe.setFromMatrixPosition(ye.matrixWorld);const Ue=q.distanceTo(fe),Ae=ne.projectionMatrix.elements,Ke=ye.projectionMatrix.elements,ut=Ae[14]/(Ae[10]-1),P=Ae[14]/(Ae[10]+1),ee=(Ae[9]+1)/Ae[5],Z=(Ae[9]-1)/Ae[5],J=(Ae[8]-1)/Ae[0],j=(Ke[8]+1)/Ke[0],ue=ut*J,re=ut*j,he=Ue/(-J+j),ke=he*-J;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ke),Y.translateZ(he),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const ze=ut+he,b=P+he,x=ue-ke,O=re+(Ue-ke),W=ee*P/b*ze,Q=Z*P/b*ze;Y.projectionMatrix.makePerspective(x,O,W,Q,ze,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Ee(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ne=Y.near,ye=Y.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),F.near=M.near=v.near=ne,F.far=M.far=v.far=ye,(B!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,k=F.far),F.layers.mask=Y.layers.mask|6,v.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;const Ue=Y.parent,Ae=F.cameras;Ee(F,Ue);for(let Ke=0;Ke<Ae.length;Ke++)Ee(Ae[Ke],Ue);Ae.length===2?xe(F,v,M):F.projectionMatrix.copy(v.projectionMatrix),Ve(Y,F,Ue)};function Ve(Y,ne,ye){ye===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=el*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let et=null;function ot(Y,ne){if(f=ne.getViewerPose(c||o),g=ne,f!==null){const ye=f.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ue=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Ue=!0);for(let P=0;P<ye.length;P++){const ee=ye[P];let Z=null;if(d!==null)Z=d.getViewport(ee);else{const j=h.getViewSubImage(u,ee);Z=j.viewport,P===0&&(e.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(y))}let J=C[P];J===void 0&&(J=new Mn,J.layers.enable(P),J.viewport=new bt,C[P]=J),J.matrix.fromArray(ee.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ee.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Z.x,Z.y,Z.width,Z.height),P===0&&(F.matrix.copy(J.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ue===!0&&F.cameras.push(J)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const P=h.getDepthInformation(ye[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let P=0;P<ye.length;P++){const ee=ye[P].camera;if(ee){let Z=p[ee];Z||(Z=new Zu,p[ee]=Z);const J=h.getCameraImage(ee);Z.sourceTexture=J}}}}for(let ye=0;ye<R.length;ye++){const Ue=w[ye],Ae=R[ye];Ue!==null&&Ae!==void 0&&Ae.update(Ue,ne,c||o)}et&&et(Y,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const tt=new ch;tt.setAnimationLoop(ot),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}}const Fi=new In,G_=new vt;function W_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,qu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,A,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,A,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const A=e.get(p),E=A.envMap,y=A.envMapRotation;E&&(m.envMap.value=E,Fi.copy(y),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(Fi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function X_(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,E){const y=E.program;i.uniformBlockBinding(A,y)}function c(A,E){let y=r[A.id];y===void 0&&(g(A),y=f(A),r[A.id]=y,A.addEventListener("dispose",m));const R=E.program;i.updateUBOMapping(A,R);const w=e.render.frame;s[A.id]!==w&&(u(A),s[A.id]=w)}function f(A){const E=h();A.__bindingPointIndex=E;const y=n.createBuffer(),R=A.__size,w=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){const E=r[A.id],y=A.uniforms,R=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,L=y.length;w<L;w++){const T=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,M=T.length;v<M;v++){const C=T[v];if(d(C,w,v,R)===!0){const F=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let X=0;X<B.length;X++){const G=B[X],te=_(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,F+k,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,k),k+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,E,y,R){const w=A.value,L=E+"_"+y;if(R[L]===void 0)return typeof w=="number"||typeof w=="boolean"?R[L]=w:R[L]=w.clone(),!0;{const T=R[L];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return R[L]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(A){const E=A.uniforms;let y=0;const R=16;for(let L=0,T=E.length;L<T;L++){const v=Array.isArray(E[L])?E[L]:[E[L]];for(let M=0,C=v.length;M<C;M++){const F=v[M],B=Array.isArray(F.value)?F.value:[F.value];for(let k=0,X=B.length;k<X;k++){const G=B[k],te=_(G),q=y%R,fe=q%te.boundary,xe=q+fe;y+=fe,xe!==0&&R-xe<te.storage&&(y+=R-xe),F.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=te.storage}}}const w=y%R;return w>0&&(y+=R-w),A.__size=y,A.__cache={},this}function _(A){const E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=48,E.storage=48):A.isMatrix4?(E.boundary=64,E.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),E}function m(A){const E=A.target;E.removeEventListener("dispose",m);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(const A in r)n.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class q_{constructor(e={}){const{canvas:t=Xf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const A=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let R=!1;this._outputColorSpace=en;let w=0,L=0,T=null,v=-1,M=null;const C=new bt,F=new bt;let B=null;const k=new Ye(0);let X=0,G=t.width,te=t.height,q=1,fe=null,xe=null;const Ee=new bt(0,0,G,te),Ve=new bt(0,0,G,te);let et=!1;const ot=new yl;let tt=!1,Y=!1;const ne=new vt,ye=new U,Ue=new bt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function ut(){return T===null?q:1}let P=i;function ee(S,I){return t.getContext(S,I)}try{const S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hl}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",oe,!1),P===null){const I="webgl2";if(P=ee(I,S),P===null)throw ee(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Z,J,j,ue,re,he,ke,ze,b,x,O,W,Q,$,Pe,ce,we,Re,se,ve,Oe,De,ge,Ge;function D(){Z=new ng(P),Z.init(),De=new B_(P,Z),J=new j0(P,Z,e,De),j=new F_(P,Z),J.reversedDepthBuffer&&u&&j.buffers.depth.setReversed(!0),ue=new sg(P),re=new E_,he=new O_(P,Z,j,re,J,De,ue),ke=new Z0(y),ze=new tg(y),b=new hp(P),ge=new $0(P,b),x=new ig(P,b,ue,ge),O=new ag(P,x,b,ue),se=new og(P,J,he),ce=new J0(re),W=new y_(y,ke,ze,Z,J,ge,ce),Q=new W_(y,re),$=new T_,Pe=new L_(Z),Re=new q0(y,ke,ze,j,O,d,l),we=new I_(y,O,J),Ge=new X_(P,ue,J,j),ve=new Y0(P,Z,ue),Oe=new rg(P,Z,ue),ue.programs=W.programs,y.capabilities=J,y.extensions=Z,y.properties=re,y.renderLists=$,y.shadowMap=we,y.state=j,y.info=ue}D();const le=new V_(y,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const S=Z.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Z.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(G,te,!1))},this.getSize=function(S){return S.set(G,te)},this.setSize=function(S,I,H=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,te=I,t.width=Math.floor(S*q),t.height=Math.floor(I*q),H===!0&&(t.style.width=S+"px",t.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(G*q,te*q).floor()},this.setDrawingBufferSize=function(S,I,H){G=S,te=I,q=H,t.width=Math.floor(S*H),t.height=Math.floor(I*H),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(Ee)},this.setViewport=function(S,I,H,V){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,I,H,V),j.viewport(C.copy(Ee).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(Ve)},this.setScissor=function(S,I,H,V){S.isVector4?Ve.set(S.x,S.y,S.z,S.w):Ve.set(S,I,H,V),j.scissor(F.copy(Ve).multiplyScalar(q).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(S){j.setScissorTest(et=S)},this.setOpaqueSort=function(S){fe=S},this.setTransparentSort=function(S){xe=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,H=!0){let V=0;if(S){let N=!1;if(T!==null){const ae=T.texture.format;N=ae===vl||ae===_l||ae===gl}if(N){const ae=T.texture.type,_e=ae===Wn||ae===Ji||ae===rs||ae===ss||ae===pl||ae===ml,Te=Re.getClearColor(),Se=Re.getClearAlpha(),Fe=Te.r,Be=Te.g,Ie=Te.b;_e?(g[0]=Fe,g[1]=Be,g[2]=Ie,g[3]=Se,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Fe,_[1]=Be,_[2]=Ie,_[3]=Se,P.clearBufferiv(P.COLOR,0,_))}else V|=P.COLOR_BUFFER_BIT}I&&(V|=P.DEPTH_BUFFER_BIT),H&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Re.dispose(),$.dispose(),Pe.dispose(),re.dispose(),ke.dispose(),ze.dispose(),O.dispose(),ge.dispose(),Ge.dispose(),W.dispose(),le.dispose(),le.removeEventListener("sessionstart",Fn),le.removeEventListener("sessionend",$l),Ci.stop()};function de(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=ue.autoReset,I=we.enabled,H=we.autoUpdate,V=we.needsUpdate,N=we.type;D(),ue.autoReset=S,we.enabled=I,we.autoUpdate=H,we.needsUpdate=V,we.type=N}function oe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function K(S){const I=S.target;I.removeEventListener("dispose",K),Ce(I)}function Ce(S){He(S),re.remove(S)}function He(S){const I=re.get(S).programs;I!==void 0&&(I.forEach(function(H){W.releaseProgram(H)}),S.isShaderMaterial&&W.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,H,V,N,ae){I===null&&(I=Ae);const _e=N.isMesh&&N.matrixWorld.determinant()<0,Te=Zh(S,I,H,V,N);j.setMaterial(V,_e);let Se=H.index,Fe=1;if(V.wireframe===!0){if(Se=x.getWireframeAttribute(H),Se===void 0)return;Fe=2}const Be=H.drawRange,Ie=H.attributes.position;let Qe=Be.start*Fe,at=(Be.start+Be.count)*Fe;ae!==null&&(Qe=Math.max(Qe,ae.start*Fe),at=Math.min(at,(ae.start+ae.count)*Fe)),Se!==null?(Qe=Math.max(Qe,0),at=Math.min(at,Se.count)):Ie!=null&&(Qe=Math.max(Qe,0),at=Math.min(at,Ie.count));const yt=at-Qe;if(yt<0||yt===1/0)return;ge.setup(N,V,Te,H,Se);let dt,ct=ve;if(Se!==null&&(dt=b.get(Se),ct=Oe,ct.setIndex(dt)),N.isMesh)V.wireframe===!0?(j.setLineWidth(V.wireframeLinewidth*ut()),ct.setMode(P.LINES)):ct.setMode(P.TRIANGLES);else if(N.isLine){let Ne=V.linewidth;Ne===void 0&&(Ne=1),j.setLineWidth(Ne*ut()),N.isLineSegments?ct.setMode(P.LINES):N.isLineLoop?ct.setMode(P.LINE_LOOP):ct.setMode(P.LINE_STRIP)}else N.isPoints?ct.setMode(P.POINTS):N.isSprite&&ct.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))ct.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ne=N._multiDrawStarts,xt=N._multiDrawCounts,nt=N._multiDrawCount,on=Se?b.get(Se).bytesPerElement:1,tr=re.get(V).currentProgram.getUniforms();for(let an=0;an<nt;an++)tr.setValue(P,"_gl_DrawID",an),ct.render(Ne[an]/on,xt[an])}else if(N.isInstancedMesh)ct.renderInstances(Qe,yt,N.count);else if(H.isInstancedBufferGeometry){const Ne=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,xt=Math.min(H.instanceCount,Ne);ct.renderInstances(Qe,yt,xt)}else ct.render(Qe,yt)};function ht(S,I,H){S.transparent===!0&&S.side===kn&&S.forceSinglePass===!1?(S.side=qt,S.needsUpdate=!0,bs(S,I,H),S.side=Ti,S.needsUpdate=!0,bs(S,I,H),S.side=kn):bs(S,I,H)}this.compile=function(S,I,H=null){H===null&&(H=S),p=Pe.get(H),p.init(I),E.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==H&&S.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const V=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ae=N.material;if(ae)if(Array.isArray(ae))for(let _e=0;_e<ae.length;_e++){const Te=ae[_e];ht(Te,H,N),V.add(Te)}else ht(ae,H,N),V.add(ae)}),p=E.pop(),V},this.compileAsync=function(S,I,H=null){const V=this.compile(S,I,H);return new Promise(N=>{function ae(){if(V.forEach(function(_e){re.get(_e).currentProgram.isReady()&&V.delete(_e)}),V.size===0){N(S);return}setTimeout(ae,10)}Z.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let rt=null;function qn(S){rt&&rt(S)}function Fn(){Ci.stop()}function $l(){Ci.start()}const Ci=new ch;Ci.setAnimationLoop(qn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(S){rt=S,le.setAnimationLoop(S),S===null?Ci.stop():Ci.start()},le.addEventListener("sessionstart",Fn),le.addEventListener("sessionend",$l),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(I),I=le.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,I,T),p=Pe.get(S,E.length),p.init(I),E.push(p),ne.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ot.setFromProjectionMatrix(ne,Vn,I.reversedDepth),Y=this.localClippingEnabled,tt=ce.init(this.clippingPlanes,Y),m=$.get(S,A.length),m.init(),A.push(m),le.enabled===!0&&le.isPresenting===!0){const ae=y.xr.getDepthSensingMesh();ae!==null&&Ao(ae,I,-1/0,y.sortObjects)}Ao(S,I,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(fe,xe),Ke=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ke&&Re.addToRenderList(m,S),this.info.render.frame++,tt===!0&&ce.beginShadows();const H=p.state.shadowsArray;we.render(H,S,I),tt===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(p.setupLights(),I.isArrayCamera){const ae=I.cameras;if(N.length>0)for(let _e=0,Te=ae.length;_e<Te;_e++){const Se=ae[_e];jl(V,N,S,Se)}Ke&&Re.render(S);for(let _e=0,Te=ae.length;_e<Te;_e++){const Se=ae[_e];Yl(m,S,Se,Se.viewport)}}else N.length>0&&jl(V,N,S,I),Ke&&Re.render(S),Yl(m,S,I);T!==null&&L===0&&(he.updateMultisampleRenderTarget(T),he.updateRenderTargetMipmap(T)),S.isScene===!0&&S.onAfterRender(y,S,I),ge.resetDefaultState(),v=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],tt===!0&&ce.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Ao(S,I,H,V){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ot.intersectsSprite(S)){V&&Ue.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);const _e=O.update(S),Te=S.material;Te.visible&&m.push(S,_e,Te,H,Ue.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ot.intersectsObject(S))){const _e=O.update(S),Te=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ue.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ue.copy(_e.boundingSphere.center)),Ue.applyMatrix4(S.matrixWorld).applyMatrix4(ne)),Array.isArray(Te)){const Se=_e.groups;for(let Fe=0,Be=Se.length;Fe<Be;Fe++){const Ie=Se[Fe],Qe=Te[Ie.materialIndex];Qe&&Qe.visible&&m.push(S,_e,Qe,H,Ue.z,Ie)}}else Te.visible&&m.push(S,_e,Te,H,Ue.z,null)}}const ae=S.children;for(let _e=0,Te=ae.length;_e<Te;_e++)Ao(ae[_e],I,H,V)}function Yl(S,I,H,V){const N=S.opaque,ae=S.transmissive,_e=S.transparent;p.setupLightsView(H),tt===!0&&ce.setGlobalState(y.clippingPlanes,H),V&&j.viewport(C.copy(V)),N.length>0&&Es(N,I,H),ae.length>0&&Es(ae,I,H),_e.length>0&&Es(_e,I,H),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function jl(S,I,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Zi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?xs:Wn,minFilter:Xi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const ae=p.state.transmissionRenderTarget[V.id],_e=V.viewport||C;ae.setSize(_e.z*y.transmissionResolutionScale,_e.w*y.transmissionResolutionScale);const Te=y.getRenderTarget(),Se=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(ae),y.getClearColor(k),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Ke&&Re.render(H);const Be=y.toneMapping;y.toneMapping=Ei;const Ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),tt===!0&&ce.setGlobalState(y.clippingPlanes,V),Es(S,H,V),he.updateMultisampleRenderTarget(ae),he.updateRenderTargetMipmap(ae),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let at=0,yt=I.length;at<yt;at++){const dt=I[at],ct=dt.object,Ne=dt.geometry,xt=dt.material,nt=dt.group;if(xt.side===kn&&ct.layers.test(V.layers)){const on=xt.side;xt.side=qt,xt.needsUpdate=!0,Jl(ct,H,V,Ne,xt,nt),xt.side=on,xt.needsUpdate=!0,Qe=!0}}Qe===!0&&(he.updateMultisampleRenderTarget(ae),he.updateRenderTargetMipmap(ae))}y.setRenderTarget(Te,Se,Fe),y.setClearColor(k,X),Ie!==void 0&&(V.viewport=Ie),y.toneMapping=Be}function Es(S,I,H){const V=I.isScene===!0?I.overrideMaterial:null;for(let N=0,ae=S.length;N<ae;N++){const _e=S[N],Te=_e.object,Se=_e.geometry,Fe=_e.group;let Be=_e.material;Be.allowOverride===!0&&V!==null&&(Be=V),Te.layers.test(H.layers)&&Jl(Te,I,H,Se,Be,Fe)}}function Jl(S,I,H,V,N,ae){S.onBeforeRender(y,I,H,V,N,ae),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(y,I,H,V,S,ae),N.transparent===!0&&N.side===kn&&N.forceSinglePass===!1?(N.side=qt,N.needsUpdate=!0,y.renderBufferDirect(H,I,V,N,S,ae),N.side=Ti,N.needsUpdate=!0,y.renderBufferDirect(H,I,V,N,S,ae),N.side=kn):y.renderBufferDirect(H,I,V,N,S,ae),S.onAfterRender(y,I,H,V,N,ae)}function bs(S,I,H){I.isScene!==!0&&(I=Ae);const V=re.get(S),N=p.state.lights,ae=p.state.shadowsArray,_e=N.state.version,Te=W.getParameters(S,N.state,ae,I,H),Se=W.getProgramCacheKey(Te);let Fe=V.programs;V.environment=S.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(S.isMeshStandardMaterial?ze:ke).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Fe===void 0&&(S.addEventListener("dispose",K),Fe=new Map,V.programs=Fe);let Be=Fe.get(Se);if(Be!==void 0){if(V.currentProgram===Be&&V.lightsStateVersion===_e)return Kl(S,Te),Be}else Te.uniforms=W.getUniforms(S),S.onBeforeCompile(Te,y),Be=W.acquireProgram(Te,Se),Fe.set(Se,Be),V.uniforms=Te.uniforms;const Ie=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),Kl(S,Te),V.needsLights=Qh(S),V.lightsStateVersion=_e,V.needsLights&&(Ie.ambientLightColor.value=N.state.ambient,Ie.lightProbe.value=N.state.probe,Ie.directionalLights.value=N.state.directional,Ie.directionalLightShadows.value=N.state.directionalShadow,Ie.spotLights.value=N.state.spot,Ie.spotLightShadows.value=N.state.spotShadow,Ie.rectAreaLights.value=N.state.rectArea,Ie.ltc_1.value=N.state.rectAreaLTC1,Ie.ltc_2.value=N.state.rectAreaLTC2,Ie.pointLights.value=N.state.point,Ie.pointLightShadows.value=N.state.pointShadow,Ie.hemisphereLights.value=N.state.hemi,Ie.directionalShadowMap.value=N.state.directionalShadowMap,Ie.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ie.spotShadowMap.value=N.state.spotShadowMap,Ie.spotLightMatrix.value=N.state.spotLightMatrix,Ie.spotLightMap.value=N.state.spotLightMap,Ie.pointShadowMap.value=N.state.pointShadowMap,Ie.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Be,V.uniformsList=null,Be}function Zl(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=io.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function Kl(S,I){const H=re.get(S);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function Zh(S,I,H,V,N){I.isScene!==!0&&(I=Ae),he.resetTextureUnits();const ae=I.fog,_e=V.isMeshStandardMaterial?I.environment:null,Te=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Lr,Se=(V.isMeshStandardMaterial?ze:ke).get(V.envMap||_e),Fe=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!H.morphAttributes.position,Qe=!!H.morphAttributes.normal,at=!!H.morphAttributes.color;let yt=Ei;V.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(yt=y.toneMapping);const dt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ct=dt!==void 0?dt.length:0,Ne=re.get(V),xt=p.state.lights;if(tt===!0&&(Y===!0||S!==M)){const Ht=S===M&&V.id===v;ce.setState(V,S,Ht)}let nt=!1;V.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==xt.state.version||Ne.outputColorSpace!==Te||N.isBatchedMesh&&Ne.batching===!1||!N.isBatchedMesh&&Ne.batching===!0||N.isBatchedMesh&&Ne.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ne.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ne.instancing===!1||!N.isInstancedMesh&&Ne.instancing===!0||N.isSkinnedMesh&&Ne.skinning===!1||!N.isSkinnedMesh&&Ne.skinning===!0||N.isInstancedMesh&&Ne.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ne.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ne.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ne.instancingMorph===!1&&N.morphTexture!==null||Ne.envMap!==Se||V.fog===!0&&Ne.fog!==ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ce.numPlanes||Ne.numIntersection!==ce.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==Be||Ne.morphTargets!==Ie||Ne.morphNormals!==Qe||Ne.morphColors!==at||Ne.toneMapping!==yt||Ne.morphTargetsCount!==ct)&&(nt=!0):(nt=!0,Ne.__version=V.version);let on=Ne.currentProgram;nt===!0&&(on=bs(V,I,N));let tr=!1,an=!1,Gr=!1;const Mt=on.getUniforms(),mn=Ne.uniforms;if(j.useProgram(on.program)&&(tr=!0,an=!0,Gr=!0),V.id!==v&&(v=V.id,an=!0),tr||M!==S){j.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Mt.setValue(P,"projectionMatrix",S.projectionMatrix),Mt.setValue(P,"viewMatrix",S.matrixWorldInverse);const Zt=Mt.map.cameraPosition;Zt!==void 0&&Zt.setValue(P,ye.setFromMatrixPosition(S.matrixWorld)),J.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,an=!0,Gr=!0)}if(N.isSkinnedMesh){Mt.setOptional(P,N,"bindMatrix"),Mt.setOptional(P,N,"bindMatrixInverse");const Ht=N.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Mt.setValue(P,"boneTexture",Ht.boneTexture,he))}N.isBatchedMesh&&(Mt.setOptional(P,N,"batchingTexture"),Mt.setValue(P,"batchingTexture",N._matricesTexture,he),Mt.setOptional(P,N,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",N._indirectTexture,he),Mt.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",N._colorsTexture,he));const gn=H.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&se.update(N,H,on),(an||Ne.receiveShadow!==N.receiveShadow)&&(Ne.receiveShadow=N.receiveShadow,Mt.setValue(P,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(mn.envMap.value=Se,mn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(mn.envMapIntensity.value=I.environmentIntensity),an&&(Mt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&Kh(mn,Gr),ae&&V.fog===!0&&Q.refreshFogUniforms(mn,ae),Q.refreshMaterialUniforms(mn,V,q,te,p.state.transmissionRenderTarget[S.id]),io.upload(P,Zl(Ne),mn,he)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(io.upload(P,Zl(Ne),mn,he),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Mt.setValue(P,"center",N.center),Mt.setValue(P,"modelViewMatrix",N.modelViewMatrix),Mt.setValue(P,"normalMatrix",N.normalMatrix),Mt.setValue(P,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ht=V.uniformsGroups;for(let Zt=0,wo=Ht.length;Zt<wo;Zt++){const Pi=Ht[Zt];Ge.update(Pi,on),Ge.bind(Pi,on)}}return on}function Kh(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Qh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(S,I,H){const V=re.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),re.get(S.texture).__webglTexture=I,re.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){const H=re.get(S);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0};const ef=P.createFramebuffer();this.setRenderTarget=function(S,I=0,H=0){T=S,w=I,L=H;let V=!0,N=null,ae=!1,_e=!1;if(S){const Se=re.get(S);if(Se.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)he.setupRenderTarget(S);else if(Se.__hasExternalTextures)he.rebindTextures(S,re.get(S.texture).__webglTexture,re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ie=S.depthTexture;if(Se.__boundDepthTexture!==Ie){if(Ie!==null&&re.has(Ie)&&(S.width!==Ie.image.width||S.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(S)}}const Fe=S.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(_e=!0);const Be=re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[I])?N=Be[I][H]:N=Be[I],ae=!0):S.samples>0&&he.useMultisampledRTT(S)===!1?N=re.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?N=Be[H]:N=Be,C.copy(S.viewport),F.copy(S.scissor),B=S.scissorTest}else C.copy(Ee).multiplyScalar(q).floor(),F.copy(Ve).multiplyScalar(q).floor(),B=et;if(H!==0&&(N=ef),j.bindFramebuffer(P.FRAMEBUFFER,N)&&V&&j.drawBuffers(S,N),j.viewport(C),j.scissor(F),j.setScissorTest(B),ae){const Se=re.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,Se.__webglTexture,H)}else if(_e){const Se=I;for(let Fe=0;Fe<S.textures.length;Fe++){const Be=re.get(S.textures[Fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,H,Se)}}else if(S!==null&&H!==0){const Se=re.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,H)}v=-1},this.readRenderTargetPixels=function(S,I,H,V,N,ae,_e,Te=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){j.bindFramebuffer(P.FRAMEBUFFER,Se);try{const Fe=S.textures[Te],Be=Fe.format,Ie=Fe.type;if(!J.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-V&&H>=0&&H<=S.height-N&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(I,H,V,N,De.convert(Be),De.convert(Ie),ae))}finally{const Fe=T!==null?re.get(T).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(S,I,H,V,N,ae,_e,Te=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se)if(I>=0&&I<=S.width-V&&H>=0&&H<=S.height-N){j.bindFramebuffer(P.FRAMEBUFFER,Se);const Fe=S.textures[Te],Be=Fe.format,Ie=Fe.type;if(!J.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Qe),P.bufferData(P.PIXEL_PACK_BUFFER,ae.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(I,H,V,N,De.convert(Be),De.convert(Ie),0);const at=T!==null?re.get(T).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,at);const yt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await qf(P,yt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ae),P.deleteBuffer(Qe),P.deleteSync(yt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,H=0){const V=Math.pow(2,-H),N=Math.floor(S.image.width*V),ae=Math.floor(S.image.height*V),_e=I!==null?I.x:0,Te=I!==null?I.y:0;he.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,_e,Te,N,ae),j.unbindTexture()};const tf=P.createFramebuffer(),nf=P.createFramebuffer();this.copyTextureToTexture=function(S,I,H=null,V=null,N=0,ae=null){ae===null&&(N!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=N,N=0):ae=0);let _e,Te,Se,Fe,Be,Ie,Qe,at,yt;const dt=S.isCompressedTexture?S.mipmaps[ae]:S.image;if(H!==null)_e=H.max.x-H.min.x,Te=H.max.y-H.min.y,Se=H.isBox3?H.max.z-H.min.z:1,Fe=H.min.x,Be=H.min.y,Ie=H.isBox3?H.min.z:0;else{const gn=Math.pow(2,-N);_e=Math.floor(dt.width*gn),Te=Math.floor(dt.height*gn),S.isDataArrayTexture?Se=dt.depth:S.isData3DTexture?Se=Math.floor(dt.depth*gn):Se=1,Fe=0,Be=0,Ie=0}V!==null?(Qe=V.x,at=V.y,yt=V.z):(Qe=0,at=0,yt=0);const ct=De.convert(I.format),Ne=De.convert(I.type);let xt;I.isData3DTexture?(he.setTexture3D(I,0),xt=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(he.setTexture2DArray(I,0),xt=P.TEXTURE_2D_ARRAY):(he.setTexture2D(I,0),xt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);const nt=P.getParameter(P.UNPACK_ROW_LENGTH),on=P.getParameter(P.UNPACK_IMAGE_HEIGHT),tr=P.getParameter(P.UNPACK_SKIP_PIXELS),an=P.getParameter(P.UNPACK_SKIP_ROWS),Gr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Be),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ie);const Mt=S.isDataArrayTexture||S.isData3DTexture,mn=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const gn=re.get(S),Ht=re.get(I),Zt=re.get(gn.__renderTarget),wo=re.get(Ht.__renderTarget);j.bindFramebuffer(P.READ_FRAMEBUFFER,Zt.__webglFramebuffer),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,wo.__webglFramebuffer);for(let Pi=0;Pi<Se;Pi++)Mt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,re.get(S).__webglTexture,N,Ie+Pi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,re.get(I).__webglTexture,ae,yt+Pi)),P.blitFramebuffer(Fe,Be,_e,Te,Qe,at,_e,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||re.has(S)){const gn=re.get(S),Ht=re.get(I);j.bindFramebuffer(P.READ_FRAMEBUFFER,tf),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,nf);for(let Zt=0;Zt<Se;Zt++)Mt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gn.__webglTexture,N,Ie+Zt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gn.__webglTexture,N),mn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.__webglTexture,ae,yt+Zt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ht.__webglTexture,ae),N!==0?P.blitFramebuffer(Fe,Be,_e,Te,Qe,at,_e,Te,P.COLOR_BUFFER_BIT,P.NEAREST):mn?P.copyTexSubImage3D(xt,ae,Qe,at,yt+Zt,Fe,Be,_e,Te):P.copyTexSubImage2D(xt,ae,Qe,at,Fe,Be,_e,Te);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else mn?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(xt,ae,Qe,at,yt,_e,Te,Se,ct,Ne,dt.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(xt,ae,Qe,at,yt,_e,Te,Se,ct,dt.data):P.texSubImage3D(xt,ae,Qe,at,yt,_e,Te,Se,ct,Ne,dt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ae,Qe,at,_e,Te,ct,Ne,dt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ae,Qe,at,dt.width,dt.height,ct,dt.data):P.texSubImage2D(P.TEXTURE_2D,ae,Qe,at,_e,Te,ct,Ne,dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,nt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,on),P.pixelStorei(P.UNPACK_SKIP_PIXELS,tr),P.pixelStorei(P.UNPACK_SKIP_ROWS,an),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Gr),ae===0&&I.generateMipmaps&&P.generateMipmap(xt),j.unbindTexture()},this.initRenderTarget=function(S){re.get(S).__webglFramebuffer===void 0&&he.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?he.setTextureCube(S,0):S.isData3DTexture?he.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?he.setTexture2DArray(S,0):he.setTexture2D(S,0),j.unbindTexture()},this.resetState=function(){w=0,L=0,T=null,j.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function $_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new pn;let c=0;for(let f=0;f<n.length;++f){const h=n[f];let u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(t){let f=0;const h=[];for(let u=0;u<n.length;++u){const d=n[u].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+f);f+=n[u].attributes.position.count}l.setIndex(h)}for(const f in s){const h=iu(s[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){const d=[];for(let _=0;_<o[f].length;++_)d.push(o[f][_][u]);const g=iu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function iu(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new dn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const h=l/t;for(let u=0,d=f.count;u<d;u++)for(let g=0;g<t;g++){const _=f.getComponent(u,g);a.setComponent(u+h,g,_)}}else o.set(f.array,l);l+=f.count*t}return r!==void 0&&(a.gpuType=r),a}const Je=(n,e)=>({x:n,z:e}),tn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Eo=Math.PI*2,sn=(n,e,t)=>Math.max(e,Math.min(n,t)),ph=n=>[Math.floor(n/60)%24,Math.floor(n)%60].map(e=>String(e).padStart(2,"0")).join(":"),Ai=[["hq","ШТАБ",0,-30,26,12,0,8],["beds","КАЗАРМА",-25,-13,16,10,1,1],["food","СТОЛОВАЯ",-25,4,13,10,1,1],["store","СКЛАД",-25,19,12,10,1,1],["club","ДОМ ОФИЦЕРОВ",25,-14,16,10,-1,6],["wc","УБОРНАЯ",24,2,11,8,-1,1],["med","САНЧАСТЬ",25,17,13,10,-1,1],["gate","КПП",-10,32,8,7,2,1],["garage","АВТОПАРК",-36,-32,17,9,0,1],["bath","БАНЯ",42,17,10,9,-1,1],["heat","КОТЕЛЬНАЯ",42,-16,11,9,-1,1],["estate","КОМЕНДАТУРА",14,32,12,8,2,7]];function Nn(n,e,t){const i=n[6]*Math.PI/2;return Je(n[2]+Math.cos(i)*e+Math.sin(i)*t,n[3]+Math.cos(i)*t-Math.sin(i)*e)}const Rl=(n,e=1.6)=>Nn(n,0,n[5]/2+e),[mh,gh,_h,vh,xh,Cl,Mh,Y_,Vv,Gv,Wv,Sh]=Ai,jt={};function mt(n,e,t){jt[n]={...t,name:e}}for(const n of Ai)mt(n[0],n[1],Rl(n));mt("start","У КПП",Je(0,27));mt("supply","Окно выдачи",Nn(vh,0,-1.4));mt("sink","Умывальник",Nn(Cl,-3,1.7));for(let n=0;n<3;n++)mt("bowl"+n,"Кабинка №"+(n+1),Nn(Cl,-3.3+3.3*n,-1.5));mt("pot","Разделочный стол",Nn(_h,0,-1.6));mt("bunk","Койка",Nn(gh,-2,1));mt("flag","Знамя части",Je(5.3,-8.9));mt("yard","Плац",Je(0,0));mt("grass","Газон",Je(-10,14));mt("tree","Берёза",Je(-13,-12));mt("bench","Курилка",Je(11,17));mt("sport","Спортгородок",Je(-40,10));mt("drill","Полигон",Je(40,-31));mt("forest","Сосновая роща",Je(-39,28));mt("desk","Личный стол",Nn(Sh,0,-.8));mt("chair","Кресло командира",Nn(mh,0,-1.2));mt("rest","Буфет",Nn(xh,0,-1));mt("doc","Приёмная",Nn(Mh,0,-1.1));mt("truck","Грузовик",Je(-13,21));mt("water","Водонапорная башня",Je(38,30));mt("bin","Мусорные баки",Je(14,6));mt("statue","Доска почёта",Je(-6,-18));mt("barrier","Шлагбаум",Je(0,34));mt("post","Трибуна",Je(0,-19));const j_=["post","yard","flag","bench","sport","drill","forest","water","truck","statue"],J_=Je(0,31),yh=[[-8,24],[8,24],[-8,8],[8,8],[-8,-7],[8,-7],[-14,-21],[14,-21],[-34,-3],[34,-3]],Eh=[[-13,-13],[-12.5,-4],[12,-5],[13.2,15],[-13,11],[13.4,9],[18,33],[-18,31],[-34,21],[33,12],[32.5,-20],[-17,-32],[17,-32],[-35,3],[35,-26],[-16,4],[12,-16],[-15,26],[28,28]],ol=[[-11,7,.54],[11,-2,-.55],[-10,-19,.2],[14,23,-.52],[-14,17,.67],[9,-19,-.32]],Pl=[];function Tn(n,e,t,i,r){Pl.push({x:n,z:e,w:t,d:i,gate:r})}function vn(n,e,t,i,r,s){const o=Nn(n,e,t);Tn(o.x,o.z,n[6]%2?r:i,n[6]%2?i:r,s)}for(const n of Ai){const[,,,,e,t,,i]=n;vn(n,0,-t/2,e,.3);for(const r of[-1,1])vn(n,r*e/2,0,.32,t),vn(n,r*(e+2.6)/4,t/2,(e-2.6)/2,.32);if(i>1&&vn(n,0,t/2,2.6,.24,i),n===Cl){for(const r of[-1,1])vn(n,r*1.65,-2.45,.12,3);for(const r of[-3.3,0,3.3])vn(n,r,-3,.85,1.2);vn(n,-3,3.45,3,.8)}else if(n===gh)for(const r of[-1,1])for(const s of[-6.4,-4.3,-2.2,2.2,4.3,6.4])vn(n,s,r*3.35,1.1,2.3);else if(n===_h){vn(n,0,-3.1,6,1.2);for(const r of[-4.5,4.5])vn(n,r,.9,2,4)}else if(n===vh||n===Mh||n===mh||n===xh||n===Sh||n===Y_){vn(n,0,-t/2+1.9,Math.min(5,e-4),1.25);for(const r of[-1,1])vn(n,r*(e/2-.85),0,1.3,t-1.6)}}for(const[n,e]of[...Eh,...yh])Tn(n,e,.44,.44);for(const[n,e]of ol)Tn(n,e,2.4,.75);Tn(6,-11,2.7,2.7);Tn(-13,24.5,2.8,5.8);Tn(-6,-20,4,.65);Tn(0,-21,5,1.4);Tn(11.5,18.3,3,.7);Tn(15.7,6,1.5,3);Tn(39,32,3,3);Tn(-40,7,6,.45);Tn(0,36,14,.2);const Z_=.34;function ds(n,e=10,t=Z_){if(Math.abs(n.x)>48-t||n.z<-40+t||n.z>38-t)return!0;for(const i of Pl)if(!(i.gate!==void 0&&e>=i.gate)&&Math.abs(n.x-i.x)<i.w*.5+t&&Math.abs(n.z-i.z)<i.d*.5+t)return!0;return!1}function ci(n,e,t=10,i=.05){const r=e.x-n.x,s=e.z-n.z;for(const o of Pl){if(o.gate!==void 0&&t>=o.gate)continue;const a=o.w/2+i,l=o.d/2+i;if(n.x<o.x-a&&e.x<o.x-a||n.x>o.x+a&&e.x>o.x+a||n.z<o.z-l&&e.z<o.z-l||n.z>o.z+l&&e.z>o.z+l)continue;const c=(o.x-a-n.x)/(r||1e-8),f=(o.x+a-n.x)/(r||1e-8),h=(o.z-l-n.z)/(s||1e-8),u=(o.z+l-n.z)/(s||1e-8);if(Math.max(0,Math.min(c,f),Math.min(h,u))<=Math.min(1,Math.max(c,f),Math.max(h,u)))return!1}return!0}const ui=195,Ll=160,bh=n=>Je((n%ui-97)/2,(Math.floor(n/ui)-81)/2),Th=Uint8Array.from({length:ui*Ll},(n,e)=>+!ds(bh(e),10,.31)),Oi=new Int32Array(ui*Ll),ca=new Int32Array(ui*Ll);function ru(n){const e=Math.round(n.x*2)+97+(Math.round(n.z*2)+81)*ui;for(let t=0;t<=10;t++)for(let i=-t;i<=t;i++)for(let r=-t;r<=t;r++){const s=e+i*ui+r;if(Th[s])return s}return e}function Ah(n,e){if(ci(n,e,10,.29))return[Je(e.x,e.z)];const t=ru(n),i=ru(e);Oi.fill(-1),Oi[t]=t,ca[0]=t;let r=1;for(let l=0;l<r&&Oi[i]===-1;l++){const c=ca[l];for(const f of[c+1,c-1,c+ui,c-ui])!Th[f]||Oi[f]!==-1||(Oi[f]=c,ca[r++]=f)}if(Oi[i]===-1)return[];const s=[];for(let l=i;l!==t;l=Oi[l])s.push(bh(l));const o=[];let a=n;for(let l=s.length-1;l>=0;){let c=l;for(;c>0&&ci(a,s[c-1],10,.28);)c--;a=s[c],o.push(a),l=c-1}return ds(e,10,.26)||o.push(Je(e.x,e.z)),o}const st=(n,e=0,t=0,i=0,r=0)=>{const s=new qi;return s.position.set(e,t,i),s.rotation.y=r,n.add(s),s},su=new Map;function K_(n){let e=su.get(n);return e||(e=new fs({color:n,roughness:.92,flatShading:!0}),su.set(n,e)),e}const Q_=new Br,ua=new Map;function Dl(n,e){return ua.has(n)||ua.set(n,e()),ua.get(n)}function Hr(n,e,t,i,r,s){const o=new rn(e,typeof t=="string"?K_(t):t);return o.position.set(i,r,s),o.castShadow=!0,o.receiveShadow=!0,n.add(o),o}function z(n,e,t,i,r,s,o,a){const l=Hr(n,Q_,e,t,i,r);return l.scale.set(s,o,a),l}function Le(n,e,t,i,r,s,o,a=s,l=10){const c=a/s,f=Hr(n,Dl("c"+l+":"+c,()=>new El(c,1,1,l)),e,t,i,r);return f.scale.set(s,o,s),f}function We(n,e,t,i,r,s,o=s,a=s,l=8){const c=Hr(n,Dl("s"+l,()=>new So(1,l,Math.ceil(l*.65))),e,t,i,r);return c.scale.set(s,o,a),c}function Gn(n,e,t,i,r,s=7){const o=new U(i[0]-t[0],i[1]-t[1],i[2]-t[2]),a=Le(n,e,(t[0]+i[0])/2,(t[1]+i[1])/2,(t[2]+i[2])/2,r,o.length(),r,s);return a.quaternion.setFromUnitVectors(new U(0,1,0),o.normalize()),a}function hn(n,e,t,i,r,s){const o=new nh;for(let l=0;l<10;l++){const c=Eo*l/10,f=l%2?.43:1;l===0?o.moveTo(0,1):o.lineTo(Math.sin(c)*f,Math.cos(c)*f)}o.closePath();const a=Hr(n,Dl("star",()=>new Al(o,{depth:.07,bevelSize:.02,bevelThickness:.03,bevelSegments:1})),e,t,i,r);return a.scale.setScalar(s),a}const ev=new fs({vertexColors:!0,roughness:.88,flatShading:!0});function Wt(n){n.updateWorldMatrix(!0,!0);const e=n.matrixWorld.clone().invert(),t=[],i=[];if(n.traverse(o=>{if(o instanceof rn&&o.material instanceof fs&&!o.material.map&&!o.material.vertexColors&&!o.material.transparent&&!o.material.emissive.getHex()){i.push(o);const a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(new vt().multiplyMatrices(e,o.matrixWorld)),a.deleteAttribute("uv");const l=new Float32Array(a.attributes.position.count*3);for(let c=0;c<l.length;c+=3)o.material.color.toArray(l,c);a.setAttribute("color",new dn(l,3)),t.push(a)}}),!t.length)return;const r=$_(t);if(!r)return;i.forEach(o=>o.removeFromParent());const s=Hr(n,r,ev,0,0,0);return s.userData.owned=!0,t.forEach(o=>o.dispose()),s}function Ul(n){n.removeFromParent(),n.traverse(e=>{e instanceof rn&&e.userData.owned&&e.geometry.dispose()})}function bo(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function lo(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));const r=new yd(i);return r.colorSpace=en,r.anisotropy=4,r}const tv=new zr;function Il(n,e,t,i,r,s,o,a=!1){const l=a?new Mo({map:e}):new np({map:e}),c=Hr(n,tv,l,t,i,r);return c.castShadow=!1,c.scale.set(s,o,1),c}function es(n,e,t,i,r,s,o){n.font="700 "+r+"px Oswald, sans-serif",n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(e,t,i,s)}function Sn(n,e,t,i,r,s,o,a="#a0201a",l="#fff0c1"){const c=Math.round(200*s/o),f=lo(c,200,h=>{h.fillStyle=a,h.fillRect(0,0,c,200),h.strokeStyle=l,h.lineWidth=5,h.strokeRect(10,10,c-20,180),es(h,e,c/2,95,136,c-60,l)});return Il(n,f,t,i,r,s,o)}function Et(n,e,...t){n.fillStyle=e,n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fill()}function ki(n,e,t,i,r){const s=[];for(let o=0;o<10;o++){const a=o*Eo/10,l=i*(o%2?.425:1);s.push(e+Math.sin(a)*l,t-Math.cos(a)*l)}Et(n,r,...s)}const ou=[["НЕ БОЛТАЙ!","У СТЕН ЕСТЬ УШИ.","У ЗИНЫ — ПОЛОВНИК."],["СОЛДАТ!","НЕЧЕГО ДЕЛАТЬ?","МЫ ИДЁМ К ТЕБЕ!"],["ЧИСТОТА","ЗАЛОГ","УВОЛЬНИТЕЛЬНОЙ!"],["БДИ!","ПРОТИВНИК НЕ СПИТ.","А ТЫ КУДА ЛЁГ?"],["ПОМНИ!","СНАЧАЛА ПОДВИГ,","ПОТОМ ОБЕД!"],["ДАЁШЬ ПЛАН!","ВЫПОЛНИМ ПЯТИЛЕТКУ","ДО УЖИНА!"]];function nv(n){const[e,t,i]=ou[n%ou.length],r=bo(219+n);return lo(480,720,s=>{const o="#c92f1e",a="#21302a",l="#ffedbe",c=n%2?"#e7a231":"#eec46b",f="#be6544";s.fillStyle=l,s.fillRect(0,0,480,720),s.save(),s.beginPath(),s.rect(12,12,456,696),s.clip(),s.fillStyle=n%2?"#a6bab0":c,s.fillRect(0,0,480,720);for(let h=0;h<18;h++){const u=h*Eo/18;Et(s,l,230,372,230+900*Math.sin(u),372+900*Math.cos(u),230+900*Math.sin(u+.17),372+900*Math.cos(u+.17))}if(Et(s,o,0,470,510,200,510,370,0,610),n%3===0)Et(s,a,0,582,57,457,147,399,123,306,113,224,210,177,359,206,380,273,348,339,317,437,440,517,488,580),Et(s,f,164,293,213,225,349,228,341,321,304,419,247,466,191,423),Et(s,l,152,283,259,263,251,319,277,353,245,363,282,403,247,448,180,411),Et(s,a,173,324,228,309,232,325,204,330,186,327),Et(s,a,264,316,318,300,299,319,273,325),Et(s,a,198,387,284,376,263,390,202,392),Et(s,o,63,234,144,153,362,157,389,216,353,251,117,302),Et(s,a,104,286,362,232,328,274,145,311,79,307),ki(s,222,215,42,l),Et(s,a,178,548,204,421,199,352,215,333,231,342,248,430,266,499,235,559),Et(s,l,188,548,217,419,208,355,218,341,227,352,236,437,255,503,230,556);else if(n%3===1){Et(s,a,78,590,154,393,130,332,120,252,174,210,305,192,361,240,345,359,302,411,313,578),Et(s,f,153,252,319,218,341,256,328,359,282,404,302,553,124,551,176,386);for(let h=0;h<4;h++){const u=135+h*52,d=245-9*h;Et(s,l,u,d,u+32,d-23,u+44,d+64,u+15,d+79)}Et(s,a,175,358,210,298,343,283,309,323,253,336,225,379),Et(s,l,186,359,221,312,319,295,281,326,247,326,213,367),Et(s,o,36,570,111,441,339,401,398,600),ki(s,220,488,58,l)}else{ki(s,239,351,209,a),ki(s,239,351,191,o),ki(s,239,351,140,l),ki(s,239,351,106,o);for(let h=0;h<9;h++)for(const u of[-1,1])s.save(),s.translate(240+u*(163*Math.sin(.35+h*.21)),513-16*h-1.6*h*h),s.rotate(.32*u+h*.18*u),Et(s,a,0,0,-12,-30,1,-50,13,-30),s.restore()}Et(s,o,0,0,480,0,480,124,0,160),s.save(),s.rotate(-.07),es(s,e,231,90,104,428,l),s.restore(),Et(s,a,0,553,480,510,480,720,0,720),es(s,t,240,590,63,420,l),es(s,i,240,659,57,425,c);for(let h=0;h<6e3;h++)s.fillStyle=h%3?"#fffbd028":"#321d1722",s.fillRect(480*r(),720*r(),r()*3,r()*4);s.restore()})}const pt="#fbebca",nn="#b03624",Mr="#925632",wt="#343933",ei="#e1cca0",br="#fbf1d8",ts="#64848c",Qt="#4e634f",wh="#5d554c",ps="#918e7d";function Gi(n,e,t,i,r,s=.88){z(n,Mr,e,s,t,i,.1,r);for(const o of[-1,1])for(const a of[-1,1])z(n,"#594333",e+o*(i/2-.1),s/2,t+a*(r/2-.1),.115,s,.115)}function au(n,e,t,i){Le(n,pt,e,t+.08,i,.074,.16),Le(n,wt,e,t+.163,i,.066,.005),z(n,pt,e+.09,t+.09,i,.065,.09,.028)}function lu(n,e,t,i=0,r=1){z(n,"#987441",e,i+r*.5,t,r,r,r);for(const s of[-1,1])z(n,"#614a2c",e+s*r*.34,i+r*.5,t,.072,r+.02,r+.03),z(n,"#775432",e,i+r*(.5+.406*s),t,r+.02,r*.08,r+.025)}function ha(n,e,t,i=0){const r=st(n,e,0,t,i);Gi(r,0,0,.65,.6,.51),z(r,"#592d23",0,.91,-.259,.68,.85,.132)}function iv(n,e,t){for(const i of[-1,1]){const r=i*(e/2-.9);for(const s of[-t/2+1.7,0,t/2-1.7])lu(n,r,s,0,1.2),s!==0?lu(n,r,s,1.2,1.15):(z(n,"#626835",r,1.46,s,1,.48,1.12),hn(n,nn,r,1.46,s+.57,.178))}}function rv(n,e){const[t,,,,i,r]=e;z(n,"#b09876",0,.028,0,i,.065,r),z(n,Qt,0,.75,-r/2+.17,i,1.5,.04),z(n,pt,0,3.54,0,i,.12,r);for(const s of[-i*.24,i*.24])Gn(n,wt,[s,3.54,0],[s,3.16,0],.024),Le(n,Qt,s,3.13,0,.41,.19,.09),We(n,"#fff2bb",s,3.025,0,.145,.093,.145);if(t==="wc"){for(let s=0;s<3;s++){const o=(s-1)*3.3;Sn(n,String(s+1),o,2.27,-r/2+.194,.65,.68,Qt),z(n,pt,o,.877,-3.58,.85,.89,.41),z(n,br,o,1.329,-3.58,.89,.075,.49),z(n,wt,o+.2,1.206,-3.34,.16,.054,.049),Le(n,pt,o,.3,-2.99,.243,.525,.454).scale.z*=1.24,Le(n,wt,o,.596,-2.99,.457,.09).scale.z*=1.25,Le(n,"#6a4226",o,.651,-2.96,.368,.035).scale.z*=1.23,s<2&&z(n,"#819d89",o+1.65,1.23,-2.45,.107,2.33,3),Gn(n,ps,[o-.78,0,-3.66],[o-.78,3.4,-3.66],.052)}z(n,br,-3,.86,3.46,3,.37,.73);for(const s of[-3.6,-2.25])Le(n,"#719797",s,1.055,3.419,.305,.047).scale.x*=1.58,Gn(n,wt,[s,1,3.74],[s,1.46,3.74],.035),Gn(n,wt,[s,1.46,3.74],[s,1.46,3.4],.036);Sn(n,"РУКИ ВЫМЫЛ?",-3,1.967,3.82,2.3,.51).rotation.y=Math.PI}else if(t==="beds"){for(const s of[-1,1])for(const o of[-6.4,-4.3,-2.2,2.2,4.3,6.4]){const a=s*3.35;for(const l of[-1,1])for(const c of[-1,1])z(n,wt,o+.53*l,1,a+c*1.117,.05,2,.05);for(const l of[.51,1.63])z(n,wt,o,l,a,1.09,.076,2.3),z(n,"#6d8078",o,l+.133,a,1.05,.21,2.25),z(n,pt,o,l+.25,a+s*.822,.88,.18,.462),z(n,pt,o,l+.243,a-s*.702,1.065,.02,.133)}Sn(n,"ПОДЪЁМ В 6:00",0,2.47,-r/2+.21,3.22,.671)}else if(t==="food"){Gi(n,0,-3.1,6,1.2);for(let s=0;s<19;s++)We(n,"#be8948",Math.sin(s*9)*.58,.992+Math.sin(s)*.041,-3.1+Math.cos(s)*.28,.116,.088,.085);for(const s of[-4.5,4.5]){Gi(n,s,.9,1.5,4);for(const o of[-.4,.8,2.2])Le(n,pt,s,.946,o,.22,.07),Le(n,"#8e3717",s,.99,o,.19,.021),au(n,s-.4,.93,o),ha(n,s+1,o,-1.57),ha(n,s-1,o,1.57)}Sn(n,"ХЛЕБ — ВСЕМУ ГОЛОВА",0,2.28,-r/2+.193,5,.75)}else if(t==="store"||t==="gate"){iv(n,i,r),Gi(n,0,-r/2+1.9,Math.min(5,i-4),1.25);for(let s=0;s<4;s++)z(n,pt,Math.sin(s)*.2,.949+s*.018,-r/2+1.92,.449,.018,.55).rotation.y=s*.65;Sn(n,t==="store"?"ВЫДАЧА ПО ВЕДОМОСТИ":"ПРЕДЪЯВИ ПРОПУСК",0,2.14,-r/2+.21,4.6,.64)}else if(["estate","hq","med","club"].includes(t)){const s=-r/2+1.9;Gi(n,0,s,5,1.26),ha(n,0,s-1),z(n,Mr,0,.45,s+.3,4.6,.83,.3),z(n,"#385d4e",0,.945,s,1.8,.031,.984),z(n,pt,0,.971,s,.532,.017,.693).rotation.y=-.197,au(n,1.23,.94,s+.27),z(n,wt,-1.25,1.05,s,.438,.228,.416),z(n,wt,-1.25,1.204,s,.63,.104,.161),Le(n,"#cfb063",1.8,1.198,s,.037,.58),We(n,"#317156",1.8,1.5,s,.308,.162,.178);for(const o of[-1,1]){const a=o*(i/2-.83);for(const l of[-1,1]){z(n,"#65432e",a,1.26,l*r*.225,1.05,2.52,r*.405);for(let c=0;c<13;c++)z(n,c%4===0?"#874638":c%3?"#ae8b53":"#666645",a-o*.49,1.613,l*r*.225+(c-6)*.189,.23,.55,.159)}}if(t==="med")z(n,nn,0,2.17,-r/2+.21,1,.33,.06),z(n,nn,0,2.17,-r/2+.21,.33,1,.065);else{hn(n,nn,0,2.25,-r/2+.22,.77),z(n,"#843323",0,.073,.6,3,.03,r*.58);for(const o of[-1,1])z(n,"#df9f46",o*1.28,.096,.6,.072,.02,r*.54)}}else for(const s of[-1,1]){const o=s*(i/2-1.5);if(t==="bath")Gi(n,o,0,1.6,r-1.2,.52);else for(const a of[-2,1.8]){Le(n,t==="heat"?"#514d43":"#5c7359",o,.9,a,.824,1.8);for(const l of[.3,1.4])Le(n,wt,o,l,a,.853,.093)}}}function sv(n,e,t){const[i,r,s,o,a,l,c,f]=e,h=st(n,s,0,o,c*Math.PI/2),u=i==="hq",d=u?2:1,g=3.78*d,_=l/2,m=u?"#e1ac68":i==="med"?"#f4e3bf":i==="beds"?"#d69865":i==="wc"?"#aec4ac":i==="store"?"#b07651":i==="club"?"#e9b966":"#cabe92",p=st(h);rv(p,e),Wt(p),z(h,m,0,g*.5,-_,a,.001+g,.31);for(const R of[-1,1]){z(h,m,R*a/2,g*.5,0,.32,g,l);const w=R*(a+2.6)/4,L=(a-2.6)/2;z(h,m,w,g*.5,_,L,g,.32),z(h,ps,w,.286,_+.03,L,.552,.41),z(h,ps,R*a/2,.27,0,.42,.55,l),z(h,ei,R*a/2,g-.31,0,.44,.126,l);for(const v of[-1,1])z(h,pt,R*(a/2-.075),g/2,v*(_-.066),.364,g,.57);z(h,pt,R*1.35,1.418,_+.17,.197,2.822,.15);const T=Math.max(1,Math.floor(L/2.86));for(let v=0;v<T;v++)for(let M=0;M<d;M++){const C=R*(1.3+(v+.5)*L/T),F=1.98+M*3.63,B=_+.193;if(u&&v===0&&M===1)continue;const k=Math.min(1.69,L/T-.67);z(h,"#645846",C,F,B,k+.191,1.96,.07),z(h,pt,C,F,B+.039,k+.105,1.858,.07),z(h,ts,C,F,B+.08,k-.078,1.66,.044),z(h,"#455859",C,F+.609,B+.107,k-.083,.383,.012),z(h,pt,C,F+.331,B+.143,k,.086,.07),z(h,pt,C,F,B+.145,.081,1.798,.076),z(h,br,C,F-.954,B+.046,k+.344,.097,.31)}for(const v of[-1,1]){const M=st(h,R*(a/2+.189),1.984,v*l*.259,R*Math.PI/2);z(M,pt,0,0,0,1.834,1.898,.08),z(M,ts,0,0,.041,1.64,1.7,.04),z(M,pt,0,0,.073,.092,1.78,.05),z(M,pt,0,.391,.074,1.739,.086,.07)}}z(h,m,0,(g+2.64)/2,_,2.61,g-2.64,.32),z(h,pt,0,2.698,_+.16,2.9,.184,.324),z(h,ei,0,g-.3,_+.122,a,.113,.211),z(h,pt,0,g,0,a+.54,.171,l+.57);const A=.282;for(const R of[-1,1]){const w=st(h,0,g+.767,R*(_/2+.2));w.rotation.x=R*A,z(w,wh,0,0,0,a+.967,.145,(_+.4)/Math.cos(A));for(let L=-a/2;L<a/2+.01;L+=.87)z(w,"#786859",L,.074,0,.036,.051,(_+.4)/Math.cos(A))}z(h,m,0,g+.45,0,a,1.078,l*.536),z(h,m,0,g+1.013,0,a,.613,l*.238);for(const R of[-1,1])z(h,nn,R*a*.326,g+.786,-1.7,.617,2.53,.61),z(h,wt,R*a*.326,g+2.057,-1.7,.787,.154,.787);if(u){z(h,pt,0,5.47,_+.209,5.059,4.647,.36),z(h,nn,0,5.41,_+.445,4.66,4.528,.29),hn(h,"#f8bc4e",0,6.1,_+.639,1.443),hn(h,"#ba231b",0,6.1,_+.75,1.1);for(const R of[-1,1]){z(h,nn,8.819*R,4.411,_+.61,1.87,6.73,.11),hn(h,"#ffd678",8.819*R,6.4,_+.716,.618);for(let w=0;w<3;w++)z(h,ei,8.819*R,1.523+w*.189,_+.686,1.87,.056,.046);z(h,br,2.563*R,2.128,_+.426,.557,4.3,.731)}z(h,br,0,4.227,_+.574,5.967,.248,1.246),Sn(h,"СЛУЖУ ОТЕЧЕСТВУ!",0,8.339,.02,11,.99)}if(Sn(h,r,0,u?3.5:3.119,_+.459,u?3.05:Math.max(2.435,r.length*.341),u?.839:.557),f>1&&Sn(h,"ДОПУСК • "+f,-1.985,1.5,_+.415,1.023,.334,wt),i==="heat")for(const R of[-1,1]){Le(h,nn,2*R,6,-2,.71,12,.392);for(let w=0;w<3;w++)Le(h,ei,2*R,7.66+1.67*w,-2,.535-w*.042,.83)}if(["wc","food","store","beds","club","gate"].includes(i)){const R=i==="club"||i==="food"?-1:1,w=st(h,R*(a/2+.278),2.01,0,R*Math.PI/2);Il(w,t[Math.abs(Math.round(s+o))%6],0,0,.013,1.76,2.64)}const E=st(h,0,0,_);for(const R of[-1,1])z(E,Qt,R*.636,1.324,.02,1.274,2.648,.164),z(E,wt,R*.64,1.751,.117,1.033,.864,.056),z(E,ts,R*.64,1.751,.14,.945,.788,.052),z(E,ei,R*.199,1.02,.16,.054,.349,.091);Wt(E),Wt(h);const y=i==="estate"||i==="hq"?Sn(h,i==="hq"?"КОМАНДИР ЧАСТИ  ★  ВЫ":"ЛИЧНЫЙ КАБИНЕТ",1.62,1.161,-l/2+2.493,1.553,.361,wt):null;return{door:E,inside:p,b:e,plate:y}}function ov(n,e,t){const i=st(n,e,0,t),r="#586040";z(i,wt,0,.73,0,2.4,.43,5.57),z(i,r,0,1.66,-1.34,2.38,1.614,1.72),z(i,"#474e39",0,2.512,-1.34,2.478,.168,1.839),z(i,ts,0,1.996,-2.208,2.18,.761,.096),z(i,r,0,1.98,-2.273,.105,.812,.089),z(i,r,0,1.169,-2.437,2.038,.78,.991),z(i,wt,0,1.114,-2.951,1.245,.636,.044),z(i,wt,0,.739,-2.976,2.53,.152,.192);for(let s=0;s<7;s++)z(i,r,(s-3)*.153,1.129,-2.994,.067,.58,.04);z(i,"#746c4e",0,1.87,1.262,2.497,1.97,3.349);for(const s of[-1,1]){We(i,"#ffecb3",s*.844,1.174,-2.954,.143,.143,.068),z(i,ts,s*1.193,1.975,-1.327,.071,.723,1.29),z(i,r,s*1.26,1.003,1.262,.138,.723,3.407),hn(i,nn,s*1.207,1.32,-1.324,.295).rotation.y=s*Math.PI/2;for(const o of[-1.77,1.157,2.207])Le(i,av,s*1.151,.54,o,.534,.417,.534,14).rotation.z=1.57,Le(i,r,s*1.379,.54,o,.291,.052).rotation.z=1.57;for(const o of[0,1,2,3])z(i,"#514f37",s*1.249,1.944,-.265+o*1.004,.088,1.86,.091)}}const av="#222322";function lv(n){const e=ol.map((u,d)=>nv(d)),t=Ai.map(u=>sv(n,u,e)),i=bo(404),r=st(n),s=st(n);function o(u,d,g,_,m,p){const A=lo(256,256,y=>{y.fillStyle=u,y.fillRect(0,0,256,256);for(let R=0;R<7400;R++)y.fillStyle=R%2?"#ffffff0d":"#372a1f12",y.fillRect(i()*256,i()*256,1+i()*3,1+i()*2)});A.wrapS=A.wrapT=ro,A.repeat.set(_/5,m/5);const E=z(r,new fs({map:A}),d,p-.071,g,_,.14,m);E.castShadow=!1}o("#94a351",0,0,190,190,-.022),o("#827f70",0,0,11,80,0),o("#8b887c",0,-2,32,14,.004),o("#949080",0,-17,29,14,.007);for(const u of Ai){const d=st(r,u[2],0,u[3],u[6]*Math.PI/2),g=u[4],_=u[5];z(d,"#b3a68a",0,-.074,0,g+2.6,.182,_+3.1),z(d,"#b8ab90",0,-.05,_/2+5,3.416,.125,10);for(const m of[-1,1])z(d,"#e1ddc2",m*1.789,.058,_/2+5,.131,.112,10)}for(let u=-36;u<=36;u+=2.1)for(const d of[-1,1])(u<-24||u>5)&&z(r,u>8&&u<32&&Math.abs(u-17)>4?Math.round(u/2)%2?pt:wt:ei,5.5*d,.064,u,.22,.174,2.087);for(let u=0;u<8;u++)for(let d=0;d<5;d++)z(r,ei,-4.55+u*1.28,.018,-5.47+d*1.318,.46,.014,.078);for(let u=0;u<11;u++)z(r,"#e6dcb9",0,.018,8+u*2.52,.149,.01,1.465);for(const u of[-1,1])z(r,ei,4.87*u,.017,-.974,.094,.011,12.58);for(const u of[-1,1]){for(let d=-48;d<48;d+=4)u===1&&Math.abs(d+2)<6||(z(r,"#968f79",d+2,1.07,u===1?38:-40,3.965,2.14,.212),z(r,"#bdb79f",d,1.22,u===1?38:-40,.29,2.44,.32));for(let d=-40;d<38;d+=4)z(r,"#988f75",48*u,1.09,d+2,.2,2.18,3.979),z(r,ps,48*u,1.23,d,.26,2.46,.3);z(s,"#784a38",u*4,2.54,36,.86,5.08,.89),z(s,br,u*4,5.078,36,1.15,.326,1.03),hn(s,nn,u*4,5.807,36,.633).rotation.y=Math.PI}z(s,Qt,0,1.57,37,8,3.15,.155),Sn(s,"ВОИНСКАЯ ЧАСТЬ № 404",0,4.577,36,7.37,.81).rotation.y=Math.PI;for(let u=0;u<15;u++)z(s,u%2?pt:nn,(u-7)*.481,1.091,36,.487,.224,.153);ov(s,-13,24.5),Gi(s,11.5,18.3,3,.68,.481),z(s,Mr,11.5,.885,18.589,3,.37,.09);for(let u=0;u<2;u++)z(s,Qt,15.7,.58,5.25+1.6*u,1.46,1.179,1.39);for(const u of[-1,1]){Le(s,Qt,-40+u*3,1.382,7,.097,2.77);for(const d of[-1,1])z(s,Mr,39+u*1.3,4,32+d*1.3,.33,8,.33)}Gn(s,ps,[-43,2.745,7],[-37,2.745,7],.07),Le(s,"#91533e",39,8,32,2.06,4),Le(s,wh,39,10.43,32,2.41,1.2,.09);for(const u of[-1,0,1]){const d=40+u*3;z(s,Mr,d,1.015,-33,.163,2.018,.163);for(let g=0;g<5;g++)Le(s,g%2?pt:nn,d,1.67,-32.955+g*.023,.717-g*.137,.071).rotation.x=1.57}for(const[u,[d,g,_]]of ol.entries()){const m=st(s,d,0,g,_);for(const p of[-1,1])z(m,Qt,.78*p,1.926,0,.135,3.98,.15);z(m,"#703c24",0,2.369,0,2.313,3.423,.165),Il(m,e[u],0,2.37,.096,2.155,3.23),Sn(m,"ЧАСТЬ 404",0,2.34,-.099,1.838,.482,Qt).rotation.y=Math.PI}z(s,"#ac9b77",0,.66,-21,5,1.32,1.4),z(s,nn,0,1.26,-20.3,4.67,1.31,.091),hn(s,"#f8c962",0,1.27,-20.225,.567),z(s,Mr,0,1.95,-20.3,4.95,.094,.36),z(s,nn,-6,1.714,-20,4,3.121,.37),Sn(s,"ДОСКА ПОЧЁТА",-6,2.829,-19.795,3.74,.61);for(let u=0;u<4;u++){const d=-7.367+u*.908;z(s,pt,d,1.67,-19.792,.672,.94,.06),We(s,"#806047",d,1.76,-19.739,.19,.276,.066),z(s,Qt,d,1.385,-19.713,.576,.229,.077),z(s,Qt,d,1.974,-19.685,.461,.145,.081)}z(s,"#b7a688",6,.26,-11,2.7,.52,2.7),z(s,"#8e7c68",6,.78,-11,2.17,.54,2.17),Le(s,"#e1d3b6",6,5.548,-11,.103,9.13,.061),We(s,"#e0ad45",6,10.193,-11,.168);const a=lo(768,392,u=>{u.fillStyle="#dd2318",u.fillRect(0,0,768,392),ki(u,130,67,48,"#ffcb46"),es(u,"СССР",136,151,64,175,"#ffd663")}),l=new rn(new zr(5.28,2.716,24,8),new fs({map:a,side:kn,roughness:.88}));l.position.set(8.64,8.489,-11),n.add(l),l.castShadow=!0;const c=new Mo({color:"#fff4c2"});for(const[u,d]of yh){const g=-Math.sign(u);Le(s,Qt,u,2.779,d,.103,5.56,.058),Le(s,ei,u,.56,d,.128,1.115),Gn(s,Qt,[u,5.019,d],[u+g,5.851,d],.05),Le(s,Qt,u+g,5.784,d,.339,.236,.13),We(s,c,u+g,5.647,d,.174,.098,.174)}const f=st(n);function h(u,d){const g=4.88+i()*2.9;Le(f,"#f3ead4",u,g*.36,d,.203,g*.722,.094,7);for(let _=0;_<8;_++)Le(f,wt,u,.35+_*.451,d,.206-.009*_,.066,.213-.01*_,6).rotation.z=i()*.32;for(let _=0;_<6;_++){const m=_*2.39,p=g*(.51+_*.087),A=(6-_)*.266,E=u+A*Math.sin(m),y=d+A*Math.cos(m);Gn(f,"#584838",[u,p-1.6,d],[E,p,y],.067),We(f,["#679346","#87ac48","#a3b941"][_%3],E,p,y,1.35,1.95,1.38,6)}}for(const u of Eh)h(u[0],u[1]);for(let u=0;u<168;u++){const d=i()>.5?1:-1,g=u%2?d*(51+i()*15):(i()-.5)*140,_=u%2?(i()-.5)*118:d*(42+i()*22),m=2+i()*8;Le(f,"#524537",g,m*.28,_,.238,m*.6);for(let p=0;p<3;p++)Le(f,["#41583c","#506a38","#647c43"][p],g,m*(.45+.222*p),_,(.33-p*.059)*m,m*.59,.026,6)}for(let u=0;u<39;u++){const d=u/39*Eo;We(f,"#6a8178",Math.cos(d)*92,-4,Math.sin(d)*87,19,10+i()*17,17,7)}for(let u=0;u<380;u++){const d=(i()>.5?1:-1)*(6.1+i()*12),g=5.81+i()*22;if(!(Math.abs(g-17)<3||Math.abs(d+13)<2&&g>19))for(let _=0;_<3;_++)Le(f,_%2?"#7d953f":"#a4aa49",d+.047*_,.089,g,.04,i()*.23+.136,0,3).rotation.z=(_-1)*.52}return Wt(f),Wt(s),Wt(r),{houses:t,flag:l,bulbs:c,animate(u,d){for(const{b:_,door:m,plate:p}of t)m.visible=d<_[7],p&&(p.visible=d>=(_[0]==="hq"?10:7));const g=l.geometry.attributes.position;for(let _=0;_<g.count;_++){const m=g.getX(_)+2.64,p=g.getY(_);g.setZ(_,m*.188*Math.sin(1.97*m-3.85*u+p*.552)+m*.042*Math.sin(5.5*m-5.73*u))}g.needsUpdate=!0,l.geometry.computeVertexNormals()}}}const Rh=["#7c8155","#918654","#82794a","#777443","#64683d","#626b41","#526240","#546542","#365446","#2d554a","#1d4843"],xn="#252922",Nt="#e9b65b",On="#8d2720",vi="#e5ddc1";function Zs(n,e,t,i=!1,r=""){const s=e>=30,o=r==="doctor",a=r==="cook",l=t>=7,c=o?"#eee8cd":a?"#a1a481":Rh[t],f=t>=8?"#263938":t>3?"#3f4d36":"#51563b",h=["#d99465","#df9e73","#ffc594","#c38458","#f3b988"][e%5],u=r==="grey"?"#aca48e":i?["#572f1b","#682f17","#37231c","#8c4723"][e%4]:["#714221","#2d251d","#563626"][e%3],d=st(n),g=st(d,0,.865),_=st(g),m=st(g,0,.75),p=[],A=[],E=[],y=i?.92:e%4===1?1.12:1,R=s?i?.965:1.04:.95+e*3%7*.016;d.scale.set(R*y,R,R),Le(_,h,0,.697,0,.112,.22),Le(_,c,0,.43,0,i?.191:.218,.46,i?.255:.28,10).scale.z*=.59,Le(_,c,0,.116,0,.257,.185,i?.187:.22).scale.z*=.59,Le(_,c,0,.02,0,.258,.055,.254).scale.z*=.59,Le(_,xn,0,.205,0,i?.202:.231,.092,i?.204:.232).scale.z*=.62,z(_,t>1?Nt:"#a69560",0,.211,.147,.106,.074,.026),hn(_,On,0,.211,.163,.03),z(_,l?vi:"#b2a378",0,.586,.133,.119,.133,.029),z(_,xn,0,.585,.158,.039,.115,.016);for(const T of[-1,1]){z(_,c,T*.079,.594,.146,.091,.18,.041).rotation.z=-T*.53,z(_,c,T*.139,.418,.118,.128,.126,.055),z(_,t>3?"#394634":"#6a6942",T*.139,.455,.14,.133,.018,.02),We(_,Nt,T*.14,.431,.15,.011);const v=st(_,T*.214,.658,0);if(v.rotation.z=-T*.12,z(v,l?Nt:On,0,0,0,.176,.038,.115),t>1&&t<7)if(t===6)z(v,Nt,0,.022,0,.17,.009,.039);else for(let M=0;M<(t===5?1:t-1);M++)z(v,Nt,T*(.045-.035*M),.023,0,t===5?.05:.017,.009,.11);if(l)for(let M=0;M<(t===7?2:t-6);M++)hn(v,"#9b2518",T*(.057-M*.037),.024,0,.018).rotation.x=-Math.PI*.5}for(let T=0;T<4;T++)We(_,Nt,0,.284+T*.068,.151,.013,.013,.009);if(t>=3&&(z(_,"#664328",-.051,.443,.169,.065,.537,.03).rotation.z=-.66),t>=5)for(let T=0;T<Math.min(3,t-4);T++){const v=.08+T*.048;z(_,["#c84524","#477691","#cd881f"][T],v,.515,.169,.04,.049,.015),We(_,Nt,v,.479,.173,.024,.024,.009)}if(t>=6)for(let T=0;T<(t===10?3:1);T++)Gn(_,Nt,[-.236,.63,.117],[-.188,.388+T*.027,.184],.009),Gn(_,Nt,[-.188,.388+T*.027,.184],[-.056,.517,.181],.009);if(a&&z(_,vi,0,.283,.168,.363,.647,.036),o&&(z(_,On,.136,.465,.17,.09,.026,.008),z(_,On,.136,.465,.17,.028,.09,.009)),t===10){for(const T of[-1,1]){for(let v=0;v<7;v++)z(_,Nt,T*(.165+v*.024),.609,.094,.016,.089,.017);z(_,Nt,T*.119,.167,.147,.147,.013,.017)}hn(_,Nt,.112,.361,.17,.052)}Wt(_);for(const T of[-1,1]){const v=st(g,T*(i?.272:.303),.58,0);p.push(v),We(v,c,0,0,0,.107,.099,.12),Le(v,c,0,-.132,0,.088,.28,.11);const M=st(v,0,-.257,.008);E.push(M),We(v,c,0,-.24,.006,.09,.092,.093),Le(M,c,0,-.1,.016,.077,.23,.093).rotation.x=-.19,Le(M,t>=5?Nt:"#534d31",0,-.196,.039,.079,.034),We(M,t===10?vi:t>=9?xn:h,0,-.29,.054,.074,.105,.083),We(M,t===10?vi:t>=9?xn:h,-T*.056,-.28,.118,.035,.063,.036),Wt(M),Wt(v);const C=st(d,T*.124,.876,0);A.push(C),Le(C,f,0,-.23,0,.112,.48,.12),We(C,f,0,-.414,0,.126,.129,.125),Le(C,xn,0,-.629,0,.082,.388,.113),Le(C,t>5?"#503321":xn,0,-.46,0,.118,.047),z(C,xn,0,-.793,.046,.183,.134,.3),We(C,xn,0,-.785,.14,.093,.074,.104),z(C,"#191a16",0,-.847,.054,.188,.052,.341),t>=8&&z(C,On,T*.11,-.246,0,.02,.402,.026),Wt(C)}const w=st(m,0,0,.012);w.scale.x=i?.94:1,We(w,u,0,.152,-.041,.217,.23,.197,10),Le(w,h,0,.092,.026,i?.137:.16,.287,.208,10).scale.z*=.94,We(w,h,0,.162,.026,.197,.193,.18,12),We(w,h,0,-.037,.053,i?.116:.14,.072,.113);for(const T of[-1,1]){We(w,h,T*.201,.083,.01,.042,.068,.04),i&&(We(w,Nt,T*.202,.032,.037,.019),We(w,u,T*.177,.163,.08,.045,.147,.072).rotation.x=.34);const v=st(w,T*.076,.106,.183);v.rotation.y=T*.37,We(v,"#eee4c9",0,0,0,.044,.024,.016),We(v,"#28231e",0,.002,.013,.017,.024,.009),z(v,u,0,.046,.006,.097,i?.015:.024,.022).rotation.z=T*(s?t*.039:.19),r==="glasses"&&(z(v,xn,0,.004,.024,.131,.078,.013),z(v,"#61766d",0,.005,.033,.116,.061,.012)),(r==="moustache"||r==="grey")&&(We(w,u,T*.048,-.002,.183,.076,.034,.032).rotation.z=-T*.12)}if(r==="glasses"&&z(w,xn,0,.114,.234,.091,.012,.012),We(w,h,0,.054,.21,i?.03:.041,.049,.048),z(w,i?"#963a2d":"#73362a",0,-.031,.177,.106,i?.022:.012,.025).rotation.z=t>6?-.083:.044,i&&(We(w,u,0,.042,-.16,.199,.208,.135),We(w,u,0,.01,-.295,.113,.113,.111),!a)){Le(w,On,0,-.072,-.323,.053,.05);for(let T=0;T<5;T++)We(w,u,(T%2-.5)*.045,-.14-T*.079,-.34,.067-T*.005,.067,.067)}if(a){Le(w,vi,0,.276,0,.23,.109,.25);for(let T=0;T<6;T++)We(w,vi,Math.sin(T)*.138,.38,Math.cos(T)*.14,.136)}else if(t<4){const T=st(w,0,.303,0);T.rotation.z=.13,Le(T,c,0,0,0,.228,.123,.149).scale.z*=1.13;for(const v of[-1,1])We(T,c,v*.056,.054,.015,.072,.049,.21);hn(T,On,0,-.003,.233,.056)}else{const T=st(w,0,.283,-.01);T.rotation.x=.06,Le(T,t>=8?"#263834":On,0,-.012,0,.23,.094,.24,16),Le(T,c,0,.062,.013,.238,.084,.304,16),Le(T,t>=7?Nt:On,0,.105,.013,.305,.012,.295,16),Le(T,xn,0,-.057,.144,.228,.023,.228,14).scale.z*=.88,Le(T,Nt,0,-.028,0,.238,.014,.239,16),We(T,Nt,0,.012,.246,.062,.061,.017),hn(T,On,0,.014,.264,.05)}Wt(m);function L(T,v=!1,M="",C=1){const F=T*C*10,B=v?Math.sin(F):0;g.position.y=.865+Math.abs(B)*.048+Math.sin(T*2.7+e)*.006,g.rotation.x=M==="work"?.33+.18*Math.sin(T*6):v?.09:0,m.rotation.y=v?0:Math.sin(T*1.35+e)*.103,m.rotation.x=(M==="work"?.32:0)+Math.cos(T*2+e)*.044,A.forEach((k,X)=>{const G=X?1:-1;k.rotation.x=G*B*.6,k.rotation.z=G*.029}),p.forEach((k,X)=>{const G=X?1:-1,te=M==="salute"&&!X;k.rotation.order="ZXY",k.rotation.x=M==="work"?-.81+Math.sin(T*7+G)*.48:te?-.46:-G*B*.62-.07,k.rotation.z=te?-1.755:G*.068,E[X].rotation.order="ZXY",E[X].rotation.z=te?-2.16:0,E[X].rotation.x=te?-.06:M==="work"?-.55:v?-.23:-.09})}return{root:d,pose:L,rank:t,destroy:()=>Ul(d)}}function cv(n){const e=st(n),t=st(e),i=st(e,0,.32,-.26),r="#d27833";We(t,r,0,.277,0,.153,.176,.32),We(t,r,0,.47,.242,.183,.16,.154),We(t,vi,0,.424,.358,.103,.08,.06);for(const s of[-1,1]){Le(t,r,s*.109,.611,.216,.082,.141,0,4),We(t,xn,s*.076,.49,.369,.022,.032,.016);for(const o of[-1,1])Le(t,o<0?r:vi,s*.099,.118,o*.174,.047,.236)}return Gn(i,r,[0,0,0],[0,.38,-.16],.036),Wt(t),Wt(i),{root:e,rank:0,destroy:()=>Ul(e),pose:(s,o=!1)=>{i.rotation.z=Math.sin(s*3)*.65,t.position.y=o?Math.sin(s*18)*.044:0}}}const wi=[{title:"Рядовой",gear:"Пилотка, гимнастёрка и казённые кирзачи",room:"Койка у входа",slots:0,temper:"Верит в людей",perk:"Лично отвечаешь за всё, что не успело убежать."},{title:"Ефрейтор",gear:"Погоны с лычкой, ремень с латунной бляхой",room:"Койка у окна",slots:1,temper:"Обрёл интонацию",perk:"Можешь отдать первую грязную работу одному рядовому."},{title:"Младший сержант",gear:"Полевой китель, две лычки и портупея",room:"Уголок младшего состава",slots:3,temper:"Вкусил безнаказанность",perk:"Три бойца одновременно. Расставляй посты и собирай людей."},{title:"Сержант",gear:"Фуражка с околышем, три лычки, кожаные сапоги",room:"Каптёрка отделения",slots:5,temper:"Улыбка запрещена",perk:"Ефрейторы подчиняются. Пора делегировать целые наряды."},{title:"Старший сержант",gear:"Тёмный китель, широкий галун и знак отличия",room:"Стол дежурного",slots:7,temper:"Считает отдых преступлением",perk:"Распоряжаешься сержантами. Доступны кадровые перестановки."},{title:"Старшина",gear:"Парадный ремень, продольный галун, аксельбант",room:"Дом офицеров",slots:9,temper:"Пишет доносы на погоду",perk:"Доступ в Дом офицеров, ускоренный буфет и своя свита."},{title:"Прапорщик",gear:"Оливковая форма, две звезды, хромовые сапоги",room:"Служебный кабинет",slots:11,temper:"Приватизировал совесть",perk:"Комендатура и свой стол. Передавай дела через заместителей."},{title:"Лейтенант",gear:"Синий околыш, золотой кант и офицерские погоны",room:"Штаб и личный секретарь",slots:13,temper:"Требует рапорт от солнца",perk:"Свободный вход в штаб. Даже прапорщик исполняет твои приказы."},{title:"Старший лейтенант",gear:"Морская волна, три звезды, два ордена",room:"Приёмная командира",slots:15,temper:"Уволил здравый смысл",perk:"Управляешь офицерами. Собирай комиссию и смещай начальство."},{title:"Капитан",gear:"Парадный мундир, четыре звезды, золотые шнуры",room:"Кабинет командира части",slots:18,temper:"Последняя стадия устава",perk:"Часть твоя. Никто не старше. Назначай своих и издавай любые указы."}],uv=["Саша Громов","Вера Громова","Гриша Плотников","Лида Морозова"],gt=[{name:"Криворучко",rank:4,job:"Дежурный сержант",site:"start",look:"moustache",quotes:["Чего лыбишься? Семья богатая? Или у тебя дома остался запасной позвоночник?","Если я сказал «бегом», то мне глубоко похуй, что ты уже лежишь.","Кто там в строю кашлянул «мудак»? По одному кашляйте, я записываю.","Знаешь, чем ты отличаешься от ведра? Ведро я сегодня уже два раза отпускал.","Мне снилось, что я попал в ад. Пиздец у них там с дисциплиной. К обеду я уже дежурил по котлам.","Мой отец был сержантом, его отец был сержантом. А ты мне сейчас всю династию своим ёршиком опозорил."]},{name:"Крадущенко",rank:7,job:"Начальник склада",site:"store",look:"moustache",quotes:["Я тебе как родному говорю. Не бери казённое. Мне самому на даче ещё второй этаж крыть.","У меня по ведомости два ведра. Дам тебе одно — и у меня по ведомости пиздёж.","Пропал рулон колючей проволоки. Ума не приложу, кто его спёр. Ну, поехали ко мне за город, покажу забор.","Не ори «крыса» на складе! Я на фамилию тоже отзываюсь.","Где посылка? Родители тебе прислали чай с бергамотом. Бергамота у нас не служит. Чай изъят.","Я тебе даже накладную дам. Только верни её, она у меня на все случаи одна."]},{name:"Кабачков",rank:1,job:"Дневальный",site:"bench",quotes:["Видишь эту папку? Она пустая. Я с ней уже два месяца хожу из штаба в столовую. Вчера мне дали помощника.","Меня бабушка в письме спросила, кормят ли тут. Отправил ей котлету. Она обратно пришла с пометкой «образец горной породы».","Я хотел пойти в разведку. Потом вспомнил, как я вчера полчаса искал второй носок. В первом.","Нас в детстве пугали, что если плохо учиться, будешь улицы мести. Я, бля, красный диплом в тумбочке храню.","Я ночью услышал «рота, подъём» и вскочил. Оказалось, это я сам во сне сказал. Какая же я сука.","Хочешь прикол? Скажи «я умею рисовать». Через восемь минут будешь красить говном забор."]},{name:"Пупкин",rank:2,job:"Помощник дежурного",site:"yard",quotes:["У меня теперь лычка. Мать плакала. Отец спрашивал, можно ли теперь со мной на ты.","Эту линию мелом видишь? До неё командует сержант. После — я. Ты только на третью плитку не наступай, она шатается.","Я решил не зазнаваться. Можешь просто «господин ефрейтор».","Повышение меня не изменило. Я и до него был редкостным говнюком.","Тут на меня жалоба пришла. Я её прочёл вслух и аж сам охуел, какую власть мне доверили."]},{name:"Буров",rank:6,job:"Старшина роты",site:"beds",look:"grey",quotes:["Раньше солдаты были крепче. Правда, я и сам тогда был солдатом, так что есть конфликт интересов.","В казарме завёлся дух товарищества. Открой-ка форточку, пока не сдохли.","Подушка должна быть квадратная. Если у тебя голова круглая, спи аккуратно.","Сорок лет в армии, а до сих пор люблю осень. Уходишь из дома — темно. Приходишь — темно. Ремонта не видно.","В тумбочке допустимы только мыло, паста и тоска. Тоску заверните в газету."]},{name:"Лопухин",rank:8,job:"Командир взвода",site:"club",look:"glasses",quotes:["По учебнику ваша инициатива положительно влияет на… Блядь, вы уже всё сломали?","У меня приказ «обеспечить присутствие отсутствующих». У тебя есть карандаш и доска с буквами? Будем вызывать.","Солдат должен думать на два шага вперёд. Я вот заранее уволился. Рапорт пока в столе.","У нас сегодня политинформация. Кто в курсе, какое сейчас, собственно, государство?","Давайте вы сами себя накажете, а я приду проверю. У меня кровь из носа, как я вас боюсь."]},{name:"Дубов",rank:10,job:"Командир части",site:"post",look:"grey",quotes:["Если в журнале нет пожара, почему вы, блядь, мокрые?","Вот здесь будет аллея славы. Пока поставьте две табуретки и сядьте красиво.","Тут написано «личный состав в целом доволен». Где этот ваш Вцелом? Хочу лично пожать руку.","Кто напечатал «командир чАсти» с маленькой буквы? С большой здесь только я!","Товарищи, у нас ЧП. Моя жена позвонила на КПП, а там сказали, что я на службе. Я же дома был."]},{name:"Тётя Зина",rank:0,job:"Повариха",site:"food",female:!0,look:"cook",quotes:["В меню сегодня плов с мясом. Мясо для запаха проносили через кухню в девять ноль-ноль.","Сынок, не ковыряй котлету. У неё и так детство было херовое.","Хочешь добавки? Господи, да что ж у тебя дома-то творилось?","Первое, второе и компот. Три стадии одного и того же ведра. Подставляй.","Что значит «каша шевелится»? А ты ей гимн не пой!","Кто спиздил мой половник? Я тебе, сука, его в суп положу. Вместе с рукой."]},{name:"Семёнович",rank:0,job:"Врач",site:"med",look:"doctor",quotes:["Живот болит? На, мел. Обведи, где болит, а то к обеду забуду.","Ну как, больно, когда вот так делаешь? У нас в штатном расписании такого движения нет.","Тебя от работы тошнит? Коллега!","На что жалуемся? Только давай без политики. Я в прошлый раз до утра слушал.","Последний, кто просил у меня освобождение на две недели, теперь у меня же и работает. Градусником."]},{name:"Полковник",rank:0,job:"Кот • вне штата",site:"tree",look:"cat",quotes:["Мррр. [Медленно сдвигает со стола твой рапорт. Не прерывает зрительный контакт.]","МЯУ. [Судя по интонации, сегодня ты в наряде.]","[Положил тебе в сапог мышь. Это первая премия за всю службу.]","[Кот вытягивается в струнку при виде банки тушёнки. Устав он всё-таки знает.]","Мя. [Ты не понимаешь ни слова. Впервые за день хочется дослушать.]"]},{name:"Козлова",rank:3,job:"Инструктор",site:"sport",female:!0,quotes:["Сколько раз подтянешься? Ноль — это не число, это твоя текущая должность.","Когда я сказала «качай пресс», Кабачков унёс насос в типографию. Честно, я даже горжусь.","Два круга вокруг части. Если по дороге встретишь смысл жизни, пусть тоже бежит.","Поставь рекорд хотя бы в чём-то. Например, уйди отсюда быстрее всех."]},{name:"Шило",rank:1,job:"Водитель",site:"truck",quotes:["Не заводится. Вчера угрожал сдать на металлолом — сработало. Сегодня, видимо, требуется конкретный адрес.","Зеркало заднего вида мне нахрена? Там всё равно армия.","У грузовика полный бак. Воды. Солярку прапорщик долил себе в «Волгу».","Я тут клаксон починил. Теперь когда тормозишь, он орёт. Педаль тормоза, правда, пока декоративная."]},{name:"Синичкина",rank:1,job:"Связистка",site:"flag",female:!0,quotes:["Алло, это штаб? Нет? А какого хрена вы у меня на линии третий день по грибы собираетесь?","Передаю секретный шифр. «Борщ остыл». Повторяю, борщ, блядь, реально остыл, шевелись.","Вчера по рации поймала собственную мать. Она и там спросила, почему я без шапки.","В лесу слышно эхо. Я ему говорю «увольнение», а оно мне «хуй тебе». Часть режимная."]},{name:"Батонов",rank:1,job:"Хлеборез",site:"grass",quotes:["Мне доверили нож и двести буханок. Уже два часа режу. Вчерашний хлеб. Сегодняшний пока оттаивает.","Если тут так ценят время, почему мы ждём начала ожидания?","Я думал «наряд» — это когда красиво одет. Технически резиновые перчатки мне идут.","Сейчас бы домой. Лечь на диван. И чтоб никто не орал, что он не по уставу стоит."]},{name:"Кулик",rank:5,job:"Начальник караула",site:"barrier",look:"moustache",quotes:["Пароль? Неправильно. Это вчера был «не знаю». Сегодня «отъебись».","Тут до тебя один попытался пронести веселье. Поймали по улыбке.","Нарушителей нет. И не будет. Я на заборе со стороны леса повесил меню на неделю.","Бдительность — это когда видишь, что прапорщик выходит налегке, и сразу вызываешь досмотр."]},{name:"Ласточкина",rank:9,job:"Начальница штаба",site:"statue",female:!0,look:"glasses",quotes:["Здесь нужна подпись, что ты согласен с тем, что не согласен. Разборчиво, мать твою.","Бумага всё стерпит. Я — нет. Вон отсюда с карандашом, у нас ручной документооборот.","У меня три высших образования. Сегодня я заверяла копию ксерокопии справки об отсутствии ксерокса.","Положила на стол папку «Срочно». Под ней нашла папку «Вчера». Копать глубже страшно."]},{name:"Чайников",rank:1,job:"Истопник",site:"heat",quotes:["Ты слышишь, в трубах стучит? Это приказ из штаба. Телефоны у нас не работают с марта.","Вода в бане будет горячей, если зайти со стороны котельной. Сразу в котёл.","Пытаюсь развести огонь. Пока развели только меня, когда обещали тёплое местечко."]},{name:"Гайкина",rank:2,job:"Механик",site:"garage",female:!0,quotes:["Мотор собран. Лишних деталей всего ведро. Прошлый раз два было.","Мы с этой машиной ровесницы. В отличие от неё, я завожусь с пол-оборота.","Техника любит ласку. Кто опять обозвал машину говном? У неё теперь чек горит."]},{name:"Копейкин",rank:1,job:"Караульный",site:"drill",quotes:["Я по звуку шагов определяю звание. Чем медленнее идёт человек, тем быстрее потом бежишь ты.","В лесу нашли странный след. Пошли по нему и нашли себя вчерашних.","У нас учебная тревога. Я уже полгода учусь тревожиться, и получается заебись."]}],gr=(n,e,t,i)=>({kind:"talk",target:n,title:e,detail:t,done:i}),Ks=(n,e,t,i,r,s)=>({kind:e,target:n,title:t,detail:i,tool:r,done:s}),zt=(n,e,t,i,r)=>({kind:"order",target:n,title:e,count:t,detail:i,done:r}),jr=(n,e,t,i)=>({kind:"replace",target:n,title:e,detail:t,done:i}),cu=(n,e,t)=>({kind:"sign",target:"desk",title:n,detail:e,done:t}),To=[{name:"Боевое крещение",tasks:[gr(0,"Представься сержанту","Подойди к Криворучко у КПП. Нажми Е.","Фамилия? А, хрен с ней. Запомню по запаху. Третья кабинка, боец. Оттуда со вчера стучат. Забери у прапора ёршик и разберись."),gr(1,"Получи ёршик у склада","Крадущенко выдаёт инвентарь у входа.","Вот ёршик. Вот одна перчатка. Вторая? А ты что, двумя руками туда собрался?"),Ks("sink","tap","Набери воду в ведро","Зайди в уборную. Кран слева от входа.","Ведро","Вода есть. Судя по цвету, кто-то уже воспользовался ею в соседней части."),Ks("bowl2","scrub","Отдрай третью кабинку","Найди цифру 3 на стене и берись за ёршик.","Ёршик","Из глубины раздалось тихое «спасибо». Получено первое в жизни боевое крещение."),gr(0,"Доложи о победе","Криворучко ждёт у КПП.","Я в этом унитазе впервые увидел своё отражение. Испугался, дал ему наряд. А тебе — лычку!")]},{name:"Лычка и три мешка",tasks:[gr(7,"Зайди к тёте Зине","Повариха у входа в столовую ищет специалиста.","О, начальство! Почистишь одну картофелину для показа. Остальные три мешка уж как-нибудь твоими подчинёнными."),Ks("pot","scrub","Покажи мастер-класс","Разделочный стол в столовой. Не срежь всю картошку.","Нож","Тётя Зина вытерла слезу. «Сынок, где остальная картофелина?»"),zt("pot","Оставь кухню рядовому",1,"Нажми Q. Назначь одного бойца на оставшиеся три мешка.","Готово! Кожуры три ведра. Картофель, согласно инструкции, остался в единственном числе."),gr(3,"Отчитайся Пупкину","Он уже подготовил речь на плацу.","Подожди. Если я тебя повышу, то ты будешь… БЛЯДЬ. Дай сюда приказ, я ручку проглочу.")]},{name:"Операция «Фотосинтез»",tasks:[gr(5,"Выслушай Лопухина","В Доме офицеров переполох. Он снаружи.","К нам комиссия! На фото в газете газон зелёный, а у нас выгорел. Вот валик. И чтобы зелень была как на партийном билете. Да, я дальтоник."),Ks("grass","time","Утверди цвет газона","Поймай отметку на шкале. Прокрась пробный метр.","Валик","Цвет утверждён. Теперь кузнечики видны за три километра."),zt("grass","Покрасить остальную траву",2,"Отправь двух бойцов заканчивать покраску.","Трава готова. Один кузнечик прилип. На всякий случай покрасили и его."),zt("tree","Побелить берёзу до макушки",3,"Трое подчинённых, три кисти. Выше лестницы белить по памяти.","Берёза белая. Ворона на верхушке тоже. Снизу выглядит как голубь мира.")]},{name:"Рота имени табуретки",tasks:[zt("store","Найти пропавшую табуретку",2,"На складе недостача. Назначь поисковую группу.","Обнаружена ножка. По документам к ней прикреплён личный водитель."),zt("truck","Допросить грузовик",3,"Выдели комиссию для опроса свидетелей в автопарке.","Грузовик молчал. Шило раскололся. Табуретку повысили, теперь она служит в штабе."),zt("post","Построить почётный караул",4,"Проводи табуретку на заслуженную пенсию.","Табуретка выходит в отставку по состоянию спинки. Тебе достаётся её должность.")]},{name:"Чистка рядов",tasks:[jr(0,"Снять Криворучко с дежурства","Открой Q и подбери своего человека на пост сержанта.","Криворучко: «Так точно… А третья кабинка уже знает, что я свободен?»"),zt("bowl2","Провести санитарную ревизию",2,"Можно поручить это старому знакомому. Он знает дорогу.","Объект сдан. Сержант с непривычки встал перед ёршиком по стойке смирно."),zt("beds","Перевернуть все матрасы",5,"Теперь у каждого рядового будет холодная сторона подушки. Обязательная.","Личный состав перевёрнут вместе с матрасами. Внизу обнаружена ещё одна смена.")]},{name:"Режим особой тупости",tasks:[zt("bench","Перенести курилку на метр",3,"Курилка затеняет портрет командира части в луже.","Товарищ старшина, лужа высохла. Ждём дальнейших издевательств."),zt("water","Доставить лужу из резерва",4,"Собери группу у водонапорной башни.","Лужа восстановлена. В ней отражаетесь уже вы."),zt("yard","Заставить роту извиниться перед лужей",6,"Лужа оскорблена. Виновных выбрать по росту.","Лужа приняла извинения. С завтрашнего дня у неё персональный адъютант.")]},{name:"Своя дача ближе к телу",tasks:[jr(4,"Сместить старшину","Ставь своего человека во главе казармы.","Буров сдал ключи, две байки и полное собрание чужих носков."),zt("forest","Инвентаризировать сосны",5,"Делегируй выезд. Всё, что растёт за территорией склада, подозрительно.","В лесу нашли двухэтажный склад с верандой, баней и тёщей прапорщика на балконе."),cu("Подписать акт конфискации","Документы теперь подписываются прямо в меню командования.","Дача возвращена государству. Государство в твоём лице переезжает в субботу.")]},{name:"Министерство страха",tasks:[jr(1,"Заменить завскладом","У Крадущенко нашли второй склад внутри первого. Передай ключи своим.","Крадущенко уволен с должности. В описи его имущества обнаружена в том числе опись его имущества."),zt("heat","Обеспечить закат по расписанию",6,"Организовать паровую завесу в 18:00. Солнце предупреждено.","Солнце вышло на связь. Просит разрешения сесть."),zt("club","Расформировать хорошее настроение",7,"Выставить заградительный кордон у буфета. Улыбки сдать под роспись.","Улыбки сданы. В буфете нашли два незаконных смешка и один контрабандный хохот."),cu("Учредить отдел контроля вздохов","Подпиши приказ, запрещающий шумно пиздострадать после отбоя.","Назначен начальник отдела. Первый вздох вырвался у него. Как неудобно.")]},{name:"Последний кабинет",tasks:[jr(5,"Отстранить Лопухина","Назначь доверенного командира взвода.","Лопухин с радостью вернулся на должность, где за него думают другие."),zt("statue","Собрать комиссию по беспределу",8,"Самый беспредельный возглавляет комиссию. Место председателя оставь свободным.","Комиссия единогласно постановила, что председатель охуел. Голоса пересчитаны. Теперь это комплимент."),zt("post","Вынести кресло Дубова на плац",9,"Капитан отказывается встать. Приказ распространяется и на содержимое кресла.","Кресло и содержимое доставлены. Дубов требует вызвать начальство. Все смотрят на тебя."),jr(6,"Снять Дубова. Занять его пост","Последняя подпись отделяет тебя от полной власти. Назначь личного помощника.","Приказ вступил в силу. Дубов сдал погоны, ключи и карандаш с надписью «Я тут главный». Теперь карандаш твой.")]},{name:"Свободная служба",tasks:[]}],ms=[["bowl2","Драить третью кабинку","Сантехника блестит настолько, что солдаты начали бриться у сливного бачка."],["yard","Репетировать внезапную проверку","Внезапность отработана. Комиссия от неожиданности забыла, что проверяла."],["forest","Пересчитать комаров поимённо","Седьмой Василий оказался мухой. Возбуждено дисциплинарное дело."],["bench","Задержать подозрительную лавочку","При попытке встать лавочка унесла с собой целый наряд. Краска свежая."],["drill","Поймать собственное эхо","Эхо задержано при повторной попытке передразнить начальство."],["food","Раздать суп по росту","Двоим самым низким досталась картошка. Поступила жалоба от баскетболистов."],["garage","Вымыть воздух в шинах","Воздух чистый. Покрышки попросили на медкомиссию."],["bath","Помыть мыло","Чистое мыло полностью израсходовано на мытьё грязного. Закупайте ещё."],["grass","Подстричь газон по одному волоску","Сделали пробор. Плац выглядит моложе на пять лет."],["tree","Пришить листья обратно","Осень официально отменена до особого распоряжения."],["statue","Отдать честь собственному портрету","Портрет не ответил. Выговорить ему за охуевание?"],["pot","Начистить картошки на полк","Хватит до ноября. С учётом качества картошки — до следующего ноября."]];function uu(n,e,t,i=0){return Je(n.x-Math.sin(e)*t+Math.cos(e)*i,n.z-Math.cos(e)*t-Math.sin(e)*i)}class hv{gl;scene=new _d;camera=new Mn(70,1,.038,165);land;sun=new lp("#fff0d3",2.4);skyLight=new sp("#fff6de","#cba675",1.72);night=new Ye("#263548");day=new Ye("#c0d8d5");fog=new Sl("#c0d8d5",.012);clouds=new qi;actors=[];players=new Map;menuModels=[];hands=new qi;lastHand="";photo=!1;inspect=!1;fov=71;quality=1;bob=0;rain;rainOn=!1;sky;constructor(e){this.gl=new q_({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Ru,this.gl.outputColorSpace=en,this.scene.fog=this.fog,this.scene.background=this.fog.color,this.sun.position.set(-23,46,26),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-47,right:47,top:50,bottom:-50,near:.1,far:135}),this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-23e-5,this.sun.shadow.normalBias=.027,this.scene.add(this.skyLight,this.sun,this.sun.target,this.camera,this.clouds),this.sky=new rn(new So(139,24,16),new li({side:qt,depthWrite:!1,uniforms:{top:{value:new Ye("#479bd2")},bottom:{value:this.fog.color}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top;uniform vec3 bottom;
    void main(){gl_FragColor=vec4(mix(bottom,top,smoothstep(0.,.61,normalize(v).y)),1.);
    #include <colorspace_fragment>
    }`})),this.scene.add(this.sky);const t=bo(404);for(let s=0;s<42;s++){const o=(t()-.5)*140,a=(t()-.5)*140,l=17+t()*8;for(let c=0;c<3;c++)We(this.clouds,"#fff9ee",o+c*4,l+t(),a,5+t()*4,1.1+t()*2,4,7)}const i=Wt(this.clouds);i.castShadow=!1,i.receiveShadow=!1;const r=new Float32Array(4e3*3);for(let s=0;s<r.length;s+=3)r[s]=t()*56-28,r[s+1]=t()*20,r[s+2]=t()*56-28;this.rain=new Sd(new pn().setAttribute("position",new dn(r,3)),new ju({color:"#d9e8ec",transparent:!0,opacity:.65,size:.046})),this.scene.add(this.rain),this.land=lv(this.scene),this.camera.add(this.hands),this.menuModels=[Zs(this.scene,30,5),Zs(this.scene,31,8,!0)],this.resize(),window.addEventListener("resize",()=>this.resize())}resize(){this.gl.setPixelRatio(Math.min(window.devicePixelRatio,1.5)*this.quality),this.gl.shadowMap.enabled=this.quality>.575,this.gl.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}screen(e,t){const i=new U(e.x,t,e.z).project(this.camera);return{x:(.5+i.x*.5)*innerWidth,y:(.5-i.y*.5)*innerHeight,seen:i.z<1&&i.z>0&&Math.abs(i.x)<1&&Math.abs(i.y)<1}}light(e,t,i){const r=i?1:sn((Math.sin(t.minutes/720*Math.PI-Math.PI/2)+.18)*1.99,0,1);this.rainOn=!i&&t.minutes>785&&t.minutes<840;const s=this.rainOn?.41:r;if(this.sun.intensity=2.224*s+.17,this.skyLight.intensity=.685+r*.968,this.skyLight.color.set("#8aa9dc").lerp(new Ye("#fff5eb"),r),this.fog.color.copy(this.night).lerp(this.day,r),this.fog.density=this.rainOn?.026:.0112+(1-r)*.008,this.sky.material.uniforms.top.value.set("#101732").lerp(new Ye("#358bcd"),s),this.clouds.position.x=Math.sin(e*.02)*9,this.land.animate(e,t.rank),this.rain.visible=this.rainOn,this.rainOn){this.rain.position.set(this.camera.position.x,0,this.camera.position.z);const o=this.rain.geometry.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,(o.getY(a)+19.61)%20);o.needsUpdate=!0}}equip(e,t){const i=e.rank+t.tool+t.slot;if(this.lastHand===i)return;this.lastHand=i,Ul(this.hands),this.hands=st(this.camera);const r=st(this.hands,.312,-.273,-.428);if(r.rotation.x=.446,r.rotation.z=.294,Le(r,Rh[e.rank],.039,-.093,.218,.088,.469,.074).rotation.x=-1.52,Le(r,e.rank>=5?"#e1ac41":"#434632",0,-.049,.055,.083,.045).rotation.x=1.57,We(r,e.rank>=9?"#292922":t.slot%2?"#e6a980":"#d89b6a",0,0,0,.074,.071,.104),t.tool==="Ёршик"||t.tool==="Золотой ёршик"){Le(r,"#734026",0,.106,0,.019,.443),Le(r,t.tool.startsWith("З")?"#ffd748":"#ba4231",0,.368,0,.069,.153),We(r,"#ede2c9",0,.456,0,.082,.069,.082);for(let o=0;o<5;o++)Le(r,"#fdf3dd",0,.328+o*.024,0,.082,.018)}else t.tool==="Валик"||t.tool==="Нож"?(z(r,"#65432e",0,.046,0,.045,.24,.046),z(r,t.tool==="Нож"?"#ddd3b1":"#609137",0,.273,0,t.tool==="Нож"?.066:.264,.209,.029)):t.tool==="Ведро"?(Le(r,"#687779",0,.101,0,.106,.23,.157),Le(r,"#869caa",0,.219,0,.144,.009)):(z(r,"#70342c",0,.09,-.08,.177,.23,.022),z(r,"#e1af55",0,.138,-.067,.067,.042,.005));const s=Wt(this.hands);s.castShadow=!1,s.receiveShadow=!1}draw(e,t,i,r,s,o,a=-1){const l=this.camera;this.menuModels.forEach(({root:d,pose:g},_)=>{d.visible=o,o&&(d.position.set(_?-.43:-1.812,0,_?5.815:6.742),d.rotation.y=_?-.655:-.154,g(e,!1,_?"":"salute"))});let c=o?46:this.fov;const f=this.inspect?uu(r,r.yaw,2.4,0):uu(r,r.yaw,-3.15,.42),h=this.photo&&!o&&a<0&&ci(r,f,i.rank,.16);if(o)l.position.set(-2.708+Math.sin(e*.173)*.092,1.215,9.42),l.lookAt(-.75,2.822,-13),l.aspect<1.6&&(l.position.z+=Math.min(.83,(1.6-l.aspect)*2.1));else if(a>=0){const d=i.soldiers[a],g=a===9?.447:1.695,_=Math.atan2(r.x-d.x,r.z-d.z),m=a===9?1.39:1.481;let p=Je(d.x+m*Math.sin(_),d.z+m*Math.cos(_));ci(d,p,i.rank,.16)||(p=r),l.position.set(p.x,g+.068,p.z),l.lookAt(d.x,g-.264,d.z),c=47}else{this.bob+=t*(r.sprint?13:9);const d=r.eye+(r.walk?Math.sin(this.bob*2)*.027:Math.sin(e*2.35)*.005);l.position.set(h?f.x:r.x,d+(h?.64:0),h?f.z:r.z),h&&this.inspect?(l.position.y=d-.39,l.lookAt(r.x,1.008,r.z)):l.rotation.set(h?Math.min(-.144,r.pitch):r.pitch,r.yaw,0,"YXZ"),h&&this.inspect?c=56:r.sprint&&(c+=4)}l.fov!==c&&(l.fov=c,l.updateProjectionMatrix()),this.light(e,i,o),this.sky.position.copy(l.position),this.hands.visible=!o&&!h&&a<0,this.hands.visible&&(this.equip(i,r),this.hands.position.set(.03*Math.sin(this.bob)*(r.walk?1:.1),-.061+(r.walk?.022*Math.cos(this.bob*2):.009*Math.sin(e*2)),0));for(const[d,g]of i.soldiers.entries()){const _=gt[d];let m=this.actors[d];(!m||m.rank!==g.rank)&&(m?.destroy(),this.actors[d]=m=_.look==="cat"?cv(this.scene):Zs(this.scene,d,g.rank,_.female,_.look)),m.root.visible=o?d!==3:tn(r,g)<58,m.root.visible&&(m.root.position.set(g.x,0,g.z),m.root.rotation.y=d===a?Math.atan2(r.x-g.x,r.z-g.z):g.yaw,m.pose(e+d,g.move,g.mode))}const u=[...s.map(d=>d.avatar),r];for(const[d,g]of this.players)u.some(_=>_.slot===d)||(g.destroy(),this.players.delete(d));for(const d of u){let g=this.players.get(d.slot);(!g||g.rank!==i.rank)&&(g?.destroy(),g=Zs(this.scene,30+d.slot,i.rank,d.slot%2===1),this.players.set(d.slot,g),g.root.position.set(d.x,0,d.z)),g.root.visible=!o&&(d!==r||h),g.root.visible&&(g.root.position.lerp(new U(d.x,Math.min(0,d.eye-1.6),d.z),d===r?1:Math.min(1,t*14)),g.root.rotation.y=d.yaw+Math.PI,g.pose(e,d.walk,"",d.sprint?1.4:1))}this.gl.render(this.scene,this.camera)}}const Tt=n=>To[n.rank-1].tasks[n.step],Nl=n=>n.jobs.find(e=>e.career),co=n=>wi[n-1]?.title||"Вольнонаёмный",fv=n=>To[n.rank-1].tasks.length*100,Fl=n=>sn((n.rank-1)*11+n.anger,0,100),Si=(n,e)=>n.jobs.find(t=>t.crew.includes(e)),Ch=(n,e)=>n.soldiers[e]?.rank>0&&n.soldiers[e].rank<n.rank,gs=n=>n.soldiers.map((e,t)=>t).filter(e=>Ch(n,e)),$i=n=>gs(n).filter(e=>!Si(n,e)),Ol=n=>wi[n.rank-1].slots-n.jobs.reduce((e,t)=>e+t.crew.length,0);function Bl(){return{version:1,rank:1,step:0,minutes:525,day:1,soldiers:gt.map((e,t)=>{const i=jt[e.site];return{...Je(i.x,i.z),rank:e.rank,job:e.job,site:e.site,home:Je(i.x,i.z),path:[],yaw:t?Math.atan2(-i.x,-i.z):0,wait:t%5+3,move:!1,mode:"idle",loyal:!1,sacked:!1,trust:0,quotes:0}}),rep:50,anger:0,discipline:60,xp:0,rub:3,issued:0,items:["Военный билет"],medals:[],jobs:[],stance:"regular",log:[],decree:0,food:90,energy:100,clean:80,cat:0,event:-1,news:"",fired:[],completed:[],serial:0}}function si(n,e){n.log.unshift(ph(n.minutes)+"   "+e),n.log.length=Math.min(25,n.log.length)}function ni(n,e){n.medals.includes(e)||(n.medals.push(e),si(n,"★ "+e))}function Ph(n,e){n.rep=sn(n.rep+[3,-3,1][e],0,100),n.discipline=sn(n.discipline+[0,3,-2][e],0,100),n.anger=sn(n.anger+[0,2,1][e],0,18),n.rep>=90&&ni(n,"Батя")}function Kn(n,e){n.items.includes(e)||n.items.push(e)}function al(n,e=0){const t=Tt(n);if(!t)return;n.completed.push(t.title),n.serial++,si(n,t.title+"   +100 ОП"),t.kind==="talk"&&(Ph(n,e),n.soldiers[Number(t.target)].trust+=e===0?2:1,t.target===1&&(Kn(n,"Ёршик"),Kn(n,"Ведро")),t.target===7&&Kn(n,"Нож"),t.target===5&&Kn(n,"Валик")),t.target==="bowl2"&&(ni(n,"Боевое крещение"),n.clean=35),t.target==="pot"&&t.kind==="order"&&ni(n,"Картофельный магнат"),t.kind==="sign"&&(n.anger+=1,n.issued++),n.rub+=n.rank,n.step++,n.xp+=100,n.step===To[n.rank-1].tasks.length&&(n.rank++,n.step=0,n.xp=0,si(n,"Повышение • "+co(n.rank)),n.rank===2&&ni(n,"Одна лычка — уже власть"),n.rank===4&&Kn(n,"Свисток"),n.rank===6&&Kn(n,"Пропуск в клуб"),n.rank===7&&Kn(n,"Ключи от кабинета"),n.rank===8&&Kn(n,"Пропуск в штаб"),n.rank===10&&(Kn(n,"Золотой ёршик"),ni(n,"Дослужился")));const i=Tt(n);if(i?.kind==="talk"){const r=n.soldiers[Number(i.target)];oi(r,r.home),r.wait=8}}function oi(n,e){n.path=Ah(n,e),n.mode="walk"}function ll(n){n.mode="idle",n.path=[],n.wait=2,n.move=!1}const uo=(n,e,t)=>{if(t===1)return Je(n.x,n.z);const i=Math.min(4,t);return Je(n.x+(e%i-(i-1)/2)*.86,n.z+Math.floor(e/i)*.95)};function Lh(n,e){const t=i=>{const r=n.soldiers[i];return r.trust+(r.loyal?20:0)+r.rank};return $i(n).sort((i,r)=>t(r)-t(i)).slice(0,e)}function dv(n){return Lh(n,gt.length).find(e=>n.soldiers[e].loyal)}function pv(n,e){n.jobs.push(e),e.crew.forEach((t,i)=>{const r=n.soldiers[t];oi(r,uo(jt[e.site],i,e.crew.length)),r.wait=0}),n.issued++,si(n,"Отдан приказ • "+e.name)}function mv(n,e,t){const i=n.soldiers[e],r=n.soldiers[t],s=i.job;i.rank=1,i.job="Вне штата",i.sacked=!0,i.loyal=!1,i.site="bench",i.home=Je(10+n.fired.length%4*1.3,15+Math.floor(n.fired.length/4)),oi(i,i.home),r.job=e===6?"Личный адъютант":s,r.rank=Math.min(n.rank-1,gt[e].rank),r.site=gt[e].site,r.home=Je(jt[r.site].x,jt[r.site].z),r.loyal=!0,r.trust+=4,r.sacked=!1,oi(r,r.home),n.fired.push(e),si(n,gt[e].name+" снят с поста • назначение: "+gt[t].name)}const Tr=n=>$i(n).filter(e=>!n.soldiers[e].loyal&&!n.soldiers[e].sacked);function Dh(n,e,t=0){const i=Tt(n);if("seq"in e&&e.seq!==n.serial)return!1;switch(e.type){case"advance":return!i||i.kind==="order"||i.kind==="replace"||e.style!==void 0&&![0,1,2].includes(e.style)?!1:(al(n,e.style),!0);case"bond":{const r=n.soldiers[e.id];return!r||r.quotes!==e.n||![0,1,2].includes(e.style)?!1:(r.quotes++,r.trust=sn(r.trust+(e.style===1?-1:1),-10,30),e.id===9?(n.cat++,n.cat===3&&ni(n,"Служу коту")):Ph(n,e.style),r.trust===4&&(ni(n,"Свои люди"),n.rub+=5),!0)}case"order":{if(!Array.isArray(e.crew)||!e.crew.length||e.crew.length>Ol(n)||e.crew.length!==new Set(e.crew).size||!e.crew.every(h=>$i(n).includes(h)))return!1;const r=e.decree===void 0?void 0:ms[e.decree];if(!r&&(i?.kind!=="order"||Nl(n)||e.crew.length!==i.count))return!1;const[s,o,a]=r||[String(i.target),i.title,i.done],l=e.crew.filter(h=>n.soldiers[h].loyal||n.soldiers[h].trust>=3).length,c=e.crew.length*2;if(n.stance==="bonus"&&n.rub<c)return!1;n.stance==="bonus"&&(n.rub-=c,n.rep=Math.min(100,n.rep+5),e.crew.forEach(h=>n.soldiers[h].trust++)),n.stance==="harsh"&&(n.anger++,n.rep=Math.max(0,n.rep-4),n.discipline=Math.min(100,n.discipline+3));const f=Math.max(2,(r?7:4)+n.rank*.35-l*.72+(n.rep<25?3:0)-(r?e.crew.length*.6:0)-(n.stance==="harsh"?2.5:n.stance==="bonus"?1.5:0));return pv(n,{name:o,site:s,text:a,crew:[...e.crew],elapsed:0,duration:f,phase:"march",career:!r,issuer:t}),!0}case"replace":return i?.kind!=="replace"||!Tr(n).includes(e.id)||Si(n,Number(i.target))?!1:(mv(n,Number(i.target),e.id),al(n),!0);case"unit":{if(!$i(n).includes(e.id)||!["follow","post","salute","free","assemble"].includes(e.command))return!1;const r=n.soldiers[e.id];if(ll(r),e.command==="assemble"){if(!e.point||!Number.isFinite(e.point.x)||!Number.isFinite(e.point.z))return!1;oi(r,Je(sn(e.point.x,-47,47),sn(e.point.z,-39,37))),r.mode="post"}else e.command!=="free"&&(r.mode=e.command);return r.wait=e.command==="follow"?0:5,!0}case"rest":{if(e.site==="pot"||e.site==="rest"&&n.rank>=6){if(n.rub<1)return!1;n.food=100,n.energy=sn(n.energy+12,0,100),n.rub--}else if(e.site==="bunk")n.energy=100,n.minutes+=120;else if(e.site==="bath"||e.site==="sink")n.clean=100;else if(e.site==="doc")n.energy=100;else return!1;return si(n,"Привал • "+jt[e.site].name),!0}case"stance":return n.rank<3||!["regular","bonus","harsh"].includes(e.value)?!1:(n.stance=e.value,!0);case"swap":{if(n.rank!==10||!$i(n).includes(e.id)||!Tr(n).includes(e.replace)||!n.soldiers[e.id].loyal)return!1;const r=n.soldiers[e.id],s=n.soldiers[e.replace];return s.job=r.job,s.rank=r.rank,s.site=r.site,s.home={...r.home},s.loyal=!0,s.trust+=3,oi(s,s.home),r.rank=1,r.job="В резерве",r.loyal=!1,r.trust-=3,r.site="yard",r.home=Je(3,3),oi(r,r.home),si(n,"Кадровый резерв • "+gt[e.id].name+" → "+gt[e.replace].name),!0}case"cancel":{const r=n.jobs[e.index];return r?(r.crew.forEach(s=>ll(n.soldiers[s])),n.jobs.splice(e.index,1),si(n,"Отмена • "+r.name),!0):!1}}return!1}const hu=["Внимание! Проводится проверка громкоговорителя. Кто не слышит, поднимите руку.","Товарищи, найден правый сапог. Хозяину подойти к штабу на левой ноге.","Кабачков! Выйди из медпункта. У тебя уже вырезали аппендицит. Во вторник. Дважды.","На плацу забыли здравый смысл. Владелец, блядь, отзовись, он тут третий год лежит.","Срочное объявление. Срочность закончилась, пока искали микрофон. Разойдись.","Вчера в столовой видели мясо. Свидетелям явиться в санчасть для коллективного освидетельствования.","Приказ о запрете слухов отменяется. По слухам.","Пропал кот. Особые приметы — на кличку не отзывается, на командование плюёт. Очень похож на прапорщика.","Кто подписал у дежурного мою фотографию «До приёма таблеток»? Зайдите, суки. Покажу после.","Внимание. Прапорщик просит вернуть пропавший инвентарь. Себе. Домой. Адрес у водителя.","В связи с нехваткой времени свободное время переносится на время вашего следующего свободного времени.","Согласно новому приказу, смех без причины приравнивается к сокрытию причины."];function gv(n,e){for(const t of e.crew)ll(n.soldiers[t]),n.soldiers[t].trust++;n.jobs.splice(n.jobs.indexOf(e),1),e.site==="bowl2"&&e.crew.includes(0)&&ni(n,"Карма"),e.career?al(n):(n.rub+=3,n.decree++,n.decree===5&&ni(n,"Издатель указов")),si(n,e.text)}function Uh(n){return n<360||n>=1320?"Отбой":n<420?"Подъём":n<480?"Зарядка":n<540?"Завтрак":n<600?"Построение":n<780?"Занятия":n<840?"Обед":n<1020?"Наряд":n<1140?"Отдых":n<1200?"Ужин":"Поверка"}function _v(n,e,t){if(t===9)return jt[["tree","food","bench","post"][Math.floor(n.minutes/40)%4]];if(!e.rank||n.rank===1&&t===0||e.loyal||t===6&&!e.sacked)return e.home;const i=Uh(n.minutes);return["Завтрак","Обед","Ужин"].includes(i)?uo(jt.food,t%12,12):["Зарядка","Поверка","Построение"].includes(i)?uo(jt.yard,t,19):i==="Отбой"?Je(-25+(t%5-2)*1.5,-13+Math.floor(t/5)*.8):e.home}function vv(n,e,t,i=-1){n.minutes+=e*1.12,n.minutes>=1440&&(n.day++,n.minutes-=1440),n.food=Math.max(0,n.food-e*.077),n.energy=Math.max(0,n.energy-e*.06),n.clean=Math.max(0,n.clean-e*.045);const r=Math.floor((n.minutes+1440*n.day)/82);r!==n.event&&(n.event=r,n.news=hu[r%hu.length]);const s=Tt(n)?.kind==="talk"?Tt(n).target:-1;for(const[o,a]of n.soldiers.entries()){const l=Si(n,o);if(a.move=!1,o===i&&!l){a.yaw=Math.atan2(t.x-a.x,t.z-a.z);continue}if(a.wait-=e,!l&&a.mode==="follow"&&a.wait<0){const f=Je(t.x+(o%3-1)*1.25,t.z+1.5);a.path=tn(f,a)>1.1?Ah(a,f):[],a.wait=.7}if(a.path.length){const f=a.path[0],h=tn(a,f),u=l?4.3+a.rank*.1+(a.loyal?1:0)+n.discipline*.009+Fl(n)*.005:a.mode==="follow"?5:o===s?3.5:1.55,d=Math.min(1,e*u/(h||1));h>.03&&(a.yaw=Math.atan2(f.x-a.x,f.z-a.z)),a.x+=(f.x-a.x)*d,a.z+=(f.z-a.z)*d,a.move=!0,(d>=1||h<.01)&&a.path.shift();continue}if(l){a.mode=l.phase==="work"?"work":"salute";continue}if(a.mode==="post"||a.mode==="follow"||a.mode==="salute"&&a.wait>0)continue;if((a.mode==="walk"||a.mode==="salute")&&(a.mode="idle",a.wait=2+o%4),tn(a,t)<3.8){a.yaw=Math.atan2(t.x-a.x,t.z-a.z);continue}const c=o===s?a.home:_v(n,a,o);if(tn(a,c)>2.5)oi(a,c),a.wait=4;else if(a.wait<=0&&o!==s){a.wait=4+o%5;const f=n.minutes*.12+o*2.7;oi(a,Je(c.x+1.3*Math.cos(f),c.z+Math.sin(f)))}}for(const o of[...n.jobs])o.elapsed+=e,o.phase==="march"?o.crew.every(a=>!n.soldiers[a].path.length)&&(o.phase="work",o.elapsed=0):o.elapsed>=o.duration&&gv(n,o)}const xv="modulepreload",Mv=function(n,e){return new URL(n,e).href},fu={},Sv=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){let c=function(f){return Promise.all(f.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");r=c(t.map(f=>{if(f=Mv(f,i),f in fu)return;fu[f]=!0;const h=f.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(i)for(let g=o.length-1;g>=0;g--){const _=o[g];if(_.href===f&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${u}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":xv,h||(d.as="script"),d.crossOrigin="",d.href=f,l&&d.setAttribute("nonce",l),document.head.appendChild(d),h)return new Promise((g,_)=>{d.addEventListener("load",g),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return e().catch(s)})};function fa(){const n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";return Array.from(crypto.getRandomValues(new Uint8Array(7)),e=>n[e%n.length]).join("")}function du(n,e){return!!n&&Number.isInteger(e)&&e>=0&&e<4&&n.slot===e&&[n.x,n.z,n.eye,n.yaw,n.pitch].every(Number.isFinite)&&Math.abs(n.x)<=49&&Math.abs(n.z)<=41&&n.eye>=1&&n.eye<=3.5&&typeof n.tool=="string"&&n.tool.length<60&&typeof n.walk=="boolean"&&typeof n.sprint=="boolean"}function Yi(n){return uv[n]||"Боец"}class yv{slot=-1;code;host;type;io;stopped=!1;timer=0;ws;peer;wires=new Map;constructor(e,t,i){this.host=!t,this.code=t||fa(),this.type=e,this.io=i,this.timer=window.setTimeout(()=>this.fail("Нет ответа. Проверь код и сеть. Для одной сети доступен режим LAN."),24e3),e==="lan"?this.local():this.online().catch(()=>this.fail("Не удалось запустить прямое подключение."))}get link(){return location.href.split("#")[0]+"#"+this.type+"="+this.code}ready(e){this.stopped||(clearTimeout(this.timer),this.slot=e,this.io.ready(e))}fail(e){this.stopped||(this.close(),this.io.end(e))}local(){const e=new URL("/room",location.href);e.protocol=e.protocol==="https:"?"wss:":"ws:";const t=this.ws=new WebSocket(e);t.onopen=()=>t.send(JSON.stringify({code:this.code,host:this.host})),t.onmessage=i=>{if(this.stopped)return;const r=JSON.parse(i.data);r.slot!==void 0?this.ready(r.slot):r.join?this.io.join(r.join):r.left?this.io.left(r.left):this.io.data(r.from,r.data)},t.onclose=i=>this.fail({4001:"Код уже занят.",4002:"Комната не найдена.",4004:"Комната заполнена.",4005:"Ведущий вышел из игры."}[i.code]||"Нет подключения к серверу LAN. Запусти игру через сервер или выбери интернет.")}async online(){const{Peer:e}=await Sv(async()=>{const{Peer:r}=await import("./bundler-DFDDU4u8.js");return{Peer:r}},[],import.meta.url);if(this.stopped)return;const t="army404-v1-",i=this.peer=new e(this.host?t+this.code:t+fa()+"-"+fa(),{debug:0});i.on("open",()=>{this.stopped||this.slot!==-1||(this.host?this.ready(0):this.attach(i.connect(t+this.code,{reliable:!0}),0))}),i.on("connection",r=>{if(!this.host||this.stopped||this.wires.size>=3){r.on("open",()=>{r.send({full:!0}),setTimeout(()=>r.close(),350)});return}let s=1;for(;this.wires.has(s);)s++;this.attach(r,s)}),i.on("error",r=>{this.slot!==-1&&this.host&&r.type!=="server-error"||this.fail(r.type==="peer-unavailable"?"Комната не найдена. Проверь код.":"Нет связи с PeerJS. Попробуй LAN или другую сеть.")}),i.on("disconnected",()=>{this.stopped||i.destroyed||window.setTimeout(()=>{!this.stopped&&i.disconnected&&!i.destroyed&&i.reconnect()},1500)})}attach(e,t){this.wires.set(t,e);let i=Date.now();const r=window.setInterval(()=>{if(e.open){if(Date.now()-i>18e3){o(),e.close();return}e.dataChannel.bufferedAmount<64e3&&e.send({pulse:!0})}},2500),s=setTimeout(()=>{e.open||(e.close(),o())},2e4),o=()=>{clearInterval(r),clearTimeout(s),!(this.stopped||this.wires.get(t)!==e)&&(this.wires.delete(t),t?this.io.left(t):this.fail("Связь с ведущим прервалась."))};e.on("open",()=>{clearTimeout(s),i=Date.now(),e.dataChannel.addEventListener("close",o),t&&(e.send({slot:t}),this.io.join(t))}),e.on("data",a=>{if(!(this.stopped||this.wires.get(t)!==e||!a||typeof a!="object")&&(i=Date.now(),!("pulse"in a))){if(!t&&"full"in a){this.fail("Комната заполнена.");return}!t&&this.slot<0&&"slot"in a&&[1,2,3].includes(Number(a.slot))?this.ready(Number(a.slot)):this.io.data(t,a)}}),e.on("error",o),e.on("close",o)}send(e,t=0){if(this.stopped||this.slot<0)return;const i=e.kind==="move"||e.kind==="sync"&&!e.state;this.ws?.readyState===WebSocket.OPEN&&(!i||this.ws.bufferedAmount<64e3)&&this.ws.send(JSON.stringify({to:t,data:e}));for(const[r,s]of this.wires)s.open&&(!t||r===t)&&(!i||s.dataChannel.bufferedAmount<64e3)&&s.send(e)}close(){this.stopped=!0,clearTimeout(this.timer),this.ws?.close(),this.peer?.destroy(),this.wires.clear()}}const Ev={play:"M6 4L20 12 6 20Z",team:"M4 20v-3q0-4 5-4t5 4v3M9 10a3.5 3.5 0 1 1 .01 0M16 4q6 3 0 6M16 13q5 0 5 5v2",options:"M4 6h6m4 0h6M4 18h3m4 0h9M4 12h10m4 0h2M10 4h4v4h-4zM7 16h4v4H7zM14 10h4v4h-4z",arrow:"M4 12h15m-6-6 6 6-6 6",back:"M21 12H5m7-7-7 7 7 7",paper:"M5 4h14v18H5zM9 2h6v4H9zM8 11h8m-8 4h6",next:"M4 4v6h6M4 10a8 8 0 1 1 1 7",time:"M12 3a9 9 0 1 1-.01 0M12 7v5l4 2",mark:"M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13zM12 12a3 3 0 1 0-.01 0",sound:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",full:"M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6",close:"M6 6l12 12M18 6 6 18",chat:"M3 4h18v13H9l-6 4zM7 10h10",check:"M4 12l5 5L20 6",bag:"M4 7h16v14H4zM9 7V3h6v4M4 13h16M9 11v4m6-4v4"},ns=n=>'<svg viewBox="0 0 24 24" fill="'+(n==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+Ev[n]+'"/></svg>',fn=n=>n.replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),qe=(n,e,t="",i="")=>`<button data-a="${n}" class="${i}">${t?ns(t):""}<span>${e}</span></button>`,zn=n=>"<kbd>"+n+"</kbd>";function bv(n,e){return`<div class="titlePage">
  <div class="rails"></div>
  <div class="mast">
   <div class="unit"><i></i>★ &nbsp; ВОИНСКАЯ ЧАСТЬ &nbsp; № 404<i></i></div>
   <h1>СЛУЖУ<span>ОТЕЧЕСТВУ!</span></h1>
   <div class="dash"><i></i><b>★</b><i></i></div>
   <nav>
    ${n?qe("continue","Продолжить","play","prime"):""}
    ${qe("new",n?"Новая служба":"Начать службу",n?"next":"play",n?"":"prime")}
    ${qe("coop","Совместная служба","team")}
    ${qe("options","Настройки","options")}
   </nav>
  </div>
  <div class="corners">${qe("sound","",e?"sound":"mute")}${qe("full","","full")}</div>
  <div class="edition">В/Ч 404 &nbsp; • &nbsp; ИЗДАНИЕ 01</div>
  <div class="rating">18+</div>
 </div>`}function zl(n,e=!1){const t=n<7?n===1?"":n===6?'<i class="long"></i>':"<i></i>".repeat(n===5?1:n-1):"★".repeat(n===7?2:n-6);return`<div class="board r${n} ${e?"big":""} ${n>=7?"officer":""}"><div>${t}</div><b>СА</b></div>`}function Ih(n){const e=wi[n-1];return`<div class="rankCard">${zl(n,!0)}<div><div class="eyebrow">Звание ${n} / 10</div><h2>${e.title}</h2><b>${e.temper}</b></div></div>
 <div class="perk">${e.perk}</div>
 <div class="ledger"><div><b>Форма</b> ${e.gear}</div><div><b>Место</b> ${e.room}</div><div><b>В наряде</b> До ${e.slots} чел.</div></div>`}function kl(n){const e=Tt(n);if(e){if(e.kind==="talk")return n.soldiers[Number(e.target)];if(!(e.kind==="replace"||e.kind==="sign"))return jt[e.target]}}function Hl(n,e,t,i,r=!1){const s=n.getContext("2d"),o=n.width,a=n.height,l=r?o/110:o/53;s.save(),s.fillStyle=r?"#ddd5ac":"#23291f",s.fillRect(0,0,o,a),s.translate(o/2,a/2),s.scale(l,l),r||(s.rotate(t.yaw),s.translate(-t.x,-t.z)),s.fillStyle=r?"#c3ba94":"#545341",s.fillRect(-6,-40,12,78),s.fillRect(-19,-24,38,31),s.strokeStyle=r?"#5e583b35":"#c6c19720",s.lineWidth=.11;for(let u=-50;u<=50;u+=5)s.beginPath(),s.moveTo(u,-50),s.lineTo(u,50),s.moveTo(-50,u),s.lineTo(50,u),s.stroke();s.strokeStyle=r?"#777258":"#bebe99",s.lineWidth=.43,s.strokeRect(-48,-40,96,78);function c(u,d,g,_,m,p=22){s.font="700 "+_+"px Oswald",s.fillStyle=m,s.textAlign="center",s.textBaseline="middle",s.fillText(u,d,g,p)}for(const u of Ai)s.save(),s.translate(u[2],u[3]),s.rotate(-u[6]*Math.PI/2),s.fillStyle=r?e.rank<u[7]?"#864b36":"#45533b":"#9d9876",s.fillRect(-u[4]/2,-u[5]/2,u[4],u[5]),s.fillStyle=r?"#eee6bd":"#e8e2c3",s.fillRect(-1.5,u[5]/2-.621,3,1.05),s.restore(),r&&c(u[1],u[2],u[3]+1.85,1.97,"#fff2cb",u[6]%2?u[5]-.5:u[4]-1);if(r){for(const u of j_)c(jt[u].name.toUpperCase(),jt[u].x+(u==="statue"?-4.1:0),jt[u].z,1.68,"#373823",13);c("С",51,-37,2.4,"#842516")}function f(u,d,g){s.fillStyle=g,s.beginPath(),s.arc(u.x,u.z,d,0,Math.PI*2),s.fill()}for(const u of e.soldiers)f(u,r?.555:.5,u.loyal?"#db702e":r?"#3c3929":"#fbf2de");for(const u of i)f(u.avatar,1.12,"#57d6ec");const h=kl(e);if(h){const u=tn(h,t),d=r?1:Math.min(1,23/u),g=t.x+(h.x-t.x)*d,_=t.z+(h.z-t.z)*d;s.save(),s.translate(g,_),s.rotate(Math.PI*.25),s.fillStyle=r?"#aa251b":"#f6c355",s.fillRect(-1.5,-1.5,3,3),s.restore(),r&&c("ЦЕЛЬ",g,_-3.1,2.02,"#a92117")}s.save(),s.translate(t.x,t.z),s.rotate(-t.yaw),s.fillStyle=r?"#07557c":"#fffad1",s.strokeStyle=r?"#fffad1":"#161813",s.lineWidth=.34,s.beginPath(),s.moveTo(0,-2.46),s.lineTo(1.63,1.51),s.lineTo(0,.82),s.lineTo(-1.63,1.51),s.closePath(),s.fill(),s.stroke(),s.restore(),s.restore()}function Jt(n,e,t=!1,i="В/Ч 404   //   Для служебного пользования"){return`<div class="shade"><section class="sheet ${t?"wide":""}">
  <header><div><div class="eyebrow">${i}</div><h2>${n}</h2></div>
  <button class="exit" data-a="close" aria-label="Закрыть">${ns("close")}</button></header>
  <article>${e}</article></section></div>`}function Tv(n){return Jt("Приказ № "+String(n.rank*43).padStart(3,"0"),`<div class="promote"><div class="stamp">УТВЕРЖДЕНО</div>
  ${Ih(n.rank)}
  <div class="unlock">★ &nbsp; ${n.rank===10?"ВЫ ПРИНЯЛИ КОМАНДОВАНИЕ ЧАСТЬЮ":"ПРИСВОЕНО ОЧЕРЕДНОЕ ЗВАНИЕ"}</div>
  ${qe("close","Так точно!","check","cta")}</div>`,!1,"НАРОДНЫЙ КОМИССАРИАТ   /   ОТДЕЛ КАДРОВ")}const _r=(n,e)=>`<div class="meter"><b>${n}</b><progress value="${e}" max="100"></progress>${Math.round(e)}%</div>`;function Nh(n,e){const t=n.soldiers.map((i,r)=>i.loyal?gt[r].name:"").filter(Boolean);return Jt("Личное дело",`
  <div class="split"><div>${Ih(e)}
  <div class="pips">${wi.map((i,r)=>`<button title="${i.title}" class="${r+1===e?"selected":r+1<=n.rank?"earned":""}" data-a="rank-${r+1}">${r+1}</button>`).join("")}</div>
  <p class="fine">Выбери звание, чтобы посмотреть форму и права.</p></div>
  <div><h3>Характеристика</h3>${_r("Злоба",Fl(n))}${_r("Уважение",n.rep)}${_r("Дисциплина",n.discipline)}${_r("Сытость",n.food)}${_r("Бодрость",n.energy)}${_r("Чистота",n.clean)}
  <p>Приказов отдано <b>${n.issued}</b> • Снято с постов <b>${n.fired.length}</b></p>
  <p>Люди на местах — ${t.join(", ")||"ещё нет"}</p><h3>Награды</h3>
  ${n.medals.map(i=>'<span class="tag">★ '+fn(i)+"</span>").join("")||"Пока пусто."}</div></div>
 `,!0)}function Fh(n){return n.jobs.map((e,t)=>`<div class="job"><div><b>${fn(e.name)}</b> • ${e.crew.length} чел.
  <div class="fine" data-job="${t}">${Vl(n,t)}</div></div>
  ${qe("cancel-"+t,"Отозвать","","quiet")}</div>`).join("")}function Vl(n,e){const t=n.jobs[e];return t?t.phase==="march"?"В пути • На месте "+t.crew.filter(i=>!n.soldiers[i].path.length).length+" / "+t.crew.length:"Выполняют • "+Math.ceil(t.duration-t.elapsed)+" с":"Исполнено"}function Av(n){const e=To[n.rank-1];return Jt("Журнал службы",`<div class="split"><div><h3>${e.name}</h3>
 ${e.tasks.map((t,i)=>`<div class="objective ${n.step===i?"today":""}">${i<n.step?"✓":i===n.step?"◆":"○"} &nbsp; ${i>n.step?"Далее по приказу":t.title}${i===n.step?"<p>"+t.detail+"</p>":""}</div>`).join("")}
 ${n.rank===10?"<p>Часть под твоим началом. Открывай Q, чтобы отдавать приказы.</p>":""}
 <div class="actions">${qe("map","Карта","mark")}${n.rank>1?qe("orders","Приказы","paper"):""}</div>${Fh(n)}</div>
 <div><h3>Сводка</h3>${n.log.map(t=>'<p class="entry">'+fn(t)+"</p>").join("")||"Здесь появятся записи по мере службы."}</div></div>`,!0)}function wv(n,e,t,i,r){const s=Tt(n),o=Nl(n),a=e==="career",l=a&&s?.kind==="replace",c=l?Tr(n):$i(n),f=Ol(n),h=dv(n),u=l?1:a?s?.count||0:1;let d="";if(e==="unit"){const _=r,m=n.soldiers[_];m&&(d=`<div class="focus">${zl(m.rank)}<div><h3>${co(m.rank)} ${gt[_].name}</h3>${m.job} • Доверие ${m.trust}</div></div>
   <div class="actions">${Si(n,_)?"В наряде. Сначала отзови приказ.":[["follow","За мной"],["post","Стой здесь"],["assemble","Ко мне"],["salute","Смирно"],["free","Вольно"]].map(([p,A])=>qe("cmd-"+p,A)).join("")}</div>
   <div class="actions">${qe("form","Построить свободных","team","quiet")}${qe("dismiss","Разойтись","","quiet")}</div>
   ${n.rank===10&&m.loyal&&!Si(n,_)&&Tr(n).length?`<h3>Заменить на посту</h3><select id="successor">${Tr(n).map(p=>'<option value="'+p+'">'+gt[p].name+"</option>").join("")}</select><div class="actions">${qe("swap","Сменить назначенца")}</div>`:""}`)}else if(a&&o)d="<h3>Приказ передан</h3><p>Бойцы доложат, когда закончат. Можно закрыть меню или наблюдать за ними на карте.</p>"+qe("map","Карта","mark");else if(a&&s?.kind==="sign")d="<h3>"+s.title+"</h3><p>"+s.detail+"</p>"+qe("sign","Подписать приказ","paper","cta");else if(a&&s?.kind!=="order"&&!l)d="<h3>"+(s?.title||"Свободная служба")+"</h3><p>"+(s?.detail||"Приказы теперь издаёшь ты.")+"</p>"+qe("map","Карта","mark");else{const _=ms[i];d=a?`<h3>${s.title}</h3><p>${s.detail}</p>`:`<h3>Собственный указ</h3><select id="decree">${ms.map((A,E)=>`<option value="${E}" ${i===E?"selected":""}>${A[1]}</option>`).join("")}</select><p>Объект — ${jt[_[0]].name}. Выдели от одного до ${f} бойцов.</p>`,d+=l?`<div class="perk">Снять с поста • ${gt[Number(s.target)].name}<br>Назначить • ${t.length?gt[t[0]].name:"выбери слева"}</div>`:`<div class="perk">Назначено <strong>${t.length} / ${a?u:f}</strong><p>${t.map(A=>gt[A].name).join(", ")||"Выбери бойцов в списке."}</p></div>`;const m=n.stance==="bonus"&&n.rub<t.length*2;!l&&n.rank>=3&&(d+='<div class="fine">Стиль управления • '+n.rub+' ₽</div><select id="stance">'+[["regular","По уставу"],["bonus","Премия • −2 ₽ за бойца, +5 уважения"],["harsh","Пригрозить • быстрее, −4 уважения"]].map(([A,E])=>'<option value="'+A+'" '+(A===n.stance?"selected":"")+">"+E+"</option>").join("")+"</select>",m&&(d+="<p>На премии не хватает. Выбери другой стиль.</p>"));const p=!l&&m||t.length<u||!l&&t.length>f||a&&t.length!==u||t.some(A=>!c.includes(A))||l&&!!Si(n,Number(s.target));(c.length<u||!l&&f<u)&&(d+="<p>Не хватает свободных людей. Дождись доклада или отзови другой приказ.</p>"),d+='<div class="actions">'+qe("auto","Подобрать","","quiet")+qe("send",l?"Назначить":"Отдать приказ","check","cta").replace("<button","<button "+(p?"disabled":""))+"</div>",!l&&n.rank>=7&&h!==void 0&&f>=u&&!(n.stance==="bonus"&&n.rub<u*2)&&(d+=qe("delegate","Поручить подбор и исполнение • "+gt[h].name,"team"))}const g=gs(n);return Jt("Командование",`
 <div class="tabs">${[["career","По службе"],["side","Указы"],["unit","Бойцы"]].map(([_,m])=>qe("tab-"+_,m,"",e===_?"selected":"quiet")).join("")}</div>
 <div class="split dispatch"><div class="roster"><h3>В подчинении • ${g.length}</h3>
 ${g.map(_=>{const m=n.soldiers[_],p=Si(n,_);return`<button data-a="pick-${_}" class="soldier ${(e==="unit"?r===_:t.includes(_))?"picked":""}" ${e!=="unit"&&!c.includes(_)?"disabled":""}>
 <b>${m.loyal?"★ ":""}${gt[_].name}</b><small>${p?"В наряде":m.mode==="follow"?"Идёт за тобой":co(m.rank)}</small></button>`}).join("")}</div>
 <div>${d}<div class="fine">Доступно мест в наряде • ${f} из ${wi[n.rank-1].slots}</div>
 ${Fh(n)}</div></div>`,!0)}const Rt=n=>document.getElementById(n),Gl=Rt("hud"),ys=Rt("screen"),pu={bunk:"Поспать 2 часа",bath:"Помыться",sink:"Умыться",pot:"Обед • 1 ₽",doc:"Осмотр",rest:"Буфет • 1 ₽",desk:"Рабочий стол",chair:"Стол командира"};function Wl(n,e){const t=Tt(n),i=kl(n);if(t&&i&&t.kind!=="order"&&tn(e,i)<2.57&&ci(e,i,n.rank))return t.kind==="talk"?{id:"talk",npc:Number(t.target),name:gt[Number(t.target)].name+" • Обратиться"}:{id:"manual",name:t.title};let r=2.38,s;const o=a=>{const l=tn(a,e),c=((e.x-a.x)*Math.sin(e.yaw)+(e.z-a.z)*Math.cos(e.yaw))/(l||1);if(l<r&&(c>.22||l<1)&&ci(a,e,n.rank))return r=l,!0};for(const[a,l]of n.soldiers.entries())o(l)&&(s={id:"talk",npc:a,name:gt[a].name+(a===9?" • Погладить":" • Говорить")});for(const a in pu)o(jt[a])&&(s={id:a,name:pu[a]});for(const a of Ai)if(n.rank<a[7]&&tn(e,Rl(a,.73))<1.6)return{id:"lock",name:a[1]+" • допуск с "+a[7]+" звания"};return s}function Rv(n,e){const t=kl(n);if(t){for(const i of Ai){const r=Je(i[2],i[3]),s=i[6]%2?i[5]:i[4],o=i[6]%2?i[4]:i[5],a=l=>Math.abs(l.x-r.x)<s/2+.24&&Math.abs(l.z-r.z)<o/2+.24;if(a(e)!==a(t)&&!ci(e,t,n.rank,.16))return Rl(i,.24)}return t}}function Xl(){Gl.innerHTML=`<div id="mission" class="tile"></div><div id="time" class="tile"></div>
 <div id="compass"><canvas width="270" height="270" id="mini"></canvas></div>
 <div id="rank" class="tile"></div><div id="tool" class="tile"></div>
 <div id="way"></div><div id="prompt"></div><div id="sight"></div>
 <div id="tags"></div><div id="radio" class="tile"></div>
 <div class="keybar">${zn("Q")} Приказы &nbsp; ${zn("M")} Карта &nbsp; ${zn("J")} Журнал &nbsp; ${zn("TAB")} Вещи &nbsp; ${zn("R")} Дело &nbsp; ${zn("C")} Вид</div>`}function _i(n,e){const t=Rt(n);t.dataset.text!==e&&(t.dataset.text=e,t.innerHTML=e)}function Oh(n,e,t,i,r){const s=Tt(n),o=Nl(n),a=Rv(n,e),l=Wl(n,e),c=o?Vl(n,n.jobs.indexOf(o)):s&&["sign","order","replace"].includes(s.kind)?"Q   /   Открыть командование":s?.detail||"Q   /   Издать указ";_i("mission",`<div class="eyebrow">${ns("paper")} ${o?"Идёт выполнение":"Текущее задание"}</div><h3>${s?.title||"Свободная служба"}</h3><div>${c}</div>`),_i("time",`${ns("time")} <b>${ph(n.minutes)}</b> <span>День ${n.day} • ${Uh(n.minutes)}</span>`),_i("rank",`${zl(n.rank)}<div><div class="eyebrow">${r?"Общее звание":"Звание"} ${n.rank} / 10</div>
 <h3>${wi[n.rank-1].title}</h3><div class="xp"><i style="width:${n.rank===10?100:n.xp/fv(n)*100}%"></i></div></div>`),_i("tool",`${ns("bag")} ${fn(e.tool||"Военный билет")}`),_i("prompt",l?(l.id==="lock"?"★":zn("E"))+" "+fn(l.name):"");const f=Rt("way");if(f.hidden=!a||!!l&&tn(e,a)<2.4,a&&!f.hidden){const d=i.screen(a,2.4),g=Math.atan2(e.x-a.x,e.z-a.z)-e.yaw,_=Math.sin(g)<0?1:-1,m=d.seen?sn(d.x,37,innerWidth-37):innerWidth/2+_*(innerWidth/2-56),p=d.seen?sn(d.y,145,innerHeight-157):innerHeight*.48;f.style.transform="translate("+m+"px,"+p+"px) translate(-50%,-100%)",_i("way",(d.seen?"":_===1?"→ ":"← ")+Math.ceil(tn(e,a))+" м")}let h="";function u(d,g){const _=i.screen(d,2.26);_.seen&&(h+='<div style="left:'+_.x+"px;top:"+_.y+'px">'+fn(g)+"</div>")}for(const[d,g]of n.soldiers.entries())tn(e,g)<6&&ci(e,g,n.rank)&&(!a||tn(a,g)>.2||tn(e,g)<2.4)&&u(g,(g.loyal?"★ ":"")+gt[d].name);for(const d of t)ci(e,d.avatar,n.rank)&&u(d.avatar,d.name);_i("tags",h),_i("radio",r?zn("T")+" Чат • "+(t.length+1)+" / 4":""),Hl(Rt("mini"),n,e,t)}function ft(n,e=4100){const t=document.createElement("div");t.textContent=n,Rt("notices").append(t),Rt("notices").childElementCount>3&&Rt("notices").firstElementChild?.remove(),setTimeout(()=>t.remove(),e)}const mu={0:["Так. Ещё один подарок от военкомата. Фамилия, цель визита, на кой хрен нам такое счастье?",["Прибываю для прохождения службы!","А здесь можно сдать обратный билет?","Здравствуйте. У вас тут на воротах «404». Я заблудился?"],["О, целое предложение! Будешь переводить с сержантского на русский.","Можно. Сдай в третью кабинку, там как раз бумага кончилась.","Всё верно. Часть не найдена. Домой, увы, тоже."]],1:["Так, ёршик один. За ним очередь с четверга. У тебя справка о том, что ты не ёршик?",["Сержант лично прислал.","Давайте вы мне ёршик, я вам алиби.","Я, блядь, похож на ёршик?"],["Ну раз лично, положена полная экипировка.","По рукам. В субботу с восьми до пяти мы с тобой ловили карасей. На всякий случай я поймал семь.","Если пилотку снять, то чисто вылитый."]],4:["Ну что, боец? Унитаз капитулировал или вы теперь там вдвоём оборону держите?",["Так точно. Объект чист.","Оно просило адвоката.","Я там, кажется, нашёл предыдущего дневального."],["Сейчас буду проверять. Белой перчаткой. Твоей.","Молчать, это уже подсудность флота.","Значит, он две недели пиздел, что в увольнении."]],5:["Золотце, у тебя есть опыт работы с корнеплодами?",["Конечно, умею чистить.","Смотря кто из нас сегодня начальник.","Ну я вот с Пупкиным вчера общался."],["Наконец-то сюда прислали специалиста.","Картошка старше тебя по сроку службы.","Его не трогай. Он у меня в ведомости как репа."]],8:["Ходят слухи, ты уже пользуешься служебным положением. А ведь я только собирался научить.",["Я просто обеспечиваю процесс.","Завтра я тут вообще всех построю.","А сколько лычек нужно, чтоб спать до обеда?"],["Так и запишем. Опасно толковый кадр.","С характером! Минуточку, приказ о повышении…","Если спать стоя, то нисколько. Держи бумагу."]],9:["У меня приказ «обеспечить изумрудно-зелёное состояние личного состава и территории». Где, сука, запятую ставить?",["Начнём с газона.","Крась всех. Себя дважды.","Выдай солдатам вчерашний борщ, они сами позеленеют."],["План с минимальным числом пострадавших.","Тебя скоро повысят, я чувствую эту ебанцу.","Какое в тебе, однако, растёт чудовище."]]},Cv=[["Да, товарищ начальник.","Хорош глядеть. Делать что будем?","А вы здесь все по собственному желанию?"],["Ладно. Договоримся.","У меня лычка. Отвечай с выражением!","Кто последний моргнёт, тот и дежурит."],["Доложи, как служба.","Сотри с лица выходной, блядь.","Перестань с такой скоростью отдыхать."],["Жалобы есть? Давай коротко.","Шевелись, пока я добрый. Я уже не добрый.","Завтра подъём на десять минут раньше вчера."],["Ладно, разрешаю выдохнуть.","Радость на лице за чей счёт?","Дежурный! Выдать человеку проблему!"],["Объяснительную на стол.","Мне твой отпуск настроение портит.","За каждый лишний вздох — внеплановый вдох."],["Ладно, сегодня без описи.","Всё твоё — наше. Всё наше — моё.","Сдай на склад хорошее настроение. Под роспись."],["Позволь доложить самому себе, что ты свободен.","Твои проблемы меня смешат. Продолжай.","Тишина! Я думаю, кого сегодня сделать крайним."],["Так уж и быть, оставлю тебе фамилию.","Назначаю виновным. За что — уточним к обеду.","Закрой рот по форме № 6. В трёх экземплярах."],["Сегодня я милостив. Можешь плакать сидя.","Я здесь, сука, и устав, и опечатка в нём.","Уволить гравитацию. Какого хрена я до сих пор хожу пешком?"]];function Pv(n,e,t){const i=n.soldiers[e],r=gt[e],s=i.quotes;if(Tt(n)?.kind==="talk"&&Tt(n).target===e&&mu[n.serial])return mu[n.serial];const o=r.quotes[s%r.quotes.length];if(e===9)return[o,["Погладить","Дать честь","Почесать за ухом"],["Мур-р-р. [Самый искренний разговор за время службы.]","Кот кивнул. Ты растёшь в его глазах.","[Хвост одобрительно бьёт по твоей руке.]"]];const a=Ch(n,e),l=i.rank>n.rank,c=Si(n,e);let f=c?"Выполняем приказ «"+c.name+"». ":i.sacked?"А, это вы. Вашими стараниями у меня теперь дохрена свободного времени. ":i.loyal?"Своим местом я вам обязан. ":a?Fl(n)>72?"Здравия желаю! Я ни хрена не сделал! В смысле, ничего плохого! ":"Здравия желаю! ":"";if((n.minutes>1320||n.minutes<360)&&(f+="Вообще-то отбой. "),s===1&&t.includes("ршик")&&(f+="Слушай, ты с этим ёршиком уже сроднился? "),e===0&&n.rank===10)return["Товарищ капитан, я ведь с первой секунды знал, что у вас великое будущее. Можно я пойду? У меня предчувствие.",["Расслабься. Садись, чай будешь?","Третья кабинка. Ёршик на складе. Дорогу знаешь.","А ведь я все эти годы ждал именно этого момента."],["Спасибо… Товарищ капитан, а почему в стакане ручка от ёршика?","Есть. Разрешите хотя бы попрощаться с семьёй?","Я понял. Можно я сам себя туда отправлю? Так не страшно."]];const h=Cv[n.rank-1],u=a?["Понял. [С облегчением записывает дату, когда вы были почти нормальным.]","Так точно! [Тихо] Сука, а ведь когда-то мы ели из одного котелка.","Есть! А если устав возражает, то устав выебем отдельно."]:l?["Вот. Уже начинаешь производить впечатление человека.","Ты мне ещё прикажи. Давай-ка для начала потренируешься на швабре.","К стендапу готовишься? На вечерней поверке повторишь. Сто сорок раз."]:["Ну, хоть с кем-то тут можно по-человечески.","Ты на кого голос повышаешь? У меня связи в столовой, я тебе весь изюм из компота выловлю.","[Молча протягивает номер санчасти.]"];return[f+o,h,u]}function Bh(n,e,t,i,r=!1){const s=n.soldiers[e];return`<div class="talkShade"><div class="dialog">
 <div class="speaker"><b>★ &nbsp;${fn((s.rank?co(s.rank)+" ":"")+gt[e].name)}</b><span>${fn(s.job)}</span></div>
 <p>${fn(t)}</p>
 <div class="choices">${i.map((o,a)=>`<button data-a="${r?"close":"say-"+a}">${zn(String(a+1))}<span>${fn(o)}</span></button>`).join("")}</div>
 </div></div>`}class Lv{on=localStorage.getItem("404-mute")!=="yes";ctx;start(){this.on&&(this.ctx??=new AudioContext,this.ctx.state==="suspended"&&this.ctx.resume())}noise(e){const t=this.ctx;if(!this.on||!t)return;const[i,r,s]={step:[230,.13,.21],click:[1520,.04,.063],stamp:[570,.22,.33],brush:[2100,.077,.044],paper:[2600,.17,.041],water:[1070,.31,.084]}[e],o=t.createBufferSource(),a=t.createGain(),l=t.createBiquadFilter(),c=t.createBuffer(1,Math.floor(t.sampleRate*r),t.sampleRate),f=c.getChannelData(0);for(let h=0;h<f.length;h++)f[h]=(Math.random()*2-1)*(1-h/f.length)**1.5;o.buffer=c,l.type="lowpass",l.frequency.value=i*(.8+Math.random()*.4),a.gain.value=s,o.connect(l).connect(a).connect(t.destination),o.start()}}const Dv=n=>n.kind==="time"?"Нажми пробел или щёлкни, когда метка в зелёной зоне. Нужно 3 попадания.":n.kind==="tap"?"Нажимай пробел или щёлкай по крану, чтобы наполнить ведро.":"Зажми левую кнопку и води по тёмным пятнам. Пробел тоже включает инструмент.";function Uv(n,e,t,i){const r=n.getContext("2d"),s=e.kind,o=bo(404),a=e.tool==="Нож";let l=300,c=210,f=!1,h=!1,u=0,d=.5,g=.58,_=!1;const m=Array.from({length:96},(T,v)=>{const M=v/96*6.28,C=Math.sqrt(o());return{x:300+160*Math.cos(M)*C,y:155+(a?106:82)*Math.sin(M)*C,r:18+o()*15,c:["#62361b","#88572d","#714720","#a6743a"][v%4],on:!0}});function p(T,v,M,C,F){r.fillStyle=F,r.beginPath(),r.ellipse(T,v,M,C,0,0,6.284),r.fill()}function A(T,v,M,C,F){r.fillStyle=F,r.fillRect(T,v,M,C)}function E(T){u=sn(u+T,0,1),u>.999&&!h&&(u=1,h=!0,setTimeout(i,260))}function y(){if(!(f||_)||s!=="scrub"||h)return;let T=0;for(const v of m)v.on&&Math.hypot(v.x-l,v.y-c)<48&&(v.on=!1,T++);T&&(t.noise("brush"),E(T/91))}function R(){h||(s==="tap"&&(t.noise("water"),E(.125)),s==="time"&&(Math.abs(d-g)<.155?(t.noise("stamp"),E(1/3),g=g>.5?.26:.73):t.noise("click")))}function w(T){const v=n.getBoundingClientRect();l=(T.clientX-v.left)*600/v.width,c=(T.clientY-v.top)*342/v.height,y()}n.onpointermove=w,n.onpointerdown=T=>{f=!0,n.setPointerCapture(T.pointerId),w(T),R()},n.onpointerup=n.onpointercancel=()=>{f=!1};function L(T){A(0,0,600,342,"#9baca0");for(let v=0;v<20;v++)A(66*v,0,2,342,"#c7cdbc"),A(0,v*66,600,2,"#c7cdbc");if(s==="scrub"){a?(p(300,162,210,137,"#79522f"),p(300,152,209,135,"#f9d782")):(p(300,170,248,144,"#606f60"),p(300,154,248,145,"#ebe7cd"),p(300,154,203,116,"#96b5af"),p(300,154,184,100,"#bcd6cd"));for(const v of m)v.on&&!h&&p(v.x,v.y,v.r,v.r*.78,v.c);if(r.save(),r.translate(l,c),r.rotate(-.74),A(-9,0,18,202,"#70422b"),a)A(-19,-77,28,115,"#eeeece"),A(4,-76,5,114,"#a4a59e");else{p(0,0,39,47,"#d7cdb3");for(let v=0;v<6;v++)A(-38,-31+12*v,76,6,"#fff6dd");A(-24,37,48,13,"#b13828")}r.restore()}else if(s==="tap"){A(218,141,164,135,"#404a48"),A(229,153+111*(1-u),142,111*u,"#65c4db"),A(206,134,188,12,"#626d64"),A(145,41,169,29,"#374644"),A(285,55,29,30,"#374644"),A(213,1,16,49,"#404740"),A(221-53*Math.sin(u*14),15,106*Math.sin(u*14),11,"#aa271e");for(let v=0;v<7;v++)p(298+Math.sin(v+T*17)*3,88+(T*255+19*v)%171*(1-u*.49),5,14,"#7fd8e9")}else d=.5+.46*Math.sin(T*2.85),A(36,103,528,94,"#444931"),A(36+528*(g-.155),103,528*.31,94,"#89b440"),A(29+528*d,75,14,150,"#ac2218");A(28,298,544,24,"#1c2b21"),A(32,302,536*u,16,"#ffcb59"),r.fillStyle="#192e1e",r.font="700 20px Oswald",r.fillText(Math.round(u*100)+"%",535,288)}return{draw:L,press:T=>{_=T,T&&(y(),R())}}}const ho=Rt("world");await document.fonts.load("700 40px Oswald","ЧАСТЬ 404");const Gt=new hv(ho),Xt=new Lv;let ie=Bl();function fo(n=0){return{...J_,x:n*1.25,slot:n,walk:!1,sprint:!1,tool:"",eye:1.655,yaw:0,pitch:0}}let Me=fo(),Ct=[],$e="menu",Ft=!1,Ir=!1,bn=!1,En=!1,ii=-1,cl=[],zh=[],kh=0,Hh=0,ai="career",un=[],po=0,_s=2,Qi;const Vr=new Set;let mo=+(localStorage.getItem("404-mouse")||100);Gt.quality=+(localStorage.getItem("404-scale")||1);Gt.resize();const Vh="unit404-1",go="unit404-team-1";let _t,ji="online",Sr=[],is="",gu=0,_u=0,Gh=!1;function bi(n=Vh){try{const e=JSON.parse(localStorage.getItem(n)||"null");if(e?.s?.version===1&&e.s.rank>0&&e.s.rank<=10&&e.s.soldiers?.length===gt.length)return e}catch{}}function Ri(){if(Ft&&!En)try{localStorage.setItem(bn?go:Vh,JSON.stringify({s:ie,p:Me}))}catch{ft("Сохранение недоступно в этом браузере.")}}function da(n=!1){const e=n&&bi();ie=e?e.s:Bl(),Me=e?{...e.p,slot:0}:fo(),Ft=!0,Ir=!1,Mi=Ar=0,Xl(),kt(),Ri()}function Wh(){if(!(!Ft||$e||document.pointerLockElement===ho))try{ho.requestPointerLock()?.catch(()=>{})}catch{}}function Dt(n,e){$e=n,ys.innerHTML=e,Vr.clear(),Gl.hidden=!0,n!=="manual"&&(Qi=void 0),["talk","answer"].includes(n)||(ii=-1),document.pointerLockElement&&document.exitPointerLock()}function Nr(){Ri(),_t?.close(),_t=void 0,Sr=[],Ft=!1,Ir=!1,bn=!1,En=!1,Ct=[],Dt("menu",bv(!!bi(),Xt.on))}function kt(){if(!Ft){Nr();return}if(Ir){Ir=!1,Dt("promotion",Tv(ie)),Xt.noise("stamp");return}$e="",ii=-1,Qi=void 0,ys.innerHTML="",Gl.hidden=!1,Vr.clear(),Wh()}function ql(){Dt("pause",Jt("Перерыв","<p>"+(bn?"В общей комнате время продолжает идти.":"Прогресс сохранён в этом браузере.")+'</p><div class="choices">'+(_t?qe("room","Комната • "+_t.code,"team"):"")+qe("close","Продолжить","play")+qe("options","Настройки и управление","options")+qe("home","В главное меню","back")+"</div>")),Ri()}function vu(){const n=[["WASD","Движение"],["Shift","Бег"],["Ctrl","Присесть"],["Пробел","Прыжок"],["E","Действие"],["Q","Приказы"],["M","Карта"],["J","Журнал"],["R","Личное дело"],["Tab","Вещи"],["C","Камера / форма"],["T","Чат в коопе"],["Esc","Меню / закрыть"],["← →","Поворот"]];Dt("options",Jt("Настройки",`<div class="actions">${qe("sound","Звук "+(Xt.on?"вкл.":"выкл."),Xt.on?"sound":"mute")}${qe("full","На весь экран","full")}</div>
 <div class="ledger"><div><b>Мышь</b><input type="range" min="25" max="200" value="${mo}" id="sens"></div>
 <div><b>Детализация</b><input type="range" min="50" max="125" step="5" value="${Gt.quality*100}" id="quality"></div></div>
 <h3>Управление</h3><div class="controls">${n.map(([e,t])=>"<div>"+zn(e)+" "+t+"</div>").join("")}</div>
 <p class="fine">Щелчок по сцене захватывает мышь. Можно также вести мышью с зажатой кнопкой.</p>${qe("close","Назад","back")}`))}function yn(n=!0,e=-1){if(ie.rank<2){ft("Отдавать приказы можно со второго звания.");return}n&&(ai=e>=0?"unit":ie.rank===10?"side":"career",un=[],_s=gs(ie).includes(e)?e:gs(ie)[0]),Dt("orders",wv(ie,ai,un,po,_s))}function Iv(){Dt("items",Jt("Вещмешок","<h3>В кармане "+ie.rub+' ₽</h3><p>Выбери предмет для руки. Для задания нужный инструмент берётся автоматически.</p><div class="actions">'+ie.items.map((n,e)=>qe("item-"+e,n,"",n===Me.tool?"selected":"quiet")).join("")+"</div>"))}function Xh(){Dt("map",Jt("Схема части",'<canvas id="chart" width="1100" height="850"></canvas><div class="fine">◆ Цель  /  ▲ Ты  /  • Личный состав  /  Рыжие здания — нужен допуск</div>',!0)),Hl(Rt("chart"),ie,Me,Ct,!0)}function _o(n,e,t,i){ie.rank>n&&(Ir=!0,Xt.noise("stamp"),(!$e||$e==="orders")&&kt()),t>ie.jobs.length&&ie.log[0]!==i&&ft(ie.log[0],6500),ie.serial>e&&(Tt(ie)?.tool&&ie.items.includes(Tt(ie).tool)&&(Me.tool=Tt(ie).tool),ie.rank===10&&(Me.tool="Золотой ёршик"),$e==="orders"&&!Ir&&yn(),Ri())}function Un(n){if(En)return _t?.send({kind:"act",action:n}),!0;const e=[ie.rank,ie.serial,ie.jobs.length,ie.log[0]];return Dh(ie,n,Me.slot)?(_o(...e),vs(!0),!0):(ft("Обстановка изменилась. Проверь журнал или состав наряда."),!1)}function xu(){const n=Wl(ie,Me);if(!n){ft("Подойди поближе и посмотри на человека или предмет.",1800);return}const e=Tt(ie);if(kh=ie.serial,n.id==="talk"){ii=n.npc,Hh=ie.soldiers[ii].quotes;let t;[t,cl,zh]=Pv(ie,ii,Me.tool),Dt("talk",Bh(ie,ii,t,cl))}else if(n.id==="manual"&&e){Me.tool=e.tool||Me.tool,Dt("manual",Jt(e.title,"<p>"+Dv(e)+'</p><canvas id="manual" width="600" height="342"></canvas>'));const t=ie.serial,i=Uv(Rt("manual"),e,Xt,()=>{$e!=="manual"||i!==Qi||(Un({type:"advance",seq:t})&&(Xt.noise("stamp"),ft(e.done,5800)),$e==="manual"&&kt())});Qi=i}else n.id==="lock"?ft(n.name):["desk","chair"].includes(n.id)?yn():Un({type:"rest",site:n.id})&&ft("Готово • "+n.name)}function qh(n){if($e!=="talk"||!cl[n])return;const e=Tt(ie),t=ii,i=e?.kind==="talk"&&e.target===t,r=zh[n]+(i?" "+e.done:"");Dt("answer",Bh(ie,t,r,["Дальше"],!0)),Un(i?{type:"advance",seq:kh,style:n}:{type:"bond",id:t,style:n,n:Hh})||kt()}function Nv(n){const e=Tt(ie);ai==="unit"?_s=n:un.includes(n)?un=un.filter(t=>t!==n):ai==="career"&&e?.kind==="replace"?un=[n]:un.length<(ai==="career"?e?.count||0:Ol(ie))?un.push(n):ft("Лимит наряда. Сними выделение с другого бойца.",1700),yn(!1)}function Mu(){const n=Tt(ie);un=ai==="career"&&n?.kind==="replace"?Tr(ie).slice(0,1):Lh(ie,ai==="career"&&n?.count||1),yn(!1)}function Su(){const n=Tt(ie),e=ai==="career",t=e&&n?.kind==="replace"?{type:"replace",id:un[0],seq:ie.serial}:{type:"order",crew:un,seq:ie.serial,decree:e?void 0:po};Un(t)&&(Xt.noise("stamp"),ft(t.type==="replace"?n.done:"Приказ принят • "+(e?n.title:ms[po][1]),4900),$e==="orders"&&kt())}function yu(n){if(n==="dismiss"||n==="form"){const e=$i(ie).slice(0,wi[ie.rank-1].slots),t=Je(Me.x-Math.sin(Me.yaw)*4,Me.z-Math.cos(Me.yaw)*4);e.forEach((i,r)=>Un({type:"unit",id:i,command:n==="form"?"assemble":"free",point:uo(t,r,e.length)}))}else["post","follow","salute","free","assemble"].includes(n)&&Un({type:"unit",id:_s,command:n,point:Je(Me.x-Math.sin(Me.yaw)*1.8,Me.z-Math.cos(Me.yaw)*1.8)});ft("Есть!"),kt()}function Fv(n){Xt.start(),Xt.noise("click");const[e,t]=n.split("-"),i=Number(t);switch(e){case"coop":ul();break;case"room":wr();break;case"connect":Yh(t);break;case"abort":_t?.close(),_t=void 0,ul();break;case"share":zv();break;case"chat":Jh();break;case"new":bi()?Dt("reset",Jt("Начать заново?",`<p>Предыдущее сохранение в этом браузере заменится, включая звание и наряды.</p><div class="actions">${qe("confirm","Начать заново","next","cta")}${qe("close","Отмена")}</div>`)):da();break;case"confirm":da();break;case"continue":da(!0);break;case"home":Nr();break;case"close":kt();break;case"sound":Xt.on=!Xt.on,localStorage.setItem("404-mute",Xt.on?"no":"yes"),$e==="menu"?Nr():vu();break;case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>ft("Полноэкранный режим недоступен."));break;case"options":vu();break;case"say":qh(i);break;case"map":Xh();break;case"rank":Dt("dossier",Nh(ie,i));break;case"item":Me.tool=ie.items[i],kt();break;case"orders":yn();break;case"pick":Nv(i);break;case"auto":Mu();break;case"tab":ai=t,un=[],yn(!1);break;case"send":Su();break;case"delegate":Mu(),Su();break;case"swap":Un({type:"swap",id:_s,replace:Number(Rt("successor").value)})&&(ft("Кадровый приказ подписан."),yn(!1));break;case"sign":{const r=Tt(ie);r?.kind==="sign"&&Un({type:"advance",seq:ie.serial})&&(ft(r.done,5e3),$e==="orders"&&kt());break}case"cancel":Un({type:"cancel",index:i}),un=[],yn(!1);break;case"cmd":yu(t);break;case"form":case"dismiss":yu(e);break}}ys.addEventListener("click",n=>{const e=n.target.closest("[data-a]");e&&!e.disabled&&Fv(e.dataset.a)});ys.addEventListener("input",n=>{const e=n.target;e.id==="sens"&&(mo=+e.value,localStorage.setItem("404-mouse",e.value)),e.id==="quality"&&(Gt.quality=+e.value/100,Gt.resize(),localStorage.setItem("404-scale",String(Gt.quality))),e.id==="stance"&&(Un({type:"stance",value:e.value}),yn(!1)),e.id==="decree"&&(po=+e.value,yn(!1))});window.addEventListener("keydown",n=>{const e=n.code;if(e==="Enter"&&$e==="chat"){n.preventDefault(),Jh();return}if(e==="Enter"&&$e==="lobby"&&n.target instanceof HTMLInputElement){Yh("join");return}if(e==="Escape"&&!n.repeat){$e&&$e!=="menu"?kt():$e||ql();return}if(!(!Ft||n.target instanceof HTMLInputElement||n.target instanceof HTMLSelectElement)&&((e==="Tab"||e==="Space"||e.startsWith("Arrow"))&&n.preventDefault(),!n.repeat)){if($e){($e==="answer"||$e==="promotion")&&["Digit1","Enter","Space","KeyE"].includes(e)?kt():$e==="talk"&&e.startsWith("Digit")?qh(Number(e.slice(-1))-1):$e==="manual"&&e==="Space"?Qi?.press(!0):{orders:"KeyQ",map:"KeyM",journal:"KeyJ",dossier:"KeyR",items:"Tab"}[$e]===e&&kt();return}switch(Vr.add(e),e){case"KeyE":xu();break;case"KeyT":bn&&kv();break;case"KeyP":bn&&wr();break;case"KeyQ":{const t=Wl(ie,Me)?.npc;yn(!0,t!==void 0&&gs(ie).includes(t)&&!["order","replace","sign"].includes(Tt(ie)?.kind)?t:-1);break}case"KeyM":Xh();break;case"KeyJ":Dt("journal",Av(ie));break;case"KeyR":Dt("dossier",Nh(ie,ie.rank));break;case"Tab":Iv();break;case"KeyC":Gt.photo?Gt.inspect?Gt.photo=Gt.inspect=!1:Gt.inspect=!0:Gt.photo=!0;break;case"Space":Mi===0&&(Ar=4);break;case"KeyF":xu();break}}});window.addEventListener("keyup",n=>{Vr.delete(n.code),n.code==="Space"&&Qi?.press(!1)});ho.addEventListener("pointerdown",()=>{Xt.start(),Wh()});document.addEventListener("mousemove",n=>{$e||!Ft||!document.pointerLockElement&&!(n.buttons&1)||(Me.yaw-=n.movementX*mo*22e-6,Me.pitch=sn(Me.pitch-n.movementY*mo*22e-6,-1.34,1.26))});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Ft&&!$e&&document.hasFocus()&&ql()});window.addEventListener("blur",()=>{Vr.clear(),Ri(),!$e&&Ft&&!bn&&ql()});window.addEventListener("pagehide",()=>{Ri(),_t?.close()});window.addEventListener("pageshow",n=>{n.persisted&&bn&&Nr()});const Cn=n=>Number(Vr.has(n));let Mi=0,Ar=0,Eu=0;function Ov(n,e){const t=Cn("ControlLeft")||Cn("ControlRight");Me.yaw+=(Cn("ArrowLeft")-Cn("ArrowRight"))*n*2.2,Me.pitch=sn(Me.pitch+(Cn("ArrowUp")-Cn("ArrowDown"))*n*1.6,-1.34,1.26);const i=Cn("KeyW")-Cn("KeyS"),r=Cn("KeyD")-Cn("KeyA"),s=Math.hypot(i,r)||1;Me.walk=!!(i||r),Me.sprint=!!(Me.walk&&!t&&Cn("ShiftLeft")&&ie.food>1&&ie.energy>1);const o=(Me.sprint?7.4:t?1.8:4.3)*n/s,a=Math.sin(Me.yaw),l=Math.cos(Me.yaw),c=(r*l-i*a)*o,f=(-r*a-i*l)*o,h=Math.ceil(Math.max(Math.abs(c),Math.abs(f))/.15);for(let u=0;u<h;u++)ds(Je(Me.x+c/h,Me.z),ie.rank)||(Me.x+=c/h),ds(Je(Me.x,Me.z+f/h),ie.rank)||(Me.z+=f/h);Ar-=n*11.4,Mi=Math.max(0,Mi+Ar*n),Mi===0&&(Ar=0),Me.eye=(t?1.119:Me.slot%2?1.592:1.689)+Mi,e>Eu&&Me.walk&&!Mi&&(Xt.noise("step"),Eu=e+(Me.sprint?.28:.395))}let bu=0,Tu=0,Au=0;function $h(n){const e=n/1e3,t=Math.min(.13,e-bu);if(bu=e,Ft){if($e?Me.sprint=Me.walk=!1:Ov(t,e),!En&&(bn||!["pause","options","promotion","reset"].includes($e))){const i=ie.event,r=[ie.rank,ie.serial,ie.jobs.length,ie.log[0]];vv(ie,t,Me,ii),ie.event!==i&&i!==-1&&ft("Громкая связь  /  "+ie.news,6200),(r[1]!==ie.serial||ie.jobs.length!==r[2])&&_o(...r)}if(_t&&e-gu>=.065)if(gu=e,En)_t.send({kind:"move",avatar:Me});else{const i=e-_u>.65;vs(i),i&&(_u=e)}e>Au+5&&(Au=e,Ri())}if(Gt.draw(e,t,ie,Me,Ct,!Ft,ii),e>Tu+.065){if(Tu=e,Ft&&!$e)Oh(ie,Me,Ct,Gt,bn);else if($e==="map")Hl(Rt("chart"),ie,Me,Ct,!0);else if($e==="orders"||$e==="journal")for(const i of ys.querySelectorAll("[data-job]"))i.textContent=Vl(ie,+i.dataset.job)}Qi?.draw(e),Rt("loading")?.remove(),requestAnimationFrame($h)}function Bv(){Nr(),requestAnimationFrame($h);const n=location.hash.match(/^#(lan|online)=([A-Z2-9]{7})$/);n&&(is=n[2],ji=n[1],history.replaceState(null,"",location.pathname+location.search),ul()),location.hostname.endsWith("github.io")||fetch("./lan.json").then(e=>e.ok?e.json():null).then(e=>{e?.version===1&&(Gh=!0,n||(ji="lan"))}).catch(()=>{})}function ul(){const n=bi(go),e=bi();Dt("lobby",Jt("Совместная служба",`
 <p>До четырёх игроков. Одна карьера, общий опыт и приказы. Прогресс комнаты хранится у ведущего отдельно от одиночного.</p>
 <select id="transport">
 <option value="online" ${ji==="online"?"selected":""}>Интернет • WebRTC</option>
 ${Gh||ji==="lan"?'<option value="lan" '+(ji==="lan"?"selected":"")+">Локальная сеть • LAN</option>":""}
 </select>
 <div class="fine">Интернет использует PeerJS для установки соединения. Играй с теми, кому доверяешь. LAN работает через один сервер игры.</div>
 <h3>Ведущему</h3>
 <div class="actions">
 ${n?qe("connect-resume","Продолжить • "+wi[n.s.rank-1].title,"next"):""}
 ${qe("connect-host",n?"Новая комната":"Создать комнату","team","cta")}
 ${e&&!n?qe("connect-solo","Взять копию одиночной игры","","quiet"):""}</div>
 <h3>Напарнику</h3><div class="join"><input type="text" id="code" maxlength="7" placeholder="Код комнаты" value="${is}" autocomplete="off" spellcheck="false">${qe("connect-join","Войти","arrow")}</div>
 <p class="fine">Второй слот — Вера. В комнате общее звание, вещи и назначенцы. Переписка по T, приглашение по P.</p>`))}function wr(){if(!_t)return;const n=_t.link;Dt("room",Jt("Комната • "+_t.code,`
 <p>${_t.type==="lan"?"Локальная сеть":"Интернет"} • Ведущий хранит общее сохранение.</p>
 <div class="roster">${[Me,...Ct.map(e=>e.avatar)].sort((e,t)=>e.slot-t.slot).map(e=>"<p>★ "+Yi(e.slot)+(e===Me?" • ты":"")+(e.slot===0?" • ведущий":"")+"</p>").join("")}</div>
 <div class="fine">Приглашение</div><input id="invite" readonly type="text" value="${fn(n)}">
 ${location.hostname==="127.0.0.1"||location.hostname==="localhost"?'<p class="fine">Адрес этой вкладки доступен только на этом ПК. Для второго ПК откройте одинаковый сетевой адрес игры и введите код.</p>':""}
 <div class="actions">${qe("share","Скопировать код","paper")}${qe("close","В часть","play","cta")}</div>`))}function zv(){const n=_t?.code||"";if(navigator.clipboard)navigator.clipboard.writeText(n).then(()=>ft("Код скопирован.")).catch(()=>ft(n));else{const e=Rt("invite");e.focus(),e.setSelectionRange(e.value.length-7,e.value.length),ft("Нажми Ctrl+C")}}function Yh(n){if($e==="lobby"&&(ji=Rt("transport").value,is=Rt("code").value.trim().toUpperCase()),n==="join"&&!/^[A-Z2-9]{7}$/.test(is)){ft("Нужны семь символов из приглашения.");return}if(n==="host"&&bi(go)){Dt("reset",Jt("Заменить сохранение комнаты?",`<p>Предыдущая совместная карьера заменится после создания комнаты. Одиночная останется.</p><div class="actions">${qe("connect-fresh","Создать","team","cta")}${qe("coop","Назад")}</div>`));return}_t?.close(),Dt("connecting",Jt("Связь с частью…","<p>Подключение. Если сеть не пропускает прямое соединение, используй LAN.</p>"+qe("abort","Отмена","back")));const e=n==="resume"?bi(go):n==="solo"?bi():void 0;_t=new yv(ji,n==="join"?is:"",{ready(t){if(En=t!==0,bn=!0,Me=fo(t),Mi=Ar=0,En){_t?.send({kind:"move",avatar:Me});return}ie=e?.s||Bl(),e&&(Me={...e.p,slot:0}),Ft=!0,Xl(),wr(),Ri()},join(t){Ct=Ct.filter(i=>i.avatar.slot!==t),Ct.push({name:Yi(t),avatar:fo(t)}),ft(Yi(t)+" в части."),vs(!0),$e==="room"&&wr()},left(t){Ct=Ct.filter(i=>i.avatar.slot!==t),ft(Yi(t)+" покидает часть."),vs(!0),Ft&&Oh(ie,Me,Ct,Gt,bn),$e==="room"&&wr()},data:Hv,end(t){Nr(),ft(t,5600)}})}function kv(){Dt("chat",Jt("Связь с отрядом",`<div id="chatlog">${Sr.map(n=>"<p>"+fn(n)+"</p>").join("")}</div>
 <div class="join"><input type="text" id="message" maxlength="170" placeholder="Сообщение" autocomplete="off">${qe("chat","Отправить","chat")}</div>`)),Rt("message").focus()}function jh(n,e){const t=Yi(n)+" • "+e.slice(0,170);if(Sr.push(t),Sr=Sr.slice(-12),$e==="chat"){const i=Rt("chatlog");i.innerHTML=Sr.map(r=>"<p>"+fn(r)+"</p>").join(""),i.scrollTop=i.scrollHeight}else ft(t,6e3)}function Jh(){const n=Rt("message").value.trim();n&&(_t?.send({kind:"chat",slot:Me.slot,text:n}),En||jh(0,n)),kt()}function vs(n){if(!_t||En||!Ct.length)return;const e=[Me,...Ct.map(t=>t.avatar)];_t.send(n?{kind:"sync",avatars:e,state:ie}:{kind:"sync",avatars:e,actors:ie.soldiers.map(t=>[t.x,t.z,t.yaw,t.move,t.mode])})}function Hv(n,e){if(!(!e||typeof e!="object"||!_t||!bn)){if(e.kind==="chat"&&typeof e.text=="string"){const t=En?e.slot??0:n;jh(t,e.text),En||_t.send({kind:"chat",slot:t,text:e.text.slice(0,170)});return}if(En){if(n!==0)return;if(e.kind==="note"){ft(e.text);return}if(e.kind!=="sync"||!Array.isArray(e.avatars))return;const t=Ct.length;if(Ct=e.avatars.filter(i=>du(i,i.slot)&&i.slot!==Me.slot).map(i=>({name:Yi(i.slot),avatar:i})),$e==="room"&&Ct.length!==t&&wr(),e.state&&e.state.version===1&&e.state.soldiers?.length===gt.length){const i=[ie.rank,ie.serial,ie.jobs.length,ie.log[0]],r=ie.event;if(ie=e.state,Ft)r!==ie.event&&r!==-1&&ft("Громкая связь  /  "+ie.news,6200),ie.serial!==i[1]&&($e==="manual"||$e==="talk")&&kt(),_o(...i);else{const s=Ct.find(o=>o.avatar.slot===0)?.avatar;if(s){Me.x=s.x,Me.z=s.z,Me.yaw=s.yaw;for(const o of[1.32,-1.32,2.4,-2.4])if(!ds(Je(Me.x+o,Me.z),ie.rank)){Me.x+=o;break}}Ft=!0,Xl(),kt(),ft("Ты в части • "+Yi(Me.slot)+"   /   T — чат, P — состав комнаты")}}else Ft&&e.actors?.length===ie.soldiers.length&&e.actors.forEach(([i,r,s,o,a],l)=>Object.assign(ie.soldiers[l],{x:i,z:r,yaw:s,move:o,mode:a}))}else{const t=Ct.find(i=>i.avatar.slot===n);if(!t)return;if(e.kind==="move"&&du(e.avatar,n)&&(t.avatar=e.avatar),e.kind==="act"){const i=e.action;if(!i||typeof i!="object"||"id"in i&&!Number.isSafeInteger(i.id)||i.type==="order"&&(!Array.isArray(i.crew)||i.crew.length>19||!i.crew.every(Number.isSafeInteger)||i.decree!==void 0&&(!Number.isInteger(i.decree)||!ms[i.decree]))||i.type==="cancel"&&!Number.isSafeInteger(i.index)||i.type==="swap"&&!Number.isSafeInteger(i.replace))return;const r=[ie.rank,ie.serial,ie.jobs.length,ie.log[0]];Dh(ie,i,n)?(r[1]!==ie.serial&&["talk","manual"].includes($e)&&kt(),_o(...r),i.type==="order"&&$e==="orders"&&yn()):_t.send({kind:"note",text:"Задание или состав уже изменились. Сверься с журналом."},n),vs(!0)}}}}Bv();
