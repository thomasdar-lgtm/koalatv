(()=>{var Uc=0,qo=1,Fc=2;var Cs=1,Oc=2,Kn=3,Qn=0,De=1,Ge=2,di=0,Ji=1,Yo=2,Zo=3,Jo=4,Bc=5;var fi=100,zc=101,Gc=102,kc=103,Vc=104,Hc=200,Wc=201,Xc=202,qc=203,$o=204,Ko=205,Yc=206,Zc=207,Jc=208,$c=209,Kc=210,Qc=211,jc=212,th=213,eh=214,Rr=0,Cr=1,Ir=2,Oi=3,Pr=4,Lr=5,Dr=6,Nr=7,Qo=0,nh=1,ih=2,Mn=0,jo=1,tl=2,el=3,nl=4,il=5,sl=6,Is=7;var rl=300,Fn=301,jn=302,Ps=303,Ls=304,Ur=1e3,gn=1001,Fr=1002,ae=1003,sa=1004;var al=1005;var be=1006,sh=1007;var pi=1008;var Ne=1009,ol=1010,ll=1011,$i=1012,ra=1013,hn=1014,Ke=1015,un=1016,aa=1017,oa=1018,mi=1020,cl=35902,hl=35899,ul=1021,dl=1022,dn=1023,xn=1026,Sn=1027,fl=1028,la=1029,ti=1030,ca=1031;var ha=1033,Ds=33776,Ns=33777,Us=33778,Fs=33779,ua=35840,da=35841,fa=35842,pa=35843,ma=36196,ga=37492,_a=37496,xa=37488,va=37489,Os=37490,ya=37491,Ma=37808,Sa=37809,ba=37810,Ta=37811,Aa=37812,wa=37813,Ea=37814,Ra=37815,Ca=37816,Ia=37817,Pa=37818,La=37819,Da=37820,Na=37821,Ua=36492,Fa=36494,Oa=36495,Ba=36283,za=36284,Bs=36285,Ga=36286;var cs=2300,Or=2301,Ar=2302,Bo=2303,zo=2400,Go=2401,ko=2402;var rh=3200;var ka=0,ah=1,On="",Se="srgb",hs="srgb-linear",us="linear",Zt="srgb";var wr=7680,pl=7681;var ml=514;var Va=519,oh=512,lh=513,ch=514,gl=515,hh=516,uh=517,_l=518,xl=519,dh=35044;var vl="300 es",qe=2e3,Bi=2001;function Su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var bu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bu.Float16Array=Float16Array);function Tu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fh(){let i=zi("canvas");return i.style.display="block",i}var lc={},Gi=null;function yl(...i){let t="THREE."+i.shift();Gi?Gi("log",t,...i):console.log(t,...i)}function ph(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=ph(i);let t="THREE."+i.shift();if(Gi)Gi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function It(...i){i=ph(i);let t="THREE."+i.shift();if(Gi)Gi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ye(...i){let t=i.join(" ");t in lc||(lc[t]=!0,Lt(...i))}function mh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gh={[Rr]:Rr,[Ir]:Dr,[Pr]:Pr,[Oi]:Lr,[Cr]:Cr,[Dr]:Ir,[Nr]:Nr,[Lr]:Oi},vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var po=Math.PI/180,ds=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[i&255]+we[i>>8&255]+we[i>>16&255]+we[i>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function Au(i,t){return(i%t+t)%t}function mo(i,t,e){return(1-e)*i+e*t}function Ha(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Eu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==g||h!==_){let m=l*u+c*g+h*_+f*y;m<0&&(u=-u,g=-g,_=-_,y=-y,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),I=Math.sin(b);p=Math.sin(p*b)/I,o=Math.sin(o*b)/I,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o,f=f*p+y*o}else{l=l*p+u*o,c=c*p+g*o,h=h*p+_*o,f=f*p+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*g-c*u,t[e+1]=l*_+h*u+c*f-o*g,t[e+2]=c*_+h*g+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*g*_,this._y=c*g*f-u*h*_,this._z=c*h*_+u*g*f,this._w=c*h*f-u*g*_;break;case"YXZ":this._x=u*h*f+c*g*_,this._y=c*g*f-u*h*_,this._z=c*h*_-u*g*f,this._w=c*h*f+u*g*_;break;case"ZXY":this._x=u*h*f-c*g*_,this._y=c*g*f+u*h*_,this._z=c*h*_+u*g*f,this._w=c*h*f-u*g*_;break;case"ZYX":this._x=u*h*f-c*g*_,this._y=c*g*f+u*h*_,this._z=c*h*_-u*g*f,this._w=c*h*f+u*g*_;break;case"YZX":this._x=u*h*f+c*g*_,this._y=c*g*f+u*h*_,this._z=c*h*_-u*g*f,this._w=c*h*f-u*g*_;break;case"XZY":this._x=u*h*f-c*g*_,this._y=c*g*f-u*h*_,this._z=c*h*_+u*g*f,this._w=c*h*f+u*g*_;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},go=new B,cc=new yn,Dt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],g=n[5],_=n[8],y=s[0],m=s[3],p=s[6],b=s[1],I=s[4],A=s[7],E=s[2],T=s[5],d=s[8];return r[0]=a*y+o*b+l*E,r[3]=a*m+o*I+l*T,r[6]=a*p+o*A+l*d,r[1]=c*y+h*b+f*E,r[4]=c*m+h*I+f*T,r[7]=c*p+h*A+f*d,r[2]=u*y+g*b+_*E,r[5]=u*m+g*I+_*T,r[8]=u*p+g*A+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=e*f+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=g*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ye("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_o.makeScale(t,e)),this}rotate(t){return Ye("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return Ye("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_o=new Dt,hc=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uc=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ru(){let i={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hs]:{primaries:t,whitePoint:n,transfer:us,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:Zt,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}var Xt=Ru();function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Si,Br=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Si===void 0&&(Si=zi("canvas")),Si.width=t.width,Si.height=t.height;let s=Si.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Si}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cu=0,ki=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Br.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var Iu=0,vo=new B,xe=class i extends vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gn,s=gn,r=be,a=pi,o=dn,l=Ne,c=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=zs(),this.name="",this.source=new ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ur:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case Fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ur:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case Fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xe.DEFAULT_IMAGE=null;xe.DEFAULT_MAPPING=rl;xe.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Vt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],g=l[5],_=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,A=(g+1)/2,E=(p+1)/2,T=(h+u)/4,d=(f+y)/4,S=(_+m)/4;return I>A&&I>E?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=T/n,r=d/n):A>E?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ki(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends zr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fs=class extends xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,g,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,g,_,y,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,g,_,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=g,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/bi.setFromMatrixColumn(t,0).length(),r=1/bi.setFromMatrixColumn(t,1).length(),a=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*f,_=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=g+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*f,_=c*h,y=c*f;e[0]=u+y*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=g*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*f,_=c*h,y=c*f;e[0]=u-y*o,e[4]=-a*f,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*f,_=o*h,y=o*f;e[0]=l*h,e[4]=_*c-g,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*f,e[8]=_*f+g,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*f+_,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*l,g=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=g*f-_,e[2]=_*f-g,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pu,t,Lu)}lookAt(t,e,n){let s=this.elements;return Fe.subVectors(t,e),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),Gn.crossVectors(n,Fe),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),Gn.crossVectors(n,Fe)),Gn.normalize(),tr.crossVectors(Fe,Gn),s[0]=Gn.x,s[4]=tr.x,s[8]=Fe.x,s[1]=Gn.y,s[5]=tr.y,s[9]=Fe.y,s[2]=Gn.z,s[6]=tr.z,s[10]=Fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],g=n[13],_=n[2],y=n[6],m=n[10],p=n[14],b=n[3],I=n[7],A=n[11],E=n[15],T=s[0],d=s[4],S=s[8],D=s[12],R=s[1],F=s[5],V=s[9],L=s[13],z=s[2],H=s[6],$=s[10],k=s[14],K=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*T+o*R+l*z+c*K,r[4]=a*d+o*F+l*H+c*W,r[8]=a*S+o*V+l*$+c*Q,r[12]=a*D+o*L+l*k+c*gt,r[1]=h*T+f*R+u*z+g*K,r[5]=h*d+f*F+u*H+g*W,r[9]=h*S+f*V+u*$+g*Q,r[13]=h*D+f*L+u*k+g*gt,r[2]=_*T+y*R+m*z+p*K,r[6]=_*d+y*F+m*H+p*W,r[10]=_*S+y*V+m*$+p*Q,r[14]=_*D+y*L+m*k+p*gt,r[3]=b*T+I*R+A*z+E*K,r[7]=b*d+I*F+A*H+E*W,r[11]=b*S+I*V+A*$+E*Q,r[15]=b*D+I*L+A*k+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],g=t[14],_=t[3],y=t[7],m=t[11],p=t[15],b=l*g-c*u,I=o*g-c*f,A=o*u-l*f,E=a*g-c*h,T=a*u-l*h,d=a*f-o*h;return e*(y*b-m*I+p*A)-n*(_*b-m*E+p*T)+s*(_*I-y*E+p*d)-r*(_*A-y*T+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],g=t[11],_=t[12],y=t[13],m=t[14],p=t[15],b=e*o-n*a,I=e*l-s*a,A=e*c-r*a,E=n*l-s*o,T=n*c-r*o,d=s*c-r*l,S=h*y-f*_,D=h*m-u*_,R=h*p-g*_,F=f*m-u*y,V=f*p-g*y,L=u*p-g*m,z=b*L-I*V+A*F+E*R-T*D+d*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*L-l*V+c*F)*H,t[1]=(s*V-n*L-r*F)*H,t[2]=(y*d-m*T+p*E)*H,t[3]=(u*T-f*d-g*E)*H,t[4]=(l*R-a*L-c*D)*H,t[5]=(e*L-s*R+r*D)*H,t[6]=(m*A-_*d-p*I)*H,t[7]=(h*d-u*A+g*I)*H,t[8]=(a*V-o*R+c*S)*H,t[9]=(n*R-e*V-r*S)*H,t[10]=(_*T-y*A+p*b)*H,t[11]=(f*A-h*T-g*b)*H,t[12]=(o*D-a*F-l*S)*H,t[13]=(e*F-n*D+s*S)*H,t[14]=(y*I-_*E-m*b)*H,t[15]=(h*E-f*I+u*b)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,g=r*h,_=r*f,y=a*h,m=a*f,p=o*f,b=l*c,I=l*h,A=l*f,E=n.x,T=n.y,d=n.z;return s[0]=(1-(y+p))*E,s[1]=(g+A)*E,s[2]=(_-I)*E,s[3]=0,s[4]=(g-A)*T,s[5]=(1-(u+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(_+I)*d,s[9]=(m-b)*d,s[10]=(1-(u+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=bi.set(s[0],s[1],s[2]).length(),o=bi.set(s[4],s[5],s[6]).length(),l=bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),sn.copy(this);let c=1/a,h=1/o,f=1/l;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=f,sn.elements[9]*=f,sn.elements[10]*=f,e.setFromRotationMatrix(sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qe,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===qe)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Bi)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qe,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===qe)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Bi)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bi=new B,sn=new re,Pu=new B(0,0,0),Lu=new B(1,1,1),Gn=new B,tr=new B,Fe=new B,dc=new re,fc=new yn,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fc.setFromEuler(this),this.setFromQuaternion(fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Du=0,pc=new B,Ti=new yn,wn=new re,er=new B,rs=new B,Nu=new B,Uu=new yn,mc=new B(1,0,0),gc=new B(0,1,0),_c=new B(0,0,1),xc={type:"added"},Fu={type:"removed"},Ai={type:"childadded",child:null},yo={type:"childremoved",child:null},Mo=!0,So=!0,Le=class i extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Ln,n=new yn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Dt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Mo,this.matrixWorldAutoUpdate=So,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(mc,t)}rotateY(t){return this.rotateOnAxis(gc,t)}rotateZ(t){return this.rotateOnAxis(_c,t)}translateOnAxis(t,e){return pc.copy(t).applyQuaternion(this.quaternion),this.position.add(pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mc,t)}translateY(t){return this.translateOnAxis(gc,t)}translateZ(t){return this.translateOnAxis(_c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(rs,er,this.up):wn.lookAt(er,rs,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(wn),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fu),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,Nu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,Uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ye('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ye('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ye('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ye('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So=t}};Le.DEFAULT_UP=new B(0,1,0);var cn=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ou={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ou)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},ri={h:0,s:0,l:0};function bo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=Au(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bo(a,r,t+1/3),this.g=bo(a,r,t),this.b=bo(a,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=_h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Xt.workingToColorSpace(Ee.copy(this),t),Math.round(Vt(Ee.r*255,0,255))*65536+Math.round(Vt(Ee.g*255,0,255))*256+Math.round(Vt(Ee.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(Ee.copy(this),e);let n=Ee.r,s=Ee.g,r=Ee.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Se){Xt.workingToColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,s=Ee.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rn),this.setHSL(rn.h+t,rn.s+e,rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rn),t.getHSL(ri),rn.s===0&&(rn.h=ri.h),ri.s===0&&(ri.h=rn.h);let n=mo(rn.h,ri.h,e),s=mo(rn.s,ri.s,e),r=mo(rn.l,ri.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new wt;wt.NAMES=_h;var hi=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},an=new B,En=new B,To=new B,Rn=new B,wi=new B,Ei=new B,vc=new B,Ao=new B,wo=new B,Eo=new B,Ro=new Qt,Co=new Qt,Io=new Qt,ms=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),En.subVectors(n,e),To.subVectors(t,e);let a=an.dot(an),o=an.dot(En),l=an.dot(To),c=En.dot(En),h=En.dot(To),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ro.setScalar(0),Co.setScalar(0),Io.setScalar(0),Ro.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Io.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ro,r.x),a.addScaledVector(Co,r.y),a.addScaledVector(Io,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),En.subVectors(t,e),an.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),En.subVectors(this.a,this.b),an.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;wi.subVectors(s,n),Ei.subVectors(r,n),Ao.subVectors(t,n);let l=wi.dot(Ao),c=Ei.dot(Ao);if(l<=0&&c<=0)return e.copy(n);wo.subVectors(t,s);let h=wi.dot(wo),f=Ei.dot(wo);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(wi,a);Eo.subVectors(t,r);let g=wi.dot(Eo),_=Ei.dot(Eo);if(_>=0&&g<=_)return e.copy(r);let y=g*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ei,o);let m=h*_-g*f;if(m<=0&&f-h>=0&&g-_>=0)return vc.subVectors(r,s),o=(f-h)/(f-h+(g-_)),e.copy(s).addScaledVector(vc,o);let p=1/(m+y+u);return a=y*p,o=u*p,e.copy(n).addScaledVector(wi,a).addScaledVector(Ei,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(t.matrixWorld),this.union(nr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(as),ir.subVectors(this.max,as),Ri.subVectors(t.a,as),Ci.subVectors(t.b,as),Ii.subVectors(t.c,as),!Po(Bu,Ri,Ci,Ii,ir)))return!1;kn.subVectors(Ci,Ri),Vn.subVectors(Ii,Ci),ai.subVectors(Ri,Ii);let e=[0,-kn.z,kn.y,0,-Vn.z,Vn.y,0,-ai.z,ai.y,kn.z,0,-kn.x,Vn.z,0,-Vn.x,ai.z,0,-ai.x,-kn.y,kn.x,0,-Vn.y,Vn.x,0,-ai.y,ai.x,0];return Po(e,Ri,Ci,Ii,ir)?(sr.crossVectors(kn,Vn),e=[sr.x,sr.y,sr.z],Po(e,Ri,Ci,Ii,ir)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cn=[new B,new B,new B,new B,new B,new B,new B,new B],on=new B,nr=new Wn,Ri=new B,Ci=new B,Ii=new B,kn=new B,Vn=new B,ai=new B,as=new B,ir=new B,sr=new B,oi=new B,Bu=[1,0,0,0,1,0,0,0,1];function Po(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);let o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ue=new B,rr=new zt,zu=0,_n=class extends vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?Ml(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rr.fromBufferAttribute(this,e),rr.applyMatrix3(t),this.setXY(e,rr.x,rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eu(t,this.array)}};var gs=class extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _s=class extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ze=class extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gu=new Wn,os=new B,Lo=new B,Hi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);let e=os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(Lo)),this.expandByPoint(os.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ku=0,Xe=new re,Do=new Le,Pi=new B,Oe=new Wn,ls=new Wn,pn=new B,ar=new B,or=new B,Xn=class i extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?_s:gs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Oe.setFromBufferAttribute(r),this.morphTargetsRelative?(ar.addVectors(this.boundingBox.min,Oe.min),or.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(ar),this.boundingBox.expandByPoint(or)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(ar.addVectors(Oe.min,ls.min),or.addVectors(Oe.max,ls.max),Oe.expandByPoint(ar),Oe.expandByPoint(or)):(Oe.expandByPoint(ls.min),Oe.expandByPoint(ls.max))}Oe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(Pi.fromBufferAttribute(t,c),pn.add(Pi)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new B,l[D]=new B;let h=new B,f=new B,u=new B,g=new zt,_=new zt,y=new zt,m=new B,p=new B;function b(D,R,F){c[D]=c[R]=c[F]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,F),g.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),y.fromBufferAttribute(r,F),f.sub(h),u.sub(h),_.sub(g),y.sub(g);let V=1/(_.x*y.y-y.x*_.y);isFinite(V)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(V),p.copy(u).multiplyScalar(_.x).addScaledVector(f,-y.x).multiplyScalar(V),o[D].add(m),o[R].add(m),o[F].add(m),l[D].add(p),l[R].add(p),l[F].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let D=0,R=I.length;D<R;++D){let F=I[D],V=F.start,L=F.count;for(let z=V,H=Math.min(t.count,V+L);z<H;z+=3)b(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let A=new B,E=new B,T=new B,d=new B;function S(D){T.fromBufferAttribute(s,D),d.copy(T);let R=o[D];A.copy(R),A.sub(T.multiplyScalar(T.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(d.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(d,A).normalize()),E.crossVectors(d,R);let V=E.dot(l[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,V)}for(let D=0,R=n.count;D<R;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*h;for(let p=0;p<h;p++)u[_++]=c[g++]}return new _n(u,h,f)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let g=c[f];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,g=f.length;u<g;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var No=new B,Vu=new B,Hu=new Dt,ln=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=No.subVectors(n,e).cross(Vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(No),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hu.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wu=0,Dn=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Ji,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Ko,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var In=new B,Uo=new B,lr=new B,cr=new B,kr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uo.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),cr.copy(this.origin).sub(Uo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lr),o=cr.dot(this.direction),l=-cr.dot(lr),c=cr.lengthSq(),h=Math.abs(1-a*a),f,u,g,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let y=1/h;f*=y,u*=y,g=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uo).addScaledVector(lr,u),g}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,g=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,b=n.y-a.y,I=n.z-a.z,A=Math.abs(l),E=Math.abs(c),T=Math.abs(h),d,S,D,R,F,V,L,z,H,$,k,K;if(A>=E&&A>=T?(D=l,V=f,H=_,K=p,l>=0?(d=c,S=h,R=u,F=g,L=y,z=m,$=b,k=I):(d=h,S=c,R=g,F=u,L=m,z=y,$=I,k=b)):E>=T?(D=c,V=u,H=y,K=b,c>=0?(d=h,S=l,R=g,F=f,L=m,z=_,$=I,k=p):(d=l,S=h,R=f,F=g,L=_,z=m,$=p,k=I)):(D=h,V=g,H=m,K=I,h>=0?(d=l,S=c,R=f,F=u,L=_,z=y,$=p,k=b):(d=c,S=l,R=u,F=f,L=y,z=_,$=b,k=p)),D===0)return null;let W=d/D,Q=S/D,gt=1/D,_t=R-W*V,kt=F-Q*V,Z=L-W*H,ft=z-Q*H,vt=$-W*K,At=k-Q*K,pt=vt*ft-At*Z,Ut=_t*At-kt*vt,ce=Z*kt-ft*_t;if(s){if(pt<0||Ut<0||ce<0)return null}else if((pt<0||Ut<0||ce<0)&&(pt>0||Ut>0||ce>0))return null;let Et=pt+Ut+ce;if(Et===0)return null;let Jt=gt*(pt*V+Ut*H+ce*K);return(Et>0?Jt<0:Jt>0)?null:this.at(Jt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yc=new re,li=new kr,hr=new Hi,Mc=new B,ur=new B,dr=new B,fr=new B,Sc=new B,bc=new B,Tc=new B,pr=new zt,mr=new zt,gr=new zt,Fo=new Qt,_r=new Qt,Ac=new B,xr=new B,de=class extends Le{constructor(t=new Xn,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){_r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Fo.fromBufferAttribute(a[c],e),o?_r.addScaledVector(Fo,f):_r.addScaledVector(Fo.sub(n),f))}n.add(_r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(hr.containsPoint(li.origin)===!1&&(li.intersectSphere(hr,Mc)===null||li.origin.distanceToSquared(Mc)>(t.far-t.near)**2))&&(yc.copy(r).invert(),li.copy(t.ray).applyMatrix4(yc),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],p=a[m.materialIndex],b=Math.max(m.start,g.start),I=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let A=b,E=I;A<E;A+=3){let T=o.getX(A),d=o.getX(A+1),S=o.getX(A+2);s=vr(this,p,t,n,c,h,f,T,d,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let m=_,p=y;m<p;m+=3){let b=o.getX(m),I=o.getX(m+1),A=o.getX(m+2);s=vr(this,a,t,n,c,h,f,b,I,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],p=a[m.materialIndex],b=Math.max(m.start,g.start),I=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let A=b,E=I;A<E;A+=3){let T=A,d=A+1,S=A+2;s=vr(this,p,t,n,c,h,f,T,d,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let m=_,p=y;m<p;m+=3){let b=m,I=m+1,A=m+2;s=vr(this,a,t,n,c,h,f,b,I,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Xu(i,t,e,n,s,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Qn,o),l===null)return null;xr.copy(o),xr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xr);return c<e.near||c>e.far?null:{distance:c,point:xr.clone(),object:i}}function vr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ur),i.getVertexAttribute("position",l,dr),i.getVertexAttribute("position",c,fr);let h=Xu(i,t,e,n,ur,dr,fr,Ac);if(h){let f=new B;ms.getBarycoord(Ac,ur,dr,fr,f),s&&(i.getVertexAttribute("uv",o,pr),i.getVertexAttribute("uv",l,mr),i.getVertexAttribute("uv",c,gr),h.uv=new zt().addScaledVector(pr,f.x).addScaledVector(mr,f.y).addScaledVector(gr,f.z)),r&&(i.getVertexAttribute("uv1",o,pr),i.getVertexAttribute("uv1",l,mr),i.getVertexAttribute("uv1",c,gr),h.uv1=new zt().addScaledVector(pr,f.x).addScaledVector(mr,f.y).addScaledVector(gr,f.z)),a&&(i.getVertexAttribute("normal",o,Sc),i.getVertexAttribute("normal",l,bc),i.getVertexAttribute("normal",c,Tc),h.normal=new B().addScaledVector(Sc,f.x).addScaledVector(bc,f.y).addScaledVector(Tc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};ms.getNormal(ur,dr,fr,u.normal),h.face=u,h.barycoord=f}return h}var Vr=class extends xe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ae,h=ae,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=new Hi,qu=new zt(.5,.5),yr=new B,qn=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],g=r[7],_=r[8],y=r[9],m=r[10],p=r[11],b=r[12],I=r[13],A=r[14],E=r[15];if(s[0].setComponents(c-a,g-h,p-_,E-b).normalize(),s[1].setComponents(c+a,g+h,p+_,E+b).normalize(),s[2].setComponents(c+o,g+f,p+y,E+I).normalize(),s[3].setComponents(c-o,g-f,p-y,E-I).normalize(),n)s[4].setComponents(l,u,m,A).normalize(),s[5].setComponents(c-l,g-u,p-m,E-A).normalize();else if(s[4].setComponents(c-l,g-u,p-m,E-A).normalize(),e===qe)s[5].setComponents(c+l,g+u,p+m,E+A).normalize();else if(e===Bi)s[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);let e=qu.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yr.x=s.normal.x>0?t.max.x:t.min.x,yr.y=s.normal.y>0?t.max.y:t.min.y,yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wc=new re,Hr=class i{constructor(){this.coordinateSystem=qe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qn),n[s].setFromProjectionMatrix(wc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xs=class extends xe{constructor(t=[],e=Fn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wi=class extends xe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends xe{constructor(t,e,n=hn,s,r,a,o=ae,l=ae,c,h=xn,f=1){if(h!==xn&&h!==Sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ki(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vs=class extends Un{constructor(t,e=hn,n=Fn,s,r,a=ae,o=ae,l,c=xn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ys=class extends xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class i extends Xn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(f,2));function _(y,m,p,b,I,A,E,T,d,S,D){let R=A/d,F=E/S,V=A/2,L=E/2,z=T/2,H=d+1,$=S+1,k=0,K=0,W=new B;for(let Q=0;Q<$;Q++){let gt=Q*F-L;for(let _t=0;_t<H;_t++){let kt=_t*R-V;W[y]=kt*b,W[m]=gt*I,W[p]=z,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[p]=T>0?1:-1,h.push(W.x,W.y,W.z),f.push(_t/d),f.push(1-Q/S),k+=1}}for(let Q=0;Q<S;Q++)for(let gt=0;gt<d;gt++){let _t=u+gt+H*Q,kt=u+gt+H*(Q+1),Z=u+(gt+1)+H*(Q+1),ft=u+(gt+1)+H*Q;l.push(_t,kt,ft),l.push(kt,Z,ft),K+=6}o.addGroup(g,K,D),g+=K,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Je=class i extends Xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,g=[],_=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*u-a;for(let I=0;I<c;I++){let A=I*f-r;_.push(A,-b,0),y.push(0,0,1),m.push(I/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let I=b+c*p,A=b+c*(p+1),E=b+1+c*(p+1),T=b+1+c*p;g.push(I,A,T),g.push(A,E,T)}this.setIndex(g),this.setAttribute("position",new Ze(_,3)),this.setAttribute("normal",new Ze(y,3)),this.setAttribute("uv",new Ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ms=class extends Dn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new wt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ec(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ec(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=gi(i[e]);for(let s in n)t[s]=n[s]}return t}function Ec(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var xh={clone:gi,merge:Ce},Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=Ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gi(t.uniforms),this.uniformsGroups=Yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wr=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xi=class extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ss=class extends Xi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ye('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ye('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xr=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qr=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Li(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zo,endingEnd:zo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Go:r=t,o=2*e-n;break;case ko:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Go:a=t,l=2*n-e;break;case ko:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,p=-u*m+2*u*y-u*_,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*_+1,I=(-1-g)*m+(1.5+g)*y+.5*_,A=g*m-g*y;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+b*a[c+E]+I*a[l+E]+A*a[f+E];return r}},Zr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Jr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$r=class extends Zn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*_;return r}let u=o*2,g=t-1;for(let _=0;_!==o;++_){let y=a[c+_],m=a[l+_],p=g*u+_*2,b=f[p],I=f[p+1],A=t*u+_*2,E=h[A],T=h[A+1],d=Ku(n,e,b,E,s);r[_]=vh(d,y,I,T,m)}return r}};function vh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $u(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ku(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=vh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$u(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Li(e,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Li(t.times,Array),values:Li(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mr(t.settings)&&(n.settings={inTangents:Li(t.settings.inTangents,Array),outTangents:Li(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $r(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cs:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Ar:e=this.InterpolantFactoryMethodSmooth;break;case Bo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Ar;case this.InterpolantFactoryMethodBezier:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mr(this.settings)&&(Rc(this.settings.inTangents,t),Rc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mr(this.settings)&&(Cc(this.settings.inTangents,t),Cc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){It("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Tu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ar,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,g=f+n;for(let _=0;_!==n;++_){let y=e[f+_];if(y!==e[u+_]||y!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ze.prototype.ValueTypeName="";ze.prototype.TimeBufferType=Float32Array;ze.prototype.ValueBufferType=Float32Array;ze.prototype.DefaultInterpolation=Or;var Jn=class extends ze{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=cs;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}};Kr.prototype.ValueTypeName="color";var Qr=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}};Qr.prototype.ValueTypeName="number";var jr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},bs=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jr(this.times,this.values,this.getValueSize(),t)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends ze{constructor(t,e,n){super(t,e,n)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=cs;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}};ta.prototype.ValueTypeName="vector";var Er={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ic(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ic(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ic(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ea=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let g=c[f],_=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yh=new ea,qi=class{constructor(t){this.manager=t!==void 0?t:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di=new WeakMap,na=class extends qi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Er.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Di.get(a);f===void 0&&(f=[],Di.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=zi("img");function l(){h(),e&&e(this);let f=Di.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onLoad&&g.onLoad(this)}Di.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Er.remove(`image:${t}`);let u=Di.get(this)||[];for(let g=0;g<u.length;g++){let _=u[g];_.onError&&_.onError(f)}Di.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Er.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ts=class extends qi{constructor(t){super(t)}load(t,e,n,s){let r=new xe,a=new na(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},As=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Oo=new re,Pc=new B,Lc=new B,ws=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Ne,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qn,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Bi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sr=new B,br=new yn,mn=new B,Es=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sr,br,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,br,mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sr,br,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,br,mn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hn=new B,Dc=new zt,Nc=new zt,Re=class extends Es{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,Dc,Nc),e.subVectors(Nc,Dc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vo=class extends ws{constructor(){super(new Re(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ds*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Rs=class extends As{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vo}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ui=class extends Es{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ho=class extends ws{constructor(){super(new ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends As{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Ho}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=-90,Ui=1,Zi=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Ni,Ui,t,e);s.layers=this.layers,this.add(s);let r=new Re(Ni,Ui,t,e);r.layers=this.layers,this.add(r);let a=new Re(Ni,Ui,t,e);a.layers=this.layers,this.add(a);let o=new Re(Ni,Ui,t,e);o.layers=this.layers,this.add(o);let l=new Re(Ni,Ui,t,e);l.layers=this.layers,this.add(l);let c=new Re(Ni,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ia=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bl="\\[\\]\\.:\\/",Qu=new RegExp("["+bl+"]","g"),Tl="[^"+bl+"]",ju="[^"+bl.replace("\\.","")+"]",td=/((?:WC+[\/:])*)/.source.replace("WC",Tl),ed=/(WCOD+)?/.source.replace("WCOD",ju),nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),sd=new RegExp("^"+td+ed+nd+id+"$"),rd=["material","materials","bones","map"],Tr=["__proto__","constructor","prototype"],Wo=class{constructor(t,e,n){let s=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qu,"")}static parseTrackName(t){let e=sd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tr.includes(n)||Tr.includes(e.objectIndex)||Tr.includes(s)||Tr.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=Wo;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g0=new Float32Array(1);var Xo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Al(i,t,e,n){let s=ad(n);switch(e){case ul:return i*t;case fl:return i*t/s.components*s.byteLength;case la:return i*t/s.components*s.byteLength;case ti:return i*t*2/s.components*s.byteLength;case ca:return i*t*2/s.components*s.byteLength;case dl:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case ha:return i*t*4/s.components*s.byteLength;case Ds:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Us:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:case pa:return Math.max(i,16)*Math.max(t,8)/4;case ua:case fa:return Math.max(i,8)*Math.max(t,8)/2;case ma:case ga:case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case Os:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ua:case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bs:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ad(i){switch(i){case Ne:case ol:return{byteLength:1,components:1};case $i:case ll:case un:return{byteLength:2,components:1};case aa:case oa:return{byteLength:2,components:4};case hn:case ra:case Ke:return{byteLength:4,components:1};case cl:case hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ld(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let y=u[g],m=u[_];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++g,u[g]=m)}u.length=g+1;for(let _=0,y=u.length;_<y;_++){let m=u[_];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tf=`#ifdef USE_ANISOTROPY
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,of=`uniform sampler2D dfgLUT;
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
}`,lf=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vf=`#if defined( USE_POINTS_UV )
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
#endif`,yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zf=`float getShadowMask() {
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
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform float backgroundBlurriness;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,xp=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Ep=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Ip=`#define NORMAL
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
}`,Pp=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Up=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,kp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:vd,beginnormal_vertex:yd,bsdfs:Md,iridescence_fragment:Sd,bumpmap_pars_fragment:bd,clipping_planes_fragment:Td,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Ed,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Id,color_vertex:Pd,common:Ld,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Nd,displacementmap_vertex:Ud,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:Bd,colorspace_pars_fragment:zd,envmap_fragment:Gd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Vd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:tf,envmap_vertex:Wd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:Zd,gradientmap_pars_fragment:Jd,lightmap_pars_fragment:$d,lights_lambert_fragment:Kd,lights_lambert_pars_fragment:Qd,lights_pars_begin:jd,lights_toon_fragment:ef,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:af,lights_physical_pars_fragment:of,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:hf,lightprobes_pars_fragment:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:_f,map_particle_fragment:xf,map_particle_pars_fragment:vf,metalnessmap_fragment:yf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:Sf,morphcolor_vertex:bf,morphnormal_vertex:Tf,morphtarget_pars_vertex:Af,morphtarget_vertex:wf,normal_fragment_begin:Ef,normal_fragment_maps:Rf,normal_pars_fragment:Cf,normal_pars_vertex:If,normal_vertex:Pf,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Nf,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:Bf,premultiplied_alpha_fragment:zf,project_vertex:Gf,dithering_fragment:kf,dithering_pars_fragment:Vf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:qf,shadowmap_vertex:Yf,shadowmask_pars_fragment:Zf,skinbase_vertex:Jf,skinning_pars_vertex:$f,skinning_vertex:Kf,skinnormal_vertex:Qf,specularmap_fragment:jf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distance_vert:_p,distance_frag:xp,equirect_vert:vp,equirect_frag:yp,linedashed_vert:Mp,linedashed_frag:Sp,meshbasic_vert:bp,meshbasic_frag:Tp,meshlambert_vert:Ap,meshlambert_frag:wp,meshmatcap_vert:Ep,meshmatcap_frag:Rp,meshnormal_vert:Cp,meshnormal_frag:Ip,meshphong_vert:Pp,meshphong_frag:Lp,meshphysical_vert:Dp,meshphysical_frag:Np,meshtoon_vert:Up,meshtoon_frag:Fp,points_vert:Op,points_frag:Bp,shadow_vert:zp,shadow_frag:Gp,sprite_vert:kp,sprite_frag:Vp},Vs=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:di});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=be),new Zi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zi(1,10,null),this._boxMesh=new de(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fn||t.mapping===jn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ya(i,t,e){return new Vs(i,{minFilter:pi,generateMipmaps:t,type:un,colorSpace:hs,depthBuffer:e})}function ji(i,t,e){return new $e({name:i,uniforms:t,vertexShader:Bt.cube_vert,fragmentShader:e,side:De,blending:di,depthTest:!1,depthWrite:!1})}function Mh(i){return ji(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sh(i){return ji(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hp=256,bh=256,Wp=512,Rl=class{constructor(t){this._cubeMapGenerator=new qa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ha(6/r),16),Hp),o=Math.min(2*a,bh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ya(a,!1,!1),n.texture.minFilter=be);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xp());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fn||t.mapping===jn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ha(s),bh),Wp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ya(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xp(){return ji("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ce([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ce([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ce([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ce([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ce([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ce([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ce([dt.points,dt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ce([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ce([dt.common,dt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ce([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ce([dt.sprite,dt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Ce([dt.common,dt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Ce([dt.lights,dt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Tn.physical={uniforms:Ce([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var Wa={r:0,b:0,g:0},qp=new re,Hh=new Dt;Hh.set(-1,0,0,0,1,0,0,0,1);function Yp(i,t,e,n,s,r){let a=new wt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,g=new WeakMap,_=null;function y(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let d=T.mapping;(d===Fn||d===jn||d===Ps||d===Ls)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(E):T=t.get(T)}return T}function m(E){let T=E.background,d=g.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(E,d));let S=E.backgroundBlurriness;if(d.texture!==T||d.version!==T.pmremVersion||d.blurriness!==S){let D=T.image;if(!(D&&(T.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new Rl(i)),d.renderTarget=_.fromTexture(T,S,d.renderTarget),d.texture!==T&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),T.addEventListener("dispose",d.onTextureDispose),d.texture=T),d.version=T.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function p(E){let T=!1,d=y(E);d===null?I(a,o):d&&d.isColor&&(I(d,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,T){let d=y(T);d&&d.isCubeTexture?(c===void 0&&(c=new de(new Yn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:gi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(T.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hh),c.material.toneMapped=Xt.getTransfer(d.colorSpace)!==Zt,(h!==d||f!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new de(new Je(2,2),new $e({name:"BackgroundMaterial",uniforms:gi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(d.colorSpace)!==Zt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function I(E,T){E.getRGB(Wa,Sl(i)),e.buffers.color.setClear(Wa.r,Wa.g,Wa.b,T,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,I(a,o)},render:p,addToRenderList:b,dispose:A}}function Zp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,V,L,z,H){let $=!1,k=f(F,z,L,V);r!==k&&(r=k,c(r.object)),$=g(F,z,L,H),$&&_(F,z,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,A(F,V,L,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,V,L,z){let H=z.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let k=F.isInstancedMesh===!0?F.id:0,K=$[k];K===void 0&&(K={},$[k]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let Q=W[H];return Q===void 0&&(Q=u(l()),W[H]=Q),Q}function u(F){let V=[],L=[],z=[];for(let H=0;H<e;H++)V[H]=0,L[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:L,attributeDivisors:z,object:F,attributes:{},index:null}}function g(F,V,L,z){let H=r.attributes,$=V.attributes,k=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=H[W],_t=$[W];if(_t===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(_t=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(_t=F.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function _(F,V,L,z){let H={},$=V.attributes,k=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=$[W];gt===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(gt=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(gt=F.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),H[W]=_t,k++}r.attributes=H,r.attributesNum=k,r.index=z}function y(){let F=r.newAttributes;for(let V=0,L=F.length;V<L;V++)F[V]=0}function m(F){p(F,0)}function p(F,V){let L=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;L[F]=1,z[F]===0&&(i.enableVertexAttribArray(F),z[F]=1),H[F]!==V&&(i.vertexAttribDivisor(F,V),H[F]=V)}function b(){let F=r.newAttributes,V=r.enabledAttributes;for(let L=0,z=V.length;L<z;L++)V[L]!==F[L]&&(i.disableVertexAttribArray(L),V[L]=0)}function I(F,V,L,z,H,$,k){k===!0?i.vertexAttribIPointer(F,V,L,H,$):i.vertexAttribPointer(F,V,L,z,H,$)}function A(F,V,L,z){y();let H=z.attributes,$=L.getAttributes(),k=V.defaultAttributeValues;for(let K in $){let W=$[K];if(W.location>=0){let Q=H[K];if(Q===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,kt=t.get(Q);if(kt===void 0)continue;let Z=kt.buffer,ft=kt.type,vt=kt.bytesPerElement,At=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===ra;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Ut=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ce=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et,pt.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Et=0;Et<W.locationSize;Et++)m(W.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Et=0;Et<W.locationSize;Et++)I(W.location+Et,_t/W.locationSize,ft,gt,Ut*vt,(ce+_t/W.locationSize*Et)*vt,At)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt,Q.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<W.locationSize;pt++)I(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,At)}}else if(k!==void 0){let gt=k[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}b()}function E(){D();for(let F in n){let V=n[F];for(let L in V){let z=V[L];for(let H in z){let $=z[H];for(let k in $)h($[k].object),delete $[k];delete z[H]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;let V=n[F.id];for(let L in V){let z=V[L];for(let H in z){let $=z[H];for(let k in $)h($[k].object),delete $[k];delete z[H]}}delete n[F.id]}function d(F){for(let V in n){let L=n[V];for(let z in L){let H=L[z];if(H[F.id]===void 0)continue;let $=H[F.id];for(let k in $)h($[k].object),delete $[k];delete H[F.id]}}}function S(F){for(let V in n){let L=n[V],z=F.isInstancedMesh===!0?F.id:0,H=L[z];if(H!==void 0){for(let $ in H){let k=H[$];for(let K in k)h(k[K].object),delete k[K];delete H[$]}delete L[z],Object.keys(L).length===0&&delete n[V]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Jp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $p(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==dn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let S=d===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Ne&&d!==Ke&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:A,maxSamples:E,samples:T}}function Kp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ln,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||n!==0||s;return s=u,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,g){let _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,I=b*4,A=p.clippingState||null;l.value=A,A=h(_,u,I,g);for(let E=0;E!==I;++E)A[E]=e[E];p.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,g,_){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let p=g+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let I=0,A=g;I!==y;++I,A+=4)a.copy(f[I]).applyMatrix4(b,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Th=256,Qp=3,jp=20,Wh=256,Xh=16,tm=3,em=new B,nm=new wt,Qi=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=em}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(nm));let m=new Zi(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Th,Ha(t))}_fromTexture(t,e){t.mapping===Fn||t.mapping===jn?this._setSize(t.image.length===0?Th:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ya(t,!1,!1),n=Math.log2(t)-Qp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ya(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=im(),this._integrationMaterial=sm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function im(){return ji("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wh}u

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
	`)}function sm(){return ji("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xh}},`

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
	`)}function rm(){return ji("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jp}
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
	`)}function am(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ps||g===Ls)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Vs(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===Ps||g===Ls,y=g===Fn||g===jn;if(_||y){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Qi(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return _&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Qi(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,g){return g===Ps?u.mapping=Fn:g===Ls&&(u.mapping=jn),u}function l(u){let g=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function om(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ye("WebGLRenderer: "+n+" extension not supported."),s}}}function lm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function f(_){let y=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let b=y!==null?y.count:m.count-1,I=m.count>=65535?_s:gs,A=new I(Math.ceil(b/3)*6,1),E=A.array;if(y!==null){let d=y.array;p=y.version;for(let S=0,D=0;S<b;S+=3){let R=d[S+0],F=d[S+1],V=d[S+2];E[D++]=R,E[D++]=F,E[D++]=F,E[D++]=V,E[D++]=V,E[D++]=R}}else{p=m.version;for(let d=0,S=0;d<b;d+=3){let D=d+0,R=d+1,F=d+2;E[S++]=D,E[S++]=R,E[S++]=R,E[S++]=F,E[S++]=F,E[S++]=D}}A.version=p;let T=r.get(_);T&&t.remove(T),r.set(_,A)}function u(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&f(_)}else f(_);return r.get(_)}function g(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function cm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let y=0;for(let m=0;m<g;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function um(i,t,e){let n=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let D=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],I=0;g===!0&&(I=1),_===!0&&(I=2),y===!0&&(I=3);let A=o.attributes.position.count*I,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let T=new Float32Array(A*E*4*f),d=new fs(T,A,E,f);d.type=Ke,d.needsUpdate=!0;let S=I*4;for(let R=0;R<f;R++){let F=m[R],V=p[R],L=b[R],z=A*E*4*R;for(let H=0;H<F.count;H++){let $=H*S;g===!0&&(s.fromBufferAttribute(F,H),T[z+$+0]=s.x,T[z+$+1]=s.y,T[z+$+2]=s.z,T[z+$+3]=0),_===!0&&(s.fromBufferAttribute(V,H),T[z+$+4]=s.x,T[z+$+5]=s.y,T[z+$+6]=s.z,T[z+$+7]=0),y===!0&&(s.fromBufferAttribute(L,H),T[z+$+8]=s.x,T[z+$+9]=s.y,T[z+$+10]=s.z,T[z+$+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new zt(A,E)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fm={[jo]:"LINEAR_TONE_MAPPING",[tl]:"REINHARD_TONE_MAPPING",[el]:"CINEON_TONE_MAPPING",[nl]:"ACES_FILMIC_TONE_MAPPING",[sl]:"AGX_TONE_MAPPING",[Is]:"NEUTRAL_TONE_MAPPING",[il]:"CUSTOM_TONE_MAPPING"};function pm(i,t,e,n,s,r){let a=new Be(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xn;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let f=new Wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new de(h,f),g=new ui(-1,1,1,-1,0,1),_=null,y=null,m=!1,p,b=null,I=[],A=!1,E=performance.now();this.setSize=function(T,d){a.setSize(T,d),o!==null&&o.setSize(T,d),l!==null&&l.setSize(T,d);for(let S=0;S<I.length;S++){let D=I[S];D.setSize&&D.setSize(T,d)}},this.setEffects=function(T){I=T,A=I.length>0&&I[0].isRenderPass===!0;let d=a.width,S=a.height;I.length>0&&o===null&&(o=new Be(d,S,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new Be(d,S,{type:un,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&I.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Un(d,S),r===!0&&(c.format=Sn,c.type=mi)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<I.length;R++){let F=I[R];F.setSize&&F.setSize(d,S),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,d){if(m||T.toneMapping===Mn&&I.length===0)return!1;if(b=d,d!==null){let S=d.width,D=d.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return A===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Mn,!0},this.hasRenderPass=function(){return A},this.end=function(T){T.toneMapping=p,m=!0;let d=performance.now(),S=(d-E)/1e3;E=d;let D=a,R=o;for(let F=0;F<I.length;F++){let V=I[F];V.enabled!==!1&&(V.render(T,R,D,S),V.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(_!==T.outputColorSpace||y!==T.toneMapping){_=T.outputColorSpace,y=T.toneMapping,f.defines={},Xt.getTransfer(_)===Zt&&(f.defines.SRGB_TRANSFER="");let F=fm[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,T.setRenderTarget(b),T.render(u,g),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var qh=new xe,Yh=new Un(1,1),Zh=new vs(1),Jh=new fs,$h=new Gr,Kh=new xs,Ah=[],wh=[],Eh=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ah[s];if(r===void 0&&(r=new Float32Array(s),Ah[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ja(i,t){let e=wh[t];e===void 0&&(e=new Int32Array(t),wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),ge(e,n)}}function ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),ge(e,n)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),ge(e,n)}}function Sm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function $a(i){return i.version===0&&(i.compareFunction=xl,i.needsUpdate=!0),i}function Im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$a(Yh):r=qh,e.setTexture2D(t||r,s)}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$h,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$a(Zh):r=Kh,e.setTextureCube(t||r,s)}function Dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jh,s)}function Nm(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return vm;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return wm;case 36294:return Em;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Um(i,t){i.uniform1fv(this.addr,t)}function Fm(i,t){let e=ts(t,this.size,2);i.uniform2fv(this.addr,e)}function Om(i,t){let e=ts(t,this.size,3);i.uniform3fv(this.addr,e)}function Bm(i,t){let e=ts(t,this.size,4);i.uniform4fv(this.addr,e)}function zm(i,t){let e=ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gm(i,t){let e=ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function km(i,t){let e=ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vm(i,t){i.uniform1iv(this.addr,t)}function Hm(i,t){i.uniform2iv(this.addr,t)}function Wm(i,t){i.uniform3iv(this.addr,t)}function Xm(i,t){i.uniform4iv(this.addr,t)}function qm(i,t){i.uniform1uiv(this.addr,t)}function Ym(i,t){i.uniform2uiv(this.addr,t)}function Zm(i,t){i.uniform3uiv(this.addr,t)}function Jm(i,t){i.uniform4uiv(this.addr,t)}function $m(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$a(Yh):a=qh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Km(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$h,r[a])}function Qm(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$a(Zh):a=Kh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function jm(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jh,r[a])}function tg(i){switch(i){case 5126:return Um;case 35664:return Fm;case 35665:return Om;case 35666:return Bm;case 35674:return zm;case 35675:return Gm;case 35676:return km;case 5124:case 35670:return Vm;case 35667:case 35671:return Hm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return Zm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return jm}}var Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nm(e.type)}},Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tg(e.type)}},Pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function Ih(i,t){i.seq.push(t),i.map[t.id]=t}function eg(i,t,e){let n=i.name,s=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),a=wl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ih(e,c===void 0?new Cl(o,i,t):new Il(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Pl(o),Ih(e,f)),e=f}}}var Ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);eg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ph(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ng=37297,ig=0;function sg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Lh=new Dt;function rg(i){Xt._getMatrix(Lh,Xt.workingColorSpace,i);let t=`mat3( ${Lh.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case us:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sg(i.getShaderSource(t),o)}else return r}function ag(i,t){let e=rg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var og={[jo]:"Linear",[tl]:"Reinhard",[el]:"Cineon",[nl]:"ACESFilmic",[sl]:"AgX",[Is]:"Neutral",[il]:"Custom"};function lg(i,t){let e=og[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xa=new B;function cg(){Xt.getLuminanceCoefficients(Xa);let i=Xa.x.toFixed(4),t=Xa.y.toFixed(4),e=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function ug(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ks(i){return i!==""}function Nh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(fg,pg)}function pg(i,t){let e=Bt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ll(e)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(mg,gg)}function gg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _g={[Cs]:"SHADOWMAP_TYPE_PCF",[Kn]:"SHADOWMAP_TYPE_VSM"};function xg(i){return _g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vg={[jn]:"ENVMAP_MODE_REFRACTION"};function yg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mg={[Qo]:"ENVMAP_BLENDING_MULTIPLY",[nh]:"ENVMAP_BLENDING_MIX",[ih]:"ENVMAP_BLENDING_ADD"};function Sg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mg[i.combine]||"ENVMAP_BLENDING_NONE"}function bg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yg(e),f=Sg(e),u=hg(e),g=ug(r),_=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),m.length>0&&(m+=`
`)):(y=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),m=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Mn?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,ag("linearToOutputTexel",e.outputColorSpace),cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=Ll(a),a=Nh(a,e),a=Uh(a,e),o=Ll(o),o=Nh(o,e),o=Uh(o,e),a=Fh(a),o=Fh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+y+a,I=p+m+o,A=Ph(s,s.VERTEX_SHADER,b),E=Ph(s,s.FRAGMENT_SHADER,I);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(E)||"",z=F.trim(),H=V.trim(),$=L.trim(),k=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let W=Dh(s,A,"vertex"),Q=Dh(s,E,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+Q)}else z!==""?Lt("WebGLProgram: Program Info Log:",z):(H===""||$==="")&&(K=!1);K&&(R.diagnostics={runnable:k,programLog:z,vertexShader:{log:H,prefix:y},fragmentShader:{log:$,prefix:m}})}s.deleteShader(A),s.deleteShader(E),d=new Ki(s,_),S=dg(s,_)}let d;this.getUniforms=function(){return d===void 0&&T(this),d};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,ng)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ig++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var Tg=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nl(t),e.set(t,n)),n}},Nl=class{constructor(t){this.id=Tg++,this.code=t,this.usedTimes=0}};function Ag(i){return i===ti||i===Os||i===Bs}function wg(i,t,e,n,s,r){let a=new ps,o=new Dl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,S,D,R,F,V){let L=R.fog,z=F.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,$=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,k=t.get(d.envMap||H,$),K=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Lt("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;z.morphAttributes.position!==void 0&&(_t=1),z.morphAttributes.normal!==void 0&&(_t=2),z.morphAttributes.color!==void 0&&(_t=3);let kt,Z,ft,vt;if(K){let ut=Tn[K];kt=ut.vertexShader,Z=ut.fragmentShader}else{kt=d.vertexShader,Z=d.fragmentShader;let ut=o.getVertexShaderStage(d),Ot=o.getFragmentShaderStage(d);o.update(d,ut,Ot),ft=ut.id,vt=Ot.id}let At=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ut=F.isInstancedMesh===!0,ce=F.isBatchedMesh===!0,Et=!!d.map,Jt=!!d.matcap,ee=!!k,Ht=ee&&k.isPMREMTexture===!0,ye=!!d.aoMap,oe=!!d.lightMap,ke=!!d.bumpMap&&d.wireframe===!1,ne=!!d.normalMap,tn=!!d.displacementMap,Me=!!d.emissiveMap,Ue=!!d.metalnessMap,Ve=!!d.roughnessMap,He=d.anisotropy>0,P=d.clearcoat>0,We=d.diffuseRoughness>0,ie=d.dispersion>0,se=d.retroreflectivity>0,rt=d.iridescence>0,fe=d.sheen>0,Rt=d.transmission>0,Nt=He&&!!d.anisotropyMap,M=P&&!!d.clearcoatMap,x=P&&!!d.clearcoatNormalMap,N=P&&!!d.clearcoatRoughnessMap,j=We&&!!d.diffuseRoughnessMap,J=rt&&!!d.iridescenceMap,it=rt&&!!d.iridescenceThicknessMap,at=fe&&!!d.sheenColorMap,q=fe&&!!d.sheenRoughnessMap,Y=!!d.specularMap,st=!!d.specularColorMap,xt=!!d.specularIntensityMap,w=Rt&&!!d.transmissionMap,X=Rt&&!!d.thicknessMap,tt=!!d.gradientMap,nt=!!d.alphaMap,ct=d.alphaTest>0,ht=!!d.alphaHash,Ct=!!d.extensions,et=Mn;d.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ft=Ht?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,bt={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:kt,fragmentShader:Z,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:ce,batchingColor:ce&&F._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&F.instanceColor!==null,instancingMorph:Ut&&F.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Et,matcap:Jt,envMap:ee,envMapMode:ee&&k.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Ft.length-1:null,envMapSize:Ht?Ft[0].width:null,aoMap:ye,lightMap:oe,bumpMap:ke,normalMap:ne,displacementMap:tn,emissiveMap:Me,normalMapObjectSpace:ne&&d.normalMapType===ah,normalMapTangentSpace:ne&&d.normalMapType===ka,packedNormalMap:ne&&d.normalMapType===ka&&Ag(d.normalMap.format),metalnessMap:Ue,roughnessMap:Ve,anisotropy:He,anisotropyMap:Nt,clearcoat:P,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:N,diffuseRoughness:We,diffuseRoughnessMap:j,dispersion:ie,retroreflection:se,iridescence:rt,iridescenceMap:J,iridescenceThicknessMap:it,sheen:fe,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:xt,transmission:Rt,transmissionMap:w,thicknessMap:X,gradientMap:tt,opaque:d.transparent===!1&&d.blending===Ji&&d.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:d.combine,mapUv:Et&&g(d.map.channel),aoMapUv:ye&&g(d.aoMap.channel),lightMapUv:oe&&g(d.lightMap.channel),bumpMapUv:ke&&g(d.bumpMap.channel),normalMapUv:ne&&g(d.normalMap.channel),displacementMapUv:tn&&g(d.displacementMap.channel),emissiveMapUv:Me&&g(d.emissiveMap.channel),metalnessMapUv:Ue&&g(d.metalnessMap.channel),roughnessMapUv:Ve&&g(d.roughnessMap.channel),anisotropyMapUv:Nt&&g(d.anisotropyMap.channel),clearcoatMapUv:M&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:J&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(d.sheenRoughnessMap.channel),specularMapUv:Y&&g(d.specularMap.channel),specularColorMapUv:st&&g(d.specularColorMap.channel),specularIntensityMapUv:xt&&g(d.specularIntensityMap.channel),transmissionMapUv:w&&g(d.transmissionMap.channel),thicknessMapUv:X&&g(d.thicknessMap.channel),alphaMapUv:nt&&g(d.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ne||He),vertexNormals:!!z.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(Et||nt),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||z.attributes.normal===void 0&&ne===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Et&&d.map.isVideoTexture===!0&&Xt.getTransfer(d.map.colorSpace)===Zt,decodeVideoTextureEmissive:Me&&d.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(d.emissiveMap.colorSpace)===Zt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ge,flipSided:d.side===De,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ct&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&d.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function y(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)S.push(D),S.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(m(S,d),p(S,d)),S.push(d.customProgramCacheKey),S.join()}function m(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function p(d,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function b(d){let S=u[d.type],D;if(S){let R=Tn[S];D=xh.clone(R.uniforms)}else D=d.uniforms;return D}function I(d,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new bg(i,S,d,s),c.push(D),h.set(S,D)),D}function A(d){if(--d.usedTimes===0){let S=c.indexOf(d);c[S]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:b,acquireProgram:I,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:T}}function Eg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,y,m,p){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[t]=b):(b.id=u.id,b.object=u,b.geometry=g,b.material=_,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=m,b.group=p),t++,b}function l(u,g,_,y,m,p,b){b.reversedDepth===!0&&(m=-m);let I=o(u,g,_,y,m,p);_.transmission>0?n.push(I):_.transparent===!0?s.push(I):e.push(I)}function c(u,g,_,y,m,p){let b=o(u,g,_,y,m,p);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,g){e.length>1&&e.sort(u||Rg),n.length>1&&n.sort(g||Bh),s.length>1&&s.sort(g||Bh)}function f(){for(let u=t,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Cg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new zh,i.set(n,[a])):s>=r.length?(a=new zh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new wt};break;case"SpotLight":e={position:new B,direction:new B,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lg=0;function Dg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ng(i){let t=new Ig,e=Pg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new re,a=new re;function o(c){let h=0,f=0,u=0,g=0,_=0,y=0,m=0,p=0,b=0,I=0,A=0,E=0,T=0,d=0,S=0,D=0;c.sort(Dg);for(let F=0,V=c.length;F<V;F++){let L=c[F],z=L.color,H=L.intensity,$=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ti?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*H,f+=z.g*H,u+=z.b*H;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=k;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[y+_t]=W.getMatrix(_t),n.sunShadowCascade[y+_t]=W._cascadeData[_t];y+=gt,_++}n.sun[g]=K,g++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=K,m++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(z).multiplyScalar(H),K.distance=$,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[b]=K;let W=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[b]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=k,d++}b++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(z).multiplyScalar(H),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[I]=K,I++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=L.shadow.matrix,T++}n.point[p]=K,p++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(H),K.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[A]=K,A++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==g||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==b||R.rectAreaLength!==I||R.hemiLength!==A||R.numSunShadows!==_||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==d||R.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=m,n.spot.length=b,n.rectArea.length=I,n.point.length=p,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,R.sunLength=g,R.directionalLength=m,R.pointLength=p,R.spotLength=b,R.rectAreaLength=I,R.hemiLength=A,R.numSunShadows=_,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=d,R.numSpotMaps=S,n.version=Lg++)}function l(c,h){let f=0,u=0,g=0,_=0,y=0,m=0,p=h.matrixWorldInverse;for(let b=0,I=c.length;b<I;b++){let A=c[b];if(A.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(p),f++}else if(A.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(A.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),_++}else if(A.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(p),g++}else if(A.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Gh(i){let t=new Ng(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ug(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gh(i),t.set(s,[o])):r>=a.length?(o=new Gh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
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
}`,Bg=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],zg=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],kh=new re,Gs=new B,El=new B;function Gg(i,t,e){let n=new qn,s=new zt,r=new zt,a=new Qt,o=new Xr,l=new qr,c={},h=e.maxTextureSize,f={[Qn]:De,[De]:Qn,[Ge]:Ge},u=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Fg,fragmentShader:Og}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new Xn;_.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new de(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let p=this.type;this.render=function(T,d,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Oc&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),V=i.state;V.setBlending(di),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let L=p!==this.type;L&&d.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=T.length;z<H;z++){let $=T[z],k=$.shadow;if(k===void 0){Lt("WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Kn){if($.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Be(s.x,s.y,{format:ti,type:un,minFilter:be,magFilter:be,generateMipmaps:!1}),k.map.texture.name=$.name+".shadowMap",k.map.depthTexture=new Un(s.x,s.y,Ke),k.map.depthTexture.name=$.name+".shadowMapDepth",k.map.depthTexture.format=xn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ae,k.map.depthTexture.magFilter=ae}else $.isPointLight?(k.map=new Vs(s.x),k.map.depthTexture=new vs(s.x,hn)):(k.map=new Be(s.x,s.y),k.map.depthTexture=new Un(s.x,s.y,hn)),k.map.depthTexture.name=$.name+".shadowMap",k.map.depthTexture.format=xn,this.type===Cs?(k.map.depthTexture.compareFunction=W?_l:gl,k.map.depthTexture.minFilter=be,k.map.depthTexture.magFilter=be):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ae,k.map.depthTexture.magFilter=ae);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();$.isPointLight!==!0&&k.updateMatrices($,S);let gt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let _t=0;_t<Q;_t++){let kt=k.getCamera(_t);if($.isPointLight){let Z=k.camera,ft=k.matrix,vt=$.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),Gs.setFromMatrixPosition($.matrixWorld),Z.position.copy(Gs),El.copy(Z.position),El.add(Bg[_t]),Z.up.copy(zg[_t]),Z.lookAt(El),Z.updateMatrixWorld(),ft.makeTranslation(-Gs.x,-Gs.y,-Gs.z),kh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(kh,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(k.map),i.clear());let Z=k.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),V.viewport(a)}n=k.getFrustum(_t),A(d,S,kt,$,gt,this.type)}k.isPointLightShadow!==!0&&this.type===Kn&&b(k,S),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,R,F)};function b(T,d){let S=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new Be(s.x,s.y,{format:ti,type:un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(d,null,S,u,y,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(d,null,S,g,y,null)}function I(T,d,S,D){let R=null,F=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)R=F;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let V=R.uuid,L=d.uuid,z=c[V];z===void 0&&(z={},c[V]=z);let H=z[L];H===void 0&&(H=R.clone(),z[L]=H,d.addEventListener("dispose",E)),R=H}if(R.visible=d.visible,R.wireframe=d.wireframe,D===Kn?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:f[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=i.properties.get(R);V.light=S}return R}function A(T,d,S,D,R,F){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Kn)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let z=t.update(T),H=T.material;if(Array.isArray(H)){let $=z.groups;for(let k=0,K=$.length;k<K;k++){let W=$[k],Q=H[W.materialIndex];if(Q&&Q.visible){let gt=I(T,Q,D,F);T.onBeforeShadow(i,T,d,S,z,gt,W),i.renderBufferDirect(S,null,z,gt,T,W),T.onAfterShadow(i,T,d,S,z,gt,W)}}}else if(H.visible){let $=I(T,H,D,F);T.onBeforeShadow(i,T,d,S,z,$,null),i.renderBufferDirect(S,null,z,$,T,null),T.onAfterShadow(i,T,d,S,z,$,null)}}let L=T.children;for(let z=0,H=L.length;z<H;z++)A(L[z],d,S,D,R,F)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let D=c[S],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function kg(i,t){function e(){let w=!1,X=new Qt,tt=null,nt=new Qt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!w&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){w=ct},setClear:function(ct,ht,Ct,et,Ft){Ft===!0&&(ct*=et,ht*=et,Ct*=et),X.set(ct,ht,Ct,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,Ct,et),nt.copy(X))},reset:function(){w=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let w=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let Ct=t.get("EXT_clip_control");ht?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!w&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=gh[ht]),nt!==ht){switch(ht){case Rr:i.depthFunc(i.NEVER);break;case Cr:i.depthFunc(i.ALWAYS);break;case Ir:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Pr:i.depthFunc(i.EQUAL);break;case Lr:i.depthFunc(i.GEQUAL);break;case Dr:i.depthFunc(i.GREATER);break;case Nr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){w=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){w=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let w=!1,X=null,tt=null,nt=null,ct=null,ht=null,Ct=null,et=null,Ft=null;return{setTest:function(bt){w||(bt?pt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(bt){X!==bt&&!w&&(i.stencilMask(bt),X=bt)},setFunc:function(bt,ut,Ot){(tt!==bt||nt!==ut||ct!==Ot)&&(i.stencilFunc(bt,ut,Ot),tt=bt,nt=ut,ct=Ot)},setOp:function(bt,ut,Ot){(ht!==bt||Ct!==ut||et!==Ot)&&(i.stencilOp(bt,ut,Ot),ht=bt,Ct=ut,et=Ot)},setLocked:function(bt){w=bt},setClear:function(bt){Ft!==bt&&(i.clearStencil(bt),Ft=bt)},reset:function(){w=!1,X=null,tt=null,nt=null,ct=null,ht=null,Ct=null,et=null,Ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},g=new WeakMap,_=[],y=null,m=!1,p=null,b=null,I=null,A=null,E=null,T=null,d=null,S=new wt(0,0,0),D=0,R=!1,F=null,V=null,L=null,z=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=K>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Z=new Qt().fromArray(_t),ft=new Qt().fromArray(kt);function vt(w,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(w,ht),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<tt;Ct++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Oi),ne(!1),tn(qo),pt(i.CULL_FACE),oe(di);function pt(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function Ut(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function ce(w,X){return w===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[w]===X?!1:(i.bindFramebuffer(w,X),u[w]=X,!0)}function Et(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),u[w]||null}function Jt(w,X){let tt=_,nt=!1;if(w){tt=g.get(X),tt===void 0&&(tt=[],g.set(X,tt));let ct=w.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ct=ct.length;ht<Ct;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ee(w){return y!==w?(i.useProgram(w),y=w,!0):!1}let Ht={[fi]:i.FUNC_ADD,[zc]:i.FUNC_SUBTRACT,[Gc]:i.FUNC_REVERSE_SUBTRACT};Ht[kc]=i.MIN,Ht[Vc]=i.MAX;let ye={[Hc]:i.ZERO,[Wc]:i.ONE,[Xc]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[Jc]:i.DST_COLOR,[Yc]:i.DST_ALPHA,[qc]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[$c]:i.ONE_MINUS_DST_COLOR,[Zc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[jc]:i.ONE_MINUS_CONSTANT_COLOR,[th]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(w,X,tt,nt,ct,ht,Ct,et,Ft,bt){if(w===di){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),w!==Bc){if(w!==p||bt!==R){if((b!==fi||E!==fi)&&(i.blendEquation(i.FUNC_ADD),b=fi,E=fi),bt)switch(w){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFunc(i.ONE,i.ONE);break;case Zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",w);break}else switch(w){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zo:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jo:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",w);break}I=null,A=null,T=null,d=null,S.set(0,0,0),D=0,p=w,R=bt}return}ct=ct||X,ht=ht||tt,Ct=Ct||nt,(X!==b||ct!==E)&&(i.blendEquationSeparate(Ht[X],Ht[ct]),b=X,E=ct),(tt!==I||nt!==A||ht!==T||Ct!==d)&&(i.blendFuncSeparate(ye[tt],ye[nt],ye[ht],ye[Ct]),I=tt,A=nt,T=ht,d=Ct),(et.equals(S)===!1||Ft!==D)&&(i.blendColor(et.r,et.g,et.b,Ft),S.copy(et),D=Ft),p=w,R=!1}function ke(w,X){w.side===Ge?Ut(i.CULL_FACE):pt(i.CULL_FACE);let tt=w.side===De;X&&(tt=!tt),ne(tt),w.blending===Ji&&w.transparent===!1?oe(di):oe(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let nt=w.stencilWrite;o.setTest(nt),nt&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Ue(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(w){F!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),F=w)}function tn(w){w!==Uc?(pt(i.CULL_FACE),w!==V&&(w===qo?i.cullFace(i.BACK):w===Fc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),V=w}function Me(w){w!==L&&(k&&i.lineWidth(w),L=w)}function Ue(w,X,tt){w?(pt(i.POLYGON_OFFSET_FILL),(z!==X||H!==tt)&&(z=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Ut(i.POLYGON_OFFSET_FILL)}function Ve(w){w?pt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function He(w){w===void 0&&(w=i.TEXTURE0+$-1),Q!==w&&(i.activeTexture(w),Q=w)}function P(w,X,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+$-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==w||nt.texture!==X)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(w,X||At[w]),nt.type=w,nt.texture=X)}function We(){let w=gt[Q];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(w){It("WebGLState:",w)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(w){It("WebGLState:",w)}}function rt(){try{i.texSubImage2D(...arguments)}catch(w){It("WebGLState:",w)}}function fe(){try{i.texSubImage3D(...arguments)}catch(w){It("WebGLState:",w)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(w){It("WebGLState:",w)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(w){It("WebGLState:",w)}}function M(){try{i.texStorage2D(...arguments)}catch(w){It("WebGLState:",w)}}function x(){try{i.texStorage3D(...arguments)}catch(w){It("WebGLState:",w)}}function N(){try{i.texImage2D(...arguments)}catch(w){It("WebGLState:",w)}}function j(){try{i.texImage3D(...arguments)}catch(w){It("WebGLState:",w)}}function J(w){return f[w]!==void 0?f[w]:i.getParameter(w)}function it(w,X){f[w]!==X&&(i.pixelStorei(w,X),f[w]=X)}function at(w){Z.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),Z.copy(w))}function q(w){ft.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),ft.copy(w))}function Y(w,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(w);nt===void 0&&(nt=i.getUniformBlockIndex(X,w.name),i.uniformBlockBinding(X,nt,nt),tt.set(w,nt))}function st(w,X,tt){let ct=c.get(X).get(w);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,gt={},u={},l={},g=new WeakMap,_=[],y=null,m=!1,p=null,b=null,I=null,A=null,E=null,T=null,d=null,S=new wt(0,0,0),D=0,R=!1,F=null,V=null,L=null,z=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ut,bindFramebuffer:ce,getBoundFramebuffer:Et,drawBuffers:Jt,useProgram:ee,setBlending:oe,setMaterial:ke,setFlipSided:ne,setCullFace:tn,setLineWidth:Me,setPolygonOffset:Ue,setScissorTest:Ve,activeTexture:He,bindTexture:P,unbindTexture:We,compressedTexImage2D:ie,compressedTexImage3D:se,texImage2D:N,texImage3D:j,pixelStorei:it,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:M,texStorage3D:x,texSubImage2D:rt,texSubImage3D:fe,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Nt,scissor:at,viewport:q,reset:xt}}function Vg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,f=new Set,u,g=new WeakMap,_=new Set,y=new FinalizationRegistry(M=>_.delete(M)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,x){return m?new OffscreenCanvas(M,x):zi("canvas")}function b(M,x,N){let j=1,J=Nt(M);if((J.width>N||J.height>N)&&(j=N/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let it=Math.floor(j*J.width),at=Math.floor(j*J.height);u===void 0&&(u=p(it,at));let q=x?p(it,at):u;return q.width=it,q.height=at,q.getContext("2d").drawImage(M,0,0,it,at),Lt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+it+"x"+at+")."),q}else return"data"in M&&Lt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),M;return M}function I(M){return M.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function A(M){i.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(M,x,N,j,J,it=!1){if(M!==null){if(i[M]!==void 0)return i[M];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(N===i.FLOAT&&(q=i.R32F),N===i.HALF_FLOAT&&(q=i.R16F),N===i.UNSIGNED_BYTE&&(q=i.R8),N===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),N===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.R8UI),N===i.UNSIGNED_SHORT&&(q=i.R16UI),N===i.UNSIGNED_INT&&(q=i.R32UI),N===i.BYTE&&(q=i.R8I),N===i.SHORT&&(q=i.R16I),N===i.INT&&(q=i.R32I)),x===i.RG&&(N===i.FLOAT&&(q=i.RG32F),N===i.HALF_FLOAT&&(q=i.RG16F),N===i.UNSIGNED_BYTE&&(q=i.RG8),N===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),N===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RG8UI),N===i.UNSIGNED_SHORT&&(q=i.RG16UI),N===i.UNSIGNED_INT&&(q=i.RG32UI),N===i.BYTE&&(q=i.RG8I),N===i.SHORT&&(q=i.RG16I),N===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGB8UI),N===i.UNSIGNED_SHORT&&(q=i.RGB16UI),N===i.UNSIGNED_INT&&(q=i.RGB32UI),N===i.BYTE&&(q=i.RGB8I),N===i.SHORT&&(q=i.RGB16I),N===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),N===i.UNSIGNED_INT&&(q=i.RGBA32UI),N===i.BYTE&&(q=i.RGBA8I),N===i.SHORT&&(q=i.RGBA16I),N===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),N===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let Y=it?us:Xt.getTransfer(J);N===i.FLOAT&&(q=i.RGBA32F),N===i.HALF_FLOAT&&(q=i.RGBA16F),N===i.UNSIGNED_BYTE&&(q=Y===Zt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),N===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(M,x){let N;return M?x===null||x===hn||x===mi?N=i.DEPTH24_STENCIL8:x===Ke?N=i.DEPTH32F_STENCIL8:x===$i&&(N=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===hn||x===mi?N=i.DEPTH_COMPONENT24:x===Ke?N=i.DEPTH_COMPONENT32F:x===$i&&(N=i.DEPTH_COMPONENT16),N}function S(M,x){return I(M)===!0||M.isFramebufferTexture&&M.minFilter!==ae&&M.minFilter!==be?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function D(M){let x=new WeakRef(M);n.get(M).__ref=x,_.add(x),y.register(M,x,x)}function R(M){let x=n.get(M).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function F(M){L(M.target)}function V(M){z(M.target)}function L(M){M.removeEventListener("dispose",F),R(M),$(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&f.delete(M)}function z(M){M.removeEventListener("dispose",V),R(M),K(M)}function H(){for(let M of _){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?z(x):L(x))}_.clear(),f.clear()}function $(M){let x=n.get(M);if(x.__webglInit===void 0)return;let N=M.source,j=g.get(N);if(j){let J=j[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(M),Object.keys(j).length===0&&g.delete(N)}n.remove(M)}function k(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let N=M.source,j=g.get(N);delete j[x.__cacheKey],a.memory.textures--}function K(M){let x=n.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let N=M.depthTexture;if(N&&N.renderTarget===M&&L(N),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let it=0;it<x.__webglFramebuffer[J].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[J][it]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=M.textures;for(let J=0,it=j.length;J<it;J++){let at=n.get(j[J]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[J])}n.remove(M)}let W=0;function Q(){W=0}function gt(){return W}function _t(M){W=M}function kt(){let M=W;return M>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,M}function Z(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function ft(M,x){let N=n.get(M);if(M.isVideoTexture&&fe(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&N.__version!==M.version){let j=M.image;if(j===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(N,M,x);return}}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function vt(M,x){let N=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){oe(N,M,x);return}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function At(M,x){let N=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){oe(N,M,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function pt(M,x){let N=n.get(M);if(M.version>0&&N.__version!==M.version){ke(N,M,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let Ut={[Ur]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},ce={[ae]:i.NEAREST,[sa]:i.NEAREST_MIPMAP_NEAREST,[al]:i.NEAREST_MIPMAP_LINEAR,[be]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Et={[oh]:i.NEVER,[xl]:i.ALWAYS,[lh]:i.LESS,[gl]:i.LEQUAL,[ch]:i.EQUAL,[_l]:i.GEQUAL,[hh]:i.GREATER,[uh]:i.NOTEQUAL};function Jt(M,x){let N=x.magFilter,j=x.minFilter;if(x.type===Ke&&x.format!==xn&&x.format!==Sn&&t.has("OES_texture_float_linear")===!1&&((N!==ae||j!==ae&&j!==sa)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=ae,j=j!==ae&&j!==be&&x.mipmaps.length>0?sa:ae),i.texParameteri(M,i.TEXTURE_WRAP_S,Ut[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Ut[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Ut[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ce[N]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ce[j]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ae||x.minFilter!==al&&x.minFilter!==pi||x.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(M,x){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",F),D(x));let j=x.source,J=g.get(j);J===void 0&&(J={},g.set(j,J));let it=Z(x);if(it!==M.__cacheKey){J[it]===void 0&&(J[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),J[it].usedTimes++;let at=J[M.__cacheKey];at!==void 0&&(J[M.__cacheKey].usedTimes--,at.usedTimes===0&&k(x)),M.__cacheKey=it,M.__webglTexture=J[it].texture}return N}function Ht(M,x,N){return Math.floor(Math.floor(M/N)/x)}function ye(M,x,N,j){let it=M.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,j,x.data);else{it.sort((xt,w)=>xt.start-w.start);let at=0;for(let xt=1;xt<it.length;xt++){let w=it[at],X=it[xt],tt=w.start+w.count,nt=Ht(X.start,x.width,4),ct=Ht(w.start,x.width,4);X.start<=tt+1&&nt===ct&&Ht(X.start+X.count-1,x.width,4)===nt?w.count=Math.max(w.count,X.start+X.count-w.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,w=it.length;xt<w;xt++){let X=it[xt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),Ct=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Ct,et,N,j,x.data)}M.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function oe(M,x,N){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let J=ee(M,x),it=x.source;e.bindTexture(j,M.__webglTexture,i.TEXTURE0+N);let at=n.get(it);if(it.version!==at.__version||J===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=Xt.getPrimaries(Xt.workingColorSpace),Ft=x.colorSpace===On?null:Xt.getPrimaries(x.colorSpace),bt=x.colorSpace===On||et===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=b(x.image,!1,s.maxTextureSize);Y=Rt(x,Y);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),w=T(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Jt(j,x);let X,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||J===!0,ht=it.dataReady,Ct=S(x,Y);if(x.isDepthTexture)w=d(x.format===Sn,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,w,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,w,Y.width,Y.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,w,tt[0].width,tt[0].height);for(let et=0,Ft=tt.length;et<Ft;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,st,xt,X.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Ct,w,Y.width,Y.height),ht&&ye(x,Y,st,xt)):e.texImage2D(i.TEXTURE_2D,0,w,Y.width,Y.height,0,st,xt,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,w,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ft=tt.length;et<Ft;et++)if(X=tt[et],x.format!==dn)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=Al(X.width,X.height,x.format,x.type);for(let ut of x.layerUpdates){let Ot=X.data.subarray(ut*bt/X.data.BYTES_PER_ELEMENT,(ut+1)*bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,w,X.width,X.height,Y.depth,0,X.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,xt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,w,X.width,X.height,Y.depth,0,st,xt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,w,tt[0].width,tt[0].height);for(let et=0,Ft=tt.length;et<Ft;et++)X=tt[et],x.format!==dn?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,X.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,st,xt,X.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,w,Y.width,Y.height,Y.depth),ht)if(x.layerUpdates.size>0){let et=Al(Y.width,Y.height,x.format,x.type);for(let Ft of x.layerUpdates){let bt=Y.data.subarray(Ft*et/Y.data.BYTES_PER_ELEMENT,(Ft+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,Y.width,Y.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Ct,w,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,w,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Ct,w,Y.width,Y.height);else{let et=Y.width,Ft=Y.height;for(let bt=0;bt<Ct;bt++)e.texImage2D(i.TEXTURE_2D,bt,w,et,Ft,0,st,xt,null),et>>=1,Ft>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),f.add(x),et.onpaint=Ot=>{let he=Ot.changedElements;for(let en of f)he.includes(en.image)&&(en.needsUpdate=!0)},et.requestPaint();return}let Ft;try{Ft=et.getElementImageDefaultSize(Y)}catch(Ot){if(Ot.name!=="InvalidStateError")throw Ot;et.requestPaint();return}let bt=Math.ceil(Ft.width),ut=Math.ceil(Ft.height);if(bt===0||ut===0)return;(ct||M.__width!==bt||M.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=bt,M.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Nt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,w,et.width,et.height)}for(let et=0,Ft=tt.length;et<Ft;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,X):e.texImage2D(i.TEXTURE_2D,et,w,st,xt,X);x.generateMipmaps=!1}else if(nt){if(ct){let et=Nt(Y);e.texStorage2D(i.TEXTURE_2D,Ct,w,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Y)}else e.texImage2D(i.TEXTURE_2D,0,w,st,xt,Y);I(x)&&x.mipmapsAutoUpdate===!0&&A(j),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function ke(M,x,N){if(x.image.length!==6)return;let j=ee(M,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+N);let it=n.get(J);if(J.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+N);let at=Xt.getPrimaries(Xt.workingColorSpace),q=x.colorSpace===On?null:Xt.getPrimaries(x.colorSpace),Y=x.colorSpace===On||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,w=[];for(let ut=0;ut<6;ut++)!st&&!xt?w[ut]=b(x.image[ut],!0,s.maxCubemapSize):w[ut]=xt?x.image[ut].image:x.image[ut],w[ut]=Rt(x,w[ut]);let X=w[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=T(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,Ct=it.__version===void 0||j===!0,et=J.dataReady,Ft=S(x,X);Jt(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=d(x.format===Sn,x.type),Ct)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ct,X.width,X.height);for(let ut=0;ut<6;ut++){bt=w[ut].mipmaps;for(let Ot=0;Ot<bt.length;Ot++){let he=bt[Ot];x.format!==dn?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,he.width,he.height,tt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,he.width,he.height,0,he.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,he.width,he.height,tt,nt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,he.width,he.height,0,tt,nt,he.data)}}}else{if(bt=x.mipmaps,ht&&Ct){bt.length>0&&Ft++;let ut=Nt(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,w[ut].width,w[ut].height,tt,nt,w[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,w[ut].width,w[ut].height,0,tt,nt,w[ut].data);for(let Ot=0;Ot<bt.length;Ot++){let en=bt[Ot].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,en.width,en.height,tt,nt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,en.width,en.height,0,tt,nt,en.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,w[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,w[ut]);for(let Ot=0;Ot<bt.length;Ot++){let he=bt[Ot];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,tt,nt,he.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,tt,nt,he.image[ut])}}}I(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),it.__version=J.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function ne(M,x,N,j,J,it){let at=r.convert(N.format,N.colorSpace),q=r.convert(N.type),Y=T(N.internalFormat,at,q,N.normalized,N.colorSpace),st=n.get(x),xt=n.get(N);if(xt.__renderTarget=x,!st.__hasExternalTextures){let w=Math.max(1,x.width>>it),X=Math.max(1,x.height>>it);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,it,Y,w,X,x.depth,0,at,q,null):e.texImage2D(J,it,Y,w,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,xt.__webglTexture,0,se(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(M,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let j=x.depthTexture,J=j&&j.isDepthTexture?j.type:null,it=d(x.stencilBuffer,J),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),it,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,M)}else{let j=x.textures;for(let J=0;J<j.length;J++){let it=j[J],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=T(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),Y,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(M,x,N){let j=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(x.depthTexture);J.__renderTarget=x;let it=j?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),j?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=J.__webglTexture,q=se(x),Y=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,st=x.depthTexture.format===Sn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===xn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else if(x.depthTexture.format===Sn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(M){let x=n.get(M),N=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let j=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=j}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)Me(x.__webglFramebuffer[j],M,j);else M.texture.mipmaps.length>0?Me(x.__webglFramebuffer[0],M,0):Me(x.__webglFramebuffer,M,0);else if(N){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),tn(x.__webglDepthbuffer[j],M,!1);else{let J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,it)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),tn(x.__webglDepthbuffer,M,!1);else{let J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(M,x,N){let j=n.get(M);x!==void 0&&ne(j.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ue(M)}function He(M){let x=M.texture,N=n.get(M),j=n.get(x);M.addEventListener("dispose",V),D(M);let J=M.textures,it=M.isWebGLCubeRenderTarget===!0,at=J.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),it){N.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){N.__webglFramebuffer[q]=[];for(let Y=0;Y<x.mipmaps.length;Y++)N.__webglFramebuffer[q][Y]=i.createFramebuffer()}else N.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){N.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)N.__webglFramebuffer[q]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Y=J.length;q<Y;q++){let st=n.get(J[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&rt(M)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];N.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),w=T(Y.internalFormat,st,xt,Y.normalized,Y.colorSpace,M.isXRRenderTarget===!0),X=se(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,w,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,N.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),tn(N.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ne(N.__webglFramebuffer[q][Y],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else ne(N.__webglFramebuffer[q],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);I(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=J.length;q<Y;q++){let st=J[q],xt=n.get(st),w=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(w=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,xt.__webglTexture),Jt(w,st),ne(N.__webglFramebuffer,M,st,i.COLOR_ATTACHMENT0+q,w,0),I(st)&&A(w)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(q=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),Jt(q,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ne(N.__webglFramebuffer[Y],M,x,i.COLOR_ATTACHMENT0,q,Y);else ne(N.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,q,0);I(x)?A(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&Ue(M)}function P(M){let x=M.textures;for(let N=0,j=x.length;N<j;N++){let J=x[N];if(I(J)&&J.mipmapsAutoUpdate===!0){let it=E(M),at=n.get(J).__webglTexture;e.bindTexture(it,at),A(it),e.unbindTexture()}}}let We=[];function ie(M){if(M.samples>0){if(rt(M)===!1){let x=M.textures,N=M.width,j=M.height,J=i.COLOR_BUFFER_BIT,it=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(M),q=x.length>1;if(q)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,N,j,0,0,N,j,J,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+st),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&We.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function se(M){return Math.min(s.maxSamples,M.samples)}function rt(M){let x=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function fe(M){let x=a.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function Rt(M,x){let N=M.colorSpace,j=M.format,J=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||N!==hs&&N!==On&&(Xt.getTransfer(N)===Zt?(j!==dn||J!==Ne)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",N)),x}function Nt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=Ve,this.setupRenderTarget=He,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=rt,this.dispose=H}function Hg(i,t){function e(n,s=On){let r,a=Xt.getTransfer(s);if(n===Ne)return i.UNSIGNED_BYTE;if(n===aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ol)return i.BYTE;if(n===ll)return i.SHORT;if(n===$i)return i.UNSIGNED_SHORT;if(n===ra)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===ul)return i.ALPHA;if(n===dl)return i.RGB;if(n===dn)return i.RGBA;if(n===xn)return i.DEPTH_COMPONENT;if(n===Sn)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===la)return i.RED_INTEGER;if(n===ti)return i.RG;if(n===ca)return i.RG_INTEGER;if(n===ha)return i.RGBA_INTEGER;if(n===Ds||n===Ns||n===Us||n===Fs)if(a===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a||n===xa||n===va||n===Os||n===ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ma||n===ga)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_a)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xa)return r.COMPRESSED_R11_EAC;if(n===va)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Os)return r.COMPRESSED_RG11_EAC;if(n===ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ma||n===Sa||n===ba||n===Ta||n===Aa||n===wa||n===Ea||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Na)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Fa||n===Oa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ua)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===za||n===Bs||n===Ga)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`,Ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,g=null,_=null,y=typeof XRWebGLBinding<"u",m=new Ul,p={},b=e.getContextAttributes(),I=null,A=null,E=[],T=[],d=new zt,S=null,D=null,R=new Re;R.viewport=new Qt;let F=new Re;F.viewport=new Qt;let V=[R,F],L=new ia,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Vi,E[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Vi,E[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Vi,E[Z]=ft),ft.getHandSpace()};function $(Z){let ft=T.indexOf(Z.inputSource);if(ft===-1)return;let vt=E[ft];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let ft=T[Z];ft!==null&&(T[Z]=null,E[Z].disconnect(ft))}z=null,H=null,m.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(I),g=null,u=null,f=null,s=null,A=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(d.width,d.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,pt=null;b.depth&&(pt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=b.stencil?Sn:xn,At=b.stencil?mi:hn);let Ut={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Be(u.textureWidth,u.textureHeight,{format:dn,type:Ne,depthTexture:new Un(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new Be(g.framebufferWidth,g.framebufferHeight,{format:dn,type:Ne,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let ft=0;ft<Z.removed.length;ft++){let vt=Z.removed[ft],At=T.indexOf(vt);At>=0&&(T[At]=null,E[At].disconnect(vt))}for(let ft=0;ft<Z.added.length;ft++){let vt=Z.added[ft],At=T.indexOf(vt);if(At===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=T.length){T.push(vt),At=Ut;break}else if(T[Ut]===null){T[Ut]=vt,At=Ut;break}if(At===-1)break}let pt=E[At];pt&&pt.connect(vt)}}function W(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,vt=Z.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),L.near=F.near=R.near=ft,L.far=F.far=R.far=vt,(z!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,H=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let At=Z.parent,pt=L.cameras;W(L,At);for(let Ut=0;Ut<pt.length;Ut++)W(pt[Ut],At);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,L,At)};function Q(Z,ft,vt){vt===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ds*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let gt=null;function _t(Z,ft){if(h=ft.getViewerPose(c||a),_=ft,h!==null){let vt=h.views;g!==null&&(t.setRenderTargetFramebuffer(A,g.framebuffer),t.setRenderTarget(A));let At=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,At=!0);for(let Et=0;Et<vt.length;Et++){let Jt=vt[Et],ee=null;if(g!==null)ee=g.getViewport(Jt);else{let ye=f.getViewSubImage(u,Jt);ee=ye.viewport,Et===0&&(t.setRenderTargetTextures(A,ye.colorTexture,ye.depthStencilTexture),t.setRenderTarget(A))}let Ht=V[Et];Ht===void 0&&(Ht=new Re,Ht.layers.enable(Et),Ht.viewport=new Qt,V[Et]=Ht),Ht.matrix.fromArray(Jt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Jt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ee.x,ee.y,ee.width,ee.height),Et===0&&(L.matrix.copy(Ht.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),At===!0&&L.cameras.push(Ht)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Et=f.getDepthInformation(vt[0]);Et&&Et.isValid&&Et.texture&&m.init(Et,s.renderState)}if(pt&&pt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Et=0;Et<vt.length;Et++){let Jt=vt[Et].camera;if(Jt){let ee=p[Jt];ee||(ee=new ys,p[Jt]=ee);let Ht=f.getCameraImage(Jt);ee.sourceTexture=Ht}}}}for(let vt=0;vt<E.length;vt++){let At=T[vt],pt=E[vt];At!==null&&pt!==void 0&&pt.update(At,ft,c||a)}gt&&gt(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let kt=new Vh;kt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},qg=new re,Qh=new Dt;Qh.set(-1,0,0,0,1,0,0,0,1);function Yg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,I,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&g(m,p,A)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,I):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===De&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===De&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),I=b.envMap,A=b.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(A)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,I){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=I*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===De&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zg(i,t,e,n){let s={},r={};function a(b,I){let A=I.program;n.uniformBlockBinding(b,A,s[b.id])}function o(b,I){let A=s[b.id];A===void 0&&(_(b),A=l(b),s[b.id]=A,b.addEventListener("dispose",m));let E=I.program;n.updateUBOMapping(b,E);let T=t.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let I=i.createBuffer(),A=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(b){let I=s[b.id],A=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let T=0,d=A.length;T<d;T++){let S=A[T];if(Array.isArray(S))for(let D=0,R=S.length;D<R;D++)h(S[D],T,D,E);else h(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,I,A,E){if(u(b,I,A,E)===!0){let T=b.__offset,d=b.value;if(Array.isArray(d)){let S=0;for(let D=0;D<d.length;D++){let R=d[D],F=y(R,!0);f(R,b.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function f(b,I,A){typeof b=="number"||typeof b=="boolean"?I[A]=b:b.isMatrix3?(I[A]=b.elements[0],I[A+1]=b.elements[1],I[A+2]=b.elements[2],I[A+3]=0,I[A+4]=b.elements[3],I[A+5]=b.elements[4],I[A+6]=b.elements[5],I[A+7]=0,I[A+8]=b.elements[6],I[A+9]=b.elements[7],I[A+10]=b.elements[8],I[A+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-A),A):b.toArray(I,A)}function u(b,I,A,E){let T=b.value,d=I+"_"+A;if(Array.isArray(T)){E[d]===void 0&&(E[d]=[]);let S=E[d],D=!1;for(let R=0;R<T.length;R++)g(T[R],S,R)===!0&&(D=!0);return D}return g(T,E,d)}function g(b,I,A){if(I[A]===void 0)return typeof b=="number"||typeof b=="boolean"?I[A]=b:ArrayBuffer.isView(b)?I[A]=b.slice():I[A]=b.clone(),!0;{let E=I[A];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return I[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function _(b){let I=b.uniforms,A=0,E=16;for(let d=0,S=I.length;d<S;d++){let D=Array.isArray(I[d])?I[d]:[I[d]];for(let R=0,F=D.length;R<F;R++){let V=D[R],L=Array.isArray(V.value)?V.value:[V.value],z=Array.isArray(I[d])||Array.isArray(V.value),H=A;for(let k=0,K=L.length;k<K;k++){let W=L[k],Q=y(W,z),gt=A%E,_t=gt%Q.boundary,kt=gt+_t;A+=_t,kt!==0&&E-kt<Q.storage&&(A+=E-kt),k===0&&(H=A),A+=Q.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((A-H)/Float32Array.BYTES_PER_ELEMENT),V.__offset=H}}let T=A%E;return T>0&&(A+=E-T),b.__size=A,b.__cache={},this}function y(b,I){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=16,A.storage=48):b.isMatrix4?(A.boundary=16,A.storage=64):b.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(b){let I=b.target;I.removeEventListener("dispose",m),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var Jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function $g(){return bn===null&&(bn=new Vr(Jg,16,16,ti,un),bn.name="DFG_LUT",bn.minFilter=be,bn.magFilter=be,bn.wrapS=gn,bn.wrapT=gn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var Za=class{constructor(t={}){let{canvas:e=fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ne}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=g,m=new Set([ha,ca,la]),p=new Set([Ne,hn,$i,mi,aa,oa]),b=new Uint32Array(4),I=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,d=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,V=null,L=null,z=null,H=null;this._outputColorSpace=Se;let $=0,k=0,K=null,W=-1,Q=null,gt=new Qt,_t=new Qt,kt=null,Z=new wt(0),ft=0,vt=e.width,At=e.height,pt=1,Ut=null,ce=null,Et=new Qt(0,0,vt,At),Jt=new Qt(0,0,vt,At),ee=!1,Ht=new qn,ye=new Hr,oe=!1,ke=!1,ne=new re,tn=new B,Me=new Qt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function He(){return K===null?pt:1}let P=n;function We(v,C){return e.getContext(v,C)}let ie,se,rt,fe,Rt,Nt,M,x,N,j,J,it,at,q,Y,st,xt,w,X,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),P===null){let C="webgl2";if(P=We(C,v),P===null)throw We(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(v){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),It("WebGLRenderer: "+v.message),v}function Ct(){ie=new om(P),ie.init(),nt=new Hg(P,ie),se=new $p(P,ie,t,nt),rt=new kg(P,ie),se.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),L=P.createFramebuffer(),z=P.createFramebuffer(),H=P.createFramebuffer(),fe=new hm(P),Rt=new Eg,Nt=new Vg(P,ie,rt,Rt,se,nt,fe),M=new am(R),x=new ld(P),ct=new Zp(P,x),N=new lm(P,x,fe,ct),j=new dm(P,N,x,ct,fe),w=new um(P,se,Nt),Y=new Kp(Rt),J=new wg(R,M,ie,se,ct,Y),it=new Yg(R,Rt),at=new Cg,q=new Ug(ie),xt=new Yp(R,M,rt,j,_,l),st=new Gg(R,j,se),ht=new Zg(P,fe,se,rt),X=new Jp(P,ie,fe),tt=new cm(P,ie,fe),fe.programs=J.programs,R.capabilities=se,R.extensions=ie,R.properties=Rt,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=fe}y!==Ne&&(D=new pm(y,e.width,e.height,o,s,r));let et=new Fl(R,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=ie.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ie.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,At,!1))},this.getSize=function(v){return v.set(vt,At)},this.setSize=function(v,C,G=!0){if(et.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,At=C,e.width=Math.floor(v*pt),e.height=Math.floor(C*pt),G===!0&&(e.style.width=v+"px",e.style.height=C+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,C)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,At*pt).floor()},this.setDrawingBufferSize=function(v,C,G){vt=v,At=C,pt=G,e.width=Math.floor(v*G),e.height=Math.floor(C*G),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,C)},this.setEffects=function(v){if(y===Ne){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let C=0;C<v.length;C++)if(v[C].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(Et)},this.setViewport=function(v,C,G,U){v.isVector4?Et.set(v.x,v.y,v.z,v.w):Et.set(v,C,G,U),rt.viewport(gt.copy(Et).multiplyScalar(He()).round())},this.getScissor=function(v){return v.copy(Jt)},this.setScissor=function(v,C,G,U){v.isVector4?Jt.set(v.x,v.y,v.z,v.w):Jt.set(v,C,G,U),rt.scissor(_t.copy(Jt).multiplyScalar(He()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(v){rt.setScissorTest(ee=v)},this.setOpaqueSort=function(v){Ut=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,C=!0,G=!0){let U=0;if(v){let O=!1;if(K!==null){let ot=K.texture.format;O=m.has(ot)}if(O){let ot=K.texture.type,yt=p.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),Tt=lt.r,Pt=lt.g,Wt=lt.b;yt?(b[0]=Tt,b[1]=Pt,b[2]=Wt,b[3]=mt,P.clearBufferuiv(P.COLOR,0,b)):(I[0]=Tt,I[1]=Pt,I[2]=Wt,I[3]=mt,P.clearBufferiv(P.COLOR,0,I))}else U|=P.COLOR_BUFFER_BIT}C&&(U|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(U|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&P.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),V=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),D!==null&&D.dispose(),xt.dispose(),at.dispose(),q.dispose(),Nt.dispose(),Rt.dispose(),M.dispose(),j.dispose(),N.dispose(),ct.dispose(),ht.dispose(),J.dispose(),et.dispose(),et.removeEventListener("sessionstart",Ql),et.removeEventListener("sessionend",jl),ni.stop()};function Ft(v){v.preventDefault(),yl("WebGLRenderer: Context Lost."),F=!0}function bt(){yl("WebGLRenderer: Context Restored."),F=!1;let v=fe.autoReset,C=st.enabled,G=st.autoUpdate,U=st.needsUpdate,O=st.type;Ct(),fe.autoReset=v,st.enabled=C,st.autoUpdate=G,st.needsUpdate=U,st.type=O}function ut(v){It("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ot(v){let C=v.target;C.removeEventListener("dispose",Ot),he(C)}function he(v){en(v),Rt.remove(v)}function en(v){let C=Rt.get(v).programs;C!==void 0&&(C.forEach(function(G){J.releaseProgram(G)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,C,G,U,O,ot){C===null&&(C=Ue);let yt=O.isMesh&&O.matrixWorld.determinantAffine()<0,lt=vu(v,C,G,U,O);rt.setMaterial(U,yt);let mt=G.index,Tt=1;if(U.wireframe===!0){if(mt=N.getWireframeAttribute(G),mt===void 0)return;Tt=2}let Pt=G.drawRange,Wt=G.attributes.position,St=Pt.start*Tt,Gt=(Pt.start+Pt.count)*Tt;ot!==null&&(St=Math.max(St,ot.start*Tt),Gt=Math.min(Gt,(ot.start+ot.count)*Tt)),mt!==null?(St=Math.max(St,0),Gt=Math.min(Gt,mt.count)):Wt!=null&&(St=Math.max(St,0),Gt=Math.min(Gt,Wt.count));let le=Gt-St;if(le<0||le===1/0)return;ct.setup(O,U,lt,G,mt);let Kt,$t=X;if(mt!==null&&(Kt=x.get(mt),$t=tt,$t.setIndex(Kt)),O.isMesh)U.wireframe===!0?(rt.setLineWidth(U.wireframeLinewidth*He()),$t.setMode(P.LINES)):$t.setMode(P.TRIANGLES);else if(O.isLine){let Te=U.linewidth;Te===void 0&&(Te=1),rt.setLineWidth(Te*He()),O.isLineSegments?$t.setMode(P.LINES):O.isLineLoop?$t.setMode(P.LINE_LOOP):$t.setMode(P.LINE_STRIP)}else O.isPoints?$t.setMode(P.POINTS):O.isSprite&&$t.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))$t.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Te=O._multiDrawStarts,Mt=O._multiDrawCounts,Pe=O._multiDrawCount,Yt=mt?x.get(mt).bytesPerElement:1,ii=Rt.get(U).currentProgram.getUniforms();for(let Ae=0;Ae<Pe;Ae++)ii.setValue(P,"_gl_DrawID",Ae),$t.render(Te[Ae]/Yt,Mt[Ae])}else if(O.isInstancedMesh)$t.renderInstances(St,le,O.count);else if(G.isInstancedBufferGeometry){let Te=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,Te);$t.renderInstances(St,le,Mt)}else $t.render(St,le)};function Kl(v,C,G,U){V!==null&&v.isNodeMaterial&&V.setObject(U,v),oe===!0&&Y.setState(v,G,!1),v.transparent===!0&&v.side===Ge&&v.forceSinglePass===!1?(v.side=De,v.needsUpdate=!0,ss(v,C,U),v.side=Qn,v.needsUpdate=!0,ss(v,C,U),v.side=Ge):ss(v,C,U)}this.compile=function(v,C,G=null){G===null&&(G=v),V!==null&&V.renderStart(v,C,G),T=q.get(G),T.init(C),S.push(T),G.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),v!==G&&v.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),ke=this.localClippingEnabled,oe=Y.init(this.clippingPlanes,ke),oe===!0&&Y.setGlobalState(this.clippingPlanes,C),V!==null&&st.render(T.state.shadowsArray,G,C);let U=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ot=O.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];Kl(lt,G,C,O),U.add(lt)}else Kl(ot,G,C,O),U.add(ot)}),T=S.pop(),V!==null&&V.renderEnd(),U},this.compileAsync=function(v,C,G=null){let U=this.compile(v,C,G);return new Promise(O=>{function ot(){if(U.forEach(function(yt){let mt=Rt.get(yt).currentProgram;(mt===void 0||mt.isReady())&&U.delete(yt)}),U.size===0){O(v);return}setTimeout(ot,10)}ie.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let uo=null;function _u(v){uo&&uo(v)}function Ql(){ni.stop()}function jl(){ni.start()}let ni=new Vh;ni.setAnimationLoop(_u),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(v){uo=v,et.setAnimationLoop(v),v===null?ni.stop():ni.start()},et.addEventListener("sessionstart",Ql),et.addEventListener("sessionend",jl),this.render=function(v,C){if(C!==void 0&&C.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(v,C);let G=et.enabled===!0&&et.isPresenting===!0,U=D!==null&&(K===null||G)&&D.begin(R,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(C),C=et.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,C,K),T=q.get(v,S.length),T.init(C),T.state.textureUnits=Nt.getTextureUnits(),S.push(T),ne.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?ye.setFromArrayCamera(C):Ht.setFromProjectionMatrix(ne,qe,C.reversedDepth),ke=this.localClippingEnabled,oe=Y.init(this.clippingPlanes,ke),E=at.get(v,d.length),E.init(),d.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&fo(yt,C,-1/0,R.sortObjects)}fo(v,C,0,R.sortObjects),E.finish(),V!==null&&V.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Ut,ce),Ve=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ve&&xt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Y.beginShadows();let O=T.state.shadowsArray;if(st.render(O,v,C),oe===!0&&Y.endShadows(),(U&&D.hasRenderPass())===!1){let yt=E.opaque,lt=E.transmissive;if(T.setupLights(),C.isArrayCamera){let mt=C.cameras;if(lt.length>0)for(let Tt=0,Pt=mt.length;Tt<Pt;Tt++){let Wt=mt[Tt];ec(yt,lt,v,Wt)}Ve&&xt.render(v);for(let Tt=0,Pt=mt.length;Tt<Pt;Tt++){let Wt=mt[Tt];tc(E,v,Wt,Wt.viewport)}}else lt.length>0&&ec(yt,lt,v,C),Ve&&xt.render(v),tc(E,v,C)}K!==null&&k===0&&(Nt.updateMultisampleRenderTarget(K),Nt.updateRenderTargetMipmap(K)),U&&D.end(R),v.isScene===!0&&v.onAfterRender(R,v,C),ct.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],Nt.setTextureUnits(T.state.textureUnits),oe===!0&&Y.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,V!==null&&V.renderEnd()};function fo(v,C,G,U){if(v.visible===!1)return;if(v.layers.test(C.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(C);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let yt=C.isArrayCamera?ye:Ht;if(!v.frustumCulled||v.intersectsFrustum(yt)){U&&Me.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ne);let lt=j.update(v),mt=v.material;mt.visible&&E.push(v,lt,mt,G,Me.z,null,C)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=C.isArrayCamera?ye:Ht;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=j.update(v),mt=v.material;if(U&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Me.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Me.copy(lt.boundingSphere.center)),Me.applyMatrix4(v.matrixWorld).applyMatrix4(ne)),Array.isArray(mt)){let Tt=lt.groups;for(let Pt=0,Wt=Tt.length;Pt<Wt;Pt++){let St=Tt[Pt],Gt=mt[St.materialIndex];Gt&&Gt.visible&&E.push(v,lt,Gt,G,Me.z,St,C)}}else mt.visible&&E.push(v,lt,mt,G,Me.z,null,C)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)fo(ot[yt],C,G,U)}function tc(v,C,G,U){let{opaque:O,transmissive:ot,transparent:yt}=v;T.setupLightsView(G),oe===!0&&Y.setGlobalState(R.clippingPlanes,G),U&&rt.viewport(gt.copy(U)),O.length>0&&Qs(O,C,G),ot.length>0&&Qs(ot,C,G),yt.length>0&&Qs(yt,C,G),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function ec(v,C,G,U){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[U.id]===void 0){let St=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[U.id]=new Be(1,1,{generateMipmaps:!0,type:St?un:Ne,minFilter:pi,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let ot=T.state.transmissionRenderTarget[U.id],yt=U.viewport||gt;ot.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),mt=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(Z),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),Ve&&xt.render(G);let Pt=R.toneMapping;R.toneMapping=Mn;let Wt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),T.setupLightsView(U),oe===!0&&Y.setGlobalState(R.clippingPlanes,U),Qs(v,G,U),Nt.updateMultisampleRenderTarget(ot),Nt.updateRenderTargetMipmap(ot),ie.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Gt=0,le=C.length;Gt<le;Gt++){let Kt=C[Gt],{object:$t,geometry:Te,material:Mt,group:Pe}=Kt;if(Mt.side===Ge&&$t.layers.test(U.layers)){let Yt=Mt.side;Mt.side=De,Mt.needsUpdate=!0,nc($t,G,U,Te,Mt,Pe),Mt.side=Yt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Nt.updateMultisampleRenderTarget(ot),Nt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,mt,Tt),R.setClearColor(Z,ft),Wt!==void 0&&(U.viewport=Wt),R.toneMapping=Pt}function Qs(v,C,G){let U=C.isScene===!0?C.overrideMaterial:null;for(let O=0,ot=v.length;O<ot;O++){let yt=v[O],{object:lt,geometry:mt,group:Tt}=yt,Pt=yt.material;Pt.allowOverride===!0&&U!==null&&(Pt=U),lt.layers.test(G.layers)&&nc(lt,C,G,mt,Pt,Tt)}}function nc(v,C,G,U,O,ot){V!==null&&O.isNodeMaterial&&V.setObject(v,O),v.onBeforeRender(R,C,G,U,O,ot),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(R,C,G,U,v,ot),O.transparent===!0&&O.side===Ge&&O.forceSinglePass===!1?(O.side=De,O.needsUpdate=!0,R.renderBufferDirect(G,C,U,O,v,ot),O.side=Qn,O.needsUpdate=!0,R.renderBufferDirect(G,C,U,O,v,ot),O.side=Ge):R.renderBufferDirect(G,C,U,O,v,ot),v.onAfterRender(R,C,G,U,O,ot)}function ic(v){let C=0;for(let G of v)G.texture!==null&&C++;return C}function ss(v,C,G){C.isScene!==!0&&(C=Ue);let U=Rt.get(v),O=T.state.lights,ot=T.state.shadowsArray,yt=O.state.version,lt=J.getParameters(v,O.state,ot,C,G,T.state.lightProbeGridArray),mt=J.getProgramCacheKey(lt),Tt=U.programs;U.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,U.fog=C.fog;let Pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;U.envMap=M.get(v.envMap||U.environment,Pt),U.envMapRotation=U.environment!==null&&v.envMap===null?C.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Ot),Tt=new Map,U.programs=Tt,U.programVariants=new Map);let Wt=Tt.get(mt);if(Wt!==void 0){if(U.currentProgram===Wt&&U.lightsStateVersion===yt)return rc(v,lt),Wt}else lt.uniforms=J.getUniforms(v),V!==null&&v.isNodeMaterial&&V.build(v,G,lt),v.onBeforeCompile(lt,R),Wt=J.acquireProgram(lt,mt),Tt.set(mt,Wt),U.uniforms=lt.uniforms;let St=U.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Y.uniform),rc(v,lt),U.needsLights=Mu(v),U.lightsStateVersion=yt,U.needsLights&&(St.ambientLightColor.value=O.state.ambient,St.sunLights.value=O.state.sun,St.sunLightShadows.value=O.state.sunShadow,St.directionalLights.value=O.state.directional,St.directionalLightShadows.value=O.state.directionalShadow,St.spotLights.value=O.state.spot,St.spotLightShadows.value=O.state.spotShadow,St.rectAreaLights.value=O.state.rectArea,St.ltc_1.value=O.state.rectAreaLTC1,St.ltc_2.value=O.state.rectAreaLTC2,St.pointLights.value=O.state.point,St.pointLightShadows.value=O.state.pointShadow,St.hemisphereLights.value=O.state.hemi,St.sunShadowMatrix.value=O.state.sunShadowMatrix,St.sunShadowCascade.value=O.state.sunShadowCascade,St.directionalShadowMatrix.value=O.state.directionalShadowMatrix,St.spotLightMatrix.value=O.state.spotLightMatrix,St.spotLightMap.value=O.state.spotLightMap,St.pointShadowMatrix.value=O.state.pointShadowMatrix),U.numLightProbeGrids=ic(T.state.lightProbeGridArray),U.currentProgram=Wt,U.uniformsList=null,Wt}function xu(v,C,G,U,O){let ot=Rt.get(v),yt=ot.currentProgram.id+","+U+","+O,lt=ot.programVariants.get(yt);return lt===void 0?(lt=ss(v,C,G),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=U,ot.toneMapping=O),lt}function sc(v){if(v.uniformsList===null){let C=v.currentProgram.getUniforms();v.uniformsList=Ki.seqWithValue(C.seq,v.uniforms)}return v.uniformsList}function rc(v,C){let G=Rt.get(v);G.outputColorSpace=C.outputColorSpace,G.batching=C.batching,G.batchingColor=C.batchingColor,G.instancing=C.instancing,G.instancingColor=C.instancingColor,G.instancingMorph=C.instancingMorph,G.skinning=C.skinning,G.morphTargets=C.morphTargets,G.morphNormals=C.morphNormals,G.morphColors=C.morphColors,G.morphTargetsCount=C.morphTargetsCount,G.numClippingPlanes=C.numClippingPlanes,G.numIntersection=C.numClipIntersection,G.vertexAlphas=C.vertexAlphas,G.vertexTangents=C.vertexTangents,G.toneMapping=C.toneMapping}function vu(v,C,G,U,O){C.isScene!==!0&&(C=Ue),Nt.resetTextureUnits();let ot=C.fog,yt=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?C.environment:null,lt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Xt.workingColorSpace,mt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Tt=M.get(U.envMap||yt,mt),Pt=U.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Wt=!!G.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),St=!!G.morphAttributes.position,Gt=!!G.morphAttributes.normal,le=!!G.morphAttributes.color,Kt=Mn;U.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Kt=R.toneMapping);let $t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Te=$t!==void 0?$t.length:0,Mt=Rt.get(U),Pe=T.state.lights;if(oe===!0&&(ke===!0||v!==Q)){let jt=v===Q&&U.id===W;Y.setState(U,v,jt)}let Yt=!1,ii=!1;U.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Pe.state.version||O.isBatchedMesh&&Mt.batching===!1||!O.isBatchedMesh&&Mt.batching===!0||O.isBatchedMesh&&Mt.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Mt.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Mt.instancing===!1||!O.isInstancedMesh&&Mt.instancing===!0||O.isSkinnedMesh&&Mt.skinning===!1||!O.isSkinnedMesh&&Mt.skinning===!0||O.isInstancedMesh&&Mt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Mt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Mt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Mt.instancingMorph===!1&&O.morphTexture!==null||Mt.envMap!==Tt||U.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Wt||Mt.morphTargets!==St||Mt.morphNormals!==Gt||Mt.morphColors!==le||Mt.morphTargetsCount!==Te||Mt.numLightProbeGrids!==ic(T.state.lightProbeGridArray)?Yt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==Kt)&&(ii=!0):(Yt=!0,Mt.__version=U.version);let Ae=Mt.currentProgram;(Yt===!0||ii===!0)&&(Ae=ii===!0?xu(U,C,O,lt,Kt):ss(U,C,O),V&&U.isNodeMaterial&&V.onUpdateProgram(U,Ae,Mt));let js=!1,zn=!1,si=!1,qt=Ae.getUniforms(),_e=Mt.uniforms;if(rt.useProgram(Ae.program)&&(js=!0,zn=!0,si=!0),U.id!==W&&(W=U.id,zn=!0),js||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(P,"projectionMatrix",v.projectionMatrix),qt.setValue(P,"viewMatrix",v.matrixWorldInverse);let pe=qt.map.cameraPosition;pe!==void 0&&pe.setValue(P,tn.setFromMatrixPosition(v.matrixWorld)),se.logarithmicDepthBuffer&&qt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&qt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,zn=!0,si=!0)}if(Mt.needsLights&&(Pe.state.sunShadowMap.length>0&&qt.setValue(P,"sunShadowMap",Pe.state.sunShadowMap,Nt),Pe.state.directionalShadowMap.length>0&&qt.setValue(P,"directionalShadowMap",Pe.state.directionalShadowMap,Nt),Pe.state.spotShadowMap.length>0&&qt.setValue(P,"spotShadowMap",Pe.state.spotShadowMap,Nt),Pe.state.pointShadowMap.length>0&&qt.setValue(P,"pointShadowMap",Pe.state.pointShadowMap,Nt)),O.isSkinnedMesh){qt.setOptional(P,O,"bindMatrix"),qt.setOptional(P,O,"bindMatrixInverse");let jt=O.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),qt.setValue(P,"boneTexture",jt.boneTexture,Nt))}O.isBatchedMesh&&(qt.setOptional(P,O,"batchingTexture"),qt.setValue(P,"batchingTexture",O._matricesTexture,Nt),qt.setOptional(P,O,"batchingIdTexture"),qt.setValue(P,"batchingIdTexture",O._indirectTexture,Nt),qt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&qt.setValue(P,"batchingColorTexture",O._colorsTexture,Nt));let nn=G.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&w.update(O,G,Ae),(zn||Mt.receiveShadow!==O.receiveShadow)&&(Mt.receiveShadow=O.receiveShadow,qt.setValue(P,"receiveShadow",O.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&C.environment!==null&&(_e.envMapIntensity.value=C.environmentIntensity),_e.dfgLUT!==void 0&&(_e.dfgLUT.value=$g()),zn){if(qt.setValue(P,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&yu(_e,si),ot&&U.fog===!0&&it.refreshFogUniforms(_e,ot),it.refreshMaterialUniforms(_e,U,pt,At,T.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let jt=A,pe=0;for(let fn of T.state.lightProbeGridArray)fn.texture!==null&&(jt.textures[pe]=fn.texture,jt.min[pe]=fn.boundingBox.min,jt.max[pe]=fn.boundingBox.max,jt.resolution[pe]=fn.resolution,jt.intensity[pe]=fn.intensity,pe++);for(let fn in jt)jt[fn].length=pe;_e.probesSH.value=jt.textures,_e.probesMin.value=jt.min,_e.probesMax.value=jt.max,_e.probesResolution.value=jt.resolution,_e.probesIntensity.value=jt.intensity}Ki.upload(P,sc(Mt),_e,Nt)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Ki.upload(P,sc(Mt),_e,Nt),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&qt.setValue(P,"center",O.center),qt.setValue(P,"modelViewMatrix",O.modelViewMatrix),qt.setValue(P,"normalMatrix",O.normalMatrix),qt.setValue(P,"modelMatrix",O.matrixWorld),U.uniformsGroups!==void 0){let jt=U.uniformsGroups;for(let pe=0,fn=jt.length;pe<fn;pe++){let oc=jt[pe];ht.update(oc,Ae),ht.bind(oc,Ae)}}return Ae}function yu(v,C){v.ambientLightColor.needsUpdate=C,v.sunLights.needsUpdate=C,v.sunLightShadows.needsUpdate=C,v.directionalLights.needsUpdate=C,v.directionalLightShadows.needsUpdate=C,v.pointLights.needsUpdate=C,v.pointLightShadows.needsUpdate=C,v.spotLights.needsUpdate=C,v.spotLightShadows.needsUpdate=C,v.rectAreaLights.needsUpdate=C,v.hemisphereLights.needsUpdate=C}function Mu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,C,G){let U=Rt.get(v);U.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Rt.get(v.texture).__webglTexture=C,Rt.get(v.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:G,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,C){let G=Rt.get(v);G.__webglFramebuffer=C,G.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(v,C=0,G=0){K=v,$=C,k=G;let U=null,O=!1,ot=!1;if(v){let lt=Rt.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(P.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),kt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(kt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Nt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Nt.rebindTextures(v,Rt.get(v.texture).__webglTexture,Rt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(lt.__boundDepthTexture!==Pt){if(Pt!==null&&Rt.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Tt=Rt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[C])?U=Tt[C][G]:U=Tt[C],O=!0):v.samples>0&&Nt.useMultisampledRTT(v)===!1?U=Rt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?U=Tt[G]:U=Tt,gt.copy(v.viewport),_t.copy(v.scissor),kt=v.scissorTest}else gt.copy(Et).multiplyScalar(pt).round(),_t.copy(Jt).multiplyScalar(pt).round(),kt=ee;if(G!==0&&(U=L),rt.bindFramebuffer(P.FRAMEBUFFER,U)&&rt.drawBuffers(v,U),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(kt),O){let lt=Rt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+C,lt.__webglTexture,G)}else if(ot){let lt=C;for(let mt=0;mt<v.textures.length;mt++){let Tt=Rt.get(v.textures[mt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+mt,Tt.__webglTexture,G,lt)}}else if(v!==null&&G!==0){let lt=Rt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,lt.__webglTexture,G)}W=-1};function ac(v){let C=Rt.get(v);return(C.__readFormat!==v.format||C.__readType!==v.type)&&(C.__readFormat=v.format,C.__readType=v.type,C.__formatReadable=se.textureFormatReadable(v.format),C.__typeReadable=se.textureTypeReadable(v.type)),C}this.readRenderTargetPixels=function(v,C,G,U,O,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Rt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Tt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);try{let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let Gt=ac(Pt);if(Gt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=v.width-U&&G>=0&&G<=v.height-O&&P.readPixels(C,G,U,O,nt.convert(Wt),nt.convert(St),ot)}finally{rt.bindFramebuffer(P.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,C,G,U,O,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Rt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(C>=0&&C<=v.width-U&&G>=0&&G<=v.height-O){let Tt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let Gt=ac(Pt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(C,G,U,O,nt.convert(Wt),nt.convert(St),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(P.READ_FRAMEBUFFER,Tt);let Kt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await mh(P,Kt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(le),P.deleteSync(Kt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,C=null,G=0){let U=Math.pow(2,-G),O=Math.floor(v.image.width*U),ot=Math.floor(v.image.height*U),yt=C!==null?C.x:0,lt=C!==null?C.y:0;Nt.setTexture2D(v,0),rt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,yt,lt,O,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,C,G=null,U=null,O=0,ot=0){let yt,lt,mt,Tt,Pt,Wt,St,Gt,le,Kt=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(G!==null)yt=G.max.x-G.min.x,lt=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,Tt=G.min.x,Pt=G.min.y,Wt=G.isBox3?G.min.z:0;else{let qt=Math.pow(2,-O);yt=Math.floor(v.width*qt),lt=Math.floor(v.height*qt),v.isDataArrayTexture?mt=Kt.depth:v.isData3DTexture?mt=Math.floor(Kt.depth*qt):mt=1,Tt=0,Pt=0,Wt=0}U!==null?(St=U.x,Gt=U.y,le=U.z):(St=0,Gt=0,le=0);let $t=nt.convert(C.format),Te=nt.convert(C.type),Mt;C.isData3DTexture?(Nt.setTexture3D(C,0),Mt=P.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(Nt.setTexture2DArray(C,0),Mt=P.TEXTURE_2D_ARRAY):(Nt.setTexture2D(C,0),Mt=P.TEXTURE_2D),rt.activeTexture(P.TEXTURE0),rt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,C.flipY),rt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),rt.pixelStorei(P.UNPACK_ALIGNMENT,C.unpackAlignment);let Pe=rt.getParameter(P.UNPACK_ROW_LENGTH),Yt=rt.getParameter(P.UNPACK_IMAGE_HEIGHT),ii=rt.getParameter(P.UNPACK_SKIP_PIXELS),Ae=rt.getParameter(P.UNPACK_SKIP_ROWS),js=rt.getParameter(P.UNPACK_SKIP_IMAGES);rt.pixelStorei(P.UNPACK_ROW_LENGTH,Kt.width),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kt.height),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Tt),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Pt),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Wt);let zn=v.isDataArrayTexture||v.isData3DTexture,si=C.isDataArrayTexture||C.isData3DTexture;if(v.isDepthTexture){let qt=Rt.get(v),_e=Rt.get(C),nn=Rt.get(qt.__renderTarget),jt=Rt.get(_e.__renderTarget);rt.bindFramebuffer(P.READ_FRAMEBUFFER,nn.__webglFramebuffer),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let pe=0;pe<mt;pe++)zn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(v).__webglTexture,O,Wt+pe),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(C).__webglTexture,ot,le+pe)),P.blitFramebuffer(Tt,Pt,Tt+yt,Pt+lt,St,Gt,St+yt,Gt+lt,P.DEPTH_BUFFER_BIT,P.NEAREST);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||Rt.has(v)){let qt=Rt.get(v),_e=Rt.get(C);rt.bindFramebuffer(P.READ_FRAMEBUFFER,z),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let nn=0;nn<mt;nn++)zn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qt.__webglTexture,O,Wt+nn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qt.__webglTexture,O),si?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.__webglTexture,ot,le+nn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_e.__webglTexture,ot),O!==0?P.blitFramebuffer(Tt,Pt,Tt+yt,Pt+lt,St,Gt,St+yt,Gt+lt,P.COLOR_BUFFER_BIT,P.NEAREST):si?P.copyTexSubImage3D(Mt,ot,St,Gt,le+nn,Tt,Pt,yt,lt):P.copyTexSubImage2D(Mt,ot,St,Gt,Tt,Pt,yt,lt);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else si?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Mt,ot,St,Gt,le,yt,lt,mt,$t,Te,Kt.data):C.isCompressedArrayTexture?P.compressedTexSubImage3D(Mt,ot,St,Gt,le,Kt.width,Kt.height,mt,$t,Kt.data):P.texSubImage3D(Mt,ot,St,Gt,le,yt,lt,mt,$t,Te,Kt):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ot,St,Gt,yt,lt,$t,Te,Kt.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ot,St,Gt,Kt.width,Kt.height,$t,Kt.data):P.texSubImage2D(P.TEXTURE_2D,ot,St,Gt,yt,lt,$t,Te,Kt);rt.pixelStorei(P.UNPACK_ROW_LENGTH,Pe),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Yt),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,ii),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Ae),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,js),ot===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&P.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){Rt.get(v).__webglFramebuffer===void 0&&Nt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Nt.setTextureCube(v,0):v.isData3DTexture?Nt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Nt.setTexture2DArray(v,0):Nt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){$=0,k=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var jh="data:image/webp;base64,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";var tu="data:image/webp;base64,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";var Hs=new B;function Qe(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Hs.copy(t),Hs[n]=0,Hs.normalize();let c=.5*a/(a+o),h=1-Hs.angleTo(i)/l;return Math.sign(Hs[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ws=class i extends Yn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,g=this.attributes.uv.array,_=f.length/6,y=new B,m=.5/a;for(let p=0,b=0;p<f.length;p+=3,b+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/_)){case 0:y.set(1,0,0),g[b+0]=Qe(y,c,"z","y",r,n),g[b+1]=1-Qe(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),g[b+0]=1-Qe(y,c,"z","y",r,n),g[b+1]=1-Qe(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),g[b+0]=1-Qe(y,c,"x","z",r,t),g[b+1]=Qe(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),g[b+0]=1-Qe(y,c,"x","z",r,t),g[b+1]=1-Qe(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),g[b+0]=1-Qe(y,c,"x","y",r,t),g[b+1]=1-Qe(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),g[b+0]=Qe(y,c,"x","y",r,t),g[b+1]=1-Qe(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Bn=i=>document.getElementById(i),qs={gba:"Game Boy Advance",gbc:"Game Boy Color",gb:"Game Boy",nes:"NES",snes:"Super Nintendo",md:"Mega Drive"},xi={gba:["#7a4dff","#8a63ff","#2c1470","#fff"],gbc:["#12d6c4","#1fbfb2","#033b38","#eafffc"],gb:["#ffab1f","#ffc23d","#8a4a00","#2b1800"],nes:["#ff2f42","#e5384b","#5c0612","#fff3e6"],snes:["#8f9dff","#c9c6de","#5d5988","#1d1936"],md:["#2f7dff","#3a3d4c","#08090d","#fff"]},is={nes:[.86,1.22],md:[.86,1.22],snes:[1.28,.92]},eo=.24,ja=.3,yi=1920,lo=1080,Ka=3250,t0=13,e0=3,to=500,n0=196,Gl=.42,ve=new Za({canvas:Bn("scene"),antialias:!0,stencil:!0,powerPreference:"high-performance"});ve.setPixelRatio(1);ve.setSize(yi,lo,!1);ve.autoClear=!1;ve.shadowMap.enabled=!0;ve.shadowMap.type=Kn;ve.setClearColor(0,1);ve.toneMapping=Is;ve.toneMappingExposure=1;var Mi=new Re;Mi.position.set(0,e0,t0);Mi.matrixAutoUpdate=!0;Mi.updateMatrixWorld();function i0(i){let t=i-344,e=4,n=30,s=Mi.projectionMatrix;s.makePerspective(-yi/2/Ka*e,yi/2/Ka*e,t/Ka*e,(t-lo)/Ka*e,e,n),Mi.projectionMatrixInverse.copy(s).invert()}var s0=new Ts,eu=i=>{let t=s0.load(i,du);return t.colorSpace=Se,t.generateMipmaps=!1,t.minFilter=be,t},r0=new ui(0,yi,0,lo,-1,1),uu=new hi,Xs={led:{value:eu(jh)},cle:{value:eu(tu)},ton:{value:new wt},a:{value:1},b:{value:1},px:{value:960},amb:{value:.02}},Xl=new de(new Je(yi,to),new $e({uniforms:Xs,depthTest:!1,depthWrite:!1,side:Ge,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D led,cle;uniform vec3 ton;uniform float a,b,px,amb;
  float bruit(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){vec2 u=vec2(v.x,1.-v.y);vec3 L=texture2D(led,u).rgb,C=texture2D(cle,u).rgb;
  vec2 q=vec2((v.x*1920.-px)/360.,(v.y*500.-330.)/260.);float s=exp(-dot(q,q)*1.15);
  float bord=smoothstep(0.,.16,v.x)*smoothstep(1.,.84,v.x);
  float g=dot(L,vec3(.25,.35,.4));L=mix(L,vec3(g*1.25),.62);vec3 c=L*ton*a*(.35+.65*bord)+C*(vec3(1.,.74,.5)*s*b+ton*amb*a);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1))),-.08);c=max(c,0.);
  gl_FragColor=linearToOutputTexel(vec4(c,1.));gl_FragColor.rgb+=(bruit(gl_FragCoord.xy)-.5)/255.;}`}));Xl.position.x=yi/2;uu.add(Xl);var a0=(()=>{let i=new hi,t=new Qi(ve),e=(n,s,r,a,o,l,c)=>{let h=new de(new Je(n,s),new Nn({color:new wt(l).multiplyScalar(c),side:Ge}));h.position.set(r,a,o),h.lookAt(0,0,0),i.add(h)};return i.background=new wt(329226),e(9,.7,0,7,3,"#fff1dc",16),e(1.1,6,-8,2,5,"#ffd9a8",9),e(1,6,8,2,4,"#9db6ff",6),e(14,5,0,-5,3,"#3a1d0c",.8),t.fromScene(i,.02).texture})(),ei=new hi,ns=new cn,_i=new cn,no=new cn;ei.environment=a0;ei.add(ns,_i,no);var Ie=new Rs("#fff1df",260,0,.34,1,2);Ie.position.set(-2.6,5.4,9);Ie.castShadow=!0;Ie.shadow.mapSize.set(1536,1536);Ie.shadow.camera.near=5;Ie.shadow.camera.far=16;Ie.shadow.radius=7;Ie.shadow.blurSamples=14;Ie.shadow.bias=-4e-4;Ie.shadow.normalBias=.01;ei.add(Ie,Ie.target);var io=new Yi("#fff",1);io.position.set(0,6,-2.2);ei.add(io);var ql=new Yi("#fff6ea",.5);ql.position.set(-1.5,2.5,8);ei.add(ql);var Yl=new Ms({opacity:.62,depthWrite:!1}),co=new de(new Je(12,1.9),Yl),$s=new de(new Je(12,.87),Yl);co.position.set(0,.83,-.42);$s.rotation.x=-Math.PI/2;$s.position.set(0,.001,.015);co.receiveShadow=$s.receiveShadow=!0;no.add(co,$s);var Ks=new de(new Je(12,.87),new Nn({colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Va,stencilZPass:pl}));Ks.rotation.x=-Math.PI/2;Ks.position.set(0,0,.015);Ks.renderOrder=-5;_i.add(Ks);var o0=(()=>{let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");t.filter="blur(13px)",t.fillStyle="#000",t.fillRect(34,34,188,60);let e=new Wi(i);return new Nn({map:e,transparent:!0,depthWrite:!1,opacity:.85,toneMapped:!1})})();function du(){vi=3}var vi=3,Zl=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Wi(n);return s.colorSpace=Se,s.anisotropy=8,s};function l0(i,t,e){let n=[],s="";for(let r of t.split(" "))s&&i.measureText(s+" "+r).width>e?(n.push(s),s=r):s=s?s+" "+r:r;return n.push(s),n}function c0(i){let[t,e]=is[i.s]||[1,1],n=xi[i.s];return Zl(Math.round(t*512),Math.round(e*512),(s,r,a)=>{let o=s.createLinearGradient(0,0,r*.7,a);o.addColorStop(0,n[1]),o.addColorStop(1,n[2]),s.fillStyle=o,s.fillRect(0,0,r,a),s.globalAlpha=.16,s.strokeStyle=n[3],s.lineWidth=3;for(let h=0;h<9;h++)s.beginPath(),s.arc(r*.86,a*.8,40+h*46,0,7),s.stroke();s.globalAlpha=1;let l=74,c;do s.font="900 "+l+"px Raleway",c=l0(s,i.t,r-72),l-=4;while((c.length>4||c.some(h=>s.measureText(h).width>r-72))&&l>34);s.fillStyle=n[3],s.textBaseline="top",c.forEach((h,f)=>s.fillText(h,36,36+f*(l+4)*1.06)),s.font="800 34px Raleway",s.globalAlpha=.85,s.textBaseline="bottom",s.fillText(qs[i.s],36,a-32)})}function nu(i,t){let e=(is[i.s]||[1,1])[1];return Zl(128,Math.round(e*512),(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r),n.save(),n.translate(s/2,r-26),n.rotate(-Math.PI/2);let a=50;do n.font="900 "+a+"px Raleway",a-=2;while(n.measureText(i.t).width>r-52&&a>20);n.fillStyle="#ffffffe8",n.textBaseline="middle",n.fillText(i.t,0,2),n.restore()})}var Ol={};function iu(i){if(Ol[i])return Ol[i];let[t,e]=is[i]||[1,1],n=new Ws(t,e,eo,4,.014),s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv;n.translate(0,e/2,0);for(let o=0;o<s.count;o++){let l=Math.floor(o/(s.count/6));l===4&&a.setXY(o,s.getX(o)/t+.5,s.getY(o)/e),l===1&&a.setXY(o,s.getZ(o)/eo+.5,s.getY(o)/e)}return Ol[i]=n}var Qa=i=>new Ss({roughness:.4,clearcoat:1,clearcoatRoughness:.09,envMapIntensity:.75,...i}),kl=class{constructor(t,e,n){this.j=t,this.r=e,this.x=n,[this.w,this.h]=is[t.s]||[1,1],this.v={t:0,x:n};let s=new wt(xi[t.s][2]),r=Qa({color:s}),a=Qa({color:new wt(xi[t.s][1]).lerp(new wt("#fff"),.2)}),o=Qa({map:c0(t)}),l=Qa({map:nu(t,xi[t.s][2])});if(t.img){let h=new Image;h.onload=()=>{let f=new xe(h);f.colorSpace=Se,f.anisotropy=8,f.needsUpdate=!0,o.map.dispose(),o.map=f;let u=document.createElement("canvas");u.width=u.height=1;let g=u.getContext("2d");g.drawImage(h,0,0,h.width*.08,h.height,0,0,1,1);let _=g.getImageData?(()=>{try{return g.getImageData(0,0,1,1).data}catch{return null}})():null;if(_){let y="rgb("+[0,1,2].map(m=>Math.round(_[m]*.6)).join()+")";l.map.dispose(),l.map=nu(t,y),r.color.set(y),a.color.set(y).lerp(new wt("#fff"),.25)}du()},h.src=t.img}let c=[r,l,a,r,o,r];this.m=new de(iu(t.s),c),this.m.castShadow=!0,this.m.receiveShadow=!0,this.o=new de(new Je(1,1),o0),this.o.rotation.x=-Math.PI/2,this.o.renderOrder=1,this.q=new de(iu(t.s),c.map(h=>{let f=new Nn({color:h.color,map:h.map,transparent:!0,opacity:.3,stencilWrite:!0,stencilRef:1,stencilFunc:ml});return f.source_=h,f}))}poser(t){let e=this.v.t,n=e*e*(3-2*e),s=1+.1*n,r=this.x+t,a=Gl*(1-n)-n*r*.035,o=.02+.3*n,l=.055*n;this.m.position.set(r,l,o),this.m.rotation.set(0,a,0),this.m.scale.setScalar(s),this.q.position.set(r,-l,o),this.q.rotation.set(0,a,0),this.q.scale.set(s,-s,s),this.q.material.forEach(c=>{c.map=c.source_.map,c.color.copy(c.source_.color),c.opacity=.34*this.r.k}),this.o.position.set(r,.002,o),this.o.rotation.z=a,this.o.scale.set(this.w*1.36*s,eo*2.15*s,1)}};function h0(i,t){let e=document.createElement("canvas").getContext("2d");e.font="900 52px Raleway";let n=e.measureText(i).width;e.font="800 44px Raleway";let s=t?e.measureText(t).width+26:0,r=Math.ceil(n+s+68),a=92,o=(u,g)=>Zl(r,a,_=>{{let y=_.createLinearGradient(0,0,r*.25,a);y.addColorStop(0,"#fff0c0"),y.addColorStop(.35,"#e9bd68"),y.addColorStop(.62,"#c08a35"),y.addColorStop(1,"#f3d08a"),_.fillStyle=y,_.fillRect(0,0,r,a)}if(u){for(let y=0;y<a;y++)_.fillStyle="rgba("+(Math.random()<.5?"255,240,200":"90,50,0")+","+Math.random()*.1+")",_.fillRect(0,y,r,1);_.strokeStyle="#7a5218",_.lineWidth=3,_.strokeRect(9,9,r-18,a-18)}_.textBaseline="middle",_.fillStyle=u?"#2a1703":"#fff",_.font="900 52px Raleway",_.fillText(i,34,a/2+1),t&&(_.font="800 44px Raleway",_.fillStyle=u?"#5b3a0c":"#fff",_.fillText(t,34+n+26,a/2+2))}),l=.172/a,c=new de(new Ws(r*l,.172,.02,3,.008),[0,1,2,3,4,5].map(u=>new Xi({color:u===4?"#fff":"#c99a4a",map:u===4?o(!0):null,metalness:.55,roughness:.3,envMapIntensity:1.7})));c.userData.w=r*l;let h=c.geometry.attributes.uv,f=c.geometry.attributes.position;for(let u=0;u<f.count;u++)Math.floor(u/(f.count/6))===4&&h.setXY(u,f.getX(u)/(r*l)+.5,f.getY(u)/.172+.5);return c.position.set(0,-.132,.462),c}var An=[],je=0,so=0,ro=!1,su=i=>i*Math.cos(Gl)+eo*Math.sin(Gl)+ja,Jl=-3.38;function u0(i){let t=[],e=i.filter(s=>s.p).sort((s,r)=>r.p-s.p).slice(0,6);e.length&&t.push([{nom:"Reprendre",l:e,seul:1}]);let n=0;Object.keys(qs).forEach(s=>{let r=i.filter(l=>l.s===s);if(!r.length)return;let a=r.length*su((is[s]||[1])[0])+.3,o=t[t.length-1];o&&!o[0].seul&&n+a<7.6?(o.push({nom:qs[s],l:r}),n+=a):(t.push([{nom:qs[s],l:r}]),n=a)}),An=t.map((s,r)=>{let a={n:r,b:[],p:[],x:0,vx:0,k:r?0:1,i:0,ton:new wt(xi[s[0].l[0].s][0])},o=Jl;return s.forEach(l=>{let c=o;l.l.forEach(f=>{let u=su((is[f.s]||[1])[0]);a.b.push(new kl(f,a,o+(u-ja)/2)),o+=u});let h=h0(l.nom,l.seul?"":l.l.length+(l.l.length>1?" jeux":" jeu"));a.p.push({m:h,a:c,z:o-ja}),o+=.3}),a.fin=o-.3-ja,a})}var ho=()=>An[je].b[An[je].i];function fu(){let i=An[je],t=ho(),e=i.cx||0;t.x+e<-2.55&&(e=-2.55-t.x),t.x+e>2.55&&(e=2.55-t.x),i.cx=Math.max(Math.min(0,3.42-i.fin),Math.min(0,e)),vi=3,$l()}var ao=new wt,Vl=new wt;ao.set("#fff");function Hl(i){let t=!1,e=(s,r,a)=>{let o=r-s;return Math.abs(o)<6e-4?r:(t=!0,s+o*(1-Math.exp(-i*a)))};so=e(so,je,9),An.forEach((s,r)=>{s.x=e(s.x,s.cx||0,9),s.k=e(s.k,r===je?1:0,8),s.b.forEach((a,o)=>{a.v.t=e(a.v.t,r===je&&o===s.i?1:0,9)})});let n=ho();return Vl.set(xi[n.j.s][0]),["r","g","b"].forEach(s=>{ao[s]=e(ao[s],Vl[s],6)}),Ys=e(Ys,n.x+(An[je].cx||0),10),t}var Ys=Jl;function Wl(){ve.setRenderTarget(null),ve.clear(),An.forEach((i,t)=>{let e=n0+(t-so)*to;if(e>lo||e<-to*.9)return;let n=i.k>.5||i.p.length>1&&i.k>0?ao:i.ton,s=Math.max(0,Math.min(1,1-(so-t)*1.4)),r=(.3+.7*i.k)*s;Xs.ton.value.copy(n).lerp(Vl.set("#fff"),.03),Xs.a.value=2.1*r,Xs.b.value=.5*i.k*s,Xs.px.value=960+Ys*252,Xl.position.y=e+to/2,ve.render(uu,r0),i0(e),ns.clear(),_i.clear(),_i.add(Ks);let a=yi/2/250+.8;i.b.forEach(o=>{Math.abs(o.x+i.x)>a||(o.poser(i.x),ns.add(o.m,o.o),_i.add(o.q))}),i.p.forEach(o=>{let l=o.m.userData.w;o.m.position.x=Math.max(o.a+i.x,Math.min(Jl-.02,o.z+i.x-l))+l/2,ns.add(o.m)}),Ie.intensity=470*i.k*s,Ie.target.position.set(Ys,.55,0),Ie.position.x=Ys-2.6,Ie.target.updateMatrixWorld(),io.color.copy(n),io.intensity=2.6*r,ql.intensity=(.3+1.25*i.k)*s,ei.environmentIntensity=(.16+.84*i.k)*s,co.visible=$s.visible=i.k>.02,Yl.opacity=.5*i.k,Ie.castShadow=i.k>.02&&Zs<1,ve.clearDepth(),ve.clearStencil(),ns.visible=no.visible=!1,_i.visible=!0,Zs<2&&ve.render(ei,Mi),_i.visible=!1,ns.visible=no.visible=!0,ve.clearDepth(),ve.render(ei,Mi)})}var ru=0,es=[],Bl=!1,Zs=0,au=[],d0="acc"+Date.now().toString(36);function Js(i){au.push(new Date().toTimeString().slice(0,8)+" "+i),clearTimeout(Js.t),Js.t=setTimeout(()=>{try{let t=new XMLHttpRequest;t.open("POST","https://koalatv-dae7b-default-rtdb.europe-west1.firebasedatabase.app/h/dbgkoalatv/"+d0+".json?x-http-method-override=PUT",!0),t.setRequestHeader("Content-Type","text/plain"),t.send(JSON.stringify({v:"accueil-retro 1.1.0",ua:navigator.userAgent,at:Date.now(),l:au.slice(-150)}))}catch{}},1500)}window.onerror=(i,t,e)=>Js("ERREUR "+i+" "+e);function f0(i){if(es.push(i),es.length<90)return;es.sort((n,s)=>n-s);let t=es[45],e=es[85];Js("niveau "+Zs+" : "+t.toFixed(1)+" ms par image, 95 % sous "+e.toFixed(1)),es=[],t>21&&Zs<2&&Zs++}function pu(i){requestAnimationFrame(pu),p0();let t=i-ru,e=Math.min(.05,t/1e3||.016);ru=i,Hl(e)&&(vi=2),vi>0?(vi--,Bl&&t<200&&f0(t),Bl=!0,Wl()):Bl=!1}var ou=0,zl=0,lu={},cu={12:"h",13:"b",14:"g",15:"d"};function oo(i,t){let e=performance.now(),n=lu[i];if(!(n&&n.s!==t&&e-n.t<250)){if(lu[i]={t:e,s:t},i==="retour"){location.href="../index.html";return}ro=t==="m",mu(i),$l()}}function p0(){let i=[];try{i=[...navigator.getGamepads?navigator.getGamepads():[]].filter(n=>n&&n.connected)}catch{}Bn("iPad").classList.toggle("ok",i.length>0);let t="";for(let n of i){for(let a in cu)n.buttons[a]&&n.buttons[a].pressed&&(t=cu[a]);let[s,r]=n.axes;s<-.6&&(t="g"),s>.6&&(t="d"),r<-.6&&(t="h"),r>.6&&(t="b"),n.buttons[1]&&n.buttons[1].pressed&&(t="retour")}let e=performance.now();t!==ou?(ou=t,zl=e+380,t&&oo(t,"m")):t&&t!=="retour"&&e>zl&&(zl=e+130,oo(t,"m"))}var m0=i=>{let t=Math.floor((new Date().setHours(0,0,0,0)-new Date(i).setHours(0,0,0,0))/864e5);return t<1?"Jou\xE9 aujourd\u2019hui":t<2?"Jou\xE9 hier":t<31?"Jou\xE9 il y a "+t+" jours":"Jou\xE9 il y a longtemps"},hu={croix:'<path d="M5 5l14 14M19 5L5 19"/>',carre:'<path d="M5 5h14v14H5z"/>',triangle:'<path d="M12 4l9 16H3z"/>'};function $l(){let i=ho().j,t=Bn("nom");t.textContent=i.t,t.className=i.t.length>30?"long":"",Bn("det").textContent=qs[i.s]+"  \xB7  "+(i.p?m0(i.p):"Jamais jou\xE9"),Bn("haut").style.setProperty("--ton",xi[i.s][0]);let e=(n,s)=>'<span><i class="tch">'+(hu[n]?'<svg viewBox="0 0 24 24">'+hu[n]+"</svg>":n)+"</i>"+s+"</span>";Bn("aide").innerHTML=e(ro?"croix":"OK",i.r?"Reprendre":"Jouer")+(ro?e("carre","Options")+e("triangle","Chercher"):"")}function mu(i){let t=An[je];if(i==="g"&&t.i>0)t.i--;else if(i==="d"&&t.i<t.b.length-1)t.i++;else if(i==="h"&&je>0||i==="b"&&je<An.length-1){let e=ho().x+(t.cx||0);je+=i==="h"?-1:1;let n=An[je],s=9;n.b.forEach((r,a)=>{let o=Math.abs(r.x+(n.cx||0)-e);o<s&&(s=o,n.i=a)})}else return;fu()}document.addEventListener("keydown",i=>{let t={37:"g",38:"h",39:"d",40:"b"}[i.keyCode];t?(oo(t,"c"),i.preventDefault()):(i.keyCode===461||i.keyCode===27||i.keyCode===8)&&(i.preventDefault(),oo("retour","c"))});var gu=()=>{let i=new Date;Bn("heure").textContent=String(i.getHours()).padStart(2,"0")+":"+String(i.getMinutes()).padStart(2,"0")};setInterval(gu,5e3);gu();window.essai={aller:mu,manette:i=>{ro=i,Bn("iPad").classList.toggle("ok",i),Bn("iNua").classList.add("ok"),$l()},image:i=>{Hl(i),Wl(),vi=0},fige:()=>{for(let i=0;i<90;i++)Hl(.05);Wl(),vi=0}};Promise.all([700,800,900].map(i=>document.fonts.load(i+" 40px Raleway","\xE9"))).then(()=>{u0(window.DEMO||[]),fu();let i=ve.getContext(),t=i.getExtension("WEBGL_debug_renderer_info");Js("puce "+(t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"?")),requestAnimationFrame(pu)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
