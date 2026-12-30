var oa="188",xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fh=0,Ro=1,ph=2;var tr=1,la=2,Ms=3,Ss=0,dn=1,fn=2,Oi=0,nr=1,Co=2,Io=3,Po=4,mh=5;var bs=100,gh=101,_h=102,xh=103,yh=104,vh=200,Mh=201,Sh=202,bh=203,wh=204,Th=205,Eh=206,Ah=207,Rh=208,Ch=209,Ih=210,Ph=211,Lh=212,Dh=213,Nh=214,Uh=0,Fh=1,Oh=2,Lo=3,Bh=4,kh=5,zh=6,Gh=7,Hh=0,Wh=1,Vh=2,Hn=0,Do=1,No=2,Uo=3,Fo=4,Oo=5,Bo=6,ko=7;var Bi=301,vi=302,ir=303,sr=304,ws=1000,Ts=1001,ca=1002,hn=1003,Es=1004;var rr=1005;var pn=1006,ha=1007;var Mi=1008;var Un=1009,Xh=1010,qh=1011,ar=1012,zo=1013,Si=1014,Wn=1015,Vn=1016,Go=1017,Ho=1018,ki=1020,Yh=35902,Zh=35899,$h=1021,Kh=1022,Fn=1023,zi=1026,ai=1027,Jh=1028,Wo=1029,Gi=1030,Vo=1031;var Xo=1033,ua=33776,da=33777,fa=33778,pa=33779,qo=35840,Yo=35841,Zo=35842,$o=35843,Ko=36196,Jo=37492,jo=37496,Qo=37488,el=37489,ma=37490,tl=37491,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,ll=37814,cl=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,_l=36494,xl=36495,yl=36283,vl=36284,ga=36285,Ml=36286;var Sl=2300,bl=2301;var wl=0,jh=1,oi="",Hi="srgb",Tl="srgb-linear",El="linear",At="srgb";var Qh=512,eu=513,tu=514,Al=515,nu=516,iu=517,Rl=518,Cl=519;var Il="300 es",Pl=2000;function Jd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")jd.Float16Array=Float16Array;function Qd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Js(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function su(){let e=Js("canvas");return e.style.display="block",e}var Rc={},_s=null;function Ll(...e){let t="THREE."+e.shift();if(_s)_s("log",t,...e);else console.log(t,...e)}function ru(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Je(...e){e=ru(e);let t="THREE."+e.shift();if(_s)_s("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function je(...e){e=ru(e);let t="THREE."+e.shift();if(_s)_s("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Gn(...e){let t=e.join(" ");if(t in Rc)return;Rc[t]=!0,Je(...e)}function au(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var ou={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Xn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cc=1234567,Ys=Math.PI/180,xs=180/Math.PI;function Wi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[n&63|128]+an[n>>8&255]+"-"+an[n>>16&255]+an[n>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ht(e,t,n){return Math.max(t,Math.min(n,e))}function Dl(e,t){return(e%t+t)%t}function ef(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function tf(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Zs(e,t,n){return(1-n)*e+n*t}function nf(e,t,n,i){return Zs(e,t,1-Math.exp(-n*i))}function sf(e,t=1){return t-Math.abs(Dl(e,t*2)-t)}function rf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function af(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function of(e,t){return e+Math.floor(Math.random()*(t-e+1))}function lf(e,t){return e+Math.random()*(t-e)}function cf(e){return e*(0.5-Math.random())}function hf(e){if(e!==void 0)Cc=e;let t=Cc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uf(e){return e*Ys}function df(e){return e*xs}function ff(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function pf(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function or(e){return Math.pow(2,Math.floor(Math.log2(e)))}function mf(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*g,l*m,o*c);break;case"YXY":e.set(l*m,o*h,l*g,o*c);break;case"ZYZ":e.set(l*g,l*m,o*h,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lu(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Nl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function cu(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Nl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Vi={DEG2RAD:Ys,RAD2DEG:xs,generateUUID:Wi,clamp:ht,euclideanModulo:Dl,mapLinear:ef,inverseLerp:tf,lerp:Zs,damp:nf,pingpong:sf,smoothstep:rf,smootherstep:af,randInt:of,randFloat:lf,randFloatSpread:cf,seededRandom:hf,degToRad:uf,radToDeg:df,isPowerOfTwo:ff,ceilPowerOfTwo:pf,floorPowerOfTwo:or,setQuaternionFromProperEuler:mf,normalize:cu,denormalize:lu};class le{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],g=s[r+3];if(h!==g||o!==d||l!==u||c!==m){let M=o*d+l*u+c*m+h*g;if(M<0)d=-d,u=-u,m=-m,g=-g,M=-M;let _=1-a;if(M<0.9995){let f=Math.acos(M),S=Math.sin(f);_=Math.sin(_*f)/S,a=Math.sin(a*f)/S,o=o*_+d*a,l=l*_+u*a,c=c*_+m*a,h=h*_+g*a}else{o=o*_+d*a,l=l*_+u*a,c=c*_+m*a,h=h*_+g*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+c*h+o*u-l*d,e[t+1]=o*m+c*d+l*h-a*u,e[t+2]=l*m+c*u+a*d-o*h,e[t+3]=c*m-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"YXZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"ZXY":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"ZYX":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"YZX":this._x=d*c*h+l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h-d*u*m;break;case"XZY":this._x=d*c*h-l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h+d*u*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ic.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ja=new C,Ic=new Ut;class nt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],m=n[8],g=i[0],M=i[3],_=i[6],f=i[1],S=i[4],x=i[7],y=i[2],T=i[5],E=i[8];return s[0]=r*g+a*f+o*y,s[3]=r*M+a*S+o*T,s[6]=r*_+a*x+o*E,s[1]=l*g+c*f+h*y,s[4]=l*M+c*S+h*T,s[7]=l*_+c*x+h*E,s[2]=d*g+u*f+m*y,s[5]=d*M+u*S+m*T,s[8]=d*_+u*x+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,m=t*h+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(i*l-c*n)*g,e[2]=(a*n-i*r)*g,e[3]=d*g,e[4]=(c*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=u*g,e[7]=(n*o-l*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qa.makeScale(e,t)),this}rotate(e){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qa.makeRotation(-e)),this}translate(e,t){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qa.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Qa=new nt,Pc=new nt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Lc=new nt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function gf(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var pt=gf();function ri(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function gs(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var is;class lr{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(is===void 0)is=Js("canvas");is.width=e.width,is.height=e.height;let i=is.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ri(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ri(t[n]/255)*255);else t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var _f=0;class bi{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(eo(i[r].image));else s.push(eo(i[r]))}else s=eo(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function eo(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return lr.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Je("Texture: Unable to serialize Texture."),{}}var xf=0,to=new C;class Qt extends Xn{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Qt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Wi(),this.name="",this.source=new bi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=300;Qt.DEFAULT_ANISOTROPY=1;class Nt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],m=o[9],g=o[2],M=o[6],_=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-g)<0.01&&Math.abs(m-M)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+g)<0.1&&Math.abs(m+M)<0.1&&Math.abs(l+u+_-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(u+1)/2,y=(_+1)/2,T=(c+d)/4,E=(h+g)/4,p=(m+M)/4;if(S>x&&S>y)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=T/n,s=E/n;else if(x>y)if(x<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(x),n=T/i,s=p/i;else if(y<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(y),n=E/s,i=p/s;return this.set(n,i,s,t),this}let f=Math.sqrt((M-m)*(M-m)+(h-g)*(h-g)+(d-c)*(d-c));if(Math.abs(f)<0.001)f=1;return this.x=(M-m)/f,this.y=(h-g)/f,this.z=(d-c)/f,this.w=Math.acos((l+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ul extends Xn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Qt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new bi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends Ul{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class _a extends Qt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fl extends Qt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class bt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,m,g,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,m,g,M)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,m,g,M){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=a,_[13]=o,_[2]=l,_[6]=c,_[10]=h,_[14]=d,_[3]=u,_[7]=m,_[11]=g,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ss.setFromMatrixColumn(e,0).length(),s=1/ss.setFromMatrixColumn(e,1).length(),r=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,m=a*c,g=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+m*l,t[5]=d-g*l,t[9]=-a*o,t[2]=g-d*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,m=l*c,g=l*h;t[0]=d+g*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-m,t[6]=g+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,m=l*c,g=l*h;t[0]=d-g*a,t[4]=-r*h,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*c,t[9]=g-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,m=a*c,g=a*h;t[0]=o*c,t[4]=m*l-u,t[8]=d*l+g,t[1]=o*h,t[5]=g*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,m=a*o,g=a*l;t[0]=o*c,t[4]=g-d*h,t[8]=m*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+m,t[10]=d-g*h}else if(e.order==="XZY"){let d=r*o,u=r*l,m=a*o,g=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+g,t[5]=r*c,t[9]=u*h-m,t[2]=m*h-u,t[6]=a*c,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,vf)}lookAt(e,t,n){let i=this.elements;if(vn.subVectors(e,t),vn.lengthSq()===0)vn.z=1;if(vn.normalize(),fi.crossVectors(n,vn),fi.lengthSq()===0){if(Math.abs(n.z)===1)vn.x+=0.0001;else vn.z+=0.0001;vn.normalize(),fi.crossVectors(n,vn)}return fi.normalize(),Cr.crossVectors(vn,fi),i[0]=fi.x,i[4]=Cr.x,i[8]=vn.x,i[1]=fi.y,i[5]=Cr.y,i[9]=vn.y,i[2]=fi.z,i[6]=Cr.z,i[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],m=n[2],g=n[6],M=n[10],_=n[14],f=n[3],S=n[7],x=n[11],y=n[15],T=i[0],E=i[4],p=i[8],v=i[12],R=i[1],D=i[5],L=i[9],H=i[13],B=i[2],U=i[6],Y=i[10],z=i[14],k=i[3],J=i[7],X=i[11],j=i[15];return s[0]=r*T+a*R+o*B+l*k,s[4]=r*E+a*D+o*U+l*J,s[8]=r*p+a*L+o*Y+l*X,s[12]=r*v+a*H+o*z+l*j,s[1]=c*T+h*R+d*B+u*k,s[5]=c*E+h*D+d*U+u*J,s[9]=c*p+h*L+d*Y+u*X,s[13]=c*v+h*H+d*z+u*j,s[2]=m*T+g*R+M*B+_*k,s[6]=m*E+g*D+M*U+_*J,s[10]=m*p+g*L+M*Y+_*X,s[14]=m*v+g*H+M*z+_*j,s[3]=f*T+S*R+x*B+y*k,s[7]=f*E+S*D+x*U+y*J,s[11]=f*p+S*L+x*Y+y*X,s[15]=f*v+S*H+x*z+y*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],m=e[3],g=e[7],M=e[11],_=e[15],f=o*u-l*d,S=a*u-l*h,x=a*d-o*h,y=r*u-l*c,T=r*d-o*c,E=r*h-a*c;return t*(g*f-M*S+_*x)-n*(m*f-M*y+_*T)+i*(m*S-g*y+_*E)-s*(m*x-g*T+M*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],m=e[12],g=e[13],M=e[14],_=e[15],f=t*a-n*r,S=t*o-i*r,x=t*l-s*r,y=n*o-i*a,T=n*l-s*a,E=i*l-s*o,p=c*g-h*m,v=c*M-d*m,R=c*_-u*m,D=h*M-d*g,L=h*_-u*g,H=d*_-u*M,B=f*H-S*L+x*D+y*R-T*v+E*p;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/B;return e[0]=(a*H-o*L+l*D)*U,e[1]=(i*L-n*H-s*D)*U,e[2]=(g*E-M*T+_*y)*U,e[3]=(d*T-h*E-u*y)*U,e[4]=(o*R-r*H-l*v)*U,e[5]=(t*H-i*R+s*v)*U,e[6]=(M*x-m*E-_*S)*U,e[7]=(c*E-d*x+u*S)*U,e[8]=(r*L-a*R+l*p)*U,e[9]=(n*R-t*L-s*p)*U,e[10]=(m*T-g*x+_*f)*U,e[11]=(h*x-c*T-u*f)*U,e[12]=(a*v-r*D-o*p)*U,e[13]=(t*D-n*v+i*p)*U,e[14]=(g*S-m*y-M*f)*U,e[15]=(c*y-h*S+d*f)*U,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,m=s*h,g=r*c,M=r*h,_=a*h,f=o*l,S=o*c,x=o*h,{x:y,y:T,z:E}=n;return i[0]=(1-(g+_))*y,i[1]=(u+x)*y,i[2]=(m-S)*y,i[3]=0,i[4]=(u-x)*T,i[5]=(1-(d+_))*T,i[6]=(M+f)*T,i[7]=0,i[8]=(m+S)*E,i[9]=(M-f)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ss.set(i[0],i[1],i[2]).length(),a=ss.set(i[4],i[5],i[6]).length(),o=ss.set(i[8],i[9],i[10]).length();if(s<0)r=-r;In.copy(this);let l=1/r,c=1/a,h=1/o;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=c,In.elements[5]*=c,In.elements[6]*=c,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,g;if(o)m=s/(r-s),g=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,g;if(o)m=1/(r-s),g=r/(r-s);else if(a===2000)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ss=new C,In=new bt,yf=new C(0,0,0),vf=new C(1,1,1),fi=new C,Cr=new C,vn=new C,Dc=new bt,Nc=new Ut;class Nn{constructor(e=0,t=0,n=0,i=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ht(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ht(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-ht(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class cr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Mf=0,Uc=new C,rs=new Ut,Qn=new bt,Ir=new C,Gs=new C,Sf=new C,bf=new Ut,Fc=new C(1,0,0),Oc=new C(0,1,0),Bc=new C(0,0,1),kc={type:"added"},wf={type:"removed"},as={type:"childadded",child:null},no={type:"childremoved",child:null},io=!0,so=!0;class Zt extends Xn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();let e=new C,t=new Nn,n=new Ut,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new nt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=io,this.matrixWorldAutoUpdate=so,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Fc,e)}rotateY(e){return this.rotateOnAxis(Oc,e)}rotateZ(e){return this.rotateOnAxis(Bc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fc,e)}translateY(e){return this.translateOnAxis(Oc,e)}translateZ(e){return this.translateOnAxis(Bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Ir.copy(e);else Ir.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Qn.lookAt(Gs,Ir,this.up);else Qn.lookAt(Ir,Gs,this.up);if(this.quaternion.setFromRotationMatrix(Qn),i)Qn.extractRotation(i.matrixWorld),rs.setFromRotationMatrix(Qn),this.quaternion.premultiply(rs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return je("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kc),as.child=e,this.dispatchEvent(as),as.child=null;else je("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(wf),no.child=e,this.dispatchEvent(no),no.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kc),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,e,Sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,bf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),io}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),io=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),so}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),so=e}}Zt.DEFAULT_UP=new C(0,1,0);class _i extends Zt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Tf={type:"move"};class hr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let M=t.getJointPose(g,n),_=this._getHandJoint(l,g);if(M!==null)_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius;_.visible=M!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Tf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function ro(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=Dl(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ro(r,s,e+0.3333333333333333),this.g=ro(r,s,e),this.b=ro(r,s,e-0.3333333333333333)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=hu[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Je("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return pt.workingToColorSpace(on.copy(this),e),Math.round(ht(on.r*255,0,255))*65536+Math.round(ht(on.g*255,0,255))*256+Math.round(ht(on.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(on.copy(this),t);let{r:n,g:i,b:s}=on,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e="srgb"){pt.workingToColorSpace(on.copy(this),e);let{r:t,g:n,b:i}=on;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Pn),e.getHSL(Ci),Pn.s===0)Pn.h=Ci.h;if(Ci.s===0)Ci.h=Pn.h;let n=Zs(Pn.h,Ci.h,t),i=Zs(Pn.s,Ci.s,t),s=Zs(Pn.l,Ci.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var on=new tt;tt.NAMES=hu;class Xi extends Zt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Ln=new C,ei=new C,ao=new C,ti=new C,os=new C,ls=new C,zc=new C,oo=new C,lo=new C,co=new C,ho=new Nt,uo=new Nt,fo=new Nt;class si{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ln.subVectors(e,t),i.cross(Ln);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ln.subVectors(i,t),ei.subVectors(n,t),ao.subVectors(e,t);let r=Ln.dot(Ln),a=Ln.dot(ei),o=Ln.dot(ao),l=ei.dot(ei),c=ei.dot(ao),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,m=(r*c-a*o)*d;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,ti)===null)return!1;return ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,ti)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ti.x),o.addScaledVector(r,ti.y),o.addScaledVector(a,ti.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(e,t),uo.fromBufferAttribute(e,n),fo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ho,s.x),r.addScaledVector(uo,s.y),r.addScaledVector(fo,s.z),r}static isFrontFacing(e,t,n,i){return Ln.subVectors(n,t),ei.subVectors(e,t),Ln.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Ln.cross(ei).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return si.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;os.subVectors(i,n),ls.subVectors(s,n),oo.subVectors(e,n);let o=os.dot(oo),l=ls.dot(oo);if(o<=0&&l<=0)return t.copy(n);lo.subVectors(e,i);let c=os.dot(lo),h=ls.dot(lo);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(os,r);co.subVectors(e,s);let u=os.dot(co),m=ls.dot(co);if(m>=0&&u<=m)return t.copy(s);let g=u*l-o*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(ls,a);let M=c*m-u*h;if(M<=0&&h-c>=0&&u-m>=0)return zc.subVectors(s,i),a=(h-c)/(h-c+(u-m)),t.copy(i).addScaledVector(zc,a);let _=1/(M+g+d);return r=g*_,a=d*_,t.copy(n).addScaledVector(os,r).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class li{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Dn);else Dn.fromBufferAttribute(s,r);Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Pr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Pr.copy(n.boundingBox)}Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Hs),Lr.subVectors(this.max,Hs),cs.subVectors(e.a,Hs),hs.subVectors(e.b,Hs),us.subVectors(e.c,Hs),!po(Ef,cs,hs,us,Lr))return!1;pi.subVectors(hs,cs),mi.subVectors(us,hs),Ii.subVectors(cs,us);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ii.z,Ii.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ii.z,0,-Ii.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ii.y,Ii.x,0];if(!po(t,cs,hs,us,Lr))return!1;return Dr.crossVectors(pi,mi),t=[Dr.x,Dr.y,Dr.z],po(t,cs,hs,us,Lr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Dn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ni=[new C,new C,new C,new C,new C,new C,new C,new C],Dn=new C,Pr=new li,cs=new C,hs=new C,us=new C,pi=new C,mi=new C,Ii=new C,Hs=new C,Lr=new C,Dr=new C,Pi=new C,Ef=[1,0,0,0,1,0,0,0,1];function po(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Pi.fromArray(e,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=n.dot(Pi),h=i.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qt=new C,Nr=new le,Af=0;class en extends Xn{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cu(e,this.array)}}class xa extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ya extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Rf=new li,Ws=new C,mo=new C;class As{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Rf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Ws,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(mo)),this.expandByPoint(Ws.copy(e.center).sub(mo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Cf=0,bn=new bt,go=new Zt,ds=new C,Mn=new li,Vs=new li,kn=new C,Ur=new C,Fr=new C;class Gt extends Xn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Jd(e))?ya:xa)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new li;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Mn.setFromBufferAttribute(s),this.morphTargetsRelative)Ur.addVectors(this.boundingBox.min,Mn.min),Fr.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ur),this.boundingBox.expandByPoint(Fr);else this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new As;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Vs.setFromBufferAttribute(a),this.morphTargetsRelative)Ur.addVectors(Mn.min,Vs.min),Fr.addVectors(Mn.max,Vs.max),Mn.expandByPoint(Ur),Mn.expandByPoint(Fr);else Mn.expandByPoint(Vs.min),Mn.expandByPoint(Vs.max)}Mn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)kn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(kn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(kn.fromBufferAttribute(a,l),o)ds.fromBufferAttribute(e,l),kn.add(ds);i=Math.max(i,n.distanceToSquared(kn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new C,o[v]=new C;let c=new C,h=new C,d=new C,u=new le,m=new le,g=new le,M=new C,_=new C;function f(v,R,D){l[v]=l[R]=l[D]=1,c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),u.fromBufferAttribute(s,v),m.fromBufferAttribute(s,R),g.fromBufferAttribute(s,D),h.sub(c),d.sub(c),m.sub(u),g.sub(u);let L=1/(m.x*g.y-g.x*m.y);if(!isFinite(L))return;M.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(L),_.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(L),a[v].add(M),a[R].add(M),a[D].add(M),o[v].add(_),o[R].add(_),o[D].add(_)}let S=this.groups;if(S.length===0)S=[{start:0,count:e.count}];for(let v=0,R=S.length;v<R;++v){let D=S[v],{start:L,count:H}=D;for(let B=L,U=Math.min(e.count,L+H);B<U;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new C,y=new C,T=new C,E=new C;function p(v){T.fromBufferAttribute(i,v),E.copy(T);let R=a[v];if(x.copy(R),x.sub(T.multiplyScalar(T.dot(R))).normalize(),x.lengthSq()===0){if(Math.abs(E.x)<0.9)x.set(1,0,0);else x.set(0,1,0);x.crossVectors(E,x).normalize()}y.crossVectors(E,R);let L=y.dot(o[v])<0?-1:1;r.setXYZW(v,x.x,x.y,x.z,L)}for(let v=0,R=n.count;v<R;++v)if(l[v])p(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new C,s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),g=e.getX(d+1),M=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,m=0;for(let g=0,M=o.length;g<M;g++){if(a.isInterleavedBufferAttribute)u=o[g]*a.data.stride+a.offset;else u=o[g]*c;for(let _=0;_<c;_++)d[m++]=l[u++]}return new en(d,c,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Gt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var _o=new C,If=new C,Pf=new nt;class wn{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_o.subVectors(n,t).cross(If.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(_o),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pf.getNormalMatrix(e),i=this.coplanarPoint(_o).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Lf=0;class wi extends Xn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new tt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new wn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new le().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var ii=new C,xo=new C,Or=new C,Br=new C;class qi{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){xo.copy(e).add(t).multiplyScalar(0.5),Or.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(xo);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Or),a=Br.dot(this.direction),o=-Br.dot(Or),l=Br.lengthSq(),c=Math.abs(1-r*r),h,d,u,m;if(c>0)if(h=r*o-a,d=r*a-o,m=s*c,h>=0)if(d>=-m)if(d<=m){let g=1/c;h*=g,d*=g,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-m)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=m)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(xo).addScaledVector(Or,d);return u}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,m=t.x-r.x,g=t.y-r.y,M=t.z-r.z,_=n.x-r.x,f=n.y-r.y,S=n.z-r.z,x=Math.abs(o),y=Math.abs(l),T=Math.abs(c),E,p,v,R,D,L,H,B,U,Y,z,k;if(x>=y&&x>=T)if(v=o,L=h,U=m,k=_,o>=0)E=l,p=c,R=d,D=u,H=g,B=M,Y=f,z=S;else E=c,p=l,R=u,D=d,H=M,B=g,Y=S,z=f;else if(y>=T)if(v=l,L=d,U=g,k=f,l>=0)E=c,p=o,R=u,D=h,H=M,B=m,Y=S,z=_;else E=o,p=c,R=h,D=u,H=m,B=M,Y=_,z=S;else if(v=c,L=u,U=M,k=S,c>=0)E=o,p=l,R=h,D=d,H=m,B=g,Y=_,z=f;else E=l,p=o,R=d,D=h,H=g,B=m,Y=f,z=_;if(v===0)return null;let J=E/v,X=p/v,j=1/v,Me=R-J*L,be=D-X*L,te=H-J*U,oe=B-X*U,Le=Y-J*k,We=z-X*k,qe=Le*oe-We*te,we=Me*We-be*Le,ft=te*be-oe*Me;if(i){if(qe<0||we<0||ft<0)return null}else if((qe<0||we<0||ft<0)&&(qe>0||we>0||ft>0))return null;let et=qe+we+ft;if(et===0)return null;let Fe=j*(qe*L+we*U+ft*k);if(et>0?Fe<0:Fe>0)return null;return this.at(Fe/et,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rs extends wi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Gc=new bt,Li=new qi,kr=new As,Hc=new C,zr=new C,Gr=new C,Hr=new C,Wc=new C,Vc=new C,Xc=new C,Wr=new le,Vr=new le,Xr=new le,yo=new Nt,qr=new Nt,qc=new C,Yr=new C;class Pe extends Zt{constructor(e=new Gt,t=new Rs){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){qr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(yo.fromBufferAttribute(r[l],t),a)qr.addScaledVector(yo,h);else qr.addScaledVector(yo.sub(n),h)}n.add(qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(kr.copy(n.boundingSphere),kr.applyMatrix4(s),Li.copy(e.ray).recast(e.near),kr.containsPoint(Li.origin)===!1){if(Li.intersectSphere(kr,Hc)===null)return;if(Li.origin.distanceToSquared(Hc)>(e.far-e.near)**2)return}if(Gc.copy(s).invert(),Li.copy(e.ray).applyMatrix4(Gc),n.boundingBox!==null){if(Li.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Li)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,g=d.length;m<g;m++){let M=d[m],_=r[M.materialIndex],f=Math.max(M.start,u.start),S=Math.min(a.count,Math.min(M.start+M.count,u.start+u.count));for(let x=f,y=S;x<y;x+=3){let T=a.getX(x),E=a.getX(x+1),p=a.getX(x+2);if(i=Zr(this,_,e,n,l,c,h,T,E,p),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=M.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let M=m,_=g;M<_;M+=3){let f=a.getX(M),S=a.getX(M+1),x=a.getX(M+2);if(i=Zr(this,r,e,n,l,c,h,f,S,x),i)i.faceIndex=Math.floor(M/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,g=d.length;m<g;m++){let M=d[m],_=r[M.materialIndex],f=Math.max(M.start,u.start),S=Math.min(o.count,Math.min(M.start+M.count,u.start+u.count));for(let x=f,y=S;x<y;x+=3){let T=x,E=x+1,p=x+2;if(i=Zr(this,_,e,n,l,c,h,T,E,p),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=M.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let M=m,_=g;M<_;M+=3){let f=M,S=M+1,x=M+2;if(i=Zr(this,r,e,n,l,c,h,f,S,x),i)i.faceIndex=Math.floor(M/3),t.push(i)}}}}function Df(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Yr.copy(o),Yr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Yr);if(c<n.near||c>n.far)return null;return{distance:c,point:Yr.clone(),object:e}}function Zr(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,zr),e.getVertexAttribute("position",l,Gr),e.getVertexAttribute("position",c,Hr);let h=Df(e,t,n,i,zr,Gr,Hr,qc);if(h){let d=new C;if(si.getBarycoord(qc,zr,Gr,Hr,d),s)e.getVertexAttribute("uv",o,Wr),e.getVertexAttribute("uv",l,Vr),e.getVertexAttribute("uv",c,Xr),h.uv=new le().addScaledVector(Wr,d.x).addScaledVector(Vr,d.y).addScaledVector(Xr,d.z);if(r)e.getVertexAttribute("uv1",o,Wr),e.getVertexAttribute("uv1",l,Vr),e.getVertexAttribute("uv1",c,Xr),h.uv1=new le().addScaledVector(Wr,d.x).addScaledVector(Vr,d.y).addScaledVector(Xr,d.z);if(a){if(e.getVertexAttribute("normal",o,Wc),e.getVertexAttribute("normal",l,Vc),e.getVertexAttribute("normal",c,Xc),h.normal=new C().addScaledVector(Wc,d.x).addScaledVector(Vc,d.y).addScaledVector(Xc,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new C,materialIndex:0};si.getNormal(zr,Gr,Hr,u.normal),h.face=u,h.barycoord=d}return h}class Ol extends Qt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Di=new As,Nf=new le(0.5,0.5),$r=new C;class Ui{constructor(e=new wn,t=new wn,n=new wn,i=new wn,s=new wn,r=new wn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],m=s[8],g=s[9],M=s[10],_=s[11],f=s[12],S=s[13],x=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,_-m,y-f).normalize(),i[1].setComponents(l+r,u+c,_+m,y+f).normalize(),i[2].setComponents(l+a,u+h,_+g,y+S).normalize(),i[3].setComponents(l-a,u-h,_-g,y-S).normalize(),n)i[4].setComponents(o,d,M,x).normalize(),i[5].setComponents(l-o,u-d,_-M,y-x).normalize();else if(i[4].setComponents(l-o,u-d,_-M,y-x).normalize(),t===2000)i[5].setComponents(l+o,u+d,_+M,y+x).normalize();else if(t===2001)i[5].setComponents(o,d,M,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=Nf.distanceTo(e.center);return Di.radius=0.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if($r.x=i.normal.x>0?e.max.x:e.min.x,$r.y=i.normal.y>0?e.max.y:e.min.y,$r.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Yc=new bt;class va{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Yc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ui;n[i].setFromProjectionMatrix(Yc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ui;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new va().copy(this)}}class Yi extends wi{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var sa=new C,ra=new C,Zc=new bt,Xs=new qi,Kr=new As,vo=new C,$c=new C;class En extends Zt{constructor(e=new Gt,t=new Yi){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)sa.fromBufferAttribute(t,i-1),ra.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=sa.distanceTo(ra);e.setAttribute("lineDistance",new st(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=s,e.ray.intersectsSphere(Kr)===!1)return;Zc.copy(i).invert(),Xs.copy(e.ray).applyMatrix4(Zc);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let g=u,M=m-1;g<M;g+=l){let _=c.getX(g),f=c.getX(g+1),S=Jr(this,e,Xs,o,_,f,g);if(S)t.push(S)}if(this.isLineLoop){let g=c.getX(m-1),M=c.getX(u),_=Jr(this,e,Xs,o,g,M,m-1);if(_)t.push(_)}}else{let u=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let g=u,M=m-1;g<M;g+=l){let _=Jr(this,e,Xs,o,g,g+1,g);if(_)t.push(_)}if(this.isLineLoop){let g=Jr(this,e,Xs,o,m-1,u,m-1);if(g)t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Jr(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(sa.fromBufferAttribute(o,s),ra.fromBufferAttribute(o,r),n.distanceSqToSegment(sa,ra,vo,$c)>i)return;vo.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(vo);if(c<t.near||c>t.far)return;return{distance:c,point:$c.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Kc=new C,Jc=new C;class Ma extends En{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Kc.fromBufferAttribute(t,i),Jc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kc.distanceTo(Jc);e.setAttribute("lineDistance",new st(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zi extends Qt{constructor(e=[],t,n,i,s,r,a,o,l,c,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Sa extends Qt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ba extends Qt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti extends Qt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wa extends Ti{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ta extends Qt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Rt extends Gt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2));function m(g,M,_,f,S,x,y,T,E,p,v){let R=x/E,D=y/p,L=x/2,H=y/2,B=T/2,U=E+1,Y=p+1,z=0,k=0,J=new C;for(let X=0;X<Y;X++){let j=X*D-H;for(let Me=0;Me<U;Me++){let be=Me*R-L;J[g]=be*f,J[M]=j*S,J[_]=B,l.push(J.x,J.y,J.z),J[g]=0,J[M]=0,J[_]=T>0?1:-1,c.push(J.x,J.y,J.z),h.push(Me/E),h.push(1-X/p),z+=1}}for(let X=0;X<p;X++)for(let j=0;j<E;j++){let Me=d+j+U*X,be=d+j+U*(X+1),te=d+(j+1)+U*(X+1),oe=d+(j+1)+U*X;o.push(Me,be,oe),o.push(be,te,oe),k+=6}a.addGroup(u,k,v),u+=k,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Cs extends Gt{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=t/2,h=Math.PI/2*e,d=t,u=2*h+d,m=n*2+s,g=i+1,M=new C,_=new C;for(let f=0;f<=m;f++){let S=0,x=0,y=0,T=0;if(f<=n){let v=f/n,R=v*Math.PI/2;x=-c-e*Math.cos(R),y=e*Math.sin(R),T=-e*Math.cos(R),S=v*h}else if(f<=n+s){let v=(f-n)/s;x=-c+v*t,y=e,T=0,S=h+v*d}else{let v=(f-n-s)/n,R=v*Math.PI/2;x=c+e*Math.sin(R),y=e*Math.cos(R),T=e*Math.sin(R),S=h+d+v*h}let E=Math.max(0,Math.min(1,S/u)),p=0;if(f===0)p=-0.5/i;else if(f===m)p=0.5/i;for(let v=0;v<=i;v++){let R=v/i,D=R*Math.PI*2,L=Math.sin(D),H=Math.cos(D);_.x=-y*H,_.y=x,_.z=y*L,a.push(_.x,_.y,_.z),M.set(-y*H,T,y*L),M.normalize(),o.push(M.x,M.y,M.z),l.push(R+p,E)}if(f>0){let v=(f-1)*g;for(let R=0;R<i;R++){let D=v+R,L=v+R+1,H=f*g+R,B=f*g+R+1;r.push(D,L,H),r.push(L,B,H)}}}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ft extends Gt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],m=0,g=[],M=n/2,_=0;if(f(),r===!1){if(e>0)S(!0);if(t>0)S(!1)}this.setIndex(c),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function f(){let x=new C,y=new C,T=0,E=(t-e)/n;for(let p=0;p<=s;p++){let v=[],R=p/s,D=R*(t-e)+e;for(let L=0;L<=i;L++){let H=L/i,B=H*o+a,U=Math.sin(B),Y=Math.cos(B);y.x=D*U,y.y=-R*n+M,y.z=D*Y,h.push(y.x,y.y,y.z),x.set(U,E,Y).normalize(),d.push(x.x,x.y,x.z),u.push(H,1-R),v.push(m++)}g.push(v)}for(let p=0;p<i;p++)for(let v=0;v<s;v++){let R=g[v][p],D=g[v+1][p],L=g[v+1][p+1],H=g[v][p+1];if(e>0||v!==0)c.push(R,D,H),T+=3;if(t>0||v!==s-1)c.push(D,L,H),T+=3}l.addGroup(_,T,0),_+=T}function S(x){let y=m,T=new le,E=new C,p=0,v=x===!0?e:t,R=x===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,M*R,0),d.push(0,R,0),u.push(0.5,0.5),m++;let D=m;for(let L=0;L<=i;L++){let B=L/i*o+a,U=Math.cos(B),Y=Math.sin(B);E.x=v*Y,E.y=M*R,E.z=v*U,h.push(E.x,E.y,E.z),d.push(0,R,0),T.x=U*0.5+0.5,T.y=Y*0.5*R+0.5,u.push(T.x,T.y),m++}for(let L=0;L<i;L++){let H=y+L,B=D+L;if(x===!0)c.push(B,B+1,H);else c.push(B+1,B,H);p+=3}l.addGroup(_,p,x===!0?1:2),_+=p}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qn extends Ft{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new qn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $i extends Gt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(s.slice(),3)),this.setAttribute("uv",new st(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let S=new C,x=new C,y=new C;for(let T=0;T<t.length;T+=3)u(t[T+0],S),u(t[T+1],x),u(t[T+2],y),o(S,x,y,f)}function o(f,S,x,y){let T=y+1,E=[];for(let p=0;p<=T;p++){E[p]=[];let v=f.clone().lerp(x,p/T),R=S.clone().lerp(x,p/T),D=T-p;for(let L=0;L<=D;L++)if(L===0&&p===T)E[p][L]=v;else E[p][L]=v.clone().lerp(R,L/D)}for(let p=0;p<T;p++)for(let v=0;v<2*(T-p)-1;v++){let R=Math.floor(v/2);if(v%2===0)d(E[p][R+1]),d(E[p+1][R]),d(E[p][R]);else d(E[p][R+1]),d(E[p+1][R+1]),d(E[p+1][R])}}function l(f){let S=new C;for(let x=0;x<s.length;x+=3)S.x=s[x+0],S.y=s[x+1],S.z=s[x+2],S.normalize().multiplyScalar(f),s[x+0]=S.x,s[x+1]=S.y,s[x+2]=S.z}function c(){let f=new C;for(let S=0;S<s.length;S+=3){f.x=s[S+0],f.y=s[S+1],f.z=s[S+2];let x=M(f)/2/Math.PI+0.5,y=_(f)/Math.PI+0.5;r.push(x,1-y)}m(),h()}function h(){for(let f=0;f<r.length;f+=6){let S=r[f+0],x=r[f+2],y=r[f+4],T=Math.max(S,x,y),E=Math.min(S,x,y);if(T>0.9&&E<0.1){if(S<0.2)r[f+0]+=1;if(x<0.2)r[f+2]+=1;if(y<0.2)r[f+4]+=1}}}function d(f){s.push(f.x,f.y,f.z)}function u(f,S){let x=f*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function m(){let f=new C,S=new C,x=new C,y=new C,T=new le,E=new le,p=new le;for(let v=0,R=0;v<s.length;v+=9,R+=6){f.set(s[v+0],s[v+1],s[v+2]),S.set(s[v+3],s[v+4],s[v+5]),x.set(s[v+6],s[v+7],s[v+8]),T.set(r[R+0],r[R+1]),E.set(r[R+2],r[R+3]),p.set(r[R+4],r[R+5]),y.copy(f).add(S).add(x).divideScalar(3);let D=M(y);g(T,R+0,f,D),g(E,R+2,S,D),g(p,R+4,x,D)}}function g(f,S,x,y){if(y<0&&f.x===1)r[S]=f.x-1;if(x.x===0&&x.z===0)r[S]=y/2/Math.PI+0.5}function M(f){return Math.atan2(f.z,-f.x)}function _(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.vertices,e.indices,e.radius,e.detail)}}class Is extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Is(e.radius,e.detail)}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new le:new C);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],s=[],r=[],a=new C,o=new bt;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new C)}s[0]=new C,r[0]=new C;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ht(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,m))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(ht(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let m=1;m<=e;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ur extends An{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new le){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Bl extends ur{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var jc=new C,Qc=new C,Mo=new kl,So=new kl,bo=new kl;class dr extends An{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Qc.subVectors(i[0],i[1]).add(i[0]),l=Qc;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else jc.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=jc;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),M=Math.pow(d.distanceToSquared(c),u);if(g<0.0001)g=1;if(m<0.0001)m=g;if(M<0.0001)M=g;Mo.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,m,g,M),So.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,m,g,M),bo.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,m,g,M)}else if(this.curveType==="catmullrom")Mo.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),So.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),bo.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(Mo.calc(o),So.calc(o),bo.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function eh(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Uf(e,t){let n=1-e;return n*n*t}function Ff(e,t){return 2*(1-e)*e*t}function Of(e,t){return e*e*t}function $s(e,t,n,i){return Uf(e,t)+Ff(e,n)+Of(e,i)}function Bf(e,t){let n=1-e;return n*n*n*t}function kf(e,t){let n=1-e;return 3*n*n*e*t}function zf(e,t){return 3*(1-e)*e*e*t}function Gf(e,t){return e*e*e*t}function Ks(e,t,n,i,s){return Bf(e,t)+kf(e,n)+zf(e,i)+Gf(e,s)}class Ea extends An{constructor(e=new le,t=new le,n=new le,i=new le){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ks(e,i.x,s.x,r.x,a.x),Ks(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zl extends An{constructor(e=new C,t=new C,n=new C,i=new C){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ks(e,i.x,s.x,r.x,a.x),Ks(e,i.y,s.y,r.y,a.y),Ks(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Aa extends An{constructor(e=new le,t=new le){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gl extends An{constructor(e=new C,t=new C){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ra extends An{constructor(e=new le,t=new le,n=new le){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set($s(e,i.x,s.x,r.x),$s(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ca extends An{constructor(e=new C,t=new C,n=new C){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set($s(e,i.x,s.x,r.x),$s(e,i.y,s.y,r.y),$s(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ia extends An{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(eh(a,o.x,l.x,c.x,h.x),eh(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}}var aa=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:dr,CubicBezierCurve:Ea,CubicBezierCurve3:zl,EllipseCurve:ur,LineCurve:Aa,LineCurve3:Gl,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Ia});class Hl extends An{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new aa[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class ys extends Hl{constructor(e){super();if(this.type="Path",this.currentPoint=new le,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Aa(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ra(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Ea(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new ur(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class mn extends ys{constructor(e){super(e);this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ys().fromJSON(i))}return this}}function Hf(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=uu(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Yf(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,d=l;for(let u=n;u<s;u+=n){let m=e[u],g=e[u+1];if(m<o)o=m;if(g<l)l=g;if(m>h)h=m;if(g>d)d=g}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return js(r,a,n,o,l,c,0),a}function uu(e,t,n,i,s){let r;if(s===sp(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=th(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=th(a/i|0,e[a],e[a+1],r);if(r&&vs(r,r.next))er(r),r=r.next;return r}function Fi(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(vs(n,n.next)||zt(n.prev,n,n.next)===0)){if(er(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function js(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)jf(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?Vf(e,i,s,r):Wf(e)){t.push(l.i,e.i,c.i),er(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)js(Fi(e),t,n,i,s,r,1);else if(a===1)e=Xf(Fi(e),t),js(e,t,n,i,s,r,2);else if(a===2)qf(e,t,n,i,s,r);break}}}function Wf(e){let t=e.prev,n=e,i=e.next;if(zt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c),g=i.next;while(g!==t){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=m&&qs(s,o,r,l,a,c,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vf(e,t,n,i){let s=e.prev,r=e,a=e.next;if(zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,m=Math.min(o,l,c),g=Math.min(h,d,u),M=Math.max(o,l,c),_=Math.max(h,d,u),f=To(m,g,t,n,i),S=To(M,_,t,n,i),{prevZ:x,nextZ:y}=e;while(x&&x.z>=f&&y&&y.z<=S){if(x.x>=m&&x.x<=M&&x.y>=g&&x.y<=_&&x!==s&&x!==a&&qs(o,h,l,d,c,u,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,y.x>=m&&y.x<=M&&y.y>=g&&y.y<=_&&y!==s&&y!==a&&qs(o,h,l,d,c,u,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(x&&x.z>=f){if(x.x>=m&&x.x<=M&&x.y>=g&&x.y<=_&&x!==s&&x!==a&&qs(o,h,l,d,c,u,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}while(y&&y.z<=S){if(y.x>=m&&y.x<=M&&y.y>=g&&y.y<=_&&y!==s&&y!==a&&qs(o,h,l,d,c,u,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xf(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!vs(i,s)&&fu(i,n,n.next,s)&&Qs(i,s)&&Qs(s,i))t.push(i.i,n.i,s.i),er(n),er(n.next),n=e=s;n=n.next}while(n!==e);return Fi(n)}function qf(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&tp(a,o)){let l=pu(a,o);a=Fi(a,a.next),l=Fi(l,l.next),js(a,t,n,i,s,r,0),js(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Yf(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=uu(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(ep(c))}s.sort(Zf);for(let r=0;r<s.length;r++)n=$f(s[r],n);return n}function Zf(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function $f(e,t){let n=Kf(e,t);if(!n)return t;let i=pu(n,e);return Fi(i,i.next),Fi(n,n.next)}function Kf(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(vs(e,n))return n;do{if(vs(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&du(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(Qs(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&Jf(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function Jf(e,t){return zt(e.prev,e,t.prev)<0&&zt(t.next,e,e.next)<0}function jf(e,t,n,i){let s=e;do{if(s.z===0)s.z=To(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Qf(s)}function Qf(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function To(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ep(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function du(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function qs(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&du(e,t,n,i,s,r,a,o)}function tp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!np(e,t)&&(Qs(e,t)&&Qs(t,e)&&ip(e,t)&&(zt(e.prev,e,t.prev)||zt(e,t.prev,t))||vs(e,t)&&zt(e.prev,e,e.next)>0&&zt(t.prev,t,t.next)>0)}function zt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vs(e,t){return e.x===t.x&&e.y===t.y}function fu(e,t,n,i){let s=Qr(zt(e,t,n)),r=Qr(zt(e,t,i)),a=Qr(zt(n,i,e)),o=Qr(zt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&jr(e,n,t))return!0;if(r===0&&jr(e,i,t))return!0;if(a===0&&jr(n,e,i))return!0;if(o===0&&jr(n,t,i))return!0;return!1}function jr(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Qr(e){return e>0?1:e<0?-1:0}function np(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Qs(e,t){return zt(e.prev,e,e.next)<0?zt(e,t,e.next)>=0&&zt(e,e.prev,t)>=0:zt(e,t,e.prev)<0||zt(e,e.next,t)<0}function ip(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function pu(e,t){let n=Eo(e.i,e.x,e.y),i=Eo(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function th(e,t,n,i){let s=Eo(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function er(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Eo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class mu{static triangulate(e,t,n=2){return Hf(e,t,n)}}class Ni{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Ni.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];nh(e),ih(n,e);let r=e.length;t.forEach(nh);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,ih(n,t[o]);let a=mu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function nh(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function ih(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class gn extends Gt{constructor(e=new mn([new le(0.5,0.5),new le(-0.5,0.5),new le(-0.5,-0.5),new le(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,m=t.bevelSize!==void 0?t.bevelSize:u-0.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,M=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:rp,S,x=!1,y,T,E,p;if(_){S=_.getSpacedPoints(c),x=!0,d=!1;let Q=_.isCatmullRomCurve3?_.closed:!1;y=_.computeFrenetFrames(c,Q),T=new C,E=new C,p=new C}if(!d)M=0,u=0,m=0,g=0;let v=a.extractPoints(l),{shape:R,holes:D}=v;if(!Ni.isClockWise(R))R=R.reverse();for(let Q=0,ce=D.length;Q<ce;Q++){let de=D[Q];if(Ni.isClockWise(de))D[Q]=de.reverse()}function H(Q){let Re=Q[0];for(let De=1;De<=Q.length;De++){let Ue=De%Q.length,Ve=Q[Ue],lt=Ve.x-Re.x,it=Ve.y-Re.y,ke=lt*lt+it*it,F=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Re.x),Math.abs(Re.y)),Ht=0.000000000000000000010000000000000001*F*F;if(ke<=Ht){Q.splice(Ue,1),De--;continue}Re=Ve}}H(R),D.forEach(H);let B=D.length,U=R;for(let Q=0;Q<B;Q++){let ce=D[Q];R=R.concat(ce)}function Y(Q,ce,de){if(!ce)je("ExtrudeGeometry: vec does not exist");return Q.clone().addScaledVector(ce,de)}let z=R.length;function k(Q,ce,de){let Re,De,Ue,Ve=Q.x-ce.x,lt=Q.y-ce.y,it=de.x-Q.x,ke=de.y-Q.y,F=Ve*Ve+lt*lt,Ht=Ve*ke-lt*it;if(Math.abs(Ht)>Number.EPSILON){let at=Math.sqrt(F),Pt=Math.sqrt(it*it+ke*ke),he=ce.x-lt/at,gt=ce.y+Ve/at,Ze=de.x-ke/Pt,Ke=de.y+it/Pt,Ot=((Ze-he)*ke-(Ke-gt)*it)/(Ve*ke-lt*it);Re=he+Ve*Ot-Q.x,De=gt+lt*Ot-Q.y;let A=Re*Re+De*De;if(A<=2)return new le(Re,De);else Ue=Math.sqrt(A/2)}else{let at=!1;if(Ve>Number.EPSILON){if(it>Number.EPSILON)at=!0}else if(Ve<-Number.EPSILON){if(it<-Number.EPSILON)at=!0}else if(Math.sign(lt)===Math.sign(ke))at=!0;if(at)Re=-lt,De=Ve,Ue=Math.sqrt(F);else Re=Ve,De=lt,Ue=Math.sqrt(F/2)}return new le(Re/Ue,De/Ue)}let J=[];for(let Q=0,ce=U.length,de=ce-1,Re=Q+1;Q<ce;Q++,de++,Re++){if(de===ce)de=0;if(Re===ce)Re=0;J[Q]=k(U[Q],U[de],U[Re])}let X=[],j,Me=J.concat();for(let Q=0,ce=B;Q<ce;Q++){let de=D[Q];j=[];for(let Re=0,De=de.length,Ue=De-1,Ve=Re+1;Re<De;Re++,Ue++,Ve++){if(Ue===De)Ue=0;if(Ve===De)Ve=0;j[Re]=k(de[Re],de[Ue],de[Ve])}X.push(j),Me=Me.concat(j)}let be;if(M===0)be=Ni.triangulateShape(U,D);else{let Q=[],ce=[];for(let de=0;de<M;de++){let Re=de/M,De=u*Math.cos(Re*Math.PI/2),Ue=m*Math.sin(Re*Math.PI/2)+g;for(let Ve=0,lt=U.length;Ve<lt;Ve++){let it=Y(U[Ve],J[Ve],Ue);if(we(it.x,it.y,-De),Re===0)Q.push(it)}for(let Ve=0,lt=B;Ve<lt;Ve++){let it=D[Ve];j=X[Ve];let ke=[];for(let F=0,Ht=it.length;F<Ht;F++){let at=Y(it[F],j[F],Ue);if(we(at.x,at.y,-De),Re===0)ke.push(at)}if(Re===0)ce.push(ke)}}be=Ni.triangulateShape(Q,ce)}let te=be.length,oe=m+g;for(let Q=0;Q<z;Q++){let ce=d?Y(R[Q],Me[Q],oe):R[Q];if(!x)we(ce.x,ce.y,0);else E.copy(y.normals[0]).multiplyScalar(ce.x),T.copy(y.binormals[0]).multiplyScalar(ce.y),p.copy(S[0]).add(E).add(T),we(p.x,p.y,p.z)}for(let Q=1;Q<=c;Q++)for(let ce=0;ce<z;ce++){let de=d?Y(R[ce],Me[ce],oe):R[ce];if(!x)we(de.x,de.y,h/c*Q);else E.copy(y.normals[Q]).multiplyScalar(de.x),T.copy(y.binormals[Q]).multiplyScalar(de.y),p.copy(S[Q]).add(E).add(T),we(p.x,p.y,p.z)}for(let Q=M-1;Q>=0;Q--){let ce=Q/M,de=u*Math.cos(ce*Math.PI/2),Re=m*Math.sin(ce*Math.PI/2)+g;for(let De=0,Ue=U.length;De<Ue;De++){let Ve=Y(U[De],J[De],Re);we(Ve.x,Ve.y,h+de)}for(let De=0,Ue=D.length;De<Ue;De++){let Ve=D[De];j=X[De];for(let lt=0,it=Ve.length;lt<it;lt++){let ke=Y(Ve[lt],j[lt],Re);if(!x)we(ke.x,ke.y,h+de);else we(ke.x,ke.y+S[c-1].y,S[c-1].x+de)}}}Le(),We();function Le(){let Q=i.length/3;if(d){let ce=0,de=z*ce;for(let Re=0;Re<te;Re++){let De=be[Re];ft(De[2]+de,De[1]+de,De[0]+de)}ce=c+M*2,de=z*ce;for(let Re=0;Re<te;Re++){let De=be[Re];ft(De[0]+de,De[1]+de,De[2]+de)}}else{for(let ce=0;ce<te;ce++){let de=be[ce];ft(de[2],de[1],de[0])}for(let ce=0;ce<te;ce++){let de=be[ce];ft(de[0]+z*c,de[1]+z*c,de[2]+z*c)}}n.addGroup(Q,i.length/3-Q,0)}function We(){let Q=i.length/3,ce=0;qe(U,ce),ce+=U.length;for(let de=0,Re=D.length;de<Re;de++){let De=D[de];qe(De,ce),ce+=De.length}n.addGroup(Q,i.length/3-Q,1)}function qe(Q,ce){let de=Q.length;while(--de>=0){let Re=de,De=de-1;if(De<0)De=Q.length-1;for(let Ue=0,Ve=c+M*2;Ue<Ve;Ue++){let lt=z*Ue,it=z*(Ue+1),ke=ce+Re+lt,F=ce+De+lt,Ht=ce+De+it,at=ce+Re+it;et(ke,F,Ht,at)}}}function we(Q,ce,de){o.push(Q),o.push(ce),o.push(de)}function ft(Q,ce,de){Fe(Q),Fe(ce),Fe(de);let Re=i.length/3,De=f.generateTopUV(n,i,Re-3,Re-2,Re-1);ut(De[0]),ut(De[1]),ut(De[2])}function et(Q,ce,de,Re){Fe(Q),Fe(ce),Fe(Re),Fe(ce),Fe(de),Fe(Re);let De=i.length/3,Ue=f.generateSideWallUV(n,i,De-6,De-3,De-2,De-1);ut(Ue[0]),ut(Ue[1]),ut(Ue[3]),ut(Ue[1]),ut(Ue[2]),ut(Ue[3])}function Fe(Q){i.push(o[Q*3+0]),i.push(o[Q*3+1]),i.push(o[Q*3+2])}function ut(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ap(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new aa[i.type]().fromJSON(i);return new gn(n,e.options)}}var rp={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],m=t[s*3+1],g=t[s*3+2],M=t[r*3],_=t[r*3+1],f=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new le(a,1-l),new le(c,1-d),new le(u,1-g),new le(M,1-f)];else return[new le(o,1-l),new le(h,1-d),new le(m,1-g),new le(_,1-f)]}};function ap(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Ps extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ps(e.radius,e.detail)}}class fr extends Gt{constructor(e=[new le(0,-0.5),new le(0.5,0),new le(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,h=new C,d=new le,u=new C,m=new C,g=new C,M=0,_=0;for(let f=0;f<=e.length-1;f++)switch(f){case 0:M=e[f+1].x-e[f].x,_=e[f+1].y-e[f].y,u.x=_*1,u.y=-M,u.z=_*0,g.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:g.normalize(),o.push(g.x,g.y,g.z);break;default:M=e[f+1].x-e[f].x,_=e[f+1].y-e[f].y,u.x=_*1,u.y=-M,u.z=_*0,m.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),o.push(u.x,u.y,u.z),g.copy(m)}for(let f=0;f<=t;f++){let S=n+f*c*i,x=Math.sin(S),y=Math.cos(S);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*x,h.y=e[T].y,h.z=e[T].x*y,r.push(h.x,h.y,h.z),d.x=f/t,d.y=T/(e.length-1),a.push(d.x,d.y);let E=o[3*T+0]*x,p=o[3*T+1],v=o[3*T+0]*y;l.push(E,p,v)}}for(let f=0;f<t;f++)for(let S=0;S<e.length-1;S++){let x=S+f*e.length,y=x,T=x+e.length,E=x+e.length+1,p=x+1;s.push(y,T,p),s.push(E,p,T)}this.setIndex(s),this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.points,e.segments,e.phiStart,e.phiLength)}}class Yn extends $i{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t);this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yn(e.radius,e.detail)}}class ci extends Gt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],m=[],g=[],M=[];for(let _=0;_<c;_++){let f=_*d-r;for(let S=0;S<l;S++){let x=S*h-s;m.push(x,-f,0),g.push(0,0,1),M.push(S/a),M.push(1-_/o)}}for(let _=0;_<o;_++)for(let f=0;f<a;f++){let S=f+l*_,x=f+l*(_+1),y=f+1+l*(_+1),T=f+1+l*_;u.push(S,x,T),u.push(x,y,T)}this.setIndex(u),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(g,3)),this.setAttribute("uv",new st(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zn extends Gt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new C,d=new C,u=[],m=[],g=[],M=[];for(let _=0;_<=n;_++){let f=[],S=_/n,x=r+S*a,y=e*Math.cos(x),T=Math.sqrt(e*e-y*y),E=0;if(_===0&&r===0)E=0.5/t;else if(_===n&&o===Math.PI)E=-0.5/t;for(let p=0;p<=t;p++){let v=p/t,R=i+v*s;h.x=-T*Math.cos(R),h.y=y,h.z=T*Math.sin(R),m.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),M.push(v+E,1-S),f.push(l++)}c.push(f)}for(let _=0;_<n;_++)for(let f=0;f<t;f++){let S=c[_][f+1],x=c[_][f],y=c[_+1][f],T=c[_+1][f+1];if(_!==0||r>0)u.push(S,x,T);if(_!==n-1||o<Math.PI)u.push(x,y,T)}this.setIndex(u),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(g,3)),this.setAttribute("uv",new st(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pr extends $i{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t);this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pr(e.radius,e.detail)}}class _n extends Gt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new C,u=new C,m=new C;for(let g=0;g<=n;g++){let M=r+g/n*a;for(let _=0;_<=i;_++){let f=_/i*s;u.x=(e+t*Math.cos(M))*Math.cos(f),u.y=(e+t*Math.cos(M))*Math.sin(f),u.z=t*Math.sin(M),l.push(u.x,u.y,u.z),d.x=e*Math.cos(f),d.y=e*Math.sin(f),m.subVectors(u,d).normalize(),c.push(m.x,m.y,m.z),h.push(_/i),h.push(g/n)}}for(let g=1;g<=n;g++)for(let M=1;M<=i;M++){let _=(i+1)*g+M-1,f=(i+1)*(g-1)+M-1,S=(i+1)*(g-1)+M,x=(i+1)*g+M;o.push(_,f,x),o.push(f,S,x)}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class mr extends Gt{constructor(e=1,t=0.4,n=64,i=8,s=2,r=3){super();this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new C,d=new C,u=new C,m=new C,g=new C,M=new C,_=new C;for(let S=0;S<=n;++S){let x=S/n*s*Math.PI*2;f(x,s,r,e,u),f(x+0.01,s,r,e,m),M.subVectors(m,u),_.addVectors(m,u),g.crossVectors(M,_),_.crossVectors(g,M),g.normalize(),_.normalize();for(let y=0;y<=i;++y){let T=y/i*Math.PI*2,E=-t*Math.cos(T),p=t*Math.sin(T);h.x=u.x+(E*_.x+p*g.x),h.y=u.y+(E*_.y+p*g.y),h.z=u.z+(E*_.z+p*g.z),o.push(h.x,h.y,h.z),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(S/n),c.push(y/i)}}for(let S=1;S<=n;S++)for(let x=1;x<=i;x++){let y=(i+1)*(S-1)+(x-1),T=(i+1)*S+(x-1),E=(i+1)*S+x,p=(i+1)*(S-1)+x;a.push(y,T,p),a.push(T,E,p)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2));function f(S,x,y,T,E){let p=Math.cos(S),v=Math.sin(S),R=y/x*S,D=Math.cos(R);E.x=T*(2+D)*0.5*p,E.y=T*(2+D)*v*0.5,E.z=T*Math.sin(R)*0.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class gr extends Gt{constructor(e=new Ca(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new C,o=new C,l=new le,c=new C,h=[],d=[],u=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function g(){for(let S=0;S<t;S++)M(S);M(s===!1?t:0),f(),_()}function M(S){c=e.getPointAt(S/t,c);let x=r.normals[S],y=r.binormals[S];for(let T=0;T<=i;T++){let E=T/i*Math.PI*2,p=Math.sin(E),v=-Math.cos(E);o.x=v*x.x+p*y.x,o.y=v*x.y+p*y.y,o.z=v*x.z+p*y.z,o.normalize(),d.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}function _(){for(let S=1;S<=t;S++)for(let x=1;x<=i;x++){let y=(i+1)*(S-1)+(x-1),T=(i+1)*S+(x-1),E=(i+1)*S+x,p=(i+1)*(S-1)+x;m.push(y,T,p),m.push(T,E,p)}}function f(){for(let S=0;S<=t;S++)for(let x=0;x<=i;x++)l.x=S/t,l.y=x/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new gr(new aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ki(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(sh(s))if(s.isRenderTargetTexture)Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(sh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function ln(e){let t={};for(let n=0;n<e.length;n++){let i=Ki(e[n]);for(let s in i)t[s]=i[s]}return t}function sh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function op(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Wl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return pt.workingColorSpace}var gu={clone:Ki,merge:ln},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends wi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(i.value);break;case"v2":this.uniforms[n].value=new le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Vl extends hi{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ls extends wi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xl extends wi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ql extends wi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function fs(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function ea(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ji{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Yl extends Ji{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),g=m*m,M=g*m,_=-d*M+2*d*g-d*m,f=(1+d)*M+(-1.5-2*d)*g+(-0.5+d)*m+1,S=(-1-u)*M+(1.5+u)*g+0.5*m,x=u*M-u*g;for(let y=0;y!==a;++y)s[y]=_*r[c+y]+f*r[l+y]+S*r[o+y]+x*r[h+y];return s}}class Zl extends Ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class $l extends Ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Kl extends Ji{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-t)/(i-t),g=1-m;for(let M=0;M!==a;++M)s[M]=r[l+M]*g+r[o+M]*m;return s}let d=a*2,u=e-1;for(let m=0;m!==a;++m){let g=r[l+m],M=r[o+m],_=u*d+m*2,f=h[_],S=h[_+1],x=e*d+m*2,y=c[x],T=c[x+1],E=up(n,t,f,y,i);s[m]=_u(E,g,S,T,M)}return s}}function _u(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function hp(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function up(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=_u(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=hp(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Rn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(ea(e.settings))n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kl(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(ea(this.settings))rh(this.settings.inTangents,e),rh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(ea(this.settings))ah(this.settings.inTangents,e),ah(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)je("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)je("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){je("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){je("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Qd(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let m=0;m!==n;++m){let g=t[h+m];if(g!==t[d+m]||g!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,ea(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function rh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function ah(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=2301;class ji extends Rn{constructor(e,t,n){super(e,t,n)}}ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=2300;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;class Jl extends Rn{constructor(e,t,n,i){super(e,t,n,i)}}Jl.prototype.ValueTypeName="color";class jl extends Rn{constructor(e,t,n,i){super(e,t,n,i)}}jl.prototype.ValueTypeName="number";class Ql extends Ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Ut.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Pa extends Rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}}Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;class Qi extends Rn{constructor(e,t,n){super(e,t,n)}}Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=2300;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;class ec extends Rn{constructor(e,t,n,i){super(e,t,n,i)}}ec.prototype.ValueTypeName="vector";class tc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],m=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var xu=new tc;class nc{constructor(e){if(this.manager=e!==void 0?e:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}nc.DEFAULT_MATERIAL_NAME="__DEFAULT";class La extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Da extends La{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var wo=new bt,oh=new C,lh=new C;class ic{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(oh),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){wo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wo,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ta=new C,na=new Ut,zn=new C;class Na extends Zt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,zn),zn.x===1&&zn.y===1&&zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ta,na,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(ta,na,zn),zn.x===1&&zn.y===1&&zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ta,na,zn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var gi=new C,ch=new le,hh=new le;class un extends Na{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(Ys*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,ch,hh),t.subVectors(hh,ch)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ua extends Na{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class yu extends ic{constructor(){super(new Ua(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Fa extends La{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new yu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var ps=-90,ms=1;class _r extends Zt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new un(ps,ms,e,t);i.layers=this.layers,this.add(i);let s=new un(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new un(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new un(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new un(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new un(ps,ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;if(e.isWebGLRenderer===!0)M=e.state.buffers.depth.getReversed();else M=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),M&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class sc extends un{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var rc="\\[\\]\\.:\\/",dp=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",fp="[^"+rc.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",ac),mp=/(WCOD+)?/.source.replace("WCOD",fp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),xp=new RegExp("^"+pp+mp+gp+_p+"$"),yp=["material","materials","bones","map"],ia=["__proto__","constructor","prototype"];class vu{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new vt(e,t,n);else return new vt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(e){let t=xp.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(yp.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=vt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(ia.includes(n)||ia.includes(t.objectIndex)||ia.includes(i)||ia.includes(s)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=vu;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xx=new Float32Array(1);var uh=new bt;class Ds{constructor(e,t,n=0,i=1/0){this.ray=new qi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uh),this}intersectObject(e,t=!0,n=[]){return Ao(e,this,n,t),n.sort(dh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ao(e[i],this,n,t);return n.sort(dh),n}}function dh(e,t){return e.distance-t.distance}function Ao(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Ao(r[a],t,n,!0)}}class xr{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(ht(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Mu{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class Oa extends Ma{constructor(e=10,t=10,n=4473924,i=8947848){n=new tt(n),i=new tt(i);let s=t/2,r=e/t,a=e/2,o=[],l=[];for(let d=0,u=0,m=-a;d<=t;d++,m+=r){o.push(-a,0,m,a,0,m),o.push(m,0,-a,m,0,a);let g=d===s?n:i;g.toArray(l,u),u+=3,g.toArray(l,u),u+=3,g.toArray(l,u),u+=3,g.toArray(l,u),u+=3}let c=new Gt;c.setAttribute("position",new st(o,3)),c.setAttribute("color",new st(l,3));let h=new Yi({vertexColors:!0,toneMapped:!1});super(c,h);this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Ba extends Ma{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,0.6,0,0,1,0,0.6,1,0,0,0,1,0,0.6,1],i=new Gt;i.setAttribute("position",new st(t,3)),i.setAttribute("color",new st(n,3));let s=new Yi({vertexColors:!0,toneMapped:!1});super(i,s);this.type="AxesHelper"}setColors(e,t,n){let i=new tt,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Ns extends Xn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function oc(e,t,n,i){let s=vp(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vp(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Je("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Wu(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Mp(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=e.HALF_FLOAT;else if(h instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=e.SHORT;else if(h instanceof Uint32Array)g=e.UNSIGNED_INT;else if(h instanceof Int32Array)g=e.INT;else if(h instanceof Int8Array)g=e.BYTE;else if(h instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let M=u[m],_=u[g];if(_.start<=M.start+M.count+1)M.count=Math.max(M.count,_.start+_.count-M.start);else++m,u[m]=_}u.length=m+1;for(let g=0,M=u.length;g<M;g++){let _=u[g];e.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Fp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xp=`#define PI 3.141592653589793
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
} // validated`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fm=`#ifdef USE_ANISOTROPY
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,ym=`uniform sampler2D dfgLUT;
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
}`,vm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Sp,alphahash_pars_fragment:bp,alphamap_fragment:wp,alphamap_pars_fragment:Tp,alphatest_fragment:Ep,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Ip,batching_vertex:Pp,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Np,iridescence_fragment:Up,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:zp,color_fragment:Gp,color_pars_fragment:Hp,color_pars_vertex:Wp,color_vertex:Vp,common:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:Zp,emissivemap_fragment:$p,emissivemap_pars_fragment:Kp,colorspace_fragment:Jp,colorspace_pars_fragment:jp,envmap_fragment:Qp,envmap_common_pars_fragment:em,envmap_pars_fragment:tm,envmap_pars_vertex:nm,envmap_physical_pars_fragment:fm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:_m,lights_physical_fragment:xm,lights_physical_pars_fragment:ym,lights_fragment_begin:vm,lights_fragment_maps:Mm,lights_fragment_end:Sm,lightprobes_pars_fragment:bm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Im,map_particle_pars_fragment:Pm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:Fm,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:km,normal_fragment_maps:zm,normal_pars_fragment:Gm,normal_pars_vertex:Hm,normal_vertex:Wm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Zm,opaque_fragment:$m,packing:Km,premultiplied_alpha_fragment:Jm,project_vertex:jm,dithering_fragment:Qm,dithering_pars_fragment:eg,roughnessmap_fragment:tg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:ag,skinbase_vertex:og,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:dg,tonemapping_fragment:fg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:_g,uv_pars_vertex:xg,uv_vertex:yg,worldpos_vertex:vg,background_vert:Mg,background_frag:Sg,backgroundCube_vert:bg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Eg,depth_vert:Ag,depth_frag:Rg,distance_vert:Cg,distance_frag:Ig,equirect_vert:Pg,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ng,meshbasic_vert:Ug,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:Bg,meshmatcap_vert:kg,meshmatcap_frag:zg,meshnormal_vert:Gg,meshnormal_frag:Hg,meshphong_vert:Wg,meshphong_frag:Vg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:$g,points_frag:Kg,shadow_vert:Jg,shadow_frag:jg,sprite_vert:Qg,sprite_frag:e0};class Wa extends Tn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rt(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Oi});s.uniforms.tEquirect.value=t;let r=new Pe(i,s),a=t.minFilter;if(t.minFilter===Mi)t.minFilter=pn;return new _r(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class uc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Pe(new Rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Bi||e.mapping===vi){if(this._cubemapMaterial===null)this._cubemapMaterial=bu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Su(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=bu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Su(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ga(e,t,n){return new Wa(e,{minFilter:Mi,generateMipmaps:t,type:Vn,colorSpace:Tl,depthBuffer:n})}function Us(e,t,n){return new hi({name:e,uniforms:t,vertexShader:dt.cube_vert,fragmentShader:n,side:dn,blending:Oi,depthTest:!1,depthWrite:!1})}function Su(e){return Us(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bu(e){return Us(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t0=256,wu=256,n0=512;class Vu{constructor(e){this._cubeMapGenerator=new uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(or(6/s),16),t0),a=Math.min(2*r,wu),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ga(r,!1,!1),n.texture.minFilter=pn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=i0();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Bi||e.mapping===vi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(or(i),wu),n0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ga(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function i0(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new le(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Kn={basic:{uniforms:ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:ln([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:ln([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:ln([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:ln([Ce.points,Ce.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:ln([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:ln([Ce.common,Ce.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:ln([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:ln([Ce.sprite,Ce.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:ln([Ce.common,Ce.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:ln([Ce.lights,Ce.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Kn.physical={uniforms:ln([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var ka={r:0,b:0,g:0},s0=new bt,Xu=new nt;Xu.set(-1,0,0,0,1,0,0,0,1);function r0(e,t,n,i,s,r){let a=new tt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,g=null;function M(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let p=E.mapping;if((p===Bi||p===vi||p===ir||p===sr)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=_(T);else E=t.get(E)}return E}function _(T){let E=T.background,p=m.get(T);if(p===void 0)p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(T,p);let v=T.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==v){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(g===null)g=new Vu(e);if(p.renderTarget=g.fromTexture(E,v,p.renderTarget),p.texture!==E){if(p.texture!==null)p.texture.removeEventListener("dispose",p.onTextureDispose);E.addEventListener("dispose",p.onTextureDispose),p.texture=E}p.version=E.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function f(T){let E=!1,p=M(T);if(p===null)x(a,o);else if(p&&p.isColor)x(p,1),E=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(T,E){let p=M(E);if(p&&p.isCubeTexture){if(c===void 0)c=new Pe(new Rt(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Ki(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Xu);if(c.material.toneMapped=pt.getTransfer(p.colorSpace)!==At,h!==p||d!==p.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=p,d=p.version,u=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(p&&p.isTexture){if(l===void 0)l=new Pe(new ci(2,2),new hi({name:"BackgroundMaterial",uniforms:Ki(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=pt.getTransfer(p.colorSpace)!==At,p.matrixAutoUpdate===!0)p.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(p.matrix),h!==p||d!==p.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=p,d=p.version,u=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function x(T,E){T.getRGB(ka,Wl(e)),n.buffers.color.setClear(ka.r,ka.g,ka.b,E,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,x(a,o)},render:f,addToRenderList:S,dispose:y}}function a0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(L,H,B,U,Y){let z=!1,k=d(L,U,B,H);if(r!==k)r=k,c(r.object);if(z=m(L,U,B,Y),z)g(L,U,B,Y);if(Y!==null)t.update(Y,e.ELEMENT_ARRAY_BUFFER);if(z||a){if(a=!1,y(L,H,B,U),Y!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer)}}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function h(L){return e.deleteVertexArray(L)}function d(L,H,B,U){let Y=U.wireframe===!0,z=i[H.id];if(z===void 0)z={},i[H.id]=z;let k=L.isInstancedMesh===!0?L.id:0,J=z[k];if(J===void 0)J={},z[k]=J;let X=J[B.id];if(X===void 0)X={},J[B.id]=X;let j=X[Y];if(j===void 0)j=u(l()),X[Y]=j;return j}function u(L){let H=[],B=[],U=[];for(let Y=0;Y<n;Y++)H[Y]=0,B[Y]=0,U[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:B,attributeDivisors:U,object:L,attributes:{},index:null}}function m(L,H,B,U){let Y=r.attributes,z=H.attributes,k=0,J=B.getAttributes();for(let X in J)if(J[X].location>=0){let Me=Y[X],be=z[X];if(be===void 0){if(X==="instanceMatrix"&&L.instanceMatrix)be=L.instanceMatrix;if(X==="instanceColor"&&L.instanceColor)be=L.instanceColor}if(Me===void 0)return!0;if(Me.attribute!==be)return!0;if(be&&Me.data!==be.data)return!0;k++}if(r.attributesNum!==k)return!0;if(r.index!==U)return!0;return!1}function g(L,H,B,U){let Y={},z=H.attributes,k=0,J=B.getAttributes();for(let X in J)if(J[X].location>=0){let Me=z[X];if(Me===void 0){if(X==="instanceMatrix"&&L.instanceMatrix)Me=L.instanceMatrix;if(X==="instanceColor"&&L.instanceColor)Me=L.instanceColor}let be={};if(be.attribute=Me,Me&&Me.data)be.data=Me.data;Y[X]=be,k++}r.attributes=Y,r.attributesNum=k,r.index=U}function M(){let L=r.newAttributes;for(let H=0,B=L.length;H<B;H++)L[H]=0}function _(L){f(L,0)}function f(L,H){let B=r.newAttributes,U=r.enabledAttributes,Y=r.attributeDivisors;if(B[L]=1,U[L]===0)e.enableVertexAttribArray(L),U[L]=1;if(Y[L]!==H)e.vertexAttribDivisor(L,H),Y[L]=H}function S(){let L=r.newAttributes,H=r.enabledAttributes;for(let B=0,U=H.length;B<U;B++)if(H[B]!==L[B])e.disableVertexAttribArray(B),H[B]=0}function x(L,H,B,U,Y,z,k){if(k===!0)e.vertexAttribIPointer(L,H,B,Y,z);else e.vertexAttribPointer(L,H,B,U,Y,z)}function y(L,H,B,U){M();let Y=U.attributes,z=B.getAttributes(),k=H.defaultAttributeValues;for(let J in z){let X=z[J];if(X.location>=0){let j=Y[J];if(j===void 0){if(J==="instanceMatrix"&&L.instanceMatrix)j=L.instanceMatrix;if(J==="instanceColor"&&L.instanceColor)j=L.instanceColor}if(j!==void 0){let Me=j.normalized,be=j.itemSize,te=t.get(j);if(te===void 0)continue;let{buffer:oe,type:Le,bytesPerElement:We}=te,qe=Le===e.INT||Le===e.UNSIGNED_INT||j.gpuType===zo;if(j.isInterleavedBufferAttribute){let we=j.data,ft=we.isInterleavedBuffer===!0?we.stride:we.itemSize,et=j.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Fe=0;Fe<X.locationSize;Fe++)f(X.location+Fe,we.meshPerAttribute);if(L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=we.meshPerAttribute*we.count}else for(let Fe=0;Fe<X.locationSize;Fe++)_(X.location+Fe);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let Fe=0;Fe<X.locationSize;Fe++)x(X.location+Fe,be/X.locationSize,Le,Me,ft*We,(et+be/X.locationSize*Fe)*We,qe)}else{if(j.isInstancedBufferAttribute){for(let we=0;we<X.locationSize;we++)f(X.location+we,j.meshPerAttribute);if(L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=j.meshPerAttribute*j.count}else for(let we=0;we<X.locationSize;we++)_(X.location+we);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let we=0;we<X.locationSize;we++)x(X.location+we,be/X.locationSize,Le,Me,be*We,be/X.locationSize*we*We,qe)}}else if(k!==void 0){let Me=k[J];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(X.location,Me);break;case 3:e.vertexAttrib3fv(X.location,Me);break;case 4:e.vertexAttrib4fv(X.location,Me);break;default:e.vertexAttrib1fv(X.location,Me)}}}}S()}function T(){R();for(let L in i){let H=i[L];for(let B in H){let U=H[B];for(let Y in U){let z=U[Y];for(let k in z)h(z[k].object),delete z[k];delete U[Y]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let H=i[L.id];for(let B in H){let U=H[B];for(let Y in U){let z=U[Y];for(let k in z)h(z[k].object),delete z[k];delete U[Y]}}delete i[L.id]}function p(L){for(let H in i){let B=i[H];for(let U in B){let Y=B[U];if(Y[L.id]===void 0)continue;let z=Y[L.id];for(let k in z)h(z[k].object),delete z[k];delete Y[L.id]}}}function v(L){for(let H in i){let B=i[H],U=L.isInstancedMesh===!0?L.id:0,Y=B[U];if(Y===void 0)continue;for(let z in Y){let k=Y[z];for(let J in k)h(k[J].object),delete k[J];delete Y[z]}if(delete B[U],Object.keys(B).length===0)delete i[H]}}function R(){if(D(),a=!0,r===s)return;r=s,c(r.object)}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:_,disableUnusedAttributes:S}}function o0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function l0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){if(p!==Fn&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(p){let v=p===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(p!==Un&&p!==Wn&&!v&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}if(p==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:y,maxSamples:T,samples:E}}function c0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new wn,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:g,clipIntersection:M,clipShadows:_}=d,f=e.get(d);if(!s||g===null||g.length===0||r&&!_)if(r)h(null);else c();else{let S=r?0:i,x=S*4,y=f.clippingState||null;l.value=y,y=h(g,u,x,m);for(let T=0;T!==x;++T)y[T]=n[T];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,m,g){let M=d!==null?d.length:0,_=null;if(M!==0){if(_=l.value,g!==!0||_===null){let f=m+M*4,S=u.matrixWorldInverse;if(o.getNormalMatrix(S),_===null||_.length<f)_=new Float32Array(f);for(let x=0,y=m;x!==M;++x,y+=4)a.copy(d[x]).applyMatrix4(S,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,_}}var Tu=256,h0=3,u0=20,qu=256,Yu=16,d0=3,f0=new C,p0=new tt;class Ha{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=f0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:m}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(p0);let M=new _r(n,i,c);if(M.position.copy(a),M.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=m,e.background=g,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tu,or(e))}_fromTexture(e,t){if(e.mapping===Bi||e.mapping===vi)this._setSize(e.image.length===0?Tu:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ga(e,!1,!1),n=Math.log2(e)-h0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ga(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=m0(),this._integrationMaterial=g0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Yu);for(let r=0;r<=n;r++){let a=Ha.lodToRoughness(r,n);if(r>n-d0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(qu*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=_0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function m0(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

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
	`)}function g0(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function _0(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u0}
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
	`)}function x0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,m=!1){if(u===null||u===void 0)return null;if(m)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===ir||m===sr)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new Wa(g.height);return M.fromEquirectangularTexture(e,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===ir||m===sr,M=m===Bi||m===vi;if(g||M){let _=n.get(u),f=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f){if(i===null)i=new Ha(e);return _=g?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture}else if(_!==void 0)return _.texture;else{let S=u.image;if(g&&S&&S.height>0||M&&S&&l(S)){if(i===null)i=new Ha(e);return _=g?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",h),_.texture}else return null}}}return u}function o(u,m){if(m===ir)u.mapping=Bi;else if(m===sr)u.mapping=vi;return u}function l(u){let m=0,g=6;for(let M=0;M<g;M++)if(u[M]!==void 0)m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);if(g!==void 0)t.delete(m),g.dispose()}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=n.get(m);if(g!==void 0)n.delete(m),g.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function y0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Gn("WebGLRenderer: "+i+" extension not supported.");return s}}}function v0(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)t.remove(g.index);for(let _ in g.attributes)t.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);if(M)t.remove(M),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,M){if(s[M.id]!==void 0)return M;return M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),n.memory.geometries++,M}function h(g){let M=g.attributes;for(let _ in M)t.update(M[_],e.ARRAY_BUFFER)}function d(g){let M=g.index,_=g.attributes.position,f=0;if(_===void 0)return;let S=M!==null?M.count:_.count-1,y=new(_.count>=65535?ya:xa)(Math.ceil(S/3)*6,1),T=y.array;if(M!==null){let p=M.array;f=M.version;for(let v=0,R=0;v<S;v+=3){let D=p[v+0],L=p[v+1],H=p[v+2];T[R++]=D,T[R++]=L,T[R++]=L,T[R++]=H,T[R++]=H,T[R++]=D}}else{f=_.version;for(let p=0,v=0;p<S;p+=3){let R=p+0,D=p+1,L=p+2;T[v++]=R,T[v++]=D,T[v++]=D,T[v++]=L,T[v++]=L,T[v++]=R}}y.version=f;let E=r.get(g);if(E)t.remove(E);r.set(g,y)}function u(g){let M=r.get(g);if(M){let _=g.index;if(_!==null){if(M.version<_.version)d(g)}}else d(g);return r.get(g)}function m(){for(let g in s){let M=s[g].deref();if(M!==void 0)l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function M0(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,m){if(m===0)return;e.drawElementsInstanced(i,u,r,d*a,m),n.update(u,i,m)}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let M=0;for(let _=0;_<m;_++)M+=u[_];n.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function b0(e,t,n){let i=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],x=0;if(m===!0)x=1;if(g===!0)x=2;if(M===!0)x=3;let y=o.attributes.position.count*x,T=1;if(y>t.maxTextureSize)T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize;let E=new Float32Array(y*T*4*d),p=new _a(E,y,T,d);p.type=Wn,p.needsUpdate=!0;let v=x*4;for(let D=0;D<d;D++){let L=_[D],H=f[D],B=S[D],U=y*T*4*D;for(let Y=0;Y<L.count;Y++){let z=Y*v;if(m===!0)s.fromBufferAttribute(L,Y),E[U+z+0]=s.x,E[U+z+1]=s.y,E[U+z+2]=s.z,E[U+z+3]=0;if(g===!0)s.fromBufferAttribute(H,Y),E[U+z+4]=s.x,E[U+z+5]=s.y,E[U+z+6]=s.z,E[U+z+7]=0;if(M===!0)s.fromBufferAttribute(B,Y),E[U+z+8]=s.x,E[U+z+9]=s.y,E[U+z+10]=s.z,E[U+z+11]=B.itemSize===4?s.w:1}}u={count:d,texture:p,size:new le(y,T)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function w0(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var T0={[Do]:"LINEAR_TONE_MAPPING",[No]:"REINHARD_TONE_MAPPING",[Uo]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[Bo]:"AGX_TONE_MAPPING",[ko]:"NEUTRAL_TONE_MAPPING",[Oo]:"CUSTOM_TONE_MAPPING"};function E0(e,t,n,i,s,r){let a=new Tn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Gt;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let d=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pe(h,d),m=new Ua(-1,1,1,-1,0,1),g=null,M=null,_=!1,f,S=null,x=[],y=!1,T=performance.now();this.setSize=function(E,p){if(a.setSize(E,p),o!==null)o.setSize(E,p);if(l!==null)l.setSize(E,p);for(let v=0;v<x.length;v++){let R=x[v];if(R.setSize)R.setSize(E,p)}},this.setEffects=function(E){x=E,y=x.length>0&&x[0].isRenderPass===!0;let{width:p,height:v}=a;if(x.length>0&&o===null)o=new Tn(p,v,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(p,v,{type:Vn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&x.some((D)=>D.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new Ti(p,v),r===!0)c.format=ai,c.type=ki}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let D=0;D<x.length;D++){let L=x[D];if(L.setSize)L.setSize(p,v);if(R&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(c)}},this.begin=function(E,p){if(_)return!1;if(E.toneMapping===Hn&&x.length===0)return!1;if(S=p,p!==null){let{width:v,height:R}=p;if(a.width!==v||a.height!==R)this.setSize(v,R)}if(y===!1)E.setRenderTarget(a);return f=E.toneMapping,E.toneMapping=Hn,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=f,_=!0;let p=performance.now(),v=(p-T)/1000;T=p;let R=a,D=o;for(let L=0;L<x.length;L++){let H=x[L];if(H.enabled===!1)continue;if(H.render(E,D,R,v),H.needsSwap!==!1)R=D,D=D===o?l:o}if(g!==E.outputColorSpace||M!==E.toneMapping){if(g=E.outputColorSpace,M=E.toneMapping,d.defines={},pt.getTransfer(g)===At)d.defines.SRGB_TRANSFER="";let L=T0[M];if(L)d.defines[L]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(S),E.render(u,m),S=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Zu=new Qt,$u=new Ti(1,1),Ku=new wa(1),Ju=new _a,ju=new Fl,Qu=new Sa,Eu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Iu=new Float32Array(4);function Fs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Eu[s];if(r===void 0)r=new Float32Array(s),Eu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function $t(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Kt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Va(e,t){let n=Au[t];if(n===void 0)n=new Int32Array(t),Au[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function A0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function R0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if($t(n,t))return;e.uniform2fv(this.addr,t),Kt(n,t)}}function C0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if($t(n,t))return;e.uniform3fv(this.addr,t),Kt(n,t)}}function I0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if($t(n,t))return;e.uniform4fv(this.addr,t),Kt(n,t)}}function P0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($t(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Kt(n,t)}else{if($t(n,i))return;Iu.set(i),e.uniformMatrix2fv(this.addr,!1,Iu),Kt(n,i)}}function L0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($t(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Kt(n,t)}else{if($t(n,i))return;Cu.set(i),e.uniformMatrix3fv(this.addr,!1,Cu),Kt(n,i)}}function D0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($t(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Kt(n,t)}else{if($t(n,i))return;Ru.set(i),e.uniformMatrix4fv(this.addr,!1,Ru),Kt(n,i)}}function N0(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function U0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if($t(n,t))return;e.uniform2iv(this.addr,t),Kt(n,t)}}function F0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if($t(n,t))return;e.uniform3iv(this.addr,t),Kt(n,t)}}function O0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if($t(n,t))return;e.uniform4iv(this.addr,t),Kt(n,t)}}function B0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function k0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if($t(n,t))return;e.uniform2uiv(this.addr,t),Kt(n,t)}}function z0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if($t(n,t))return;e.uniform3uiv(this.addr,t),Kt(n,t)}}function G0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if($t(n,t))return;e.uniform4uiv(this.addr,t),Kt(n,t)}}function Xa(e){if(e.version===0)e.compareFunction=Cl,e.needsUpdate=!0;return e}function H0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Xa($u);else r=Zu;n.setTexture2D(t||r,s)}function W0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||ju,s)}function V0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Xa(Ku);else r=Qu;n.setTextureCube(t||r,s)}function X0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Ju,s)}function q0(e){switch(e){case 5126:return A0;case 35664:return R0;case 35665:return C0;case 35666:return I0;case 35674:return P0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return N0;case 35667:case 35671:return U0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return B0;case 36294:return k0;case 36295:return z0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return X0}}function Y0(e,t){e.uniform1fv(this.addr,t)}function Z0(e,t){let n=Fs(t,this.size,2);e.uniform2fv(this.addr,n)}function $0(e,t){let n=Fs(t,this.size,3);e.uniform3fv(this.addr,n)}function K0(e,t){let n=Fs(t,this.size,4);e.uniform4fv(this.addr,n)}function J0(e,t){let n=Fs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function j0(e,t){let n=Fs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Q0(e,t){let n=Fs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e_(e,t){e.uniform1iv(this.addr,t)}function t_(e,t){e.uniform2iv(this.addr,t)}function n_(e,t){e.uniform3iv(this.addr,t)}function i_(e,t){e.uniform4iv(this.addr,t)}function s_(e,t){e.uniform1uiv(this.addr,t)}function r_(e,t){e.uniform2uiv(this.addr,t)}function a_(e,t){e.uniform3uiv(this.addr,t)}function o_(e,t){e.uniform4uiv(this.addr,t)}function l_(e,t,n){let i=this.cache,s=t.length,r=Va(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),Kt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Xa($u);else a=Zu;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function c_(e,t,n){let i=this.cache,s=t.length,r=Va(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),Kt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||ju,r[a])}function h_(e,t,n){let i=this.cache,s=t.length,r=Va(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),Kt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Xa(Ku);else a=Qu;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function u_(e,t,n){let i=this.cache,s=t.length,r=Va(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),Kt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Ju,r[a])}function d_(e){switch(e){case 5126:return Y0;case 35664:return Z0;case 35665:return $0;case 35666:return K0;case 35674:return J0;case 35675:return j0;case 35676:return Q0;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}class ed{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q0(t.type)}}class td{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d_(t.type)}}class nd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var lc=/(\w+)(\])?(\[|\.)?/g;function Pu(e,t){e.seq.push(t),e.map[t.id]=t}function f_(e,t,n){let i=e.name,s=i.length;lc.lastIndex=0;while(!0){let r=lc.exec(i),a=lc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Pu(n,c===void 0?new ed(o,e,t):new td(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new nd(o),Pu(n,d);n=d}}}class Mr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);f_(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Lu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var p_=37297,m_=0;function g_(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Du=new nt;function __(e){pt._getMatrix(Du,pt.workingColorSpace,e);let t=`mat3( ${Du.elements.map((n)=>n.toFixed(4))} )`;switch(pt.getTransfer(e)){case El:return[t,"LinearTransferOETF"];case At:return[t,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Nu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+g_(e.getShaderSource(t),o)}else return r}function x_(e,t){let n=__(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y_={[Do]:"Linear",[No]:"Reinhard",[Uo]:"Cineon",[Fo]:"ACESFilmic",[Bo]:"AgX",[ko]:"Neutral",[Oo]:"Custom"};function v_(e,t){let n=y_[t];if(n===void 0)return Je("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var za=new C;function M_(){pt.getLuminanceCoefficients(za);let e=za.x.toFixed(4),t=za.y.toFixed(4),n=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function S_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function b_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function w_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function vr(e){return e!==""}function Uu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(e){return e.replace(T_,E_)}function E_(e,t){let n=dt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hc(n)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(e){return e.replace(A_,R_)}function R_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var C_={[tr]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function I_(e){return C_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P_={[vi]:"ENVMAP_MODE_REFRACTION"};function L_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return P_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D_={[Hh]:"ENVMAP_BLENDING_MULTIPLY",[Wh]:"ENVMAP_BLENDING_MIX",[Vh]:"ENVMAP_BLENDING_ADD"};function N_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return D_[e.combine]||"ENVMAP_BLENDING_NONE"}function U_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=I_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L_(n),d=N_(n),u=S_(n),m=b_(r),g=s.createProgram(),M,_,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(vr).join(`
`),M.length>0)M+=`
`;if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(vr).join(`
`),_.length>0)_+=`
`}else M=[Bu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),_=[Bu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Hn?"#define TONE_MAPPING":"",n.toneMapping!==Hn?dt.tonemapping_pars_fragment:"",n.toneMapping!==Hn?v_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,x_("linearToOutputTexel",n.outputColorSpace),M_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(vr).join(`
`);if(a=hc(a),a=Uu(a,n),a=Fu(a,n),o=hc(o),o=Uu(o,n),o=Fu(o,n),a=Ou(a),o=Ou(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",n.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_;let S=f+M+a,x=f+_+o,y=Lu(s,s.VERTEX_SHADER,S),T=Lu(s,s.FRAGMENT_SHADER,x);if(s.attachShader(g,y),s.attachShader(g,T),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function E(D){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(T)||"",U=L.trim(),Y=H.trim(),z=B.trim(),k=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,y,T);else{let X=Nu(s,y,"vertex"),j=Nu(s,T,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+X+`
`+j)}else if(U!=="")Je("WebGLProgram: Program Info Log:",U);else if(Y===""||z==="")J=!1;if(J)D.diagnostics={runnable:k,programLog:U,vertexShader:{log:Y,prefix:M},fragmentShader:{log:z,prefix:_}}}s.deleteShader(y),s.deleteShader(T),p=new Mr(s,g),v=w_(s,g)}let p;this.getUniforms=function(){if(p===void 0)E(this);return p};let v;this.getAttributes=function(){if(v===void 0)E(this);return v};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(g,p_);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=m_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var F_=0;class id{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new sd(e),t.set(e,n);return n}}class sd{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}}function O_(e){return e===Gi||e===ma||e===ga}function B_(e,t,n,i,s,r){let a=new cr,o=new id,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){if(l.add(p),p===0)return"uv";return`uv${p}`}function g(p,v,R,D,L,H){let B=D.fog,U=L.geometry,Y=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?D.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=t.get(p.envMap||Y,z),J=u[p.type],X=i.precision;if(p.precision!==null){if(X=i.getMaxPrecision(p.precision),X!==p.precision)Je("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead.")}let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Me=j!==void 0?j.length:0,be=0;if(U.morphAttributes.position!==void 0)be=1;if(U.morphAttributes.normal!==void 0)be=2;if(U.morphAttributes.color!==void 0)be=3;let te,oe,Le,We;if(J){let Ee=Kn[J];te=Ee.vertexShader,oe=Ee.fragmentShader}else{te=p.vertexShader,oe=p.fragmentShader;let Ee=o.getVertexShaderStage(p),ot=o.getFragmentShaderStage(p);o.update(p,Ee,ot),Le=Ee.id,We=ot.id}let qe=e.getRenderTarget(),we=e.state.buffers.depth.getReversed(),ft=L.isInstancedMesh===!0,et=L.isBatchedMesh===!0,Fe=!!p.map,ut=!!p.matcap,Q=!!k,ce=Q&&k.isPMREMTexture===!0,de=!!p.aoMap,Re=!!p.lightMap,De=!!p.bumpMap&&p.wireframe===!1,Ue=!!p.normalMap,Ve=!!p.displacementMap,lt=!!p.emissiveMap,it=!!p.metalnessMap,ke=!!p.roughnessMap,F=p.anisotropy>0,Ht=p.clearcoat>0,at=p.diffuseRoughness>0,Pt=p.dispersion>0,he=p.retroreflectivity>0,gt=p.iridescence>0,Ze=p.sheen>0,Ke=p.transmission>0,Ot=F&&!!p.anisotropyMap,A=Ht&&!!p.clearcoatMap,b=Ht&&!!p.clearcoatNormalMap,G=Ht&&!!p.clearcoatRoughnessMap,re=at&&!!p.diffuseRoughnessMap,se=gt&&!!p.iridescenceMap,fe=gt&&!!p.iridescenceThicknessMap,pe=Ze&&!!p.sheenColorMap,Z=Ze&&!!p.sheenRoughnessMap,ee=!!p.specularMap,me=!!p.specularColorMap,Xe=!!p.specularIntensityMap,P=Ke&&!!p.transmissionMap,K=Ke&&!!p.thicknessMap,ae=!!p.gradientMap,ue=!!p.alphaMap,Te=p.alphaTest>0,xe=!!p.alphaHash,Ne=!!p.extensions,ge=Hn;if(p.toneMapped){if(qe===null||qe.isXRRenderTarget===!0)ge=e.toneMapping}let rt=ce?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,He={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:te,fragmentShader:oe,defines:p.defines,customVertexShaderID:Le,customFragmentShaderID:We,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:et,batchingColor:et&&L._colorsTexture!==null,instancing:ft,instancingColor:ft&&L.instanceColor!==null,instancingMorph:ft&&L.morphTexture!==null,outputColorSpace:qe===null?e.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Fe,matcap:ut,envMap:Q,envMapMode:Q&&k.mapping,envMapPMREM:ce,envMapMaxLod:ce?rt.length-1:null,envMapSize:ce?rt[0].width:null,aoMap:de,lightMap:Re,bumpMap:De,normalMap:Ue,displacementMap:Ve,emissiveMap:lt,normalMapObjectSpace:Ue&&p.normalMapType===jh,normalMapTangentSpace:Ue&&p.normalMapType===wl,packedNormalMap:Ue&&p.normalMapType===wl&&O_(p.normalMap.format),metalnessMap:it,roughnessMap:ke,anisotropy:F,anisotropyMap:Ot,clearcoat:Ht,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:at,diffuseRoughnessMap:re,dispersion:Pt,retroreflection:he,iridescence:gt,iridescenceMap:se,iridescenceThicknessMap:fe,sheen:Ze,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:ee,specularColorMap:me,specularIntensityMap:Xe,transmission:Ke,transmissionMap:P,thicknessMap:K,gradientMap:ae,opaque:p.transparent===!1&&p.blending===nr&&p.alphaToCoverage===!1,alphaMap:ue,alphaTest:Te,alphaHash:xe,combine:p.combine,mapUv:Fe&&m(p.map.channel),aoMapUv:de&&m(p.aoMap.channel),lightMapUv:Re&&m(p.lightMap.channel),bumpMapUv:De&&m(p.bumpMap.channel),normalMapUv:Ue&&m(p.normalMap.channel),displacementMapUv:Ve&&m(p.displacementMap.channel),emissiveMapUv:lt&&m(p.emissiveMap.channel),metalnessMapUv:it&&m(p.metalnessMap.channel),roughnessMapUv:ke&&m(p.roughnessMap.channel),anisotropyMapUv:Ot&&m(p.anisotropyMap.channel),clearcoatMapUv:A&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:se&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(p.sheenRoughnessMap.channel),specularMapUv:ee&&m(p.specularMap.channel),specularColorMapUv:me&&m(p.specularColorMap.channel),specularIntensityMapUv:Xe&&m(p.specularIntensityMap.channel),transmissionMapUv:P&&m(p.transmissionMap.channel),thicknessMapUv:K&&m(p.thicknessMap.channel),alphaMapUv:ue&&m(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ue||F),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Fe||ue),fog:!!B,useFog:p.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&Ue===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:be,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter((Ee)=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:ge,decodeVideoTexture:Fe&&p.map.isVideoTexture===!0&&pt.getTransfer(p.map.colorSpace)===At,decodeVideoTextureEmissive:lt&&p.emissiveMap.isVideoTexture===!0&&pt.getTransfer(p.emissiveMap.colorSpace)===At,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===fn,flipSided:p.side===dn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ne&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&p.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function M(p){let v=[];if(p.shaderID)v.push(p.shaderID);else v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID);if(p.defines!==void 0)for(let R in p.defines)v.push(R),v.push(p.defines[R]);if(p.isRawShaderMaterial===!1)_(v,p),f(v,p);return v.push(p.customProgramCacheKey),v.join()}function _(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function f(p,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(p.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);p.push(a.mask)}function S(p){let v=u[p.type],R;if(v){let D=Kn[v];R=gu.clone(D.uniforms)}else R=p.uniforms;return R}function x(p,v){let R=h.get(v);if(R!==void 0)++R.usedTimes;else R=new U_(e,v,p,s),c.push(R),h.set(v,R);return R}function y(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:S,acquireProgram:x,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function k_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function z_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function ku(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function zu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let m=0;if(u.isInstancedMesh)m+=2;if(u.isSkinnedMesh)m+=1;return m}function o(u,m,g,M,_,f){let S=e[t];if(S===void 0)S={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:_,group:f},e[t]=S;else S.id=u.id,S.object=u,S.geometry=m,S.material=g,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=_,S.group=f;return t++,S}function l(u,m,g,M,_,f,S){if(S.reversedDepth===!0)_=-_;let x=o(u,m,g,M,_,f);if(g.transmission>0)i.push(x);else if(g.transparent===!0)s.push(x);else n.push(x)}function c(u,m,g,M,_,f){let S=o(u,m,g,M,_,f);if(g.transmission>0)i.unshift(S);else if(g.transparent===!0)s.unshift(S);else n.unshift(S)}function h(u,m){if(n.length>1)n.sort(u||z_);if(i.length>1)i.sort(m||ku);if(s.length>1)s.sort(m||ku)}function d(){for(let u=t,m=e.length;u<m;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function G_(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new zu,e.set(i,[a]);else if(s>=r.length)a=new zu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function H_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new C,color:new tt};break;case"SpotLight":n={position:new C,direction:new C,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new C,color:new tt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new C,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":n={color:new tt,position:new C,halfWidth:new C,halfHeight:new C};break}return e[t.id]=n,n}}}function W_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var V_=0;function X_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function q_(e){let t=new H_,n=W_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new bt,a=new bt;function o(c){let h=0,d=0,u=0,m=0,g=0,M=0,_=0,f=0,S=0,x=0,y=0,T=0,E=0,p=0,v=0,R=0;c.sort(X_);for(let L=0,H=c.length;L<H;L++){let B=c[L],{color:U,intensity:Y,distance:z}=B,k=null;if(B.shadow&&B.shadow.map)if(B.shadow.map.texture.format===Gi)k=B.shadow.map.texture;else k=B.shadow.map.depthTexture||B.shadow.map.texture;if(B.isAmbientLight)h+=U.r*Y,d+=U.g*Y,u+=U.b*Y;else if(B.isSunLight){let J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let X=B.shadow,j=n.get(B);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=k;let Me=X.getViewportCount();for(let be=0;be<Me;be++)i.sunShadowMatrix[M+be]=X.getMatrix(be),i.sunShadowCascade[M+be]=X._cascadeData[be];M+=Me,g++}i.sun[m]=J,m++}else if(B.isDirectionalLight){let J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let X=B.shadow,j=n.get(B);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[_]=j,i.directionalShadowMap[_]=k,i.directionalShadowMatrix[_]=B.shadow.matrix,T++}i.directional[_]=J,_++}else if(B.isSpotLight){let J=t.get(B);J.position.setFromMatrixPosition(B.matrixWorld),J.color.copy(U).multiplyScalar(Y),J.distance=z,J.coneCos=Math.cos(B.angle),J.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),J.decay=B.decay,i.spot[S]=J;let X=B.shadow;if(B.map){if(i.spotLightMap[v]=B.map,v++,X.updateMatrices(B),B.castShadow)R++}if(i.spotLightMatrix[S]=X.matrix,B.castShadow){let j=n.get(B);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[S]=j,i.spotShadowMap[S]=k,p++}S++}else if(B.isRectAreaLight){let J=t.get(B);J.color.copy(U).multiplyScalar(Y),J.halfWidth.set(B.width*0.5,0,0),J.halfHeight.set(0,B.height*0.5,0),i.rectArea[x]=J,x++}else if(B.isPointLight){let J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),J.distance=B.distance,J.decay=B.decay,B.castShadow){let X=B.shadow,j=n.get(B);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[f]=j,i.pointShadowMap[f]=k,i.pointShadowMatrix[f]=B.shadow.matrix,E++}i.point[f]=J,f++}else if(B.isHemisphereLight){let J=t.get(B);J.skyColor.copy(B.color).multiplyScalar(Y),J.groundColor.copy(B.groundColor).multiplyScalar(Y),i.hemi[y]=J,y++}}if(x>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2;else i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let D=i.hash;if(D.sunLength!==m||D.directionalLength!==_||D.pointLength!==f||D.spotLength!==S||D.rectAreaLength!==x||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==p||D.numSpotMaps!==v)i.sun.length=m,i.directional.length=_,i.spot.length=S,i.rectArea.length=x,i.point.length=f,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+v-R,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=R,D.sunLength=m,D.directionalLength=_,D.pointLength=f,D.spotLength=S,D.rectAreaLength=x,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=p,D.numSpotMaps=v,i.version=V_++}function l(c,h){let d=0,u=0,m=0,g=0,M=0,_=0,f=h.matrixWorldInverse;for(let S=0,x=c.length;S<x;S++){let y=c[S];if(y.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(y.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),g++}else if(y.isRectAreaLight){let T=i.rectArea[M];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(y.width*0.5,0,0),T.halfHeight.set(0,y.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let T=i.point[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function Gu(e){let t=new q_(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Y_(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Gu(e),t.set(s,[o]);else if(r>=a.length)o=new Gu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`,K_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],J_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Hu=new bt,yr=new C,cc=new C;function j_(e,t,n){let i=new Ui,s=new le,r=new le,a=new Nt,o=new Xl,l=new ql,c={},h=n.maxTextureSize,d={[Ss]:dn,[dn]:Ss,[fn]:fn},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Z_,fragmentShader:$_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new en(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new Pe(g,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let f=this.type;this.render=function(E,p,v){if(_.enabled===!1)return;if(_.autoUpdate===!1&&_.needsUpdate===!1)return;if(E.length===0)return;if(this.type===la)Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr;let R=e.getRenderTarget(),D=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),H=e.state;if(H.setBlending(Oi),H.buffers.depth.getReversed()===!0)H.buffers.color.setClear(0,0,0,0);else H.buffers.color.setClear(1,1,1,1);H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=f!==this.type;if(B)p.traverse(function(U){if(U.material)if(Array.isArray(U.material))U.material.forEach((Y)=>Y.needsUpdate=!0);else U.material.needsUpdate=!0});for(let U=0,Y=E.length;U<Y;U++){let z=E[U],k=z.shadow;if(k===void 0){Je("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let J=k.getFrameExtents();if(s.multiply(J),r.copy(k.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/J.x),s.x=r.x*J.x,k.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/J.y),s.y=r.y*J.y,k.mapSize.y=r.y}let X=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||B===!0){if(k.map!==null){if(k.map.depthTexture!==null)k.map.depthTexture.dispose(),k.map.depthTexture=null;k.map.dispose()}if(this.type===Ms){if(z.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Tn(s.x,s.y,{format:Gi,type:Vn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Ti(s.x,s.y,Wn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn}else{if(z.isPointLight)k.map=new Wa(s.x),k.map.depthTexture=new wa(s.x,Si);else k.map=new Tn(s.x,s.y),k.map.depthTexture=new Ti(s.x,s.y,Si);if(k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=zi,this.type===tr)k.map.depthTexture.compareFunction=X?Rl:Al,k.map.depthTexture.minFilter=pn,k.map.depthTexture.magFilter=pn;else k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn}k.camera.updateProjectionMatrix()}if(k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y))k.map.setSize(s.x,s.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();if(z.isPointLight!==!0)k.updateMatrices(z,v);let Me=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let be=0;be<j;be++){let te=k.getCamera(be);if(z.isPointLight){let{camera:oe,matrix:Le}=k,We=z.distance||oe.far;if(We!==oe.far)oe.far=We,oe.updateProjectionMatrix();yr.setFromMatrixPosition(z.matrixWorld),oe.position.copy(yr),cc.copy(oe.position),cc.add(K_[be]),oe.up.copy(J_[be]),oe.lookAt(cc),oe.updateMatrixWorld(),Le.makeTranslation(-yr.x,-yr.y,-yr.z),Hu.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Hu,oe.coordinateSystem,oe.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,be),e.clear();else{if(be===0)e.setRenderTarget(k.map),e.clear();let oe=k.getViewport(be);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),H.viewport(a)}i=k.getFrustum(be),y(p,v,te,z,Me,this.type)}if(k.isPointLightShadow!==!0&&this.type===Ms)S(k,v);k.needsUpdate=!1}f=this.type,_.needsUpdate=!1,e.setRenderTarget(R,D,L)};function S(E,p){let v=t.update(M);if(u.defines.VSM_SAMPLES!==E.blurSamples)u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new Tn(s.x,s.y,{format:Gi,type:Vn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(p,null,v,u,M,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(p,null,v,m,M,null)}function x(E,p,v,R){let D=null,L=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)D=L;else if(D=v.isPointLight===!0?l:o,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=D.uuid,B=p.uuid,U=c[H];if(U===void 0)U={},c[H]=U;let Y=U[B];if(Y===void 0)Y=D.clone(),U[B]=Y,p.addEventListener("dispose",T);D=Y}if(D.visible=p.visible,D.wireframe=p.wireframe,R===Ms)D.side=p.shadowSide!==null?p.shadowSide:p.side;else D.side=p.shadowSide!==null?p.shadowSide:d[p.side];if(D.alphaMap=p.alphaMap,D.alphaTest=p.alphaToCoverage===!0?0.5:p.alphaTest,D.map=p.map,D.clipShadows=p.clipShadows,D.clippingPlanes=p.clippingPlanes,D.clipIntersection=p.clipIntersection,D.displacementMap=p.displacementMap,D.displacementScale=p.displacementScale,D.displacementBias=p.displacementBias,D.wireframeLinewidth=p.wireframeLinewidth,D.linewidth=p.linewidth,v.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let H=e.properties.get(D);H.light=v}return D}function y(E,p,v,R,D,L){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&L===Ms)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let U=t.update(E),Y=E.material;if(Array.isArray(Y)){let z=U.groups;for(let k=0,J=z.length;k<J;k++){let X=z[k],j=Y[X.materialIndex];if(j&&j.visible){let Me=x(E,j,R,L);E.onBeforeShadow(e,E,p,v,U,Me,X),e.renderBufferDirect(v,null,U,Me,E,X),E.onAfterShadow(e,E,p,v,U,Me,X)}}}else if(Y.visible){let z=x(E,Y,R,L);E.onBeforeShadow(e,E,p,v,U,z,null),e.renderBufferDirect(v,null,U,z,E,null),E.onAfterShadow(e,E,p,v,U,z,null)}}}let B=E.children;for(let U=0,Y=B.length;U<Y;U++)y(B[U],p,v,R,D,L)}function T(E){E.target.removeEventListener("dispose",T);for(let v in c){let R=c[v],D=E.target.uuid;if(D in R)R[D].dispose(),delete R[D]}}}function Q_(e,t){function n(){let P=!1,K=new Nt,ae=null,ue=new Nt(0,0,0,0);return{setMask:function(Te){if(ae!==Te&&!P)e.colorMask(Te,Te,Te,Te),ae=Te},setLocked:function(Te){P=Te},setClear:function(Te,xe,Ne,ge,rt){if(rt===!0)Te*=ge,xe*=ge,Ne*=ge;if(K.set(Te,xe,Ne,ge),ue.equals(K)===!1)e.clearColor(Te,xe,Ne,ge),ue.copy(K)},reset:function(){P=!1,ae=null,ue.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,ae=null,ue=null,Te=null;return{setReversed:function(xe){if(K!==xe){let Ne=t.get("EXT_clip_control");if(xe)Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT);else Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);K=xe;let ge=Te;Te=null,this.setClear(ge)}},getReversed:function(){return K},setTest:function(xe){if(xe)we(e.DEPTH_TEST);else ft(e.DEPTH_TEST)},setMask:function(xe){if(ae!==xe&&!P)e.depthMask(xe),ae=xe},setFunc:function(xe){if(K)xe=ou[xe];if(ue!==xe){switch(xe){case Uh:e.depthFunc(e.NEVER);break;case Fh:e.depthFunc(e.ALWAYS);break;case Oh:e.depthFunc(e.LESS);break;case Lo:e.depthFunc(e.LEQUAL);break;case Bh:e.depthFunc(e.EQUAL);break;case kh:e.depthFunc(e.GEQUAL);break;case zh:e.depthFunc(e.GREATER);break;case Gh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=xe}},setLocked:function(xe){P=xe},setClear:function(xe){if(Te!==xe){if(Te=xe,K)xe=1-xe;e.clearDepth(xe)}},reset:function(){P=!1,ae=null,ue=null,Te=null,K=!1}}}function s(){let P=!1,K=null,ae=null,ue=null,Te=null,xe=null,Ne=null,ge=null,rt=null;return{setTest:function(He){if(!P)if(He)we(e.STENCIL_TEST);else ft(e.STENCIL_TEST)},setMask:function(He){if(K!==He&&!P)e.stencilMask(He),K=He},setFunc:function(He,Ee,ot){if(ae!==He||ue!==Ee||Te!==ot)e.stencilFunc(He,Ee,ot),ae=He,ue=Ee,Te=ot},setOp:function(He,Ee,ot){if(xe!==He||Ne!==Ee||ge!==ot)e.stencilOp(He,Ee,ot),xe=He,Ne=Ee,ge=ot},setLocked:function(He){P=He},setClear:function(He){if(rt!==He)e.clearStencil(He),rt=He},reset:function(){P=!1,K=null,ae=null,ue=null,Te=null,xe=null,Ne=null,ge=null,rt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,g=[],M=null,_=!1,f=null,S=null,x=null,y=null,T=null,E=null,p=null,v=new tt(0,0,0),R=0,D=!1,L=null,H=null,B=null,U=null,Y=null,z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)J=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=J>=1;else if(X.indexOf("OpenGL ES")!==-1)J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=J>=2;let j=null,Me={},be=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),oe=new Nt().fromArray(be),Le=new Nt().fromArray(te);function We(P,K,ae,ue){let Te=new Uint8Array(4),xe=e.createTexture();e.bindTexture(P,xe),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ne=0;Ne<ae;Ne++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(K,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,Te);else e.texImage2D(K+Ne,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Te);return xe}let qe={};qe[e.TEXTURE_2D]=We(e.TEXTURE_2D,e.TEXTURE_2D,1),qe[e.TEXTURE_CUBE_MAP]=We(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[e.TEXTURE_2D_ARRAY]=We(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),qe[e.TEXTURE_3D]=We(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(e.DEPTH_TEST),a.setFunc(Lo),Ue(!1),Ve(Ro),we(e.CULL_FACE),Re(Oi);function we(P){if(h[P]!==!0)e.enable(P),h[P]=!0}function ft(P){if(h[P]!==!1)e.disable(P),h[P]=!1}function et(P,K){if(P===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===K&&u[e.READ_FRAMEBUFFER]===K)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,K),u[e.DRAW_FRAMEBUFFER]=K,u[e.READ_FRAMEBUFFER]=K,!0}if(u[P]===K)return!1;return e.bindFramebuffer(P,K),u[P]=K,!0}function Fe(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return u[P]||null}function ut(P,K){let ae=g,ue=!1;if(P){if(ae=m.get(K),ae===void 0)ae=[],m.set(K,ae);let Te=P.textures;if(ae.length!==Te.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let xe=0,Ne=Te.length;xe<Ne;xe++)ae[xe]=e.COLOR_ATTACHMENT0+xe;ae.length=Te.length,ue=!0}}else if(ae[0]!==e.BACK)ae[0]=e.BACK,ue=!0;if(ue)e.drawBuffers(ae)}function Q(P){if(M!==P)return e.useProgram(P),M=P,!0;return!1}let ce={[bs]:e.FUNC_ADD,[gh]:e.FUNC_SUBTRACT,[_h]:e.FUNC_REVERSE_SUBTRACT};ce[xh]=e.MIN,ce[yh]=e.MAX;let de={[vh]:e.ZERO,[Mh]:e.ONE,[Sh]:e.SRC_COLOR,[wh]:e.SRC_ALPHA,[Ih]:e.SRC_ALPHA_SATURATE,[Rh]:e.DST_COLOR,[Eh]:e.DST_ALPHA,[bh]:e.ONE_MINUS_SRC_COLOR,[Th]:e.ONE_MINUS_SRC_ALPHA,[Ch]:e.ONE_MINUS_DST_COLOR,[Ah]:e.ONE_MINUS_DST_ALPHA,[Ph]:e.CONSTANT_COLOR,[Lh]:e.ONE_MINUS_CONSTANT_COLOR,[Dh]:e.CONSTANT_ALPHA,[Nh]:e.ONE_MINUS_CONSTANT_ALPHA};function Re(P,K,ae,ue,Te,xe,Ne,ge,rt,He){if(P===Oi){if(_===!0)ft(e.BLEND),_=!1;return}if(_===!1)we(e.BLEND),_=!0;if(P!==mh){if(P!==f||He!==D){if(S!==bs||T!==bs)e.blendEquation(e.FUNC_ADD),S=bs,T=bs;if(He)switch(P){case nr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Co:e.blendFunc(e.ONE,e.ONE);break;case Io:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Po:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:je("WebGLState: Invalid blending: ",P);break}else switch(P){case nr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Co:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Io:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Po:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",P);break}x=null,y=null,E=null,p=null,v.set(0,0,0),R=0,f=P,D=He}return}if(Te=Te||K,xe=xe||ae,Ne=Ne||ue,K!==S||Te!==T)e.blendEquationSeparate(ce[K],ce[Te]),S=K,T=Te;if(ae!==x||ue!==y||xe!==E||Ne!==p)e.blendFuncSeparate(de[ae],de[ue],de[xe],de[Ne]),x=ae,y=ue,E=xe,p=Ne;if(ge.equals(v)===!1||rt!==R)e.blendColor(ge.r,ge.g,ge.b,rt),v.copy(ge),R=rt;f=P,D=!1}function De(P,K){P.side===fn?ft(e.CULL_FACE):we(e.CULL_FACE);let ae=P.side===dn;if(K)ae=!ae;Ue(ae),P.blending===nr&&P.transparent===!1?Re(Oi):Re(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ue=P.stencilWrite;if(o.setTest(ue),ue)o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);it(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(e.SAMPLE_ALPHA_TO_COVERAGE):ft(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(P){if(L!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);L=P}}function Ve(P){if(P!==fh){if(we(e.CULL_FACE),P!==H)if(P===Ro)e.cullFace(e.BACK);else if(P===ph)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ft(e.CULL_FACE);H=P}function lt(P){if(P!==B){if(k)e.lineWidth(P);B=P}}function it(P,K,ae){if(P){if(we(e.POLYGON_OFFSET_FILL),U!==K||Y!==ae){if(U=K,Y=ae,a.getReversed())K=-K,ae=-ae;e.polygonOffset(K,ae)}}else ft(e.POLYGON_OFFSET_FILL)}function ke(P){if(P)we(e.SCISSOR_TEST);else ft(e.SCISSOR_TEST)}function F(P){if(P===void 0)P=e.TEXTURE0+z-1;if(j!==P)e.activeTexture(P),j=P}function Ht(P,K,ae){if(ae===void 0)if(j===null)ae=e.TEXTURE0+z-1;else ae=j;let ue=Me[ae];if(ue===void 0)ue={type:void 0,texture:void 0},Me[ae]=ue;if(ue.type!==P||ue.texture!==K){if(j!==ae)e.activeTexture(ae),j=ae;e.bindTexture(P,K||qe[P]),ue.type=P,ue.texture=K}}function at(){let P=Me[j];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function Pt(){try{e.compressedTexImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function he(){try{e.compressedTexImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function gt(){try{e.texSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function Ze(){try{e.texSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function Ke(){try{e.compressedTexSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function Ot(){try{e.compressedTexSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function A(){try{e.texStorage2D(...arguments)}catch(P){je("WebGLState:",P)}}function b(){try{e.texStorage3D(...arguments)}catch(P){je("WebGLState:",P)}}function G(){try{e.texImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function re(){try{e.texImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function se(P){if(d[P]!==void 0)return d[P];else return e.getParameter(P)}function fe(P,K){if(d[P]!==K)e.pixelStorei(P,K),d[P]=K}function pe(P){if(oe.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),oe.copy(P)}function Z(P){if(Le.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),Le.copy(P)}function ee(P,K){let ae=c.get(K);if(ae===void 0)ae=new WeakMap,c.set(K,ae);let ue=ae.get(P);if(ue===void 0)ue=e.getUniformBlockIndex(K,P.name),e.uniformBlockBinding(K,ue,ue),ae.set(P,ue)}function me(P,K,ae){let Te=c.get(K).get(P);if(l[Te]!==ae)e.bindBufferBase(e.UNIFORM_BUFFER,Te,ae),l[Te]=ae}function Xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,Me={},u={},l={},m=new WeakMap,g=[],M=null,_=!1,f=null,S=null,x=null,y=null,T=null,E=null,p=null,v=new tt(0,0,0),R=0,D=!1,L=null,H=null,B=null,U=null,Y=null,oe.set(0,0,e.canvas.width,e.canvas.height),Le.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:ft,bindFramebuffer:et,getBoundFramebuffer:Fe,drawBuffers:ut,useProgram:Q,setBlending:Re,setMaterial:De,setFlipSided:Ue,setCullFace:Ve,setLineWidth:lt,setPolygonOffset:it,setScissorTest:ke,activeTexture:F,bindTexture:Ht,unbindTexture:at,compressedTexImage2D:Pt,compressedTexImage3D:he,texImage2D:G,texImage3D:re,pixelStorei:fe,getParameter:se,updateUBOMapping:ee,uniformBlockBinding:me,texStorage2D:A,texStorage3D:b,texSubImage2D:gt,texSubImage3D:Ze,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Ot,scissor:pe,viewport:Z,reset:Xe}}function ex(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,d=new Set,u,m=new WeakMap,g=new Set,M=new FinalizationRegistry((A)=>g.delete(A)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function f(A,b){return _?new OffscreenCanvas(A,b):Js("canvas")}function S(A,b,G){let re=1,se=Ot(A);if(se.width>G||se.height>G)re=G/Math.max(se.width,se.height);if(re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let fe=Math.floor(re*se.width),pe=Math.floor(re*se.height);if(u===void 0)u=f(fe,pe);let Z=b?f(fe,pe):u;return Z.width=fe,Z.height=pe,Z.getContext("2d").drawImage(A,0,0,fe,pe),Je("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+fe+"x"+pe+")."),Z}else{if("data"in A)Je("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return A}return A}function x(A){if(A.type===Wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function y(A){e.generateMipmap(A)}function T(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(A,b,G,re,se,fe=!1){if(A!==null){if(e[A]!==void 0)return e[A];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;if(re){if(pe=t.get("EXT_texture_norm16"),!pe)Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=b;if(b===e.RED){if(G===e.FLOAT)Z=e.R32F;if(G===e.HALF_FLOAT)Z=e.R16F;if(G===e.UNSIGNED_BYTE)Z=e.R8;if(G===e.UNSIGNED_SHORT&&pe)Z=pe.R16_EXT;if(G===e.SHORT&&pe)Z=pe.R16_SNORM_EXT}if(b===e.RED_INTEGER){if(G===e.UNSIGNED_BYTE)Z=e.R8UI;if(G===e.UNSIGNED_SHORT)Z=e.R16UI;if(G===e.UNSIGNED_INT)Z=e.R32UI;if(G===e.BYTE)Z=e.R8I;if(G===e.SHORT)Z=e.R16I;if(G===e.INT)Z=e.R32I}if(b===e.RG){if(G===e.FLOAT)Z=e.RG32F;if(G===e.HALF_FLOAT)Z=e.RG16F;if(G===e.UNSIGNED_BYTE)Z=e.RG8;if(G===e.UNSIGNED_SHORT&&pe)Z=pe.RG16_EXT;if(G===e.SHORT&&pe)Z=pe.RG16_SNORM_EXT}if(b===e.RG_INTEGER){if(G===e.UNSIGNED_BYTE)Z=e.RG8UI;if(G===e.UNSIGNED_SHORT)Z=e.RG16UI;if(G===e.UNSIGNED_INT)Z=e.RG32UI;if(G===e.BYTE)Z=e.RG8I;if(G===e.SHORT)Z=e.RG16I;if(G===e.INT)Z=e.RG32I}if(b===e.RGB_INTEGER){if(G===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(G===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(G===e.UNSIGNED_INT)Z=e.RGB32UI;if(G===e.BYTE)Z=e.RGB8I;if(G===e.SHORT)Z=e.RGB16I;if(G===e.INT)Z=e.RGB32I}if(b===e.RGBA_INTEGER){if(G===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(G===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(G===e.UNSIGNED_INT)Z=e.RGBA32UI;if(G===e.BYTE)Z=e.RGBA8I;if(G===e.SHORT)Z=e.RGBA16I;if(G===e.INT)Z=e.RGBA32I}if(b===e.RGB){if(G===e.UNSIGNED_SHORT&&pe)Z=pe.RGB16_EXT;if(G===e.SHORT&&pe)Z=pe.RGB16_SNORM_EXT;if(G===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(G===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(b===e.RGBA){let ee=fe?El:pt.getTransfer(se);if(G===e.FLOAT)Z=e.RGBA32F;if(G===e.HALF_FLOAT)Z=e.RGBA16F;if(G===e.UNSIGNED_BYTE)Z=ee===At?e.SRGB8_ALPHA8:e.RGBA8;if(G===e.UNSIGNED_SHORT&&pe)Z=pe.RGBA16_EXT;if(G===e.SHORT&&pe)Z=pe.RGBA16_SNORM_EXT;if(G===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(G===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function p(A,b){let G;if(A){if(b===null||b===Si||b===ki)G=e.DEPTH24_STENCIL8;else if(b===Wn)G=e.DEPTH32F_STENCIL8;else if(b===ar)G=e.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===Si||b===ki)G=e.DEPTH_COMPONENT24;else if(b===Wn)G=e.DEPTH_COMPONENT32F;else if(b===ar)G=e.DEPTH_COMPONENT16;return G}function v(A,b){if(x(A)===!0||A.isFramebufferTexture&&A.minFilter!==hn&&A.minFilter!==pn)return Math.log2(Math.max(b.width,b.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return b.mipmaps.length;else return 1}function R(A){let b=new WeakRef(A);i.get(A).__ref=b,g.add(b),M.register(A,b,b)}function D(A){let b=i.get(A).__ref;if(b===void 0)return;g.delete(b),M.unregister(b)}function L(A){B(A.target)}function H(A){U(A.target)}function B(A){if(A.removeEventListener("dispose",L),D(A),z(A),A.isVideoTexture)h.delete(A);if(A.isHTMLTexture)d.delete(A)}function U(A){A.removeEventListener("dispose",H),D(A),J(A)}function Y(){for(let A of g){let b=A.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)U(b);else B(b)}g.clear(),d.clear()}function z(A){let b=i.get(A);if(b.__webglInit===void 0)return;let G=A.source,re=m.get(G);if(re){let se=re[b.__cacheKey];if(se.usedTimes--,se.usedTimes===0)k(A);if(Object.keys(re).length===0)m.delete(G)}i.remove(A)}function k(A){let b=i.get(A);e.deleteTexture(b.__webglTexture);let G=A.source,re=m.get(G);delete re[b.__cacheKey],a.memory.textures--}function J(A){let b=i.get(A);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A)B(G);if(A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let fe=0;fe<b.__webglFramebuffer[se].length;fe++)e.deleteFramebuffer(b.__webglFramebuffer[se][fe]);else e.deleteFramebuffer(b.__webglFramebuffer[se]);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)e.deleteFramebuffer(b.__webglFramebuffer[se]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)e.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let se=0;se<b.__webglColorRenderbuffer.length;se++)if(b.__webglColorRenderbuffer[se])e.deleteRenderbuffer(b.__webglColorRenderbuffer[se])}if(b.__webglDepthRenderbuffer)e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let re=A.textures;for(let se=0,fe=re.length;se<fe;se++){let pe=i.get(re[se]);if(pe.__webglTexture)e.deleteTexture(pe.__webglTexture),a.memory.textures--;i.remove(re[se])}i.remove(A)}let X=0;function j(){X=0}function Me(){return X}function be(A){X=A}function te(){let A=X;if(A>=s.maxTextures)Je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return X+=1,A}function oe(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Le(A,b){let G=i.get(A);if(A.isVideoTexture)Ze(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let re=A.image;if(re===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(G,A,b);return}}else if(A.isExternalTexture)G.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+b)}function We(A,b){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Re(G,A,b);return}else if(A.isExternalTexture)G.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+b)}function qe(A,b){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Re(G,A,b);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+b)}function we(A,b){let G=i.get(A);if(A.version>0&&G.__version!==A.version){De(G,A,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+b)}let ft={[ws]:e.REPEAT,[Ts]:e.CLAMP_TO_EDGE,[ca]:e.MIRRORED_REPEAT},et={[hn]:e.NEAREST,[Es]:e.NEAREST_MIPMAP_NEAREST,[rr]:e.NEAREST_MIPMAP_LINEAR,[pn]:e.LINEAR,[ha]:e.LINEAR_MIPMAP_NEAREST,[Mi]:e.LINEAR_MIPMAP_LINEAR},Fe={[Qh]:e.NEVER,[Cl]:e.ALWAYS,[eu]:e.LESS,[Al]:e.LEQUAL,[tu]:e.EQUAL,[Rl]:e.GEQUAL,[nu]:e.GREATER,[iu]:e.NOTEQUAL};function ut(A,b){let{magFilter:G,minFilter:re}=b;if(b.type===Wn&&b.format!==zi&&b.format!==ai&&t.has("OES_texture_float_linear")===!1){if(G!==hn||re!==hn&&re!==Es)Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");G=hn,re=re!==hn&&re!==pn&&b.mipmaps.length>0?Es:hn}if(e.texParameteri(A,e.TEXTURE_WRAP_S,ft[b.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,ft[b.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,ft[b.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,et[G]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,et[re]),b.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,Fe[b.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn)return;if(b.minFilter!==rr&&b.minFilter!==Mi)return;if(b.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let se=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Q(A,b){let G=!1;if(A.__webglInit===void 0)A.__webglInit=!0,b.addEventListener("dispose",L),R(b);let re=b.source,se=m.get(re);if(se===void 0)se={},m.set(re,se);let fe=oe(b);if(fe!==A.__cacheKey){if(se[fe]===void 0)se[fe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,G=!0;se[fe].usedTimes++;let pe=se[A.__cacheKey];if(pe!==void 0){if(se[A.__cacheKey].usedTimes--,pe.usedTimes===0)k(b)}A.__cacheKey=fe,A.__webglTexture=se[fe].texture}return G}function ce(A,b,G){return Math.floor(Math.floor(A/G)/b)}function de(A,b,G,re){let fe=A.updateRanges;if(fe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,G,re,b.data);else{fe.sort((Xe,P)=>Xe.start-P.start);let pe=0;for(let Xe=1;Xe<fe.length;Xe++){let P=fe[pe],K=fe[Xe],ae=P.start+P.count,ue=ce(K.start,b.width,4),Te=ce(P.start,b.width,4);if(K.start<=ae+1&&ue===Te&&ce(K.start+K.count-1,b.width,4)===ue)P.count=Math.max(P.count,K.start+K.count-P.start);else++pe,fe[pe]=K}fe.length=pe+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),ee=n.getParameter(e.UNPACK_SKIP_PIXELS),me=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Xe=0,P=fe.length;Xe<P;Xe++){let K=fe[Xe],ae=Math.floor(K.start/4),ue=Math.ceil(K.count/4),Te=ae%b.width,xe=Math.floor(ae/b.width),Ne=ue,ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(e.UNPACK_SKIP_ROWS,xe),n.texSubImage2D(e.TEXTURE_2D,0,Te,xe,Ne,1,G,re,b.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,me)}}function Re(A,b,G){let re=e.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)re=e.TEXTURE_2D_ARRAY;if(b.isData3DTexture)re=e.TEXTURE_3D;let se=Q(A,b),fe=b.source;n.bindTexture(re,A.__webglTexture,e.TEXTURE0+G);let pe=i.get(fe);if(fe.version!==pe.__version||se===!0){if(n.activeTexture(e.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ge=pt.getPrimaries(pt.workingColorSpace),rt=b.colorSpace===oi?null:pt.getPrimaries(b.colorSpace),He=b.colorSpace===oi||ge===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=S(b.image,!1,s.maxTextureSize);ee=Ke(b,ee);let me=r.convert(b.format,b.colorSpace),Xe=r.convert(b.type),P=E(b.internalFormat,me,Xe,b.normalized,b.colorSpace,b.isVideoTexture);ut(re,b);let K,ae=b.mipmaps,ue=b.isVideoTexture!==!0,Te=pe.__version===void 0||se===!0,xe=fe.dataReady,Ne=v(b,ee);if(b.isDepthTexture){if(P=p(b.format===ai,b.type),Te)if(ue)n.texStorage2D(e.TEXTURE_2D,1,P,ee.width,ee.height);else n.texImage2D(e.TEXTURE_2D,0,P,ee.width,ee.height,0,me,Xe,null)}else if(b.isDataTexture)if(ae.length>0){if(ue&&Te)n.texStorage2D(e.TEXTURE_2D,Ne,P,ae[0].width,ae[0].height);for(let ge=0,rt=ae.length;ge<rt;ge++)if(K=ae[ge],ue){if(xe)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,me,Xe,K.data)}else n.texImage2D(e.TEXTURE_2D,ge,P,K.width,K.height,0,me,Xe,K.data);b.generateMipmaps=!1}else if(ue){if(Te)n.texStorage2D(e.TEXTURE_2D,Ne,P,ee.width,ee.height);if(xe)de(b,ee,me,Xe)}else n.texImage2D(e.TEXTURE_2D,0,P,ee.width,ee.height,0,me,Xe,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(ue&&Te)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,P,ae[0].width,ae[0].height,ee.depth);for(let ge=0,rt=ae.length;ge<rt;ge++)if(K=ae[ge],b.format!==Fn)if(me!==null)if(ue){if(xe)if(b.layerUpdates.size>0){let He=oc(K.width,K.height,b.format,b.type);for(let Ee of b.layerUpdates){let ot=K.data.subarray(Ee*He/K.data.BYTES_PER_ELEMENT,(Ee+1)*He/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,Ee,K.width,K.height,1,me,ot)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,ee.depth,me,K.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ge,P,K.width,K.height,ee.depth,0,K.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(xe)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,ee.depth,me,Xe,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ge,P,K.width,K.height,ee.depth,0,me,Xe,K.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(ue&&Te)n.texStorage2D(e.TEXTURE_2D,Ne,P,ae[0].width,ae[0].height);for(let ge=0,rt=ae.length;ge<rt;ge++)if(K=ae[ge],b.format!==Fn)if(me!==null)if(ue){if(xe)n.compressedTexSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,me,K.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ge,P,K.width,K.height,0,K.data);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(xe)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,me,Xe,K.data)}else n.texImage2D(e.TEXTURE_2D,ge,P,K.width,K.height,0,me,Xe,K.data)}else if(b.isDataArrayTexture)if(ue){if(Te)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,P,ee.width,ee.height,ee.depth);if(xe)if(b.layerUpdates.size>0){let ge=oc(ee.width,ee.height,b.format,b.type);for(let rt of b.layerUpdates){let He=ee.data.subarray(rt*ge/ee.data.BYTES_PER_ELEMENT,(rt+1)*ge/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,rt,ee.width,ee.height,1,me,Xe,He)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,Xe,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,ee.width,ee.height,ee.depth,0,me,Xe,ee.data);else if(b.isData3DTexture)if(ue){if(Te)n.texStorage3D(e.TEXTURE_3D,Ne,P,ee.width,ee.height,ee.depth);if(xe)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,Xe,ee.data)}else n.texImage3D(e.TEXTURE_3D,0,P,ee.width,ee.height,ee.depth,0,me,Xe,ee.data);else if(b.isFramebufferTexture){if(Te)if(ue)n.texStorage2D(e.TEXTURE_2D,Ne,P,ee.width,ee.height);else{let ge=ee.width,rt=ee.height;for(let He=0;He<Ne;He++)n.texImage2D(e.TEXTURE_2D,He,P,ge,rt,0,me,Xe,null),ge>>=1,rt>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ge=e.canvas;if(ge.getAttribute("content")!=="drawable")ge.setAttribute("content","drawable");if(!ee.hasAttribute("drawable"))ee.setAttribute("drawable","");if(ee.parentNode!==ge){ge.appendChild(ee),d.add(b),ge.onpaint=(ot)=>{let I=ot.changedElements;for(let N of d)if(I.includes(N.image))N.needsUpdate=!0},ge.requestPaint();return}let rt;try{rt=ge.getElementImageDefaultSize(ee)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ge.requestPaint();return}let He=Math.ceil(rt.width),Ee=Math.ceil(rt.height);if(He===0||Ee===0)return;if(Te||A.__width!==He||A.__height!==Ee)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,He,Ee,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=He,A.__height=Ee;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:He,height:Ee}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ue&&Te){let ge=Ot(ae[0]);n.texStorage2D(e.TEXTURE_2D,Ne,P,ge.width,ge.height)}for(let ge=0,rt=ae.length;ge<rt;ge++)if(K=ae[ge],ue){if(xe)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,me,Xe,K)}else n.texImage2D(e.TEXTURE_2D,ge,P,me,Xe,K);b.generateMipmaps=!1}else if(ue){if(Te){let ge=Ot(ee);n.texStorage2D(e.TEXTURE_2D,Ne,P,ge.width,ge.height)}if(xe)n.texSubImage2D(e.TEXTURE_2D,0,0,0,me,Xe,ee)}else n.texImage2D(e.TEXTURE_2D,0,P,me,Xe,ee);if(x(b)&&b.mipmapsAutoUpdate===!0)y(re);if(pe.__version=fe.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function De(A,b,G){if(b.image.length!==6)return;let re=Q(A,b),se=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+G);let fe=i.get(se);if(se.version!==fe.__version||re===!0){n.activeTexture(e.TEXTURE0+G);let pe=pt.getPrimaries(pt.workingColorSpace),Z=b.colorSpace===oi?null:pt.getPrimaries(b.colorSpace),ee=b.colorSpace===oi||pe===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let me=b.isCompressedTexture||b.image[0].isCompressedTexture,Xe=b.image[0]&&b.image[0].isDataTexture,P=[];for(let Ee=0;Ee<6;Ee++){if(!me&&!Xe)P[Ee]=S(b.image[Ee],!0,s.maxCubemapSize);else P[Ee]=Xe?b.image[Ee].image:b.image[Ee];P[Ee]=Ke(b,P[Ee])}let K=P[0],ae=r.convert(b.format,b.colorSpace),ue=r.convert(b.type),Te=E(b.internalFormat,ae,ue,b.normalized,b.colorSpace),xe=b.isVideoTexture!==!0,Ne=fe.__version===void 0||re===!0,ge=se.dataReady,rt=v(b,K);ut(e.TEXTURE_CUBE_MAP,b);let He;if(b.isDepthTexture){if(Te=p(b.format===ai,b.type),Ne)if(xe)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Te,K.width,K.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Te,K.width,K.height,0,ae,ue,null)}else if(me){if(xe&&Ne)n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Te,K.width,K.height);for(let Ee=0;Ee<6;Ee++){He=P[Ee].mipmaps;for(let ot=0;ot<He.length;ot++){let I=He[ot];if(b.format!==Fn)if(ae!==null)if(xe){if(ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,0,0,I.width,I.height,ae,I.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,Te,I.width,I.height,0,I.data);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(xe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,0,0,I.width,I.height,ae,ue,I.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,Te,I.width,I.height,0,ae,ue,I.data)}}}else{if(He=b.mipmaps,xe&&Ne){if(He.length>0)rt++;let Ee=Ot(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Te,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Xe){if(xe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,P[Ee].width,P[Ee].height,ae,ue,P[Ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Te,P[Ee].width,P[Ee].height,0,ae,ue,P[Ee].data);for(let ot=0;ot<He.length;ot++){let N=He[ot].image[Ee].image;if(xe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,0,0,N.width,N.height,ae,ue,N.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,Te,N.width,N.height,0,ae,ue,N.data)}}else{if(xe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae,ue,P[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Te,ae,ue,P[Ee]);for(let ot=0;ot<He.length;ot++){let I=He[ot];if(xe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,0,0,ae,ue,I.image[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,Te,ae,ue,I.image[Ee])}}}if(x(b)&&b.mipmapsAutoUpdate===!0)y(e.TEXTURE_CUBE_MAP);if(fe.__version=se.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function Ue(A,b,G,re,se,fe){let pe=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),ee=E(G.internalFormat,pe,Z,G.normalized,G.colorSpace),me=i.get(b),Xe=i.get(G);if(Xe.__renderTarget=b,!me.__hasExternalTextures){let P=Math.max(1,b.width>>fe),K=Math.max(1,b.height>>fe);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,fe,ee,P,K,b.depth,0,pe,Z,null);else n.texImage2D(se,fe,ee,P,K,0,pe,Z,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),gt(b))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,se,Xe.__webglTexture,0,he(b));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,re,se,Xe.__webglTexture,fe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ve(A,b,G){if(e.bindRenderbuffer(e.RENDERBUFFER,A),b.depthBuffer){let re=b.depthTexture,se=re&&re.isDepthTexture?re.type:null,fe=p(b.stencilBuffer,se),pe=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(gt(b))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(b),fe,b.width,b.height);else if(G)e.renderbufferStorageMultisample(e.RENDERBUFFER,he(b),fe,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,fe,b.width,b.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,A)}else{let re=b.textures;for(let se=0;se<re.length;se++){let fe=re[se],pe=r.convert(fe.format,fe.colorSpace),Z=r.convert(fe.type),ee=E(fe.internalFormat,pe,Z,fe.normalized,fe.colorSpace);if(gt(b))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(b),ee,b.width,b.height);else if(G)e.renderbufferStorageMultisample(e.RENDERBUFFER,he(b),ee,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,ee,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function lt(A,b,G){let re=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(b.depthTexture);se.__renderTarget=b;let fe=re?b.depthTexture.image[0]:b.depthTexture.image;if(!se.__webglTexture||fe.width!==b.width||fe.height!==b.height)fe.width=b.width,fe.height=b.height,b.depthTexture.needsUpdate=!0;if(re)we(b.depthTexture,0);else Le(b.depthTexture,0);let pe=se.__webglTexture,Z=he(b),ee=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,me=b.depthTexture.format===ai?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===zi)if(gt(b))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,ee,pe,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,me,ee,pe,0);else if(b.depthTexture.format===ai)if(gt(b))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,ee,pe,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,me,ee,pe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(A){let b=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let re=A.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(re){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",se)};re.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=re}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)lt(b.__webglFramebuffer[re],A,re);else if(A.texture.mipmaps.length>0)lt(b.__webglFramebuffer[0],A,0);else lt(b.__webglFramebuffer,A,0);else if(G){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=e.createRenderbuffer(),Ve(b.__webglDepthbuffer[re],A,!1);else{let se=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,fe)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Ve(b.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,fe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(A,b,G){let re=i.get(A);if(b!==void 0)Ue(re.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(G!==void 0)it(A)}function F(A){let b=A.texture,G=i.get(A),re=i.get(b);A.addEventListener("dispose",H),R(A);let se=A.textures,fe=A.isWebGLCubeRenderTarget===!0,pe=se.length>1;if(!pe){if(re.__webglTexture===void 0)re.__webglTexture=e.createTexture();re.__version=b.version,a.memory.textures++}if(fe){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let ee=0;ee<b.mipmaps.length;ee++)G.__webglFramebuffer[Z][ee]=e.createFramebuffer()}else G.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)G.__webglFramebuffer[Z]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(pe)for(let Z=0,ee=se.length;Z<ee;Z++){let me=i.get(se[Z]);if(me.__webglTexture===void 0)me.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&gt(A)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<se.length;Z++){let ee=se[Z];G.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let me=r.convert(ee.format,ee.colorSpace),Xe=r.convert(ee.type),P=E(ee.internalFormat,me,Xe,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),K=he(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,P,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)G.__webglDepthRenderbuffer=e.createRenderbuffer(),Ve(G.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(fe){n.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),ut(e.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)Ue(G.__webglFramebuffer[Z][ee],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee);else Ue(G.__webglFramebuffer[Z],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(x(b))y(e.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(pe){for(let Z=0,ee=se.length;Z<ee;Z++){let me=se[Z],Xe=i.get(me),P=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)P=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,Xe.__webglTexture),ut(P,me),Ue(G.__webglFramebuffer,A,me,e.COLOR_ATTACHMENT0+Z,P,0),x(me))y(P)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Z=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,re.__webglTexture),ut(Z,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)Ue(G.__webglFramebuffer[ee],A,b,e.COLOR_ATTACHMENT0,Z,ee);else Ue(G.__webglFramebuffer,A,b,e.COLOR_ATTACHMENT0,Z,0);if(x(b))y(Z);else if(b.mipmaps.length>0)e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)it(A)}function Ht(A){let b=A.textures;for(let G=0,re=b.length;G<re;G++){let se=b[G];if(x(se)&&se.mipmapsAutoUpdate===!0){let fe=T(A),pe=i.get(se).__webglTexture;n.bindTexture(fe,pe),y(fe),n.unbindTexture()}}}let at=[];function Pt(A){if(A.samples>0){if(gt(A)===!1){let{textures:b,width:G,height:re}=A,se=e.COLOR_BUFFER_BIT,fe=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(A),Z=b.length>1;if(Z)for(let me=0;me<b.length;me++)n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<b.length;me++){if(A.resolveDepthBuffer){if(A.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Xe=i.get(b[me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Xe,0)}if(e.blitFramebuffer(0,0,G,re,0,0,G,re,se,e.NEAREST),l===!0){if(at.length=0,at.push(e.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)at.push(fe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,at)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let me=0;me<b.length;me++){n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Xe=i.get(b[me]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,Xe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function he(A){return Math.min(s.maxSamples,A.samples)}function gt(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ze(A){let b=a.render.frame;if(h.get(A)!==b)h.set(A,b),A.update()}function Ke(A,b){let{colorSpace:G,format:re,type:se}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return b;if(G!==Tl&&G!==oi)if(pt.getTransfer(G)===At){if(re!==Fn||se!==Un)Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else je("WebGLTextures: Unsupported texture color space:",G);return b}function Ot(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=te,this.resetTextureUnits=j,this.getTextureUnits=Me,this.setTextureUnits=be,this.setTexture2D=Le,this.setTexture2DArray=We,this.setTexture3D=qe,this.setTextureCube=we,this.rebindTextures=ke,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=gt,this.dispose=Y}function tx(e,t){function n(i,s=oi){let r,a=pt.getTransfer(s);if(i===Un)return e.UNSIGNED_BYTE;if(i===Go)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ho)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return e.BYTE;if(i===qh)return e.SHORT;if(i===ar)return e.UNSIGNED_SHORT;if(i===zo)return e.INT;if(i===Si)return e.UNSIGNED_INT;if(i===Wn)return e.FLOAT;if(i===Vn)return e.HALF_FLOAT;if(i===$h)return e.ALPHA;if(i===Kh)return e.RGB;if(i===Fn)return e.RGBA;if(i===zi)return e.DEPTH_COMPONENT;if(i===ai)return e.DEPTH_STENCIL;if(i===Jh)return e.RED;if(i===Wo)return e.RED_INTEGER;if(i===Gi)return e.RG;if(i===Vo)return e.RG_INTEGER;if(i===Xo)return e.RGBA_INTEGER;if(i===ua||i===da||i===fa||i===pa)if(a===At)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Yo||i===Zo||i===$o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===Jo||i===jo||i===Qo||i===el||i===ma||i===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===Jo)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qo)return r.COMPRESSED_R11_EAC;if(i===el)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ma)return r.COMPRESSED_RG11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===_l||i===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gl)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===vl||i===ga||i===Ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ki)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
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

}`;class rd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ta(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new hi({vertexShader:nx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new ci(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ad extends Xn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,m=null,g=typeof XRWebGLBinding<"u",M=new rd,_={},f=t.getContextAttributes(),S=null,x=null,y=[],T=[],E=new le,p=null,v=null,R=new un;R.viewport=new Nt;let D=new un;D.viewport=new Nt;let L=[R,D],H=new sc,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let oe=y[te];if(oe===void 0)oe=new hr,y[te]=oe;return oe.getTargetRaySpace()},this.getControllerGrip=function(te){let oe=y[te];if(oe===void 0)oe=new hr,y[te]=oe;return oe.getGripSpace()},this.getHand=function(te){let oe=y[te];if(oe===void 0)oe=new hr,y[te]=oe;return oe.getHandSpace()};function Y(te){let oe=T.indexOf(te.inputSource);if(oe===-1)return;let Le=y[oe];if(Le!==void 0)Le.update(te.inputSource,te.frame,l||r),Le.dispatchEvent({type:te.type,data:te.inputSource})}function z(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",k);for(let te=0;te<y.length;te++){let oe=T[te];if(oe===null)continue;T[te]=null,y[te].disconnect(oe)}B=null,U=null,M.reset();for(let te in _)delete _[te];if(e.setRenderTarget(S),u=null,d=null,h=null,i=null,x=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(p),e.setSize(E.width,E.height,!1),v!==null){let te=v.camera;te.fov=v.fov,te.zoom=v.zoom,te.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){if(s=te,n.isPresenting===!0)Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){if(a=te,n.isPresenting===!0)Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",z),i.addEventListener("inputsourceschange",k),f.xrCompatible!==!0)await t.makeXRCompatible();if(p=e.getPixelRatio(),e.getSize(E),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Le={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Le),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Tn(u.framebufferWidth,u.framebufferHeight,{format:Fn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Le=null,We=null,qe=null;if(f.depth)qe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=f.stencil?ai:zi,We=f.stencil?ki:Si;let we={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(we),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Tn(d.textureWidth,d.textureHeight,{format:Fn,type:Un,depthTexture:new Ti(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),be.setContext(i),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function k(te){for(let oe=0;oe<te.removed.length;oe++){let Le=te.removed[oe],We=T.indexOf(Le);if(We>=0)T[We]=null,y[We].disconnect(Le)}for(let oe=0;oe<te.added.length;oe++){let Le=te.added[oe],We=T.indexOf(Le);if(We===-1){for(let we=0;we<y.length;we++)if(we>=T.length){T.push(Le),We=we;break}else if(T[we]===null){T[we]=Le,We=we;break}if(We===-1)break}let qe=y[We];if(qe)qe.connect(Le)}}function J(te,oe){if(oe===null)te.matrixWorld.copy(te.matrix);else te.matrixWorld.multiplyMatrices(oe.matrixWorld,te.matrix);te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let{near:oe,far:Le}=te;if(M.texture!==null){if(M.depthNear>0)oe=M.depthNear;if(M.depthFar>0)Le=M.depthFar}if(H.near=D.near=R.near=oe,H.far=D.far=R.far=Le,B!==H.near||U!==H.far)i.updateRenderState({depthNear:H.near,depthFar:H.far}),B=H.near,U=H.far;H.layers.mask=te.layers.mask|6,R.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let We=te.parent,qe=H.cameras;J(H,We);for(let we=0;we<qe.length;we++)J(qe[we],We);if(H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),v===null&&te.isPerspectiveCamera)v={camera:te,fov:te.fov,zoom:te.zoom};X(te,H,We)};function X(te,oe,Le){if(Le===null)te.matrix.copy(oe.matrixWorld);else te.matrix.copy(Le.matrixWorld),te.matrix.invert(),te.matrix.multiply(oe.matrixWorld);if(te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(oe.projectionMatrix),te.projectionMatrixInverse.copy(oe.projectionMatrixInverse),te.isPerspectiveCamera)te.fov=xs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1}this.getCamera=function(){return H},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(te){if(o=te,d!==null)d.fixedFoveation=te;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=te},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(H)},this.getCameraTexture=function(te){return _[te]};let j=null;function Me(te,oe){if(c=oe.getViewerPose(l||r),m=oe,c!==null){let Le=c.views;if(u!==null)e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x);let We=!1;if(Le.length!==H.cameras.length)H.cameras.length=0,We=!0;for(let et=0;et<Le.length;et++){let Fe=Le[et],ut=null;if(u!==null)ut=u.getViewport(Fe);else{let ce=h.getViewSubImage(d,Fe);if(ut=ce.viewport,et===0)e.setRenderTargetTextures(x,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(x)}let Q=L[et];if(Q===void 0)Q=new un,Q.layers.enable(et),Q.viewport=new Nt,L[et]=Q;if(Q.matrix.fromArray(Fe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Fe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ut.x,ut.y,ut.width,ut.height),et===0)H.matrix.copy(Q.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);if(We===!0)H.cameras.push(Q)}let qe=i.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let et=h.getDepthInformation(Le[0]);if(et&&et.isValid&&et.texture)M.init(et,i.renderState)}if(qe&&qe.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let et=0;et<Le.length;et++){let Fe=Le[et].camera;if(Fe){let ut=_[Fe];if(!ut)ut=new Ta,_[Fe]=ut;let Q=h.getCameraImage(Fe);ut.sourceTexture=Q}}}}for(let Le=0;Le<y.length;Le++){let We=T[Le],qe=y[Le];if(We!==null&&qe!==void 0)qe.update(We,oe,l||r)}if(j)j(te,oe);if(oe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:oe});m=null}let be=new Wu;be.setAnimationLoop(Me),this.setAnimationLoop=function(te){j=te},this.dispose=function(){}}}var sx=new bt,od=new nt;od.set(-1,0,0,0,1,0,0,0,1);function rx(e,t){function n(_,f){if(_.matrixAutoUpdate===!0)_.updateMatrix();f.value.copy(_.matrix)}function i(_,f){if(f.color.getRGB(_.fogColor.value,Wl(e)),f.isFog)_.fogNear.value=f.near,_.fogFar.value=f.far;else if(f.isFogExp2)_.fogDensity.value=f.density}function s(_,f,S,x,y){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(_,f);else if(f.isMeshLambertMaterial){if(r(_,f),f.envMap)_.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(_,f),d(_,f);else if(f.isMeshPhongMaterial){if(r(_,f),h(_,f),f.envMap)_.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(_,f),u(_,f),f.isMeshPhysicalMaterial)m(_,f,y)}else if(f.isMeshMatcapMaterial)r(_,f),g(_,f);else if(f.isMeshDepthMaterial)r(_,f);else if(f.isMeshDistanceMaterial)r(_,f),M(_,f);else if(f.isMeshNormalMaterial)r(_,f);else if(f.isLineBasicMaterial){if(a(_,f),f.isLineDashedMaterial)o(_,f)}else if(f.isPointsMaterial)l(_,f,S,x);else if(f.isSpriteMaterial)c(_,f);else if(f.isShadowMaterial)_.color.value.copy(f.color),_.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(_,f){if(_.opacity.value=f.opacity,f.color)_.diffuse.value.copy(f.color);if(f.emissive)_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)_.map.value=f.map,n(f.map,_.mapTransform);if(f.alphaMap)_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform);if(f.bumpMap){if(_.bumpMap.value=f.bumpMap,n(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===dn)_.bumpScale.value*=-1}if(f.normalMap){if(_.normalMap.value=f.normalMap,n(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===dn)_.normalScale.value.negate()}if(f.displacementMap)_.displacementMap.value=f.displacementMap,n(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias;if(f.emissiveMap)_.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,_.emissiveMapTransform);if(f.specularMap)_.specularMap.value=f.specularMap,n(f.specularMap,_.specularMapTransform);if(f.alphaTest>0)_.alphaTest.value=f.alphaTest;let S=t.get(f),{envMap:x,envMapRotation:y}=S;if(x){if(_.envMap.value=x,_.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1)_.envMapRotation.value.premultiply(od);_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio}if(f.lightMap)_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,_.lightMapTransform);if(f.aoMap)_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,_.aoMapTransform)}function a(_,f){if(_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map)_.map.value=f.map,n(f.map,_.mapTransform)}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,S,x){if(_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*S,_.scale.value=x*0.5,f.map)_.map.value=f.map,n(f.map,_.uvTransform);if(f.alphaMap)_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform);if(f.alphaTest>0)_.alphaTest.value=f.alphaTest}function c(_,f){if(_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map)_.map.value=f.map,n(f.map,_.mapTransform);if(f.alphaMap)_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform);if(f.alphaTest>0)_.alphaTest.value=f.alphaTest}function h(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,0.0001)}function d(_,f){if(f.gradientMap)_.gradientMap.value=f.gradientMap}function u(_,f){if(_.metalness.value=f.metalness,f.metalnessMap)_.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,_.metalnessMapTransform);if(_.roughness.value=f.roughness,f.roughnessMap)_.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,_.roughnessMapTransform);if(f.envMap)_.envMapIntensity.value=f.envMapIntensity}function m(_,f,S){if(_.ior.value=f.ior,f.diffuseRoughness>0){if(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform)}if(f.sheen>0){if(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)_.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,_.sheenColorMapTransform);if(f.sheenRoughnessMap)_.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,_.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)_.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,_.clearcoatMapTransform);if(f.clearcoatRoughnessMap)_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(_.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===dn)_.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)_.dispersion.value=f.dispersion;if(f.retroreflectivity>0)_.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)_.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,_.iridescenceMapTransform);if(f.iridescenceThicknessMap)_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform)}if(f.transmission>0){if(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap)_.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,_.transmissionMapTransform);if(_.thickness.value=f.thickness,f.thicknessMap)_.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,_.thicknessMapTransform);_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)_.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,_.anisotropyMapTransform)}if(_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap)_.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,_.specularColorMapTransform);if(f.specularIntensityMap)_.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,_.specularIntensityMapTransform)}function g(_,f){if(f.matcap)_.matcap.value=f.matcap}function M(_,f){let S=t.get(f).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ax(e,t,n,i){let s={},r={};function a(S,x){let y=x.program;i.uniformBlockBinding(S,y,s[S.id])}function o(S,x){let y=s[S.id];if(y===void 0)g(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",_);let T=x.program;i.updateUBOMapping(S,T);let E=t.render.frame;if(r[S.id]!==E)c(S),r[S.id]=E}function l(S){let x=e.createBuffer(),{__size:y,usage:T}=S;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(S){let x=s[S.id],{uniforms:y,__cache:T}=S;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let E=0,p=y.length;E<p;E++){let v=y[E];if(Array.isArray(v))for(let R=0,D=v.length;R<D;R++)h(v[R],E,R,T);else h(v,E,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(S,x,y,T){if(u(S,x,y,T)===!0){let{__offset:E,value:p}=S;if(Array.isArray(p)){let v=0;for(let R=0;R<p.length;R++){let D=p[R],L=M(D,!0);d(D,S.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,S.__data)}}function d(S,x,y){if(typeof S==="number"||typeof S==="boolean")x[y]=S;else if(S.isMatrix3)x[y]=S.elements[0],x[y+1]=S.elements[1],x[y+2]=S.elements[2],x[y+3]=0,x[y+4]=S.elements[3],x[y+5]=S.elements[4],x[y+6]=S.elements[5],x[y+7]=0,x[y+8]=S.elements[6],x[y+9]=S.elements[7],x[y+10]=S.elements[8],x[y+11]=0;else if(ArrayBuffer.isView(S))x.set(S.subarray(0,x.length-y),y);else S.toArray(x,y)}function u(S,x,y,T){let E=S.value,p=x+"_"+y;if(Array.isArray(E)){if(T[p]===void 0)T[p]=[];let v=T[p],R=!1;for(let D=0;D<E.length;D++)if(m(E[D],v,D)===!0)R=!0;return R}return m(E,T,p)}function m(S,x,y){if(x[y]===void 0){if(typeof S==="number"||typeof S==="boolean")x[y]=S;else if(ArrayBuffer.isView(S))x[y]=S.slice();else x[y]=S.clone();return!0}else{let T=x[y];if(typeof S==="number"||typeof S==="boolean"){if(T!==S)return x[y]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(S){let x=S.uniforms,y=0,T=16;for(let p=0,v=x.length;p<v;p++){let R=Array.isArray(x[p])?x[p]:[x[p]];for(let D=0,L=R.length;D<L;D++){let H=R[D],B=Array.isArray(H.value)?H.value:[H.value],U=Array.isArray(x[p])||Array.isArray(H.value),Y=y;for(let k=0,J=B.length;k<J;k++){let X=B[k],j=M(X,U),Me=y%T,be=Me%j.boundary,te=Me+be;if(y+=be,te!==0&&T-te<j.storage)y+=T-te;if(k===0)Y=y;y+=j.storage}let z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new z((y-Y)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Y}}let E=y%T;if(E>0)y+=T-E;return S.__size=y,S.__cache={},this}function M(S,x){let y={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")y.boundary=4,y.storage=4;else if(S.isVector2)y.boundary=8,y.storage=8;else if(S.isVector3||S.isColor)y.boundary=16,y.storage=12;else if(S.isVector4)y.boundary=16,y.storage=16;else if(S.isMatrix3)y.boundary=16,y.storage=48;else if(S.isMatrix4)y.boundary=16,y.storage=64;else if(S.isTexture)Je("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))y.boundary=16,y.storage=S.byteLength;else Je("WebGLRenderer: Unsupported uniform value type.",S);if(x===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function _(S){let x=S.target;x.removeEventListener("dispose",_),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function lx(){if($n===null)$n=new Ol(ox,16,16,Gi,Vn),$n.name="DFG_LUT",$n.minFilter=pn,$n.magFilter=pn,$n.wrapS=Ts,$n.wrapT=Ts,$n.generateMipmaps=!1,$n.needsUpdate=!0;return $n}class dc{constructor(e={}){let{canvas:t=su(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Un}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let g=u,M=new Set([Xo,Vo,Wo]),_=new Set([Un,Si,ar,ki,Go,Ho]),f=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,T=null,E=[],p=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,L=null,H=null,B=null,U=null;this._outputColorSpace=Hi;let Y=0,z=0,k=null,J=-1,X=null,j=new Nt,Me=new Nt,be=null,te=new tt(0),oe=0,{width:Le,height:We}=t,qe=1,we=null,ft=null,et=new Nt(0,0,Le,We),Fe=new Nt(0,0,Le,We),ut=!1,Q=new Ui,ce=new va,de=!1,Re=!1,De=new bt,Ue=new C,Ve=new Nt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ke(){return k===null?qe:1}let F=n;function Ht(w,O){return t.getContext(w,O)}let at,Pt,he,gt,Ze,Ke,Ot,A,b,G,re,se,fe,pe,Z,ee,me,Xe,P,K,ae,ue,Te;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${oa}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",He,!1),F===null){if(F=Ht("webgl2",w),F===null)if(Ht("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(w){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),je("WebGLRenderer: "+w.message),w}function xe(){if(at=new y0(F),at.init(),ae=new tx(F,at),Pt=new l0(F,at,e,ae),he=new Q_(F,at),Pt.reversedDepthBuffer&&d)he.buffers.depth.setReversed(!0);H=F.createFramebuffer(),B=F.createFramebuffer(),U=F.createFramebuffer(),gt=new S0(F),Ze=new k_,Ke=new ex(F,at,he,Ze,Pt,ae,gt),Ot=new x0(R),A=new Mp(F),ue=new a0(F,A),b=new v0(F,A,gt,ue),G=new w0(F,b,A,ue,gt),Xe=new b0(F,Pt,Ke),Z=new c0(Ze),re=new B_(R,Ot,at,Pt,ue,Z),se=new rx(R,Ze),fe=new G_,pe=new Y_(at),me=new r0(R,Ot,he,G,m,o),ee=new j_(R,G,Pt),Te=new ax(F,gt,Pt,he),P=new o0(F,at,gt),K=new M0(F,at,gt),gt.programs=re.programs,R.capabilities=Pt,R.extensions=at,R.properties=Ze,R.renderLists=fe,R.shadowMap=ee,R.state=he,R.info=gt}if(g!==Un)v=new E0(g,t.width,t.height,a,i,s);let Ne=new ad(R,F);this.xr=Ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=at.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=at.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return qe},this.setPixelRatio=function(w){if(w===void 0||w===qe)return;qe=w,this.setSize(Le,We,!1)},this.getSize=function(w){return w.set(Le,We)},this.setSize=function(w,O,q=!0){if(Ne.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Le=w,We=O,t.width=Math.floor(w*qe),t.height=Math.floor(O*qe),q===!0)t.style.width=w+"px",t.style.height=O+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Le*qe,We*qe).floor()},this.setDrawingBufferSize=function(w,O,q){if(Le=w,We=O,qe=q,t.width=Math.floor(w*q),t.height=Math.floor(O*q),v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,w,O)},this.setEffects=function(w){if(g===Un){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,O,q,W){if(w.isVector4)et.set(w.x,w.y,w.z,w.w);else et.set(w,O,q,W);he.viewport(j.copy(et).multiplyScalar(ke()).round())},this.getScissor=function(w){return w.copy(Fe)},this.setScissor=function(w,O,q,W){if(w.isVector4)Fe.set(w.x,w.y,w.z,w.w);else Fe.set(w,O,q,W);he.scissor(Me.copy(Fe).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(w){he.setScissorTest(ut=w)},this.setOpaqueSort=function(w){we=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,q=!0){let W=0;if(w){let V=!1;if(k!==null){let ye=k.texture.format;V=M.has(ye)}if(V){let ye=k.texture.type,ze=_.has(ye),ve=me.getClearColor(),Ie=me.getClearAlpha(),{r:$e,g:Qe,b:xt}=ve;if(ze)f[0]=$e,f[1]=Qe,f[2]=xt,f[3]=Ie,F.clearBufferuiv(F.COLOR,0,f);else S[0]=$e,S[1]=Qe,S[2]=xt,S[3]=Ie,F.clearBufferiv(F.COLOR,0,S)}else W|=F.COLOR_BUFFER_BIT}if(O)W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),v!==null)v.dispose();me.dispose(),fe.dispose(),pe.dispose(),Ke.dispose(),Ze.dispose(),Ot.dispose(),G.dispose(),b.dispose(),ue.dispose(),Te.dispose(),re.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",_e),Ne.removeEventListener("sessionend",ct),Oe.stop()};function ge(w){w.preventDefault(),Ll("WebGLRenderer: Context Lost."),D=!0}function rt(){Ll("WebGLRenderer: Context Restored."),D=!1;let w=gt.autoReset,O=ee.enabled,q=ee.autoUpdate,W=ee.needsUpdate,V=ee.type;xe(),gt.autoReset=w,ee.enabled=O,ee.autoUpdate=q,ee.needsUpdate=W,ee.type=V}function He(w){je("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ee(w){let O=w.target;O.removeEventListener("dispose",Ee),ot(O)}function ot(w){I(w),Ze.remove(w)}function I(w){let O=Ze.get(w).programs;if(O!==void 0){if(O.forEach(function(q){re.releaseProgram(q)}),w.isShaderMaterial||w.isNodeMaterial)re.releaseShaderCache(w)}}this.renderBufferDirect=function(w,O,q,W,V,ye){if(O===null)O=lt;let ze=V.isMesh&&V.matrixWorld.determinantAffine()<0,ve=Ar(w,O,q,W,V);he.setMaterial(W,ze);let Ie=q.index,$e=1;if(W.wireframe===!0){if(Ie=b.getWireframeAttribute(q),Ie===void 0)return;$e=2}let Qe=q.drawRange,xt=q.attributes.position,Ye=Qe.start*$e,mt=(Qe.start+Qe.count)*$e;if(ye!==null)Ye=Math.max(Ye,ye.start*$e),mt=Math.min(mt,(ye.start+ye.count)*$e);if(Ie!==null)Ye=Math.max(Ye,0),mt=Math.min(mt,Ie.count);else if(xt!==void 0&&xt!==null)Ye=Math.max(Ye,0),mt=Math.min(mt,xt.count);let Wt=mt-Ye;if(Wt<0||Wt===1/0)return;ue.setup(V,W,ve,q,Ie);let Lt,Et=P;if(Ie!==null)Lt=A.get(Ie),Et=K,Et.setIndex(Lt);if(V.isMesh)if(W.wireframe===!0)he.setLineWidth(W.wireframeLinewidth*ke()),Et.setMode(F.LINES);else Et.setMode(F.TRIANGLES);else if(V.isLine){let sn=W.linewidth;if(sn===void 0)sn=1;if(he.setLineWidth(sn*ke()),V.isLineSegments)Et.setMode(F.LINES);else if(V.isLineLoop)Et.setMode(F.LINE_LOOP);else Et.setMode(F.LINE_STRIP)}else if(V.isPoints)Et.setMode(F.POINTS);else if(V.isSprite)Et.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(!at.get("WEBGL_multi_draw")){let{_multiDrawStarts:sn,_multiDrawCounts:Ge,_multiDrawCount:cn}=V,wt=Ie?A.get(Ie).bytesPerElement:1,Ai=Ze.get(W).currentProgram.getUniforms();for(let rn=0;rn<cn;rn++)Ai.setValue(F,"_gl_DrawID",rn),Et.render(sn[rn]/wt,Ge[rn])}else Et.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Et.renderInstances(Ye,Wt,V.count);else if(q.isInstancedBufferGeometry){let sn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ge=Math.min(q.instanceCount,sn);Et.renderInstances(Ye,Wt,Ge)}else Et.render(Ye,Wt)};function N(w,O,q,W){if(L!==null&&w.isNodeMaterial)L.setObject(W,w);if(de===!0)Z.setState(w,q,!1);if(w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1)w.side=dn,w.needsUpdate=!0,nn(w,O,W),w.side=Ss,w.needsUpdate=!0,nn(w,O,W),w.side=fn;else nn(w,O,W)}this.compile=function(w,O,q=null){if(q===null)q=w;if(L!==null)L.renderStart(w,O,q);if(T=pe.get(q),T.init(O),p.push(T),q.traverseVisible(function(V){if(V.isLight&&V.layers.test(O.layers)){if(T.pushLight(V),V.castShadow)T.pushShadow(V)}}),w!==q)w.traverseVisible(function(V){if(V.isLight&&V.layers.test(O.layers)){if(T.pushLight(V),V.castShadow)T.pushShadow(V)}});if(T.setupLights(),L!==null)L.updateLights(T.state.lightsArray);if(Re=this.localClippingEnabled,de=Z.init(this.clippingPlanes,Re),de===!0)Z.setGlobalState(this.clippingPlanes,O);if(L!==null)ee.render(T.state.shadowsArray,q,O);let W=new Set;if(w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ye=V.material;if(ye)if(Array.isArray(ye))for(let ze=0;ze<ye.length;ze++){let ve=ye[ze];N(ve,q,O,V),W.add(ve)}else N(ye,q,O,V),W.add(ye)}),T=p.pop(),L!==null)L.renderEnd();return W},this.compileAsync=function(w,O,q=null){let W=this.compile(w,O,q);return new Promise((V)=>{function ye(){if(W.forEach(function(ze){let Ie=Ze.get(ze).currentProgram;if(Ie===void 0||Ie.isReady())W.delete(ze)}),W.size===0){V(w);return}setTimeout(ye,10)}if(at.get("KHR_parallel_shader_compile")!==null)ye();else setTimeout(ye,10)})};let ie=null;function ne(w){if(ie)ie(w)}function _e(){Oe.stop()}function ct(){Oe.start()}let Oe=new Wu;if(Oe.setAnimationLoop(ne),typeof self<"u")Oe.setContext(self);this.setAnimationLoop=function(w){ie=w,Ne.setAnimationLoop(w),w===null?Oe.stop():Oe.start()},Ne.addEventListener("sessionstart",_e),Ne.addEventListener("sessionend",ct),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(L!==null)L.renderStart(w,O);let q=Ne.enabled===!0&&Ne.isPresenting===!0,W=v!==null&&(k===null||q)&&v.begin(R,k);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Ne.enabled===!0&&Ne.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Ne.cameraAutoUpdate===!0)Ne.updateCamera(O);O=Ne.getCamera()}if(w.isScene===!0)w.onBeforeRender(R,w,O,k);if(T=pe.get(w,p.length),T.init(O),T.state.textureUnits=Ke.getTextureUnits(),p.push(T),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)ce.setFromArrayCamera(O);else Q.setFromProjectionMatrix(De,Pl,O.reversedDepth);if(Re=this.localClippingEnabled,de=Z.init(this.clippingPlanes,Re),y=fe.get(w,E.length),y.init(),E.push(y),this.info.render.frame++,Ne.enabled===!0&&Ne.isPresenting===!0){let ze=R.xr.getDepthSensingMesh();if(ze!==null)yt(ze,O,-1/0,R.sortObjects)}if(yt(w,O,0,R.sortObjects),y.finish(),L!==null)L.updateLights(T.state.lightsArray);if(R.sortObjects===!0)y.sort(we,ft);if(it=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,it)me.addToRenderList(y,w);if(this.info.autoReset===!0)this.info.reset();if(de===!0)Z.beginShadows();let V=T.state.shadowsArray;if(ee.render(V,w,O),de===!0)Z.endShadows();if((W&&v.hasRenderPass())===!1){let ze=y.opaque,ve=y.transmissive;if(T.setupLights(),O.isArrayCamera){let Ie=O.cameras;if(ve.length>0)for(let $e=0,Qe=Ie.length;$e<Qe;$e++){let xt=Ie[$e];Be(ze,ve,w,xt)}if(it)me.render(w);for(let $e=0,Qe=Ie.length;$e<Qe;$e++){let xt=Ie[$e];Se(y,w,xt,xt.viewport)}}else{if(ve.length>0)Be(ze,ve,w,O);if(it)me.render(w);Se(y,w,O)}}if(k!==null&&z===0)Ke.updateMultisampleRenderTarget(k),Ke.updateRenderTargetMipmap(k);if(W)v.end(R);if(w.isScene===!0)w.onAfterRender(R,w,O);if(ue.resetDefaultState(),J=-1,X=null,p.pop(),p.length>0){if(T=p[p.length-1],Ke.setTextureUnits(T.state.textureUnits),de===!0)Z.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(E.pop(),E.length>0)y=E[E.length-1];else y=null;if(L!==null)L.renderEnd()};function yt(w,O,q,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(O)}else if(w.isLight){if(T.pushLight(w),w.castShadow)T.pushShadow(w)}else if(w.isSprite){let ze=O.isArrayCamera?ce:Q;if(!w.frustumCulled||w.intersectsFrustum(ze)){if(W)Ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(De);let ve=G.update(w),Ie=w.material;if(Ie.visible)y.push(w,ve,Ie,q,Ve.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let ze=O.isArrayCamera?ce:Q;if(!w.frustumCulled||w.intersectsFrustum(ze)){let ve=G.update(w),Ie=w.material;if(W){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Ve.copy(w.boundingSphere.center)}else{if(ve.boundingSphere===null)ve.computeBoundingSphere();Ve.copy(ve.boundingSphere.center)}Ve.applyMatrix4(w.matrixWorld).applyMatrix4(De)}if(Array.isArray(Ie)){let $e=ve.groups;for(let Qe=0,xt=$e.length;Qe<xt;Qe++){let Ye=$e[Qe],mt=Ie[Ye.materialIndex];if(mt&&mt.visible)y.push(w,ve,mt,q,Ve.z,Ye,O)}}else if(Ie.visible)y.push(w,ve,Ie,q,Ve.z,null,O)}}}let ye=w.children;for(let ze=0,ve=ye.length;ze<ve;ze++)yt(ye[ze],O,q,W)}function Se(w,O,q,W){let{opaque:V,transmissive:ye,transparent:ze}=w;if(T.setupLightsView(q),de===!0)Z.setGlobalState(R.clippingPlanes,q);if(W)he.viewport(j.copy(W));if(V.length>0)Mt(V,O,q);if(ye.length>0)Mt(ye,O,q);if(ze.length>0)Mt(ze,O,q);he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Be(w,O,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let Ye=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Tn(1,1,{generateMipmaps:!0,type:Ye?Vn:Un,minFilter:Mi,samples:Math.max(4,Pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let ye=T.state.transmissionRenderTarget[W.id],ze=W.viewport||j;ye.setSize(ze.z*R.transmissionResolutionScale,ze.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),Ie=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();if(R.setRenderTarget(ye),R.getClearColor(te),oe=R.getClearAlpha(),oe<1)R.setClearColor(16777215,0.5);if(R.clear(),it)me.render(q);let Qe=R.toneMapping;R.toneMapping=Hn;let xt=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(T.setupLightsView(W),de===!0)Z.setGlobalState(R.clippingPlanes,W);if(Mt(w,q,W),Ke.updateMultisampleRenderTarget(ye),Ke.updateRenderTargetMipmap(ye),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let mt=0,Wt=O.length;mt<Wt;mt++){let Lt=O[mt],{object:Et,geometry:sn,material:Ge,group:cn}=Lt;if(Ge.side===fn&&Et.layers.test(W.layers)){let wt=Ge.side;Ge.side=dn,Ge.needsUpdate=!0,Bt(Et,q,W,sn,Ge,cn),Ge.side=wt,Ge.needsUpdate=!0,Ye=!0}}if(Ye===!0)Ke.updateMultisampleRenderTarget(ye),Ke.updateRenderTargetMipmap(ye)}if(R.setRenderTarget(ve,Ie,$e),R.setClearColor(te,oe),xt!==void 0)W.viewport=xt;R.toneMapping=Qe}function Mt(w,O,q){let W=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ye=w.length;V<ye;V++){let ze=w[V],{object:ve,geometry:Ie,group:$e}=ze,Qe=ze.material;if(Qe.allowOverride===!0&&W!==null)Qe=W;if(ve.layers.test(q.layers))Bt(ve,O,q,Ie,Qe,$e)}}function Bt(w,O,q,W,V,ye){if(L!==null&&V.isNodeMaterial)L.setObject(w,V);if(w.onBeforeRender(R,O,q,W,V,ye),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,O,q,W,w,ye),V.transparent===!0&&V.side===fn&&V.forceSinglePass===!1)V.side=dn,V.needsUpdate=!0,R.renderBufferDirect(q,O,W,V,w,ye),V.side=Ss,V.needsUpdate=!0,R.renderBufferDirect(q,O,W,V,w,ye),V.side=fn;else R.renderBufferDirect(q,O,W,V,w,ye);w.onAfterRender(R,O,q,W,V,ye)}function Xt(w){let O=0;for(let q of w)if(q.texture!==null)O++;return O}function nn(w,O,q){if(O.isScene!==!0)O=lt;let W=Ze.get(w),V=T.state.lights,ye=T.state.shadowsArray,ze=V.state.version,ve=re.getParameters(w,V.state,ye,O,q,T.state.lightProbeGridArray),Ie=re.getProgramCacheKey(ve),$e=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(W.envMap=Ot.get(w.envMap||W.environment,Qe),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,$e===void 0)w.addEventListener("dispose",Ee),$e=new Map,W.programs=$e,W.programVariants=new Map;let xt=$e.get(Ie);if(xt!==void 0){if(W.currentProgram===xt&&W.lightsStateVersion===ze)return Er(w,ve),xt}else{if(ve.uniforms=re.getUniforms(w),L!==null&&w.isNodeMaterial)L.build(w,q,ve);w.onBeforeCompile(ve,R),xt=re.acquireProgram(ve,Ie),$e.set(Ie,xt),W.uniforms=ve.uniforms}let Ye=W.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Ye.clippingPlanes=Z.uniform;if(Er(w,ve),W.needsLights=Kd(w),W.lightsStateVersion=ze,W.needsLights)Ye.ambientLightColor.value=V.state.ambient,Ye.sunLights.value=V.state.sun,Ye.sunLightShadows.value=V.state.sunShadow,Ye.directionalLights.value=V.state.directional,Ye.directionalLightShadows.value=V.state.directionalShadow,Ye.spotLights.value=V.state.spot,Ye.spotLightShadows.value=V.state.spotShadow,Ye.rectAreaLights.value=V.state.rectArea,Ye.ltc_1.value=V.state.rectAreaLTC1,Ye.ltc_2.value=V.state.rectAreaLTC2,Ye.pointLights.value=V.state.point,Ye.pointLightShadows.value=V.state.pointShadow,Ye.hemisphereLights.value=V.state.hemi,Ye.sunShadowMatrix.value=V.state.sunShadowMatrix,Ye.sunShadowCascade.value=V.state.sunShadowCascade,Ye.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ye.spotLightMatrix.value=V.state.spotLightMatrix,Ye.spotLightMap.value=V.state.spotLightMap,Ye.pointShadowMatrix.value=V.state.pointShadowMatrix;return W.numLightProbeGrids=Xt(T.state.lightProbeGridArray),W.currentProgram=xt,W.uniformsList=null,xt}function Tc(w,O,q,W,V){let ye=Ze.get(w),ze=ye.currentProgram.id+","+W+","+V,ve=ye.programVariants.get(ze);if(ve===void 0)ve=nn(w,O,q),ye.programVariants.set(ze,ve);else ye.currentProgram=ve,ye.uniformsList=null,ye.outputColorSpace=W,ye.toneMapping=V;return ve}function zs(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Mr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Er(w,O){let q=Ze.get(w);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Ar(w,O,q,W,V){if(O.isScene!==!0)O=lt;Ke.resetTextureUnits();let ye=O.fog,ze=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,ve=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:pt.workingColorSpace,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,$e=Ot.get(W.envMap||ze,Ie),Qe=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,xt=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ye=!!q.morphAttributes.position,mt=!!q.morphAttributes.normal,Wt=!!q.morphAttributes.color,Lt=Hn;if(W.toneMapped){if(k===null||k.isXRRenderTarget===!0)Lt=R.toneMapping}let Et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,sn=Et!==void 0?Et.length:0,Ge=Ze.get(W),cn=T.state.lights;if(de===!0){if(Re===!0||w!==X){let Dt=w===X&&W.id===J;Z.setState(W,w,Dt)}}let wt=!1,Ai=!1;if(W.version===Ge.__version){if(Ge.needsLights&&Ge.lightsStateVersion!==cn.state.version)wt=!0;else if(V.isBatchedMesh&&Ge.batching===!1)wt=!0;else if(!V.isBatchedMesh&&Ge.batching===!0)wt=!0;else if(V.isBatchedMesh&&Ge.batchingColor===!0&&V._colorsTexture===null)wt=!0;else if(V.isBatchedMesh&&Ge.batchingColor===!1&&V._colorsTexture!==null)wt=!0;else if(V.isInstancedMesh&&Ge.instancing===!1)wt=!0;else if(!V.isInstancedMesh&&Ge.instancing===!0)wt=!0;else if(V.isSkinnedMesh&&Ge.skinning===!1)wt=!0;else if(!V.isSkinnedMesh&&Ge.skinning===!0)wt=!0;else if(V.isInstancedMesh&&Ge.instancingColor===!0&&V.instanceColor===null)wt=!0;else if(V.isInstancedMesh&&Ge.instancingColor===!1&&V.instanceColor!==null)wt=!0;else if(V.isInstancedMesh&&Ge.instancingMorph===!0&&V.morphTexture===null)wt=!0;else if(V.isInstancedMesh&&Ge.instancingMorph===!1&&V.morphTexture!==null)wt=!0;else if(Ge.envMap!==$e)wt=!0;else if(W.fog===!0&&Ge.fog!==ye)wt=!0;else if(Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Z.numPlanes||Ge.numIntersection!==Z.numIntersection))wt=!0;else if(Ge.vertexAlphas!==Qe)wt=!0;else if(Ge.vertexTangents!==xt)wt=!0;else if(Ge.morphTargets!==Ye)wt=!0;else if(Ge.morphNormals!==mt)wt=!0;else if(Ge.morphColors!==Wt)wt=!0;else if(Ge.morphTargetsCount!==sn)wt=!0;else if(Ge.numLightProbeGrids!==Xt(T.state.lightProbeGridArray))wt=!0;else if(Ge.outputColorSpace!==ve||Ge.toneMapping!==Lt)Ai=!0}else wt=!0,Ge.__version=W.version;let rn=Ge.currentProgram;if(wt===!0||Ai===!0){if(rn=Ai===!0?Tc(W,O,V,ve,Lt):nn(W,O,V),L&&W.isNodeMaterial)L.onUpdateProgram(W,rn,Ge)}let Rr=!1,di=!1,Ri=!1,St=rn.getUniforms(),jt=Ge.uniforms;if(he.useProgram(rn.program))Rr=!0,di=!0,Ri=!0;if(W.id!==J)J=W.id,di=!0;if(Rr||X!==w){if(he.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();St.setValue(F,"projectionMatrix",w.projectionMatrix),St.setValue(F,"viewMatrix",w.matrixWorldInverse);let Yt=St.map.cameraPosition;if(Yt!==void 0)Yt.setValue(F,Ue.setFromMatrixPosition(w.matrixWorld));if(Pt.logarithmicDepthBuffer)St.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)St.setValue(F,"isOrthographic",w.isOrthographicCamera===!0);if(X!==w)X=w,di=!0,Ri=!0}if(Ge.needsLights){if(cn.state.sunShadowMap.length>0)St.setValue(F,"sunShadowMap",cn.state.sunShadowMap,Ke);if(cn.state.directionalShadowMap.length>0)St.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,Ke);if(cn.state.spotShadowMap.length>0)St.setValue(F,"spotShadowMap",cn.state.spotShadowMap,Ke);if(cn.state.pointShadowMap.length>0)St.setValue(F,"pointShadowMap",cn.state.pointShadowMap,Ke)}if(V.isSkinnedMesh){St.setOptional(F,V,"bindMatrix"),St.setOptional(F,V,"bindMatrixInverse");let Dt=V.skeleton;if(Dt){if(Dt.boneTexture===null)Dt.computeBoneTexture();St.setValue(F,"boneTexture",Dt.boneTexture,Ke)}}if(V.isBatchedMesh){if(St.setOptional(F,V,"batchingTexture"),St.setValue(F,"batchingTexture",V._matricesTexture,Ke),St.setOptional(F,V,"batchingIdTexture"),St.setValue(F,"batchingIdTexture",V._indirectTexture,Ke),St.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null)St.setValue(F,"batchingColorTexture",V._colorsTexture,Ke)}let Cn=q.morphAttributes;if(Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)Xe.update(V,q,rn);if(di||Ge.receiveShadow!==V.receiveShadow)Ge.receiveShadow=V.receiveShadow,St.setValue(F,"receiveShadow",V.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null)jt.envMapIntensity.value=O.environmentIntensity;if(jt.dfgLUT!==void 0)jt.dfgLUT.value=lx();if(di){if(St.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights)$d(jt,Ri);if(ye&&W.fog===!0)se.refreshFogUniforms(jt,ye);if(se.refreshMaterialUniforms(jt,W,qe,We,T.state.transmissionRenderTarget[w.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Dt=x,Yt=0;for(let Bn of T.state.lightProbeGridArray){if(Bn.texture===null)continue;Dt.textures[Yt]=Bn.texture,Dt.min[Yt]=Bn.boundingBox.min,Dt.max[Yt]=Bn.boundingBox.max,Dt.resolution[Yt]=Bn.resolution,Dt.intensity[Yt]=Bn.intensity,Yt++}for(let Bn in Dt)Dt[Bn].length=Yt;jt.probesSH.value=Dt.textures,jt.probesMin.value=Dt.min,jt.probesMax.value=Dt.max,jt.probesResolution.value=Dt.resolution,jt.probesIntensity.value=Dt.intensity}Mr.upload(F,zs(Ge),jt,Ke)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Mr.upload(F,zs(Ge),jt,Ke),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)St.setValue(F,"center",V.center);if(St.setValue(F,"modelViewMatrix",V.modelViewMatrix),St.setValue(F,"normalMatrix",V.normalMatrix),St.setValue(F,"modelMatrix",V.matrixWorld),W.uniformsGroups!==void 0){let Dt=W.uniformsGroups;for(let Yt=0,Bn=Dt.length;Yt<Bn;Yt++){let Ac=Dt[Yt];Te.update(Ac,rn),Te.bind(Ac,rn)}}return rn}function $d(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Kd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,O,q){let W=Ze.get(w);if(W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Ze.get(w.texture).__webglTexture=O,Ze.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let q=Ze.get(w);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,q=0){k=w,Y=O,z=q;let W=null,V=!1,ye=!1;if(w){let ve=Ze.get(w);if(ve.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(F.FRAMEBUFFER,ve.__webglFramebuffer),j.copy(w.viewport),Me.copy(w.scissor),be=w.scissorTest,he.viewport(j),he.scissor(Me),he.setScissorTest(be),J=-1;return}else if(ve.__webglFramebuffer===void 0)Ke.setupRenderTarget(w);else if(ve.__hasExternalTextures)Ke.rebindTextures(w,Ze.get(w.texture).__webglTexture,Ze.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qe=w.depthTexture;if(ve.__boundDepthTexture!==Qe){if(Qe!==null&&Ze.has(Qe)&&(w.width!==Qe.image.width||w.height!==Qe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(w)}}let Ie=w.texture;if(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)ye=!0;let $e=Ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray($e[O]))W=$e[O][q];else W=$e[O];V=!0}else if(w.samples>0&&Ke.useMultisampledRTT(w)===!1)W=Ze.get(w).__webglMultisampledFramebuffer;else if(Array.isArray($e))W=$e[q];else W=$e;j.copy(w.viewport),Me.copy(w.scissor),be=w.scissorTest}else j.copy(et).multiplyScalar(qe).round(),Me.copy(Fe).multiplyScalar(qe).round(),be=ut;if(q!==0)W=H;if(he.bindFramebuffer(F.FRAMEBUFFER,W))he.drawBuffers(w,W);if(he.viewport(j),he.scissor(Me),he.setScissorTest(be),V){let ve=Ze.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,q)}else if(ye){let ve=O;for(let Ie=0;Ie<w.textures.length;Ie++){let $e=Ze.get(w.textures[Ie]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ie,$e.__webglTexture,q,ve)}}else if(w!==null&&q!==0){let ve=Ze.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,q)}J=-1};function Ec(w){let O=Ze.get(w);if(O.__readFormat!==w.format||O.__readType!==w.type)O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Pt.textureFormatReadable(w.format),O.__typeReadable=Pt.textureTypeReadable(w.type);return O}if(this.readRenderTargetPixels=function(w,O,q,W,V,ye,ze,ve=0){if(!(w&&w.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0)Ie=Ie[ze];if(Array.isArray(Ie))Ie=Ie[0];if(Ie){let $e=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Ie);try{let Qe=w.textures[ve],{format:xt,type:Ye}=Qe;if(w.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ve);let mt=Ec(Qe);if(mt.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=w.width-W&&(q>=0&&q<=w.height-V))F.readPixels(O,q,W,V,ae.convert(xt),ae.convert(Ye),ye)}finally{he.bindFramebuffer(F.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(w,O,q,W,V,ye,ze,ve=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0)Ie=Ie[ze];if(Array.isArray(Ie))Ie=Ie[0];if(Ie)if(O>=0&&O<=w.width-W&&(q>=0&&q<=w.height-V)){let $e=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Ie);let Qe=w.textures[ve],{format:xt,type:Ye}=Qe;if(w.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ve);let mt=Ec(Qe);if(mt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Wt),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(O,q,W,V,ae.convert(xt),ae.convert(Ye),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(F.READ_FRAMEBUFFER,$e);let Lt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await au(F,Lt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Wt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Wt),F.deleteSync(Lt),ye}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,q=0){let W=Math.pow(2,-q),V=Math.floor(w.image.width*W),ye=Math.floor(w.image.height*W),ze=O!==null?O.x:0,ve=O!==null?O.y:0;Ke.setTexture2D(w,0),he.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,ze,ve,V,ye),he.unbindTexture()},this.copyTextureToTexture=function(w,O,q=null,W=null,V=0,ye=0){let ze,ve,Ie,$e,Qe,xt,Ye,mt,Wt,Lt=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(q!==null)ze=q.max.x-q.min.x,ve=q.max.y-q.min.y,Ie=q.isBox3?q.max.z-q.min.z:1,$e=q.min.x,Qe=q.min.y,xt=q.isBox3?q.min.z:0;else{let St=Math.pow(2,-V);if(ze=Math.floor(w.width*St),ve=Math.floor(w.height*St),w.isDataArrayTexture)Ie=Lt.depth;else if(w.isData3DTexture)Ie=Math.floor(Lt.depth*St);else Ie=1;$e=0,Qe=0,xt=0}if(W!==null)Ye=W.x,mt=W.y,Wt=W.z;else Ye=0,mt=0,Wt=0;let Et=ae.convert(O.format),sn=ae.convert(O.type),Ge;if(O.isData3DTexture)Ke.setTexture3D(O,0),Ge=F.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)Ke.setTexture2DArray(O,0),Ge=F.TEXTURE_2D_ARRAY;else Ke.setTexture2D(O,0),Ge=F.TEXTURE_2D;he.activeTexture(F.TEXTURE0),he.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),he.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),he.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let cn=he.getParameter(F.UNPACK_ROW_LENGTH),wt=he.getParameter(F.UNPACK_IMAGE_HEIGHT),Ai=he.getParameter(F.UNPACK_SKIP_PIXELS),rn=he.getParameter(F.UNPACK_SKIP_ROWS),Rr=he.getParameter(F.UNPACK_SKIP_IMAGES);he.pixelStorei(F.UNPACK_ROW_LENGTH,Lt.width),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Lt.height),he.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),he.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),he.pixelStorei(F.UNPACK_SKIP_IMAGES,xt);let di=w.isDataArrayTexture||w.isData3DTexture,Ri=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let St=Ze.get(w),jt=Ze.get(O),Cn=Ze.get(St.__renderTarget),Dt=Ze.get(jt.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Yt=0;Yt<Ie;Yt++){if(di)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.get(w).__webglTexture,V,xt+Yt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.get(O).__webglTexture,ye,Wt+Yt);F.blitFramebuffer($e,Qe,$e+ze,Qe+ve,Ye,mt,Ye+ze,mt+ve,F.DEPTH_BUFFER_BIT,F.NEAREST)}he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ze.has(w)){let St=Ze.get(w),jt=Ze.get(O);he.bindFramebuffer(F.READ_FRAMEBUFFER,B),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let Cn=0;Cn<Ie;Cn++){if(di)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.__webglTexture,V,xt+Cn);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,St.__webglTexture,V);if(Ri)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.__webglTexture,ye,Wt+Cn);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,jt.__webglTexture,ye);if(V!==0)F.blitFramebuffer($e,Qe,$e+ze,Qe+ve,Ye,mt,Ye+ze,mt+ve,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Ri)F.copyTexSubImage3D(Ge,ye,Ye,mt,Wt+Cn,$e,Qe,ze,ve);else F.copyTexSubImage2D(Ge,ye,Ye,mt,$e,Qe,ze,ve)}he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Ri)if(w.isDataTexture||w.isData3DTexture)F.texSubImage3D(Ge,ye,Ye,mt,Wt,ze,ve,Ie,Et,sn,Lt.data);else if(O.isCompressedArrayTexture)F.compressedTexSubImage3D(Ge,ye,Ye,mt,Wt,Lt.width,Lt.height,Ie,Et,Lt.data);else F.texSubImage3D(Ge,ye,Ye,mt,Wt,ze,ve,Ie,Et,sn,Lt);else if(w.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,ye,Ye,mt,ze,ve,Et,sn,Lt.data);else if(w.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,ye,Ye,mt,Lt.width,Lt.height,Et,Lt.data);else F.texSubImage2D(F.TEXTURE_2D,ye,Ye,mt,ze,ve,Et,sn,Lt);if(he.pixelStorei(F.UNPACK_ROW_LENGTH,cn),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Ai),he.pixelStorei(F.UNPACK_SKIP_ROWS,rn),he.pixelStorei(F.UNPACK_SKIP_IMAGES,Rr),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)F.generateMipmap(Ge);he.unbindTexture()},this.initRenderTarget=function(w){if(Ze.get(w).__webglFramebuffer===void 0)Ke.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Ke.setTextureCube(w,0);else if(w.isData3DTexture)Ke.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Ke.setTexture2DArray(w,0);else Ke.setTexture2D(w,0);he.unbindTexture()},this.resetState=function(){Y=0,z=0,k=null,he.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}var cd={type:"change"},pc={type:"start"},ud={type:"end"},qa=new qi,hd=new wn,cx=Math.cos(70*Vi.DEG2RAD),Jt=new C,xn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fc=0.000001;class mc extends Ns{constructor(e,t=null){super(e,t);if(this.state=Tt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xi.ROTATE,MIDDLE:xi.DOLLY,RIGHT:xi.PAN},this.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Ut,this._lastTargetPosition=new C,this._quat=new Ut().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xr,this._sphericalDelta=new xr,this._scale=1,this._panOffset=new C,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new C,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ux.bind(this),this._onPointerDown=hx.bind(this),this._onPointerUp=dx.bind(this),this._onContextMenu=yx.bind(this),this._onMouseWheel=mx.bind(this),this._onKeyDown=gx.bind(this),this._onTouchStart=_x.bind(this),this._onTouchMove=xx.bind(this),this._onMouseDown=fx.bind(this),this._onMouseMove=px.bind(this),this._interceptControlDown=vx.bind(this),this._interceptControlUp=Mx.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(cd),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===Tt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=xn;else if(n>Math.PI)n-=xn;if(i<-Math.PI)i+=xn;else if(i>Math.PI)i-=xn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=Jt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(qa.origin.copy(this.object.position),qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qa.direction))<cx)this.object.lookAt(this.target);else hd.setFromNormalAndCoplanarPoint(this.object.up,this.target),qa.intersectPlane(hd,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>fc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fc||this._lastTargetPosition.distanceToSquared(this.target)>fc)return this.dispatchEvent(cd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return xn/60*this.autoRotateSpeed*e;else return xn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){if(this.screenSpacePanning===!0)Jt.setFromMatrixColumn(t,1);else Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt);Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Jt.copy(i).sub(this.target);let s=Jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new le,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function hx(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function ux(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function dx(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ud),this.state=Tt.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function fx(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Tt.DOLLY;break;case xi.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Tt.ROTATE}break;case xi.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Tt.PAN}break;default:this.state=Tt.NONE}if(this.state!==Tt.NONE)this.dispatchEvent(pc)}function px(e){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function mx(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE)return;e.preventDefault(),this.dispatchEvent(pc),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(ud)}function gx(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function _x(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case yi.ROTATE:if(this.enableRotate===!1){this.state=Tt.NONE;break}this._handleTouchStartRotate(e),this.state=Tt.TOUCH_ROTATE;break;case yi.PAN:if(this.enablePan===!1){this.state=Tt.NONE;break}this._handleTouchStartPan(e),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case yi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Tt.TOUCH_DOLLY_PAN;break;case yi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}if(this.state!==Tt.NONE)this.dispatchEvent(pc)}function xx(e){switch(this._trackPointer(e),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Tt.NONE}}function yx(e){if(this.enabled===!1)return;e.preventDefault()}function vx(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Mx(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var es=new Ds,Vt=new C,Ei=new C,kt=new Ut,dd={X:new C(1,0,0),Y:new C(0,1,0),Z:new C(0,0,1)},gc={type:"change"},fd={type:"mouseDown",mode:null},pd={type:"mouseUp",mode:null},md={type:"objectChange"};class xc extends Ns{constructor(e,t=null){super(void 0,t);let n=new xd(this);this._root=n;let i=new yd;this._gizmo=i,n.add(i);let s=new vd;this._plane=s,n.add(s);let r=this;function a(S,x){let y=x;Object.defineProperty(r,S,{get:function(){return y!==void 0?y:x},set:function(T){if(y!==T)y=T,s[S]=T,i[S]=T,r.dispatchEvent({type:S+"-changed",value:T}),r.dispatchEvent(gc)}}),r[S]=x,s[S]=x,i[S]=x}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let o=new C,l=new C,c=new Ut,h=new Ut,d=new C,u=new Ut,m=new C,g=new C,M=new C,_=0,f=new C;if(a("worldPosition",o),a("worldPositionStart",l),a("worldQuaternion",c),a("worldQuaternionStart",h),a("cameraPosition",d),a("cameraQuaternion",u),a("pointStart",m),a("pointEnd",g),a("rotationAxis",M),a("rotationAngle",_),a("eye",f),this._offset=new C,this._startNorm=new C,this._endNorm=new C,this._cameraScale=new C,this._parentPosition=new C,this._parentQuaternion=new Ut,this._parentQuaternionInv=new Ut,this._parentScale=new C,this._worldScaleStart=new C,this._worldQuaternionInv=new Ut,this._worldScale=new C,this._positionStart=new C,this._quaternionStart=new Ut,this._scaleStart=new C,this._getPointer=Sx.bind(this),this._onPointerDown=wx.bind(this),this._onPointerHover=bx.bind(this),this._onPointerMove=Tx.bind(this),this._onPointerUp=Ex.bind(this),t!==null)this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;if(e!==null)es.setFromCamera(e,this.camera);let t=_c(this._gizmo.picker[this.mode],es);if(t)this.axis=t.object.name;else this.axis=null}pointerDown(e){if(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)return;if(this.axis!==null){if(e!==null)es.setFromCamera(e,this.camera);this._plane.updateMatrixWorld();let t=_c(this._plane,es,!0);if(t)this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart);this.dragging=!0,fd.mode=this.mode,this.dispatchEvent(fd)}}pointerMove(e){let t=this.axis,n=this.mode,i=this.object,s=this.space;if(n==="scale")s="local";else if(t==="E"||t==="XYZE"||t==="XYZ")s="world";if(i===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;if(e!==null)es.setFromCamera(e,this.camera);let r=_c(this._plane,es,!0);if(!r)return;if(this.pointEnd.copy(r.point).sub(this.worldPositionStart),n==="translate"){if(this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ")this._offset.applyQuaternion(this._worldQuaternionInv);if(t.indexOf("X")===-1)this._offset.x=0;if(t.indexOf("Y")===-1)this._offset.y=0;if(t.indexOf("Z")===-1)this._offset.z=0;if(s==="local"&&t!=="XYZ")this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale);else this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale);if(i.position.copy(this._offset).add(this._positionStart),this.translationSnap){if(s==="local"){if(i.position.applyQuaternion(kt.copy(this._quaternionStart).invert()),t.search("X")!==-1)i.position.x=Math.round(i.position.x/this.translationSnap)*this.translationSnap;if(t.search("Y")!==-1)i.position.y=Math.round(i.position.y/this.translationSnap)*this.translationSnap;if(t.search("Z")!==-1)i.position.z=Math.round(i.position.z/this.translationSnap)*this.translationSnap;i.position.applyQuaternion(this._quaternionStart)}if(s==="world"){if(i.getWorldPosition(Vt),t.search("X")!==-1)Vt.x=Math.round(Vt.x/this.translationSnap)*this.translationSnap;if(t.search("Y")!==-1)Vt.y=Math.round(Vt.y/this.translationSnap)*this.translationSnap;if(t.search("Z")!==-1)Vt.z=Math.round(Vt.z/this.translationSnap)*this.translationSnap;i.position.copy(i.parent.worldToLocal(Vt))}}i.position.x=Math.max(this.minX,Math.min(this.maxX,i.position.x)),i.position.y=Math.max(this.minY,Math.min(this.maxY,i.position.y)),i.position.z=Math.max(this.minZ,Math.min(this.maxZ,i.position.z))}else if(n==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();if(this.pointEnd.dot(this.pointStart)<0)a*=-1;Ei.set(a,a,a)}else{if(Vt.copy(this.pointStart),Ei.copy(this.pointEnd),Vt.applyQuaternion(this._worldQuaternionInv),Ei.applyQuaternion(this._worldQuaternionInv),Ei.divide(Vt),t.search("X")===-1)Ei.x=1;if(t.search("Y")===-1)Ei.y=1;if(t.search("Z")===-1)Ei.z=1}if(i.scale.copy(this._scaleStart).multiply(Ei),this.scaleSnap){if(t.search("X")!==-1)i.scale.x=Math.round(i.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap;if(t.search("Y")!==-1)i.scale.y=Math.round(i.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap;if(t.search("Z")!==-1)i.scale.z=Math.round(i.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap}}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(Vt.setFromMatrixPosition(this.camera.matrixWorld)),o=!1;if(t==="XYZE")this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(Vt.copy(this.rotationAxis).cross(this.eye))*a;else if(t==="X"||t==="Y"||t==="Z"){if(this.rotationAxis.copy(dd[t]),Vt.copy(dd[t]),s==="local")Vt.applyQuaternion(this.worldQuaternion);if(Vt.cross(this.eye),Vt.length()===0)o=!0;else this.rotationAngle=this._offset.dot(Vt.normalize())*a}if(t==="E"||o)this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1;if(this.rotationSnap)this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap;if(s==="local"&&t!=="E"&&t!=="XYZE")i.quaternion.copy(this._quaternionStart),i.quaternion.multiply(kt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize();else this.rotationAxis.applyQuaternion(this._parentQuaternionInv),i.quaternion.copy(kt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),i.quaternion.multiply(this._quaternionStart).normalize()}this.dispatchEvent(gc),this.dispatchEvent(md)}pointerUp(e){if(e!==null&&e.button!==0)return;if(this.dragging&&this.axis!==null)pd.mode=this.mode,this.dispatchEvent(pd);this.dragging=!1,this.axis=null}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){if(!this.enabled)return;if(this.dragging)this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(gc),this.dispatchEvent(md),this.pointStart.copy(this.pointEnd)}getRaycaster(){return es}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,n,i){let s=this._gizmo.materialLib;if(s.xAxis.color.set(e),s.yAxis.color.set(t),s.zAxis.color.set(n),s.active.color.set(i),s.xAxisTransparent.color.set(e),s.yAxisTransparent.color.set(t),s.zAxisTransparent.color.set(n),s.activeTransparent.color.set(i),s.xAxis._color)s.xAxis._color.set(e);if(s.yAxis._color)s.yAxis._color.set(t);if(s.zAxis._color)s.zAxis._color.set(n);if(s.active._color)s.active._color.set(i);if(s.xAxisTransparent._color)s.xAxisTransparent._color.set(e);if(s.yAxisTransparent._color)s.yAxisTransparent._color.set(t);if(s.zAxisTransparent._color)s.zAxisTransparent._color.set(n);if(s.activeTransparent._color)s.activeTransparent._color.set(i)}}function Sx(e){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:e.button};else{let t=this.domElement.getBoundingClientRect(),n=this.viewport,i,s,r,a;if(n!==null)i=n.x,s=t.height-n.y-n.w,r=n.z,a=n.w;else i=0,s=0,r=t.width,a=t.height;return{x:(e.clientX-t.left-i)/r*2-1,y:-(e.clientY-t.top-s)/a*2+1,button:e.button}}}function bx(e){if(!this.enabled)return;switch(e.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(e));break}}function wx(e){if(!this.enabled)return;if(!document.pointerLockElement)this.domElement.setPointerCapture(e.pointerId);this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(e)),this.pointerDown(this._getPointer(e))}function Tx(e){if(!this.enabled)return;this.pointerMove(this._getPointer(e))}function Ex(e){if(!this.enabled)return;this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(e))}function _c(e,t,n){let i=t.intersectObject(e,!0);for(let s=0;s<i.length;s++)if(i[s].object.visible||n)return i[s];return!1}var Ya=new Nn,Ct=new C(0,1,0),gd=new C(0,0,0),_d=new bt,Za=new Ut,Ka=new Ut,Jn=new C,Ja=new bt,wr=new C(1,0,0),ts=new C(0,1,0),Tr=new C(0,0,1),$a=new C,Sr=new C,br=new C;class xd extends Zt{constructor(e){super();this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;if(t.object!==void 0){if(t.object.updateMatrixWorld(),t.object.parent===null)console.error("TransformControls: The attached 3D object must be a part of the scene graph.");else t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale);t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()}if(t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera)t.camera.getWorldDirection(t.eye).negate();else t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize();if(this.parent)Ja.copy(this.parent.matrixWorld).invert(),Ja.decompose(this.position,this.quaternion,this.scale);super.updateMatrixWorld(e)}dispose(){super.dispose(),this.traverse(function(e){if(e.geometry)e.geometry.dispose();if(e.material)e.material.dispose()})}}class yd extends Zt{constructor(){super();this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new Rs({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new Yi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=e.clone();n.opacity=0.15;let i=t.clone();i.opacity=0.5;let s=e.clone();s.color.setHex(16711680);let r=e.clone();r.color.setHex(65280);let a=e.clone();a.color.setHex(255);let o=e.clone();o.color.setHex(16711680),o.opacity=0.5;let l=e.clone();l.color.setHex(65280),l.opacity=0.5;let c=e.clone();c.color.setHex(255),c.opacity=0.5;let h=e.clone();h.opacity=0.25;let d=e.clone();d.color.setHex(16776960),d.opacity=0.25;let u=e.clone();u.color.setHex(16776960);let m=e.clone();m.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:r,zAxis:a,active:u,xAxisTransparent:o,yAxisTransparent:l,zAxisTransparent:c,activeTransparent:d};let g=new Ft(0,0.04,0.1,12);g.translate(0,0.05,0);let M=new Rt(0.08,0.08,0.08);M.translate(0,0.04,0);let _=new Gt;_.setAttribute("position",new st([0,0,0,1,0,0],3));let f=new Ft(0.0075,0.0075,0.5,3);f.translate(0,0.25,0);function S(U,Y){let z=new _n(U,0.0075,3,64,Y*Math.PI*2);return z.rotateY(Math.PI/2),z.rotateX(Math.PI/2),z}function x(){let U=new Gt;return U.setAttribute("position",new st([0,0,0,1,1,1],3)),U}let y={X:[[new Pe(g,s),[0.5,0,0],[0,0,-Math.PI/2]],[new Pe(g,s),[-0.5,0,0],[0,0,Math.PI/2]],[new Pe(f,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new Pe(g,r),[0,0.5,0]],[new Pe(g,r),[0,-0.5,0],[Math.PI,0,0]],[new Pe(f,r)]],Z:[[new Pe(g,a),[0,0,0.5],[Math.PI/2,0,0]],[new Pe(g,a),[0,0,-0.5],[-Math.PI/2,0,0]],[new Pe(f,a),null,[Math.PI/2,0,0]]],XYZ:[[new Pe(new Yn(0.1,0),h),[0,0,0]]],XY:[[new Pe(new Rt(0.15,0.15,0.01),c),[0.15,0.15,0]]],YZ:[[new Pe(new Rt(0.15,0.15,0.01),o),[0,0.15,0.15],[0,Math.PI/2,0]]],XZ:[[new Pe(new Rt(0.15,0.15,0.01),l),[0.15,0,0.15],[-Math.PI/2,0,0]]]},T={X:[[new Pe(new Ft(0.2,0,0.6,4),n),[0.3,0,0],[0,0,-Math.PI/2]],[new Pe(new Ft(0.2,0,0.6,4),n),[-0.3,0,0],[0,0,Math.PI/2]]],Y:[[new Pe(new Ft(0.2,0,0.6,4),n),[0,0.3,0]],[new Pe(new Ft(0.2,0,0.6,4),n),[0,-0.3,0],[0,0,Math.PI]]],Z:[[new Pe(new Ft(0.2,0,0.6,4),n),[0,0,0.3],[Math.PI/2,0,0]],[new Pe(new Ft(0.2,0,0.6,4),n),[0,0,-0.3],[-Math.PI/2,0,0]]],XYZ:[[new Pe(new Yn(0.2,0),n)]],XY:[[new Pe(new Rt(0.2,0.2,0.01),n),[0.15,0.15,0]]],YZ:[[new Pe(new Rt(0.2,0.2,0.01),n),[0,0.15,0.15],[0,Math.PI/2,0]]],XZ:[[new Pe(new Rt(0.2,0.2,0.01),n),[0.15,0,0.15],[-Math.PI/2,0,0]]]},E={START:[[new Pe(new Yn(0.01,2),i),null,null,null,"helper"]],END:[[new Pe(new Yn(0.01,2),i),null,null,null,"helper"]],DELTA:[[new En(x(),i),null,null,null,"helper"]],X:[[new En(_,i),[-1000,0,0],null,[1e6,1,1],"helper"]],Y:[[new En(_,i),[0,-1000,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new En(_,i),[0,0,-1000],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},p={XYZE:[[new Pe(S(0.5,1),m),null,[0,Math.PI/2,0]]],X:[[new Pe(S(0.5,0.5),s)]],Y:[[new Pe(S(0.5,0.5),r),null,[0,0,-Math.PI/2]]],Z:[[new Pe(S(0.5,0.5),a),null,[0,Math.PI/2,0]]],E:[[new Pe(S(0.75,1),d),null,[0,Math.PI/2,0]]]},v={AXIS:[[new En(_,i),[-1000,0,0],null,[1e6,1,1],"helper"]]},R={XYZE:[[new Pe(new Zn(0.25,10,8),n)]],X:[[new Pe(new _n(0.5,0.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new Pe(new _n(0.5,0.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new Pe(new _n(0.5,0.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new Pe(new _n(0.75,0.1,2,24),n)]]},D={X:[[new Pe(M,s),[0.5,0,0],[0,0,-Math.PI/2]],[new Pe(f,s),[0,0,0],[0,0,-Math.PI/2]],[new Pe(M,s),[-0.5,0,0],[0,0,Math.PI/2]]],Y:[[new Pe(M,r),[0,0.5,0]],[new Pe(f,r)],[new Pe(M,r),[0,-0.5,0],[0,0,Math.PI]]],Z:[[new Pe(M,a),[0,0,0.5],[Math.PI/2,0,0]],[new Pe(f,a),[0,0,0],[Math.PI/2,0,0]],[new Pe(M,a),[0,0,-0.5],[-Math.PI/2,0,0]]],XY:[[new Pe(new Rt(0.15,0.15,0.01),c),[0.15,0.15,0]]],YZ:[[new Pe(new Rt(0.15,0.15,0.01),o),[0,0.15,0.15],[0,Math.PI/2,0]]],XZ:[[new Pe(new Rt(0.15,0.15,0.01),l),[0.15,0,0.15],[-Math.PI/2,0,0]]],XYZ:[[new Pe(new Rt(0.1,0.1,0.1),h)]]},L={X:[[new Pe(new Ft(0.2,0,0.6,4),n),[0.3,0,0],[0,0,-Math.PI/2]],[new Pe(new Ft(0.2,0,0.6,4),n),[-0.3,0,0],[0,0,Math.PI/2]]],Y:[[new Pe(new Ft(0.2,0,0.6,4),n),[0,0.3,0]],[new Pe(new Ft(0.2,0,0.6,4),n),[0,-0.3,0],[0,0,Math.PI]]],Z:[[new Pe(new Ft(0.2,0,0.6,4),n),[0,0,0.3],[Math.PI/2,0,0]],[new Pe(new Ft(0.2,0,0.6,4),n),[0,0,-0.3],[-Math.PI/2,0,0]]],XY:[[new Pe(new Rt(0.2,0.2,0.01),n),[0.15,0.15,0]]],YZ:[[new Pe(new Rt(0.2,0.2,0.01),n),[0,0.15,0.15],[0,Math.PI/2,0]]],XZ:[[new Pe(new Rt(0.2,0.2,0.01),n),[0.15,0,0.15],[-Math.PI/2,0,0]]],XYZ:[[new Pe(new Rt(0.2,0.2,0.2),n),[0,0,0]]]},H={X:[[new En(_,i),[-1000,0,0],null,[1e6,1,1],"helper"]],Y:[[new En(_,i),[0,-1000,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new En(_,i),[0,0,-1000],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function B(U){let Y=new Zt;for(let z in U)for(let k=U[z].length;k--;){let J=U[z][k][0].clone(),X=U[z][k][1],j=U[z][k][2],Me=U[z][k][3],be=U[z][k][4];if(J.name=z,J.tag=be,X)J.position.set(X[0],X[1],X[2]);if(j)J.rotation.set(j[0],j[1],j[2]);if(Me)J.scale.set(Me[0],Me[1],Me[2]);J.updateMatrix();let te=J.geometry.clone();te.applyMatrix4(J.matrix),J.geometry=te,J.renderOrder=1/0,J.position.set(0,0,0),J.rotation.set(0,0,0),J.scale.set(1,1,1),Y.add(J)}return Y}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=B(y)),this.add(this.gizmo.rotate=B(p)),this.add(this.gizmo.scale=B(D)),this.add(this.picker.translate=B(T)),this.add(this.picker.rotate=B(R)),this.add(this.picker.scale=B(L)),this.add(this.helper.translate=B(E)),this.add(this.helper.rotate=B(v)),this.add(this.helper.scale=B(H)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Ka;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let i=[];i=i.concat(this.picker[this.mode].children),i=i.concat(this.gizmo[this.mode].children),i=i.concat(this.helper[this.mode].children);for(let s=0;s<i.length;s++){let r=i[s];r.visible=!0,r.rotation.set(0,0,0),r.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera)a=(this.camera.top-this.camera.bottom)/this.camera.zoom;else a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7);if(r.scale.set(1,1,1).multiplyScalar(a*this.size/4),r.tag==="helper"){if(r.visible=!1,r.name==="AXIS"){if(r.visible=!!this.axis,this.axis==="X"){if(kt.setFromEuler(Ya.set(0,0,0)),r.quaternion.copy(n).multiply(kt),Math.abs(Ct.copy(wr).applyQuaternion(n).dot(this.eye))>0.9)r.visible=!1}if(this.axis==="Y"){if(kt.setFromEuler(Ya.set(0,0,Math.PI/2)),r.quaternion.copy(n).multiply(kt),Math.abs(Ct.copy(ts).applyQuaternion(n).dot(this.eye))>0.9)r.visible=!1}if(this.axis==="Z"){if(kt.setFromEuler(Ya.set(0,Math.PI/2,0)),r.quaternion.copy(n).multiply(kt),Math.abs(Ct.copy(Tr).applyQuaternion(n).dot(this.eye))>0.9)r.visible=!1}if(this.axis==="XYZE")kt.setFromEuler(Ya.set(0,Math.PI/2,0)),Ct.copy(this.rotationAxis),r.quaternion.setFromRotationMatrix(_d.lookAt(gd,Ct,ts)),r.quaternion.multiply(kt),r.visible=this.dragging;if(this.axis==="E")r.visible=!1}else if(r.name==="START")r.position.copy(this.worldPositionStart),r.visible=this.dragging;else if(r.name==="END")r.position.copy(this.worldPosition),r.visible=this.dragging;else if(r.name==="DELTA")r.position.copy(this.worldPositionStart),r.quaternion.copy(this.worldQuaternionStart),Vt.set(0.0000000001,0.0000000001,0.0000000001).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),Vt.applyQuaternion(this.worldQuaternionStart.clone().invert()),r.scale.copy(Vt),r.visible=this.dragging;else{if(r.quaternion.copy(n),this.dragging)r.position.copy(this.worldPositionStart);else r.position.copy(this.worldPosition);if(this.axis)r.visible=this.axis.search(r.name)!==-1}continue}if(r.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"){if(r.name==="X"){if(Math.abs(Ct.copy(wr).applyQuaternion(n).dot(this.eye))>0.99)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="Y"){if(Math.abs(Ct.copy(ts).applyQuaternion(n).dot(this.eye))>0.99)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="Z"){if(Math.abs(Ct.copy(Tr).applyQuaternion(n).dot(this.eye))>0.99)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="XY"){if(Math.abs(Ct.copy(Tr).applyQuaternion(n).dot(this.eye))<0.2)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="YZ"){if(Math.abs(Ct.copy(wr).applyQuaternion(n).dot(this.eye))<0.2)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="XZ"){if(Math.abs(Ct.copy(ts).applyQuaternion(n).dot(this.eye))<0.2)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}}else if(this.mode==="rotate"){if(Za.copy(n),Ct.copy(this.eye).applyQuaternion(kt.copy(n).invert()),r.name.search("E")!==-1)r.quaternion.setFromRotationMatrix(_d.lookAt(this.eye,gd,ts));if(r.name==="X")kt.setFromAxisAngle(wr,Math.atan2(-Ct.y,Ct.z)),kt.multiplyQuaternions(Za,kt),r.quaternion.copy(kt);if(r.name==="Y")kt.setFromAxisAngle(ts,Math.atan2(Ct.x,Ct.z)),kt.multiplyQuaternions(Za,kt),r.quaternion.copy(kt);if(r.name==="Z")kt.setFromAxisAngle(Tr,Math.atan2(Ct.y,Ct.x)),kt.multiplyQuaternions(Za,kt),r.quaternion.copy(kt)}if(r.visible=r.visible&&(r.name.indexOf("X")===-1||this.showX),r.visible=r.visible&&(r.name.indexOf("Y")===-1||this.showY),r.visible=r.visible&&(r.name.indexOf("Z")===-1||this.showZ),r.visible=r.visible&&(r.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),r.visible=r.visible&&(r.name.indexOf("XY")===-1||this.showXY),r.visible=r.visible&&(r.name.indexOf("YZ")===-1||this.showYZ),r.visible=r.visible&&(r.name.indexOf("XZ")===-1||this.showXZ),r.visible=r.visible&&(r.name!=="E"||this.showE),r.visible=r.visible&&(r.name!=="XYZE"||this.showXYZE),r.material._color=r.material._color||r.material.color.clone(),r.material._opacity=r.material._opacity||r.material.opacity,r.material.color.copy(r.material._color),r.material.opacity=r.material._opacity,this.enabled&&this.axis){if(r.name===this.axis)r.material.color.copy(this.materialLib.active.color),r.material.opacity=1;else if(this.axis.split("").some(function(o){return r.name===o}))r.material.color.copy(this.materialLib.active.color),r.material.opacity=1}}super.updateMatrixWorld(e)}}class vd extends Pe{constructor(){super(new ci(1e5,1e5,2,2),new Rs({visible:!1,wireframe:!0,side:fn,transparent:!0,opacity:0.1,toneMapped:!1}));this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;if(this.position.copy(this.worldPosition),this.mode==="scale")t="local";switch($a.copy(wr).applyQuaternion(t==="local"?this.worldQuaternion:Ka),Sr.copy(ts).applyQuaternion(t==="local"?this.worldQuaternion:Ka),br.copy(Tr).applyQuaternion(t==="local"?this.worldQuaternion:Ka),Ct.copy(Sr),this.mode){case"translate":case"scale":switch(this.axis){case"X":Ct.copy(this.eye).cross($a),Jn.copy($a).cross(Ct);break;case"Y":Ct.copy(this.eye).cross(Sr),Jn.copy(Sr).cross(Ct);break;case"Z":Ct.copy(this.eye).cross(br),Jn.copy(br).cross(Ct);break;case"XY":Jn.copy(br);break;case"YZ":Jn.copy($a);break;case"XZ":Ct.copy(br),Jn.copy(Sr);break;case"XYZ":case"E":Jn.set(0,0,0);break}break;case"rotate":default:Jn.set(0,0,0)}if(Jn.length()===0)this.quaternion.copy(this.cameraQuaternion);else Ja.lookAt(Vt.set(0,0,0),Jn,Ct),this.quaternion.setFromRotationMatrix(Ja);super.updateMatrixWorld(e)}}var Md={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class ns{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Ad(e)}),this.register(function(e){return new Rd(e)}),this.register(function(e){return new Ld(e)}),this.register(function(e){return new Dd(e)}),this.register(function(e){return new Nd(e)}),this.register(function(e){return new Ud(e)}),this.register(function(e){return new Cd(e)}),this.register(function(e){return new Id(e)}),this.register(function(e){return new Pd(e)}),this.register(function(e){return new Fd(e)}),this.register(function(e){return new Od(e)}),this.register(function(e){return new Bd(e)}),this.register(function(e){return new kd(e)}),this.register(function(e){return new zd(e)})}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,i){let s=new Ed,r=[];for(let a=0,o=this.pluginCallbacks.length;a<o;a++)r.push(this.pluginCallbacks[a](s));s.setPlugins(r),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,i).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,i,s,t)})}}var _t={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},yc="KHR_mesh_quantization",Sn={};Sn[hn]=_t.NEAREST;Sn[Es]=_t.NEAREST_MIPMAP_NEAREST;Sn[rr]=_t.NEAREST_MIPMAP_LINEAR;Sn[pn]=_t.LINEAR;Sn[ha]=_t.LINEAR_MIPMAP_NEAREST;Sn[Mi]=_t.LINEAR_MIPMAP_LINEAR;Sn[Ts]=_t.CLAMP_TO_EDGE;Sn[ws]=_t.REPEAT;Sn[ca]=_t.MIRRORED_REPEAT;var Sd={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Ax=new tt,bd=12,Rx=1179937895,Cx=2,wd=8,Ix=1313821514,Px=5130562;function ui(e,t){return e.length===t.length&&e.every(function(n,i){return n===t[i]})}function Lx(e){return new TextEncoder().encode(e).buffer}function Dx(e){return ui(e.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Nx(e,t,n){let i={min:Array(e.itemSize).fill(Number.POSITIVE_INFINITY),max:Array(e.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=t;s<t+n;s++)for(let r=0;r<e.itemSize;r++){let a;if(e.itemSize>4)a=e.array[s*e.itemSize+r];else{if(r===0)a=e.getX(s);else if(r===1)a=e.getY(s);else if(r===2)a=e.getZ(s);else if(r===3)a=e.getW(s);if(e.normalized===!0)a=Vi.normalize(a,e.array)}i.min[r]=Math.min(i.min[r],a),i.max[r]=Math.max(i.max[r],a)}return i}function Td(e){return Math.ceil(e/4)*4}function vc(e,t=0){let n=Td(e.byteLength);if(n!==e.byteLength){let i=new Uint8Array(n);if(i.set(new Uint8Array(e)),t!==0)for(let s=e.byteLength;s<n;s++)i[s]=t;return i.buffer}return e}function Mc(){if(typeof document>"u"&&typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);return document.createElement("canvas")}function Ux(e,t){if(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){let n;if(t==="image/jpeg")n=0.92;else if(t==="image/webp")n=0.8;return e.convertToBlob({type:t,quality:n})}else return new Promise((n)=>e.toBlob(n,t))}class Ed{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+oa}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){if(this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0)this.options.trs=!0;await this.processInputAsync(e),await Promise.all(this.pending);let i=this,{buffers:s,json:r}=i;n=i.options;let{extensionsUsed:a,extensionsRequired:o}=i,l=new Blob(s,{type:"application/octet-stream"}),c=Object.keys(a),h=Object.keys(o);if(c.length>0)r.extensionsUsed=c;if(h.length>0)r.extensionsRequired=h;if(r.buffers&&r.buffers.length>0)r.buffers[0].byteLength=l.size;if(n.copyright)r.asset.copyright=n.copyright;if(n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(l),d.onloadend=function(){let u=vc(d.result),m=new DataView(new ArrayBuffer(wd));m.setUint32(0,u.byteLength,!0),m.setUint32(4,Px,!0);let g=vc(Lx(JSON.stringify(r)),32),M=new DataView(new ArrayBuffer(wd));M.setUint32(0,g.byteLength,!0),M.setUint32(4,Ix,!0);let _=new ArrayBuffer(bd),f=new DataView(_);f.setUint32(0,Rx,!0),f.setUint32(4,Cx,!0);let S=bd+M.byteLength+g.byteLength+m.byteLength+u.byteLength;f.setUint32(8,S,!0);let x=new Blob([_,M,g,m,u],{type:"application/octet-stream"}),y=new FileReader;y.readAsArrayBuffer(x),y.onloadend=function(){t(y.result)}}}else if(r.buffers&&r.buffers.length>0){let d=new FileReader;d.readAsDataURL(l),d.onloadend=function(){let u=d.result;r.buffers[0].uri=u,t(r)}}else t(r)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,i=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&s.gltfExtensions){if(t.extensions===void 0)t.extensions={};for(let r in s.gltfExtensions)t.extensions[r]=s.gltfExtensions[r],i[r]=!0;delete s.gltfExtensions}if(Object.keys(s).length>0)t.extras=s}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new C;for(let i=0,s=e.count;i<s;i++)if(Math.abs(n.fromBufferAttribute(e,i).length()-1)>0.0005)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),i=new C;for(let s=0,r=n.count;s<r;s++){if(i.fromBufferAttribute(n,s),i.x===0&&i.y===0&&i.z===0)i.setX(1);else i.normalize();n.setXYZ(s,i.x,i.y,i.z)}return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,i={};if(t.offset.x!==0||t.offset.y!==0)i.offset=t.offset.toArray(),n=!0;if(t.rotation!==0)i.rotation=t.rotation,n=!0;if(t.repeat.x!==1||t.repeat.y!==1)i.scale=t.repeat.toArray(),n=!0;if(n)e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(u){if(u.colorSpace===Hi)return function(g){return g<0.04045?g*0.0773993808:Math.pow(g*0.9478672986+0.0521327014,2.4)};return function(g){return g}}if(e instanceof Zi)e=await this.decompressTextureAsync(e);if(t instanceof Zi)t=await this.decompressTextureAsync(t);let i=e?e.image:null,s=t?t.image:null,r=Math.max(i?i.width:0,s?s.width:0),a=Math.max(i?i.height:0,s?s.height:0),o=Mc();o.width=r,o.height=a;let l=o.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,r,a);let c=l.getImageData(0,0,r,a);if(i){l.drawImage(i,0,0,r,a);let u=n(e),m=l.getImageData(0,0,r,a).data;for(let g=2;g<m.length;g+=4)c.data[g]=u(m[g]/256)*256}if(s){l.drawImage(s,0,0,r,a);let u=n(t),m=l.getImageData(0,0,r,a).data;for(let g=1;g<m.length;g+=4)c.data[g]=u(m[g]/256)*256}l.putImageData(c,0,0);let d=(e||t).clone();if(d.source=new bi(o),d.colorSpace=oi,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel)console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match.");return console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async buildNormalMapTextureAsync(e,t,n){if(e instanceof Zi)e=await this.decompressTextureAsync(e);let i=e.image,s=Mc();s.width=i.width,s.height=i.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0,s.width,s.height);let a=r.getImageData(0,0,s.width,s.height),o=a.data;for(let c=0;c<o.length;c+=4){if(t)o[c+0]=255-o[c+0];if(n)o[c+1]=255-o[c+1]}r.putImageData(a,0,0);let l=e.clone();return l.source=new bi(s),l}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;if(!t.buffers)t.buffers=[{byteLength:0}];return n.push(e),0}processBufferView(e,t,n,i,s){let r=this.json;if(!r.bufferViews)r.bufferViews=[];let a;switch(t){case _t.BYTE:case _t.UNSIGNED_BYTE:a=1;break;case _t.SHORT:case _t.UNSIGNED_SHORT:a=2;break;default:a=4}let o=e.itemSize*a;if(s===_t.ARRAY_BUFFER)o=Math.ceil(o/4)*4;let l=Td(i*o),c=new DataView(new ArrayBuffer(l)),h=0;for(let m=n;m<n+i;m++){for(let g=0;g<e.itemSize;g++){let M;if(e.itemSize>4)M=e.array[m*e.itemSize+g];else{if(g===0)M=e.getX(m);else if(g===1)M=e.getY(m);else if(g===2)M=e.getZ(m);else if(g===3)M=e.getW(m);if(e.normalized===!0)M=Vi.normalize(M,e.array)}if(t===_t.FLOAT)c.setFloat32(h,M,!0);else if(t===_t.INT)c.setInt32(h,M,!0);else if(t===_t.UNSIGNED_INT)c.setUint32(h,M,!0);else if(t===_t.SHORT)c.setInt16(h,M,!0);else if(t===_t.UNSIGNED_SHORT)c.setUint16(h,M,!0);else if(t===_t.BYTE)c.setInt8(h,M);else if(t===_t.UNSIGNED_BYTE)c.setUint8(h,M);h+=a}if(h%o!==0)h+=o-h%o}let d={buffer:this.processBuffer(c.buffer),byteOffset:this.byteOffset,byteLength:l};if(s!==void 0)d.target=s;if(s===_t.ARRAY_BUFFER)d.byteStride=o;return this.byteOffset+=l,r.bufferViews.push(d),{id:r.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;if(!n.bufferViews)n.bufferViews=[];return new Promise(function(i){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let r=vc(s.result),a={buffer:t.processBuffer(r),byteOffset:t.byteOffset,byteLength:r.byteLength};t.byteOffset+=r.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,i){let s=this.json,r={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=_t.FLOAT;else if(e.array.constructor===Int32Array)a=_t.INT;else if(e.array.constructor===Uint32Array)a=_t.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=_t.SHORT;else if(e.array.constructor===Uint16Array)a=_t.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=_t.BYTE;else if(e.array.constructor===Uint8Array)a=_t.UNSIGNED_BYTE;else throw Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0)n=0;if(i===void 0||i===1/0)i=e.count;if(i===0)return null;let o=Nx(e,n,i),l;if(t!==void 0)l=e===t.index?_t.ELEMENT_ARRAY_BUFFER:_t.ARRAY_BUFFER;let c=this.processBufferView(e,a,n,i,l),h={bufferView:c.id,byteOffset:c.byteOffset,componentType:a,count:i,max:o.max,min:o.min,type:r[e.itemSize]};if(e.normalized===!0)h.normalized=!0;if(!s.accessors)s.accessors=[];return s.accessors.push(h)-1}processImage(e,t,n,i="image/png"){if(e!==null){let s=this,{cache:r,json:a,options:o,pending:l}=s;if(!r.images.has(e))r.images.set(e,{});let c=r.images.get(e),h=i+":flipY/"+n.toString();if(c[h]!==void 0)return c[h];if(!a.images)a.images=[];let d={mimeType:i},u=Mc();u.width=Math.min(e.width,o.maxTextureSize),u.height=Math.min(e.height,o.maxTextureSize);let m=u.getContext("2d",{willReadFrequently:!0});if(n===!0)m.translate(0,u.height),m.scale(1,-1);if(e.data!==void 0){if(t!==Fn)console.error("GLTFExporter: Only RGBAFormat is supported.",t);if(e.width>o.maxTextureSize||e.height>o.maxTextureSize)console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let M=new Uint8ClampedArray(e.height*e.width*4);for(let _=0;_<M.length;_+=4)M[_+0]=e.data[_+0],M[_+1]=e.data[_+1],M[_+2]=e.data[_+2],M[_+3]=e.data[_+3];m.putImageData(new ImageData(M,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,u.width,u.height);else throw Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");if(o.binary===!0)l.push(Ux(u,i).then((M)=>s.processBufferViewImage(M)).then((M)=>{d.bufferView=M}));else d.uri=lr.getDataURL(u,i);let g=a.images.push(d)-1;return c[h]=g,g}else throw Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;if(!t.samplers)t.samplers=[];let n={magFilter:Sn[e.magFilter],minFilter:Sn[e.minFilter],wrapS:Sn[e.wrapS],wrapT:Sn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,i=this.cache,s=this.json;if(i.textures.has(e))return i.textures.get(e);if(!s.textures)s.textures=[];if(e instanceof Zi)e=await this.decompressTextureAsync(e,n.maxTextureSize);let r=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,r),o={sampler:this.processSampler(e)};if(r==="image/webp")o.extensions=o.extensions||{},o.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0;else o.source=a;if(e.name)o.name=e.name;await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,o)});let l=s.textures.push(o)-1;return i.textures.set(e,l),l}async processMaterialAsync(e,t){let n=this.cache,i=this.json,s=t!==void 0&&t.hasAttribute("tangent"),r=e.normalMap?e.uuid+":"+s:e.uuid;if(n.materials.has(r))return n.materials.get(r);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;if(!i.materials)i.materials=[];let a={pbrMetallicRoughness:{}};if(e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0)console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let o=e.color.toArray().concat([e.opacity]);if(!ui(o,[1,1,1,1]))a.pbrMetallicRoughness.baseColorFactor=o;if(e.isMeshStandardMaterial)a.pbrMetallicRoughness.metallicFactor=e.metalness,a.pbrMetallicRoughness.roughnessFactor=e.roughness;else a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1;if(e.metalnessMap||e.roughnessMap){let c=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),h={index:await this.processTextureAsync(c),texCoord:c.channel};this.applyTextureTransform(h,c),a.pbrMetallicRoughness.metallicRoughnessTexture=h}if(e.map){let c={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(c,e.map),a.pbrMetallicRoughness.baseColorTexture=c}if(e.emissive){let c=e.emissive;if(Math.max(c.r,c.g,c.b)>0)a.emissiveFactor=e.emissive.toArray();if(e.emissiveMap){let d={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(d,e.emissiveMap),a.emissiveTexture=d}}if(e.normalMap){let c=e.normalScale,h=c.x<0,d=s?c.y<0:c.y>0,u=e.normalMap;if(h||d){if(n.normalMaps.has(e.normalMap)===!1)n.normalMaps.set(e.normalMap,{});let g=n.normalMaps.get(e.normalMap),M=`${h}:${d}`;if(g[M]===void 0)g[M]=await this.buildNormalMapTextureAsync(e.normalMap,h,d);u=g[M]}let m={index:await this.processTextureAsync(u),texCoord:e.normalMap.channel};if(Math.abs(c.x)!==1)m.scale=Math.abs(c.x);this.applyTextureTransform(m,e.normalMap),a.normalTexture=m}if(e.aoMap){let c={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};if(e.aoMapIntensity!==1)c.strength=e.aoMapIntensity;this.applyTextureTransform(c,e.aoMap),a.occlusionTexture=c}if(e.transparent)a.alphaMode="BLEND";else if(e.alphaTest>0)a.alphaMode="MASK",a.alphaCutoff=e.alphaTest;if(e.side===fn)a.doubleSided=!0;if(e.name!=="")a.name=e.name;this.serializeUserData(e,a),await this._invokeAllAsync(async function(c){c.writeMaterialAsync&&await c.writeMaterialAsync(e,a)});let l=i.materials.push(a)-1;return n.materials.set(r,l),l}async processMeshAsync(e){let t=this.cache,n=this.json,i=[e.geometry.uuid];if(Array.isArray(e.material))for(let x=0,y=e.material.length;x<y;x++)i.push(e.material[x].uuid);else i.push(e.material.uuid);let s=i.join(":");if(t.meshes.has(s))return t.meshes.get(s);let r=e.geometry,a;if(e.isLineSegments)a=_t.LINES;else if(e.isLineLoop)a=_t.LINE_LOOP;else if(e.isLine)a=_t.LINE_STRIP;else if(e.isPoints)a=_t.POINTS;else a=e.material.wireframe?_t.LINES:_t.TRIANGLES;let o={},l={},c=[],h=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},u=r.getAttribute("normal");if(u!==void 0&&!this.isNormalizedNormalAttribute(u))console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),r.setAttribute("normal",this.createNormalizedNormalAttribute(u));let m=null;for(let x in r.attributes){if(x.slice(0,5)==="morph")continue;let y=r.attributes[x];if(x=d[x]||x.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(x)&&!x.startsWith("_"))x="_"+x;if(t.attributes.has(this.getUID(y))){l[x]=t.attributes.get(this.getUID(y));continue}m=null;let E=y.array;if(x==="JOINTS_0"&&!(E instanceof Uint16Array)&&!(E instanceof Uint8Array))console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=ns.Utils.toTypedBufferAttribute(y,Uint16Array);else if((E instanceof Uint32Array||E instanceof Int32Array)&&!x.startsWith("_"))console.warn(`GLTFExporter: Attribute "${x}" converted to type FLOAT.`),m=ns.Utils.toTypedBufferAttribute(y,Float32Array);let p=this.processAccessor(m||y,r);if(p!==null){if(!x.startsWith("_"))this.detectMeshQuantization(x,y);l[x]=p,t.attributes.set(this.getUID(y),p)}}if(u!==void 0)r.setAttribute("normal",u);if(Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let x=[],y=[],T={};if(e.morphTargetDictionary!==void 0)for(let E in e.morphTargetDictionary)T[e.morphTargetDictionary[E]]=E;for(let E=0;E<e.morphTargetInfluences.length;++E){let p={},v=!1;for(let R in r.morphAttributes){if(R!=="position"&&R!=="normal"){if(!v)console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),v=!0;continue}let D=r.morphAttributes[R][E],L=R.toUpperCase(),H=r.attributes[R];if(t.attributes.has(this.getUID(D,!0))){p[L]=t.attributes.get(this.getUID(D,!0));continue}let B=D.clone();if(!r.morphTargetsRelative)for(let U=0,Y=D.count;U<Y;U++)for(let z=0;z<D.itemSize;z++){if(z===0)B.setX(U,D.getX(U)-H.getX(U));if(z===1)B.setY(U,D.getY(U)-H.getY(U));if(z===2)B.setZ(U,D.getZ(U)-H.getZ(U));if(z===3)B.setW(U,D.getW(U)-H.getW(U))}p[L]=this.processAccessor(B,r),t.attributes.set(this.getUID(H,!0),p[L])}if(h.push(p),x.push(e.morphTargetInfluences[E]),e.morphTargetDictionary!==void 0)y.push(T[E])}if(o.weights=x,y.length>0)o.extras={},o.extras.targetNames=y}let g=Array.isArray(e.material);if(g&&r.groups.length===0)return null;let M=!1;if(g&&r.index===null){let x=[];for(let y=0,T=r.attributes.position.count;y<T;y++)x[y]=y;r.setIndex(x),M=!0}let _=g?e.material:[e.material],f=g?r.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let x=0,y=f.length;x<y;x++){let T={mode:a,attributes:l};if(this.serializeUserData(r,T),h.length>0)T.targets=h;if(r.index!==null){let p=this.getUID(r.index);if(f[x].start!==void 0||f[x].count!==void 0)p+=":"+f[x].start+":"+f[x].count;if(t.attributes.has(p))T.indices=t.attributes.get(p);else T.indices=this.processAccessor(r.index,r,f[x].start,f[x].count),t.attributes.set(p,T.indices);if(T.indices===null)delete T.indices}let E=await this.processMaterialAsync(_[f[x].materialIndex],r);if(E!==null)T.material=E;c.push(T)}if(M===!0)r.setIndex(null);if(o.primitives=c,!n.meshes)n.meshes=[];await this._invokeAllAsync(function(x){x.writeMesh&&x.writeMesh(e,o)});let S=n.meshes.push(o)-1;return t.meshes.set(s,S),S}detectMeshQuantization(e,t){if(this.extensionsUsed[yc])return;let n=void 0;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}if(t.normalized)n+=" normalized";let i=e.split("_",1)[0];if(Md[i]&&Md[i].includes(n))this.extensionsUsed[yc]=!0,this.extensionsRequired[yc]=!0}processCamera(e){let t=this.json;if(!t.cameras)t.cameras=[];let n=e.isOrthographicCamera,i={type:n?"orthographic":"perspective"};if(n)i.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?0.001:e.far,znear:e.near<0?0:e.near};else i.perspective={aspectRatio:e.aspect,yfov:Vi.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?0.001:e.far,znear:e.near<0?0:e.near};if(e.name!=="")i.name=e.name;return t.cameras.push(i)-1}processAnimation(e,t){let n=this.json,i=this.nodeMap;if(!n.animations)n.animations=[];e=ns.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,r=[],a=[];for(let l=0;l<s.length;++l){let c=s[l],h=vt.parseTrackName(c.name),d=vt.findNode(t,h.nodeName),u=Sd[h.propertyName];if(h.objectName==="bones")if(d.isSkinnedMesh===!0)d=d.skeleton.getBoneByName(h.objectIndex);else d=void 0;if(!d||!u){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',c.name);continue}let m=1,g=c.values.length/c.times.length;if(u===Sd.morphTargetInfluences)g/=d.morphTargetInfluences.length;let M;if(c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0)M="CUBICSPLINE",g/=3;else if(c.getInterpolation()===Sl)M="STEP";else M="LINEAR";a.push({input:this.processAccessor(new en(c.times,m)),output:this.processAccessor(new en(c.values,g)),interpolation:M}),r.push({sampler:a.length-1,target:{node:i.get(d),path:u}})}let o={name:e.name||"clip_"+n.animations.length,samplers:a,channels:r};return this.serializeUserData(e,o),n.animations.push(o),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,i=t.nodes[n.get(e)],s=e.skeleton;if(s===void 0)return null;let r=e.skeleton.bones[0];if(r===void 0)return null;let a=[],o=new Float32Array(s.bones.length*16),l=new bt;for(let h=0;h<s.bones.length;++h)a.push(n.get(s.bones[h])),l.copy(s.boneInverses[h]),l.multiply(e.bindMatrix).toArray(o,h*16);if(t.skins===void 0)t.skins=[];return t.skins.push({inverseBindMatrices:this.processAccessor(new en(o,16)),joints:a,skeleton:n.get(r)}),i.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,i=this.nodeMap;if(!t.nodes)t.nodes=[];if(e.pivot!==null)return await this._processNodeWithPivotAsync(e);let s={};if(n.trs){let a=e.quaternion.toArray(),o=e.position.toArray(),l=e.scale.toArray();if(!ui(a,[0,0,0,1]))s.rotation=a;if(!ui(o,[0,0,0]))s.translation=o;if(!ui(l,[1,1,1]))s.scale=l}else{if(e.matrixAutoUpdate)e.updateMatrix();if(Dx(e.matrix)===!1)s.matrix=e.matrix.elements}if(e.name!=="")s.name=String(e.name);if(this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);if(a!==null)s.mesh=a}else if(e.isCamera)s.camera=this.processCamera(e);if(e.isSkinnedMesh)this.skins.push(e);let r=t.nodes.push(s)-1;if(i.set(e,r),e.children.length>0){let a=[];for(let o=0,l=e.children.length;o<l;o++){let c=e.children[o];if(c.visible||n.onlyVisible===!1){let h=await this.processNodeAsync(c);if(h!==null)a.push(h)}}if(a.length>0)s.children=a}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,s)}),r}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,i=this.nodeMap,s=e.pivot,r={},a=e.quaternion.toArray(),o=[e.position.x+s.x,e.position.y+s.y,e.position.z+s.z],l=e.scale.toArray();if(!ui(a,[0,0,0,1]))r.rotation=a;if(!ui(o,[0,0,0]))r.translation=o;if(!ui(l,[1,1,1]))r.scale=l;if(r.extras={pivot:s.toArray()},e.name!=="")r.name=String(e.name);this.serializeUserData(e,r);let c=t.nodes.push(r)-1;i.set(e,c);let h={},d=[-s.x,-s.y,-s.z];if(!ui(d,[0,0,0]))h.translation=d;if(e.isMesh||e.isLine||e.isPoints){let g=await this.processMeshAsync(e);if(g!==null)h.mesh=g}else if(e.isCamera)h.camera=this.processCamera(e);if(e.isSkinnedMesh)this.skins.push(e);let m=[t.nodes.push(h)-1];if(e.children.length>0){let g=[];for(let M=0,_=e.children.length;M<_;M++){let f=e.children[M];if(f.visible||n.onlyVisible===!1){let S=await this.processNodeAsync(f);if(S!==null)g.push(S)}}if(g.length>0)h.children=g}return r.children=m,await this._invokeAllAsync(function(g){g.writeNode&&g.writeNode(e,r)}),c}async processSceneAsync(e){let t=this.json,n=this.options;if(!t.scenes)t.scenes=[],t.scene=0;let i={};if(e.name!=="")i.name=e.name;t.scenes.push(i);let s=[];for(let r=0,a=e.children.length;r<a;r++){let o=e.children[r];if(o.visible||n.onlyVisible===!1){let l=await this.processNodeAsync(o);if(l!==null)s.push(l)}}if(s.length>0)i.nodes=s;this.serializeUserData(e,i)}async processObjectsAsync(e){let t=new Xi;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(e)});let n=[];for(let i=0;i<e.length;i++)if(e[i]instanceof Xi)await this.processSceneAsync(e[i]);else n.push(e[i]);if(n.length>0)await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);if(e.length===1)for(let i=0;i<t.animations.length;++i)this.processAnimation(t.animations[i],e[0]);else for(let i=0;i<e.length;i++){let s=t.animations[i]||[];for(let r=0;r<s.length;++r)this.processAnimation(s[r],e[i])}await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}}class Ad{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,{json:i,extensionsUsed:s}=n,r={};if(e.name)r.name=e.name;if(r.color=e.color.toArray(),r.intensity=e.intensity,e.isDirectionalLight)r.type="directional";else if(e.isPointLight){if(r.type="point",e.distance>0)r.range=e.distance}else if(e.isSpotLight){if(r.type="spot",e.distance>0)r.range=e.distance;r.spot={},r.spot.innerConeAngle=(1-e.penumbra)*e.angle,r.spot.outerConeAngle=e.angle}if(e.decay!==void 0&&e.decay!==2)console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2.");if(e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1))console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1.");if(!s[this.name])i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},s[this.name]=!0;let a=i.extensions[this.name].lights;a.push(r),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}}class Rd{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=0.9}}class Cd{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let r={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(r,e.clearcoatMap),s.clearcoatTexture=r}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let r={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(r,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=r}if(e.clearcoatNormalMap){let r={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};if(e.clearcoatNormalScale.x!==1)r.scale=e.clearcoatNormalScale.x;n.applyTextureTransform(r,e.clearcoatNormalMap),s.clearcoatNormalTexture=r}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Id{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Pd{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let r={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(r,e.iridescenceMap),s.iridescenceTexture=r}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,s.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let r={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(r,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=r}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Ld{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let r={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(r,e.transmissionMap),s.transmissionTexture=r}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Dd{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let r={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(r,e.thicknessMap),s.thicknessTexture=r}if(e.attenuationDistance!==1/0)s.attenuationDistance=e.attenuationDistance;s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Nd{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Ud{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Ax)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.specularIntensityMap){let r={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(r,e.specularIntensityMap),s.specularTexture=r}if(e.specularColorMap){let r={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(r,e.specularColorMap),s.specularColorTexture=r}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Fd{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.sheenRoughnessMap){let r={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(r,e.sheenRoughnessMap),s.sheenRoughnessTexture=r}if(e.sheenColorMap){let r={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(r,e.sheenColorMap),s.sheenColorTexture=r}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Od{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.anisotropyMap){let r={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(r,e.anisotropyMap),s.anisotropyTexture=r}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Bd{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class kd{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.bumpMap){let r={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(r,e.bumpMap),s.bumpTexture=r}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class zd{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,i=e,s=new Float32Array(i.count*3),r=new Float32Array(i.count*4),a=new Float32Array(i.count*3),o=i.instanceColor?new Float32Array(i.count*3):null,l=new bt,c=new C,h=new Ut,d=new C,u=new tt;for(let g=0;g<i.count;g++)if(i.getMatrixAt(g,l),l.decompose(c,h,d),c.toArray(s,g*3),h.toArray(r,g*4),d.toArray(a,g*3),o!==null)i.getColorAt(g,u),u.toArray(o,g*3);let m={TRANSLATION:n.processAccessor(new en(s,3)),ROTATION:n.processAccessor(new en(r,4)),SCALE:n.processAccessor(new en(a,3))};if(o!==null)m._COLOR_0=n.processAccessor(new en(o,3));t.extensions=t.extensions||{},t.extensions[this.name]={attributes:m},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}}ns.Utils={insertKeyframe:function(e,t){let i=e.getValueSize(),s=new e.TimeBufferType(e.times.length+1),r=new e.ValueBufferType(e.values.length+i),a=e.createInterpolant(new e.ValueBufferType(i)),o;if(e.times.length===0){s[0]=t;for(let l=0;l<i;l++)r[l]=0;o=0}else if(t<e.times[0]){if(Math.abs(e.times[0]-t)<0.001)return 0;s[0]=t,s.set(e.times,1),r.set(a.evaluate(t),0),r.set(e.values,i),o=0}else if(t>e.times[e.times.length-1]){if(Math.abs(e.times[e.times.length-1]-t)<0.001)return e.times.length-1;s[s.length-1]=t,s.set(e.times,0),r.set(e.values,0),r.set(a.evaluate(t),e.values.length),o=s.length-1}else for(let l=0;l<e.times.length;l++){if(Math.abs(e.times[l]-t)<0.001)return l;if(e.times[l]<t&&e.times[l+1]>t){s.set(e.times.slice(0,l+1),0),s[l+1]=t,s.set(e.times.slice(l+1),l+2),r.set(e.values.slice(0,(l+1)*i),0),r.set(a.evaluate(t),(l+1)*i),r.set(e.values.slice((l+1)*i),(l+2)*i),o=l+1;break}}return e.times=s,e.values=r,o},mergeMorphTargetTracks:function(e,t){let n=[],i={},s=e.tracks;for(let r=0;r<s.length;++r){let a=s[r],o=vt.parseTrackName(a.name),l=vt.findNode(t,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){n.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(bl)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[o.propertyIndex];if(h===void 0)throw Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let d;if(i[l.uuid]===void 0){d=a.clone();let m=new d.ValueBufferType(c*d.times.length);for(let g=0;g<d.times.length;g++)m[g*c+h]=d.values[g];d.name=(o.nodeName||"")+".morphTargetInfluences",d.values=m,i[l.uuid]=d,n.push(d);continue}let u=a.createInterpolant(new a.ValueBufferType(1));d=i[l.uuid];for(let m=0;m<d.times.length;m++)d.values[m*c+h]=u.evaluate(d.times[m]);for(let m=0;m<a.times.length;m++){let g=this.insertKeyframe(d,a.times[m]);d.values[g*c+h]=a.values[m]}}return e.tracks=n,e},toTypedBufferAttribute:function(e,t){let n=new en(new t(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return n.array.set(e.array),n;for(let i=0,s=e.count;i<s;i++)for(let r=0;r<e.itemSize;r++)n.setComponent(i,r,e.getComponent(i,r));return n}};class Sc{parse(e){let t="",n=0,i=0,s=0,r=new C,a=new tt,o=new C,l=new le,c=[];function h(m){let g=0,M=0,_=0,f=m.geometry,S=new nt,x=f.getAttribute("position"),y=f.getAttribute("normal"),T=f.getAttribute("uv"),E=f.getAttribute("color"),p=f.getIndex();if(t+="o "+m.name+`
`,m.material&&m.material.name)t+="usemtl "+m.material.name+`
`;if(x!==void 0)for(let v=0,R=x.count;v<R;v++,g++){if(r.fromBufferAttribute(x,v),r.applyMatrix4(m.matrixWorld),t+="v "+r.x+" "+r.y+" "+r.z,E!==void 0)a.fromBufferAttribute(E,v),pt.workingToColorSpace(a,Hi),t+=" "+a.r+" "+a.g+" "+a.b;t+=`
`}if(T!==void 0)for(let v=0,R=T.count;v<R;v++,_++)l.fromBufferAttribute(T,v),t+="vt "+l.x+" "+l.y+`
`;if(y!==void 0){S.getNormalMatrix(m.matrixWorld);for(let v=0,R=y.count;v<R;v++,M++)o.fromBufferAttribute(y,v),o.applyMatrix3(S).normalize(),t+="vn "+o.x+" "+o.y+" "+o.z+`
`}if(p!==null)for(let v=0,R=p.count;v<R;v+=3){for(let D=0;D<3;D++){let L=p.getX(v+D)+1;c[D]=n+L+(y||T?"/"+(T?i+L:"")+(y?"/"+(s+L):""):"")}t+="f "+c.join(" ")+`
`}else for(let v=0,R=x.count;v<R;v+=3){for(let D=0;D<3;D++){let L=v+D+1;c[D]=n+L+(y||T?"/"+(T?i+L:"")+(y?"/"+(s+L):""):"")}t+="f "+c.join(" ")+`
`}n+=g,i+=_,s+=M}function d(m){let g=0,{geometry:M,type:_}=m,f=M.getAttribute("position"),S=M.getIndex();if(t+="o "+m.name+`
`,f!==void 0)for(let x=0,y=f.count;x<y;x++,g++)r.fromBufferAttribute(f,x),r.applyMatrix4(m.matrixWorld),t+="v "+r.x+" "+r.y+" "+r.z+`
`;if(_==="Line"){if(t+="l ",S!==null)for(let x=0,y=S.count;x<y;x++){let T=S.getX(x)+1;t+=n+T+" "}else for(let x=1,y=f.count;x<=y;x++)t+=n+x+" ";t+=`
`}if(_==="LineSegments")if(S!==null)for(let x=0,y=S.count-1;x<y;x+=2){let T=S.getX(x)+1,E=S.getX(x+1)+1;t+="l "+(n+T)+" "+(n+E)+`
`}else for(let x=1,y=x+1,T=f.count;x<T;x+=2,y=x+1)t+="l "+(n+x)+" "+(n+y)+`
`;n+=g}function u(m){let g=0,M=m.geometry,_=M.getAttribute("position"),f=M.getAttribute("color");if(t+="o "+m.name+`
`,_!==void 0){for(let S=0,x=_.count;S<x;S++,g++){if(r.fromBufferAttribute(_,S),r.applyMatrix4(m.matrixWorld),t+="v "+r.x+" "+r.y+" "+r.z,f!==void 0)a.fromBufferAttribute(f,S),pt.workingToColorSpace(a,Hi),t+=" "+a.r+" "+a.g+" "+a.b;t+=`
`}t+="p ";for(let S=1,x=_.count;S<=x;S++)t+=n+S+" ";t+=`
`}n+=g}return e.traverse(function(m){if(m.isMesh===!0)h(m);if(m.isLine===!0)d(m);if(m.isPoints===!0)u(m)}),t}}var On=new Map;function Ae(e,t,n){if(!On.has(t))On.set(t,{group:e,make:n})}function tn(e,t=0.5,n=!1){let i=new mn;return e.forEach(([s,r],a)=>a?i.lineTo(s,r):i.moveTo(s,r)),i.closePath(),new gn(i,{depth:t,bevelEnabled:n,bevelThickness:n?0.04:0,bevelSize:n?0.03:0,bevelSegments:n?2:1}).center()}function Os(e,t,n,i=0.5){let s=new mn;for(let a=0;a<=n;a++){let o=a/n*Math.PI*2,l=Math.cos(o)*e,c=Math.sin(o)*e;a?s.lineTo(l,c):s.moveTo(l,c)}let r=new ys;for(let a=0;a<=n;a++){let o=a/n*Math.PI*2,l=Math.cos(o)*t,c=Math.sin(o)*t;a?r.lineTo(l,c):r.moveTo(l,c)}return s.holes.push(r),new gn(s,{depth:i,bevelEnabled:!1}).center()}function jn(e,t=24){let n=new fr(e.map(([i,s])=>new le(Math.max(0.001,i),s)),t);return n.center(),n}function Gd(e,t,n,i=0.08){let s=[],r=Math.max(48,Math.round(e*24));for(let a=0;a<=r;a++){let o=a/r,l=o*e*Math.PI*2;s.push(new C(Math.cos(l)*t,(o-0.5)*n,Math.sin(l)*t))}return new gr(new dr(s),r,i,10,!1)}function Hd(e=1.6,t=1.6,n=0.3,i=0.5){let s=new mn,r=e/2,a=Math.max(0.1,r-n),o=Math.max(0.2,t-r);return s.moveTo(-r,0),s.lineTo(-r,o),s.absarc(0,o,r,Math.PI,0,!0),s.lineTo(r,0),s.lineTo(a,0),s.lineTo(a,o),s.absarc(0,o,a,0,Math.PI,!1),s.lineTo(-a,0),s.closePath(),new gn(s,{depth:i,bevelEnabled:!1}).center()}function Fx(e=5,t=1.2,n=1.2,i=1.4){let s=new mn;s.moveTo(0,0),s.lineTo(i,0);for(let r=0;r<e;r++){let a=(r+1)/e*n,o=i-r/e*i,l=i-(r+1)/e*i;s.lineTo(o,a),s.lineTo(l,a)}return s.lineTo(0,0),s.closePath(),new gn(s,{depth:t,bevelEnabled:!1}).center()}Ae("Dasar","Kubus",()=>new Rt(1,1,1));Ae("Dasar","Bola",()=>new Zn(0.55,28,20));Ae("Dasar","Bola Halus",()=>new Zn(0.55,48,32));Ae("Dasar","Bola Low-Poly",()=>new Ps(0.55,1));Ae("Dasar","Setengah Bola",()=>new Zn(0.6,28,16,0,Math.PI*2,0,Math.PI/2));Ae("Dasar","Silinder",()=>new Ft(0.5,0.5,1.2,28));Ae("Dasar","Kerucut",()=>new qn(0.55,1.3,28));Ae("Dasar","Cincin",()=>new _n(0.55,0.18,18,42));Ae("Dasar","Cincin Tebal",()=>new _n(0.5,0.28,20,40));Ae("Dasar","Cincin Tipis",()=>new _n(0.65,0.08,14,48));Ae("Dasar","Kapsul",()=>new Cs(0.35,0.7,10,22));Ae("Dasar","Pil Panjang",()=>new Cs(0.26,1.2,10,22));Ae("Dasar","Intan",()=>new Yn(0.6));Ae("Dasar","Kristal",()=>new Ps(0.6));Ae("Dasar","Dodeka",()=>new Is(0.6));Ae("Dasar","Piramida",()=>new pr(0.65));Ae("Dasar","Piramida Persegi",()=>new qn(0.7,1.1,4));Ae("Dasar","Piramida Segi 5",()=>new qn(0.7,1.1,5));Ae("Dasar","Piramida Segi 6",()=>new qn(0.7,1.1,6));Ae("Dasar","Piramida Segi 8",()=>new qn(0.7,1.1,8));Ae("Dasar","Baji",()=>tn([[-0.5,-0.5],[0.5,-0.5],[-0.5,0.5]],1));Ae("Dasar","Tanjakan",()=>tn([[-0.8,-0.4],[0.8,-0.4],[0.8,0.4]],1));Ae("Dasar","Tanjakan Landai",()=>tn([[-1.2,-0.3],[1.2,-0.3],[1.2,0.3]],1));Ae("Dasar","Tanjakan Curam",()=>tn([[-0.5,-0.7],[0.5,-0.7],[0.5,0.7]],1));Ae("Dasar","Segitiga Sama Sisi",()=>tn([[0,0.65],[-0.6,-0.45],[0.6,-0.45]],0.5));Ae("Dasar","Trapesium",()=>tn([[-0.7,-0.45],[0.7,-0.45],[0.4,0.45],[-0.4,0.45]],0.6));Ae("Dasar","Jajar Genjang",()=>tn([[-0.7,-0.4],[0.4,-0.4],[0.7,0.4],[-0.4,0.4]],0.6));Ae("Dasar","Belah Ketupat",()=>tn([[0,0.7],[0.5,0],[0,-0.7],[-0.5,0]],0.5));Ae("Dasar","Salib 3D",()=>tn([[-0.22,0.7],[0.22,0.7],[0.22,0.22],[0.7,0.22],[0.7,-0.22],[0.22,-0.22],[0.22,-0.7],[-0.22,-0.7],[-0.22,-0.22],[-0.7,-0.22],[-0.7,0.22],[-0.22,0.22]],0.45));Ae("Dasar","Huruf L",()=>tn([[-0.5,0.7],[-0.1,0.7],[-0.1,-0.3],[0.6,-0.3],[0.6,-0.7],[-0.5,-0.7]],0.5));Ae("Dasar","Huruf T",()=>tn([[-0.7,0.7],[0.7,0.7],[0.7,0.3],[0.2,0.3],[0.2,-0.7],[-0.2,-0.7],[-0.2,0.3],[-0.7,0.3]],0.5));Ae("Dasar","Huruf U",()=>tn([[-0.6,0.7],[-0.25,0.7],[-0.25,-0.3],[0.25,-0.3],[0.25,0.7],[0.6,0.7],[0.6,-0.7],[-0.6,-0.7]],0.5));Ae("Dasar","Huruf H",()=>tn([[-0.6,0.7],[-0.25,0.7],[-0.25,0.15],[0.25,0.15],[0.25,0.7],[0.6,0.7],[0.6,-0.7],[0.25,-0.7],[0.25,-0.15],[-0.25,-0.15],[-0.25,-0.7],[-0.6,-0.7]],0.5));Ae("Dasar","Panah 3D",()=>tn([[0,0.8],[0.65,0.15],[0.25,0.15],[0.25,-0.8],[-0.25,-0.8],[-0.25,0.15],[-0.65,0.15]],0.35));Ae("Dasar","Hati 3D",()=>{let e=new mn;return e.moveTo(0,-0.55),e.bezierCurveTo(0.75,-0.05,0.75,0.65,0,0.3),e.bezierCurveTo(-0.75,0.65,-0.75,-0.05,0,-0.55),new gn(e,{depth:0.32,bevelEnabled:!0,bevelThickness:0.06,bevelSize:0.05,bevelSegments:3}).center()});Ae("Dasar","Bulan Sabit",()=>{let e=new mn;return e.absarc(0,0,0.65,-Math.PI*0.7,Math.PI*0.7,!1),e.absarc(0.28,0,0.52,Math.PI*0.58,-Math.PI*0.58,!0),new gn(e,{depth:0.25,bevelEnabled:!1}).center()});Ae("Dasar","Perisai",()=>tn([[0,0.75],[0.58,0.5],[0.5,-0.15],[0,-0.75],[-0.5,-0.15],[-0.58,0.5]],0.22,!0));Ae("Dasar","Bilah Pedang",()=>tn([[0,1.3],[0.18,0.9],[0.14,-1.1],[-0.14,-1.1],[-0.18,0.9]],0.08,!0));Ae("Dasar","Mahkota",()=>tn([[-0.65,-0.35],[0.65,-0.35],[0.72,0.45],[0.35,0.05],[0,0.55],[-0.35,0.05],[-0.72,0.45]],0.35));Ae("Dasar","Kubah",()=>new Zn(0.7,28,16,0,Math.PI*2,0,Math.PI*0.5));Ae("Dasar","Pipa Bulat",()=>Os(0.55,0.36,28,1.4));Ae("Dasar","Bingkai Persegi",()=>Os(0.7,0.48,4,0.3));Ae("Dasar","Lengkung",()=>Hd(1.6,1.6,0.3,0.5));for(let e=1;e<=5;e++)for(let t=1;t<=5;t++)for(let n=1;n<=5;n++)Ae("Balok",`Balok ${e}x${t}x${n}`,()=>new Rt(e*0.5,t*0.5,n*0.5));for(let e=2;e<=16;e++)Ae("Arsitektur",`Tangga ${e} Anak`,()=>Fx(e,1.2,1.2,1.6));for(let e=1;e<=12;e++)Ae("Arsitektur",`Lengkung Tipe ${e}`,()=>Hd(1.2+e*0.12,1.2+e*0.1,0.18+e%3*0.08,0.35+e%4*0.15));for(let e=1;e<=12;e++)Ae("Arsitektur",`Pilar Klasik ${e}`,()=>jn([[0.45,-1],[0.45,-0.82],[0.3,-0.75],[0.26,0],[0.24,0.72],[0.42,0.84],[0.42,1]],6+e*2));for(let e=1;e<=12;e++)Ae("Arsitektur",`Atap Pelana ${e}`,()=>tn([[-0.6-e*0.08,-0.35],[0.6+e*0.08,-0.35],[0,0.35+e*0.06]],1+e*0.15));for(let e=1;e<=12;e++)Ae("Arsitektur",`Kubah Menara ${e}`,()=>jn([[0.01,1],[0.25+e*0.03,0.7],[0.5+e*0.02,0.2],[0.55,-0.3],[0.45,-0.7],[0.5,-1]],16+e%3*8));for(let e=1;e<=10;e++)Ae("Arsitektur",`Dinding Panel ${e}`,()=>new Rt(1+e*0.4,2.2,0.22));for(let e=1;e<=10;e++)Ae("Arsitektur",`Lantai Ubin ${e}`,()=>new Rt(1+e*0.5,0.16,1+e*0.5));for(let e=1;e<=10;e++)Ae("Arsitektur",`Balkon ${e}`,()=>Os(0.8+e*0.06,0.55+e*0.04,4,0.45));for(let e=1;e<=16;e++)Ae("Properti",`Vas ${e}`,()=>jn([[0.22,-0.8],[0.38+e%4*0.08,-0.4],[0.52-e%3*0.06,0.1],[0.18+e%5*0.04,0.55],[0.32+e%3*0.07,0.8]],24));for(let e=1;e<=16;e++)Ae("Properti",`Piala ${e}`,()=>jn([[0.38,-0.8],[0.12,-0.65],[0.09,-0.15],[0.42+e%4*0.07,0.25],[0.48+e%3*0.06,0.78],[0.42,0.8]],24));for(let e=1;e<=16;e++)Ae("Properti",`Botol ${e}`,()=>jn([[0.32+e%4*0.04,-0.85],[0.34+e%3*0.04,0.1],[0.14,0.45],[0.13,0.82],[0.17,0.86]],22));for(let e=1;e<=16;e++)Ae("Properti",`Lampu Gantung ${e}`,()=>jn([[0.08,0.85],[0.14,0.5],[0.45+e%5*0.08,-0.2],[0.62+e%4*0.08,-0.75]],20));for(let e=1;e<=16;e++)Ae("Properti",`Mangkuk ${e}`,()=>jn([[0.22,-0.4],[0.5+e%4*0.07,-0.2],[0.68+e%3*0.06,0.35],[0.62+e%3*0.06,0.36],[0.2,-0.3]],24));for(let e=1;e<=20;e++)Ae("Alam",`Batu ${e}`,()=>new Is(0.55+e%4*0.1,e%3));for(let e=1;e<=20;e++)Ae("Alam",`Kristal ${e}`,()=>new Ft(0.02,0.25+e%4*0.08,1.1+e%5*0.3,4+e%6));for(let e=1;e<=20;e++)Ae("Alam",`Pohon Kerucut ${e}`,()=>new qn(0.45+e%5*0.1,1.2+e%4*0.35,5+e%7));for(let e=1;e<=20;e++)Ae("Alam",`Jamur ${e}`,()=>jn([[0.15,-0.7],[0.18,0],[0.55+e%5*0.08,0.1],[0.62+e%4*0.07,0.35],[0.35,0.65],[0.02,0.78]],18));for(let e=1;e<=20;e++)Ae("Mekanik",`Pegas ${e}`,()=>Gd(2+e*0.5,0.45,1.4,0.05+e%3*0.02));for(let e=1;e<=20;e++)Ae("Mekanik",`Spiral ${e}`,()=>Gd(1.5+e*0.4,0.3+e%5*0.1,1.6,0.07));for(let e=1;e<=20;e++)Ae("Mekanik",`Hidung Roket ${e}`,()=>jn([[0.01,1.1],[0.22,0.65],[0.42+e%4*0.05,0.1],[0.48+e%3*0.05,-0.9]],20));for(let e=1;e<=15;e++)Ae("Mekanik",`Turbin ${e}`,()=>Os(0.65+e%4*0.08,0.32+e%3*0.05,6+e,0.5));for(let e=1;e<=15;e++)Ae("Mekanik",`Piring UFO ${e}`,()=>jn([[0.02,0.42],[0.35,0.34],[0.85+e%4*0.1,0.06],[0.88+e%4*0.1,-0.04],[0.38,-0.25],[0.02,-0.3]],28));for(let e=3;e<=32;e++)Ae("Prisma",`Prisma ${e}`,()=>new Ft(0.65,0.65,1.4,e)),Ae("Limas",`Limas ${e}`,()=>new Ft(0,0.72,1.4,e)),Ae("Frustum",`Frustum ${e}`,()=>new Ft(0.38,0.72,1.4,e)),Ae("Tabung",`Tabung Berlubang ${e}`,()=>Os(0.65,0.42,e,1.1));for(let e=3;e<=32;e++)Ae("Bintang",`Bintang ${e}`,()=>{let t=new mn;for(let n=0;n<2*e;n++){let i=n*Math.PI/e,s=n%2===0?0.8:0.38;n?t.lineTo(Math.sin(i)*s,Math.cos(i)*s):t.moveTo(Math.sin(i)*s,Math.cos(i)*s)}return t.closePath(),new gn(t,{depth:0.32,bevelEnabled:!1}).center()}),Ae("Roda Gigi",`Roda Gigi ${e}`,()=>{let t=new mn;for(let n=0;n<4*e;n++){let i=n*Math.PI/(2*e),s=n%4<2?0.8:0.64;n?t.lineTo(Math.sin(i)*s,Math.cos(i)*s):t.moveTo(Math.sin(i)*s,Math.cos(i)*s)}return t.closePath(),new gn(t,{depth:0.28,bevelEnabled:!1}).center()}),Ae("Bingkai",`Bingkai Segi ${e}`,()=>Os(0.75,0.54,e,0.26));for(let e=3;e<=32;e++)Ae("Bintang",`Bintang Tajam ${e}`,()=>{let t=new mn;for(let n=0;n<2*e;n++){let i=n*Math.PI/e,s=n%2===0?0.88:0.22;n?t.lineTo(Math.sin(i)*s,Math.cos(i)*s):t.moveTo(Math.sin(i)*s,Math.cos(i)*s)}return t.closePath(),new gn(t,{depth:0.26,bevelEnabled:!1}).center()}),Ae("Bunga",`Kelopak ${e}`,()=>{let t=new mn,n=e*10;for(let i=0;i<=n;i++){let s=i/n*Math.PI*2,r=0.52+0.28*Math.sin(s*e);i?t.lineTo(Math.cos(s)*r,Math.sin(s)*r):t.moveTo(Math.cos(s)*r,Math.sin(s)*r)}return t.closePath(),new gn(t,{depth:0.24,bevelEnabled:!1}).center()});for(let e=2;e<=15;e++)for(let t=2;t<=21;t++){let n=e,i=t;while(i)[n,i]=[i,n%i];if(n===1)Ae("Simpul",`Simpul ${e}:${t}`,()=>new mr(0.65,0.08,180,10,e,t))}for(let e=1;e<=10;e++)for(let t=1;t<=6;t++)Ae("Cincin",`Cincin R${e}-T${t}`,()=>new _n(0.3+e*0.07,0.04+t*0.035,16,36));function Wd(e){let t=On.get(e.kind)||On.get("Kubus"),n=new Ls({color:e.color||"#ff865e",metalness:e.metal??0.08,roughness:e.rough??0.55,flatShading:!!e.flat,wireframe:!!e.wire,transparent:(e.opacity??1)<1,opacity:e.opacity??1,emissive:new tt(e.emissive||"#000000"),emissiveIntensity:e.emissiveIntensity??0}),i=new Pe(t.make(),n);return i.name=e.name||e.kind,i.position.fromArray(e.p||[0,1,0]),i.rotation.fromArray(e.r||[0,0,0]),i.scale.fromArray(e.s||[1,1,1]),i.visible=e.visible!==!1,i.castShadow=!0,i.receiveShadow=!0,i}function Bs(e="Kubus",t="#ff865e",n=[0,1,0],i=[1,1,1],s=e){return{kind:On.has(e)?e:"Kubus",color:t,name:s,p:[...n],s:[...i],r:[0,0,0],metal:0.08,rough:0.55,flat:!1,wire:!1,visible:!0,locked:!1,opacity:1,emissive:"#000000",emissiveIntensity:0,anim:{type:"none",speed:1,amp:0.5,axis:"y",keys:[]}}}function bc(){return[["Kepala",0,3.5,1,1,"#f0c597"],["Badan",0,2.25,1.6,1.5,"#2d63b8"],["Lengan Kiri",-1.12,2.25,0.6,1.45,"#f0c597"],["Lengan Kanan",1.12,2.25,0.6,1.45,"#f0c597"],["Kaki Kiri",-0.41,0.75,0.77,1.5,"#235946"],["Kaki Kanan",0.41,0.75,0.77,1.5,"#235946"]].map(([e,t,n,i,s,r])=>Bs("Kubus",r,[t,n,0],[i,s,e==="Kepala"?1:0.75],e))}function Ox(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(100,t))/100,n=Math.max(0,Math.min(100,n))/100;let i=(o)=>(o+e/30)%12,s=t*Math.min(n,1-n),r=(o)=>n-s*Math.max(-1,Math.min(i(o)-3,Math.min(9-i(o),1))),a=(o)=>Math.round(o*255).toString(16).padStart(2,"0");return"#"+a(r(0))+a(r(8))+a(r(4))}var Bx=[["Merah",0,82],["Merah Tua",350,74],["Koral",12,85],["Oranye",26,90],["Amber",38,92],["Emas",48,86],["Kuning",56,92],["Limau",78,78],["Hijau Daun",112,68],["Zamrud",148,70],["Toska",172,74],["Sian",190,84],["Biru Langit",206,86],["Biru Kobalt",222,82],["Indigo",244,72],["Ungu",268,72],["Violet",288,70],["Magenta",316,78],["Merah Muda",336,84],["Cokelat",24,48],["Pasir",38,42],["Netral",220,8]],kx=[["Sangat Gelap",12,0],["Gelap Dalam",18,2],["Gelap",24,4],["Pekat",30,5],["Tua",36,4],["Klasik",42,2],["Standar",48,0],["Cerah",54,4],["Terang",60,4],["Muda",68,0],["Lembut",76,-8],["Pastel",84,-14],["Pucat",91,-20]],zx=[["",0,0],["Hangat",5,4],["Dingin",-5,-4],["Redup",0,-28]],ks=[],Vd=new Set;function Xd(e,t,n){let i=n.toLowerCase();if(Vd.has(i))return;Vd.add(i),ks.push({group:e,name:t,hex:i})}var Gx=[["Ikonik","Krimson RuForma","#e53955"],["Ikonik","Koral Senja","#ff806c"],["Ikonik","Ungu Studio","#6749ad"],["Ikonik","Krem Hangat","#fff0c8"],["Ikonik","Obsidian","#11121b"],["Ikonik","Putih Salju","#ffffff"],["Ikonik","Hitam Karbon","#0b0c10"],["Ikonik","Perak Metalik","#c8ceda"],["Ikonik","Emas Murni","#f5c542"],["Ikonik","Tembaga","#d97745"],["Ikonik","Perunggu","#a66e38"],["Ikonik","Biru Roblox","#2d63b8"],["Ikonik","Hijau Celana","#235946"],["Ikonik","Kulit Dummy","#f0c597"],["Ikonik","Neon Sian","#00f0ff"],["Ikonik","Neon Pink","#ff2a85"],["Ikonik","Neon Hijau","#39ff14"],["Ikonik","Neon Ungu","#b026ff"]];for(let[e,t,n]of Gx)Xd(e,t,n);for(let[e,t,n]of Bx)for(let[i,s,r]of kx)for(let[a,o,l]of zx){let c=e==="Netral"?Math.max(0,n+(a==="Hangat"?4:0)):Math.max(10,Math.min(100,n+r+l)),h=a?`${e} ${i} ${a}`:`${e} ${i}`;Xd(e,h,Ox(t+o,c,s))}var lS=new Map(ks.map((e)=>[e.name.toLowerCase(),e.hex]));async function qd(e){if(!e)return alert("Belum ada token aktif.");try{return await navigator.clipboard.writeText(e),!0}catch{}let t=document.createElement("textarea");t.value=e,document.body.append(t),t.select();let n=!1;try{n=document.execCommand("copy")}finally{t.remove()}if(!n)window.prompt("Salin secara manual:",e);return n}var Hx={select:'<path d="M5 3l14 9-6 2-2 6-6-17z"/>',move:'<path d="M12 2v20M2 12h20M12 2l-3 3m3-3l3 3M12 22l-3-3m3 3l3-3M2 12l3-3m-3 3l3 3M22 12l-3-3m3 3l-3 3"/>',rotate:'<path d="M21 12a9 9 0 1 1-3-6.7M21 3v6h-6"/>',scale:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',plus:'<path d="M12 5v14M5 12h14"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',snap:'<path d="M4 10V6a8 8 0 0 1 16 0v4M4 10h4v5H4zM16 10h4v5h-4z"/>',grid:'<path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/>',undo:'<path d="M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3"/>',redo:'<path d="M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.9 17.9A10.9 10.9 0 0 1 12 19c-6 0-10-7-10-7a18.5 18.5 0 0 1 5-5.9M9.9 4.2A9.1 9.1 0 0 1 12 5c6 0 10 7 10 7a18.5 18.5 0 0 1-2.2 3.2M2 2l20 20"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.4-2"/>',play:'<polygon points="6 4 20 12 6 20 6 4"/>',pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',key:'<polygon points="12 3 21 12 12 21 3 12 12 3"/>',cam:'<circle cx="12" cy="12" r="3"/><path d="M3 7h3l2-3h8l2 3h3v12H3z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',panel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18"/>',plug:'<path d="M12 22v-5M9 8V2M15 8V2M6 8h12v4a6 6 0 0 1-12 0V8z"/>',cube:'<path d="M12 2l9 5v10l-9 5-9-5V7l9-5zM12 22V12M21 7l-9 5-9-5"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',spark:'<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/>'},yn=(e,t=16,n="currentColor")=>`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="${n}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${Hx[e]||""}</svg>`;function Wx(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#c5ccd6",t.fillRect(0,0,512,512),t.fillStyle="#9aa3b2";for(let s=0;s<8;s++)for(let r=0;r<8;r++)if((r+s)%2===0)t.fillRect(r*64,s*64,64,64);let n=new ba(e);n.wrapS=n.wrapT=ws,n.repeat.set(32,32),n.anisotropy=8;let i=new Pe(new ci(160,160),new Ls({map:n,roughness:0.92,metalness:0.02}));return i.rotation.x=-Math.PI/2,i.position.y=-0.005,i.receiveShadow=!0,i}function Vx(e,t){if(t==="linear")return e;if(t==="easeInOut")return e<0.5?2*e*e:1-Math.pow(-2*e+2,2)/2;if(t==="bounce"){if(e<0.36363636363636365)return 7.5625*e*e;if(e<0.7272727272727273)return 7.5625*(e-=0.5454545454545454)*e+0.75;if(e<0.9090909090909091)return 7.5625*(e-=0.8181818181818182)*e+0.9375;return 7.5625*(e-=0.9545454545454546)*e+0.984375}return 0.5-0.5*Math.cos(Math.PI*e)}function wc(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}var It=(e)=>String(e??"").replace(/[&<>"]/g,(t)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Yd=(e)=>new Date(e).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),Zd=(e)=>{try{return JSON.stringify(JSON.parse(e),null,2)}catch{return e||"-"}};function gS({scene:e,rev:t},n,i){let s=e,r=t,a=document.querySelector("#studio");a.innerHTML=`
    <header class="rf-top">
      <div class="rf-top-left">
        <div class="rf-logo">
          <svg viewBox="0 0 40 44" width="20"><path fill="#ffbf80" d="M20 1 39 11 20 21 1 11Z"/><path fill="#e53955" d="M1 14 18 24V43L1 33Z"/><path fill="#b18aff" d="M22 24 39 14V24L31 29 39 34 22 43Z"/></svg>
          Ruhendar
        </div>
        <button class="rf-icon-btn" id="btnUndo" title="Urung (Ctrl+Z)">${yn("undo",15)}</button>
        <button class="rf-icon-btn" id="btnRedo" title="Ulang (Ctrl+Y)">${yn("redo",15)}</button>
      </div>
      <div class="rf-top-center rf-tabs" id="topTabs"></div>
      <div class="rf-top-right">
        <button class="rf-mcp-pill" id="btnMcpPill" title="Buka MCP Hub"><span class="dot"></span><span id="mcpOnlineTxt">MCP AI</span></button>
        <button class="rf-icon-btn" id="btnSky" title="Tema Viewport">${yn("sun",15)}</button>
        <button class="rf-icon-btn" id="btnDock" title="Tampilkan/Sembunyikan Panel">${yn("panel",15)}</button>
        <button class="rf-export-btn" id="btnExport">Export</button>
        <button class="rf-icon-btn" id="btnLogout" title="Keluar akun">Keluar</button>
      </div>
    </header>

    <div class="rf-ribbon" id="ribbon"></div>

    <aside class="rf-left" id="leftBar"></aside>

    <main class="rf-view" id="view">
      <div class="vp-bar-tl">
        <div class="vp-pill">
          <button class="vp-btn" id="vpSnap">${yn("snap",13)} Snap 0.25</button>
          <button class="vp-btn active" id="vpGrid">${yn("grid",13)} Grid</button>
        </div>
      </div>
      <div class="vp-bar-tr">
        <div class="vp-pill">
          <button class="vp-btn active" data-shade="solid">Solid</button>
          <button class="vp-btn" data-shade="wire">Wire</button>
          <button class="vp-btn" data-shade="xray">X-Ray</button>
        </div>
        <div class="vp-pill">
          <button class="vp-btn" data-cam="front">Depan</button>
          <button class="vp-btn" data-cam="right">Kanan</button>
          <button class="vp-btn" data-cam="top">Atas</button>
          <button class="vp-btn" data-cam="focus">Fokus</button>
        </div>
      </div>
      <div class="vp-bar-bl">
        <span class="vp-status" id="status" role="status">Tersimpan</span>
      </div>
      <div class="vp-bar-br">
        <button class="rf-mcp-pill" id="vpOnlinePill"><span class="dot"></span><span id="vpOnlineTxt">0 AI online</span></button>
      </div>
    </main>

    <aside class="rf-right">
      <section class="rf-panel">
        <div class="rf-panel-hd">
          <span id="wsTitle">Workspace (0)</span>
          <div class="hd-actions">
            <button class="rf-mini-btn accent" id="wsAdd">+ Objek</button>
            <button class="rf-mini-btn danger" id="wsDel">Hapus</button>
          </div>
        </div>
        <input class="rf-search" id="wsSearch" placeholder="Cari objek di workspace…">
        <div class="ws-list" id="wsList"></div>
      </section>

      <section class="rf-panel">
        <div class="rf-panel-hd">
          <span>Properties</span>
          <span id="propSub" style="font-size:11px;color:var(--muted);font-weight:500"></span>
        </div>
        <div class="prop-tabs" id="propTabs">
          <button class="prop-tab active" data-ptab="object">Object</button>
          <button class="prop-tab" data-ptab="material">Warna &amp; Mat</button>
          <button class="prop-tab" data-ptab="anim">Animasi</button>
        </div>
        <div class="prop-body" id="propBody"></div>
      </section>
    </aside>

    <section class="rf-timeline" id="timeline" hidden>
      <div class="tl-bar">
        <button class="tl-btn" id="tlPlay">${yn("play",13)} Putar</button>
        <button class="tl-btn" id="tlReset">0.00s</button>
        <button class="tl-btn active" id="tlLoop">Loop</button>
        <button class="tl-btn" id="tlAddKey">${yn("key",13)} + Keyframe</button>
        <button class="tl-btn" id="tlDelKey">Hapus Key</button>
        <span class="tl-time" id="tlReadout">0.00 / 2.00 s</span>
        <label style="font-size:11.5px;color:var(--muted);display:flex;align-items:center;gap:4px">
          Durasi:
          <input id="tlDur" type="number" min="0.5" max="30" step="0.5" value="2" style="width:52px;height:26px;background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:0 6px;font-family:var(--mono)">s
        </label>
      </div>
      <div class="tl-tracks" id="tlTracks"></div>
    </section>

    <footer class="rf-foot">
      <div class="rf-keys">
        <span><kbd>Shift+A</kbd>Tambah</span>
        <span><kbd>G</kbd>Geser</span>
        <span><kbd>R</kbd>Putar</span>
        <span><kbd>S</kbd>Skala</span>
        <span><kbd>Del</kbd>Hapus</span>
        <span><kbd>Space</kbd>Animasi</span>
      </div>
      <div class="rf-stats" id="stats">0 objek • 0 tris</div>
    </footer>

    <dialog class="rf-modal" id="modal"></dialog>
  `;let o=(I)=>a.querySelector(I),l=o("#view"),c=o("#status"),h=o("#modal"),d=o("#wsList"),u=o("#wsTitle"),m=o("#wsSearch"),g=o("#propBody"),M=o("#propSub"),_=o("#timeline"),f=o("#tlTracks"),S=o("#tlReadout"),x=new Xi,y=new _i,T=new un(42,1,0.05,1000),E=new dc({antialias:!0,alpha:!0});E.shadowMap.enabled=!0,E.shadowMap.type=la,E.setPixelRatio(Math.min(devicePixelRatio,2));let p=E.domElement;l.prepend(p);let v=new mc(T,p);v.enableDamping=!0,v.dampingFactor=0.08;let R=new xc(T,p);R.setSize(0.75);let D=Wx(),L=new Oa(60,60,6121346,9015976);L.position.y=0.002;let H=new Ba(30);H.position.y=0.004;let B=new Fa(16774374,2.2);B.position.set(8,14,10),B.castShadow=!0,B.shadow.mapSize.set(1024,1024),B.shadow.camera.near=1,B.shadow.camera.far=50,B.shadow.camera.left=-16,B.shadow.camera.right=16,B.shadow.camera.top=16,B.shadow.camera.bottom=-16;let U=new Da(15988735,6120568,1.35);x.add(y,D,L,H,B,U,R.getHelper());function Y(){T.position.set(5.5,4.4,9.2),v.target.set(0,1.8,0),v.update()}Y(),new ResizeObserver(()=>{let{clientWidth:I,clientHeight:N}=l;if(!I||!N)return;E.setSize(I,N,!1),T.aspect=I/N,T.updateProjectionMatrix()}).observe(l);let z=s.length?0:-1,k="home",J="object",X="translate",j=!1,Me=!0,be="solid",te=!1,oe=[],Le=[],We=JSON.stringify(s),qe=Promise.resolve(),we=0,ft=!1,et=!1,Fe=!1,ut=!0,Q=0,ce=2,de=performance.now(),Re="",De="Semua";function Ue(I){c.textContent=I}function Ve(){let I=JSON.stringify(s);if(I===We)return;We=I,we++,Ue("Menyimpan…"),qe=qe.then(async()=>{if(ft)return;try{if(r=(await n("scene",{scene:JSON.parse(I),rev:r})).rev,!--we)Ue("Tersimpan")}catch(N){ft=!0,Ue(N.message)}})}window.onbeforeunload=(I)=>{if(we)I.preventDefault(),I.returnValue=!0};let lt=null;async function it(){try{let I=await fetch("/mcp/status");if(!I.ok)return;lt=await I.json();let N=lt.onlineCount||0,ie=(lt.clients||[]).filter((ne)=>ne.online).slice(0,2).map((ne)=>ne.name).join(", ");o("#mcpOnlineTxt").textContent=N?`MCP • ${N} online`:"MCP AI",o("#vpOnlineTxt").textContent=N?`${N} AI online${ie?" ("+ie+")":""}`:"0 AI online"}catch{}}it(),setInterval(async()=>{if(document.hidden)return;if(it(),we||et||["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName))return;let I=r;try{let N=await n("scene");if(N&&N.rev>I&&r===I&&!we&&!et)s=N.scene,r=N.rev,We=JSON.stringify(s),oe=[],Le=[],Pt(),Ue("Diperbarui dari MCP")}catch{}},4000);function ke(){if(oe.push(We),oe.length>50)oe.shift();Le=[],Ve(),Pt()}function F(I,N){if(!I.length)return;N.push(We),s=JSON.parse(I.pop()),Ve(),Pt()}function Ht(I,N){if(I.material.wireframe=be==="wire"||!!N.wire,be==="xray")I.material.transparent=!0,I.material.opacity=0.38;else I.material.opacity=N.opacity??1,I.material.transparent=(N.opacity??1)<1;I.material.needsUpdate=!0}function at(){let I=0,N=0;for(let ie of y.children){let ne=ie.geometry;I+=ne.attributes.position?.count||0,N+=ne.index?ne.index.count/3:(ne.attributes.position?.count||0)/3}o("#stats").textContent=`${s.length} objek • ${I.toLocaleString("id-ID")} verts • ${Math.round(N).toLocaleString("id-ID")} tris`}function Pt(){R.detach();for(let I of y.children)I.geometry.dispose(),I.material.dispose();y.clear(),s.forEach((I)=>{let N=Wd(I);Ht(N,I),y.add(N)}),at(),re(s.length?Math.min(Math.max(0,z),s.length-1):-1),pe()}function he(I){if(X=I,I==="select")R.detach();else if(R.setMode(I),z>=0&&y.children[z]&&!s[z]?.locked)R.attach(y.children[z]);Ne(),xe()}function gt(...I){if(I.length+s.length>500)return Ue("Maksimal 500 objek di workspace");if(z=s.length,s.push(...I),h.open)h.close();ke()}function Ze(I=z){if(I<0||I>=s.length)return;s.splice(I,1),z=Math.min(I,s.length-1),ke()}function Ke(I=z){if(I<0||I>=s.length)return;let N=JSON.parse(JSON.stringify(s[I]));N.name=(N.name+" Copy").slice(0,60),N.p[0]+=1.2,gt(N)}function Ot(I=!1){let N=new li;if(I||z<0||!y.children[z])N.setFromObject(y);else N.setFromObject(y.children[z]);if(N.isEmpty())return Y();let ie=N.getCenter(new C),ne=N.getSize(new C).length(),_e=Math.max(3,ne*1.45);v.target.copy(ie),T.position.copy(ie).add(new C(_e*0.65,_e*0.5,_e*0.85)),v.update()}function A(I){let N=v.target.clone(),ie=Math.max(4,T.position.distanceTo(N));if(I==="front")T.position.set(N.x,N.y,N.z+ie);else if(I==="right")T.position.set(N.x+ie,N.y,N.z);else if(I==="top")T.position.set(N.x,N.y+ie,N.z+0.01);else if(I==="focus")return Ot(!1);else if(I==="all")return Ot(!0);v.update()}function b(){u.textContent=`Workspace (${s.length})`;let I=m.value.trim().toLowerCase();if(d.replaceChildren(),!s.length){d.innerHTML='<div style="padding:14px;color:var(--muted);font-size:12px;text-align:center">Workspace kosong. Klik <strong>+ Objek</strong> untuk menambah bentuk.</div>';return}s.forEach((N,ie)=>{if(I&&!N.name.toLowerCase().includes(I)&&!N.kind.toLowerCase().includes(I))return;let ne=document.createElement("div");ne.className="ws-item"+(ie===z?" active":""),ne.innerHTML=`
        <span class="ws-dot" style="background:${It(N.color)}"></span>
        <span class="ws-name">${It(N.name)}</span>
        <span class="ws-kind">${It(N.kind)}</span>
        <button class="ws-act" data-act="vis" title="${N.visible===!1?"Tampilkan":"Sembunyikan"}">${yn(N.visible===!1?"eyeOff":"eye",13)}</button>
        <button class="ws-act" data-act="lock" title="${N.locked?"Buka kunci":"Kunci"}">${yn(N.locked?"lock":"unlock",13)}</button>
        <button class="ws-act del" data-act="del" title="Hapus">${yn("trash",13)}</button>
      `,ne.onclick=(_e)=>{let ct=_e.target.closest("[data-act]");if(ct){if(_e.stopPropagation(),ct.dataset.act==="vis")N.visible=N.visible===!1,ke();else if(ct.dataset.act==="lock")N.locked=!N.locked,ke();else if(ct.dataset.act==="del")Ze(ie);return}re(ie)},d.append(ne)})}m.oninput=b;function G(){g.replaceChildren();let I=s[z];if(M.textContent=I?I.kind:"",!I){g.innerHTML='<div style="padding:14px 4px;color:var(--muted);font-size:12.5px">Pilih objek di Workspace atau klik langsung di viewport 3D untuk mengedit properti.</div>';return}let N=y.children[z];if(J==="object"){let ie=document.createElement("div");ie.style.display="flex",ie.style.flexDirection="column",ie.style.gap="7px",ie.innerHTML=`
        <div class="prop-row"><label>Nama</label><input class="prop-input" id="pName" maxlength="60" value="${It(I.name)}"></div>
        <div class="prop-row"><label>Bentuk</label><button class="shape-trigger" id="pShapeBtn"><span>${It(I.kind)}</span><small>Ubah (${On.size})</small></button></div>
      `,g.append(ie),ie.querySelector("#pName").onchange=(Be)=>{I.name=Be.target.value.trim()||I.kind,ke()},ie.querySelector("#pShapeBtn").onclick=()=>Xe((Be)=>{I.kind=Be,ke()},`Ubah bentuk "${I.name}"`),N.geometry.computeBoundingBox();let ne=N.geometry.boundingBox,_e=ne?[Math.max(0.001,ne.max.x-ne.min.x),Math.max(0.001,ne.max.y-ne.min.y),Math.max(0.001,ne.max.z-ne.min.z)]:[1,1,1],ct=(Be,Mt,Bt,Xt=0.1)=>{let nn=document.createElement("div");nn.className="prop-row",nn.innerHTML=`<label>${Be}</label><div class="vec3">
          <div class="vec-box x"><i></i><input type="number" step="${Xt}" value="${+Mt[0].toFixed(3)}"></div>
          <div class="vec-box y"><i></i><input type="number" step="${Xt}" value="${+Mt[1].toFixed(3)}"></div>
          <div class="vec-box z"><i></i><input type="number" step="${Xt}" value="${+Mt[2].toFixed(3)}"></div>
        </div>`,nn.querySelectorAll("input").forEach((zs,Er)=>{zs.onchange=()=>{let Ar=parseFloat(zs.value);if(!Number.isFinite(Ar))return;Bt(Er,Ar)}}),g.append(nn)},Oe=document.createElement("div");Oe.className="prop-sec",Oe.textContent="Transform",g.append(Oe),ct("Posisi",I.p,(Be,Mt)=>{I.p[Be]=Math.max(-1e4,Math.min(1e4,Mt)),ke()},0.1),ct("Rotasi °",I.r.map((Be)=>Be*180/Math.PI),(Be,Mt)=>{I.r[Be]=Mt*Math.PI/180,ke()},5),ct("Skala",I.s,(Be,Mt)=>{I.s[Be]=Math.max(0.01,Math.min(1000,Mt)),ke()},0.1),ct("Ukuran",[I.s[0]*_e[0],I.s[1]*_e[1],I.s[2]*_e[2]],(Be,Mt)=>{I.s[Be]=Math.max(0.01,Math.min(1000,Mt/_e[Be])),ke()},0.1);let yt=document.createElement("div");yt.className="prop-sec",yt.textContent="Permukaan & Aksi",g.append(yt);let Se=document.createElement("div");Se.className="btn-pair",Se.innerHTML=`
        <button class="prop-btn ${!I.flat?"active":""}" id="pSmooth">Shade Smooth</button>
        <button class="prop-btn ${I.flat?"active":""}" id="pFlat">Shade Flat</button>
        <button class="prop-btn ${I.wire?"active":""}" id="pWire">Wireframe</button>
        <button class="prop-btn" id="pReset">Reset Transform</button>
        <button class="prop-btn" id="pDup">Duplikat</button>
        <button class="prop-btn danger" id="pDel">Hapus Objek</button>
      `,g.append(Se),Se.querySelector("#pSmooth").onclick=()=>{I.flat=!1,ke()},Se.querySelector("#pFlat").onclick=()=>{I.flat=!0,ke()},Se.querySelector("#pWire").onclick=()=>{I.wire=!I.wire,ke()},Se.querySelector("#pReset").onclick=()=>{I.p=[0,1,0],I.r=[0,0,0],I.s=[1,1,1],ke()},Se.querySelector("#pDup").onclick=()=>Ke(z),Se.querySelector("#pDel").onclick=()=>Ze(z)}else if(J==="material"){let ie=document.createElement("div");ie.style.display="flex",ie.style.flexDirection="column",ie.style.gap="8px";let ne=["Semua",...new Set(ks.map((Be)=>Be.group))];ie.innerHTML=`
        <div class="prop-sec">Warna (${ks.length.toLocaleString("id-ID")} palet + bebas)</div>
        <div class="color-head">
          <input type="color" id="mColor" value="${It(I.color)}">
          <input type="text" id="mHex" value="${It(I.color)}" maxlength="7">
        </div>
        <div style="display:flex;gap:4px">
          <input class="prop-input" id="cSearch" placeholder="Cari warna (merah, emas, neon…)" value="${It(Re)}">
          <select class="prop-select" id="cGroup" style="width:105px">${ne.map((Be)=>`<option ${Be===De?"selected":""}>${It(Be)}</option>`).join("")}</select>
        </div>
        <div class="swatch-grid" id="swGrid"></div>
        <div class="prop-sec">Material PBR</div>
        <div class="prop-row"><label>Logam</label><div class="range-row"><input type="range" id="mMetal" min="0" max="1" step="0.01" value="${I.metal??0.08}"><span>${Math.round((I.metal??0.08)*100)}%</span></div></div>
        <div class="prop-row"><label>Kasar</label><div class="range-row"><input type="range" id="mRough" min="0" max="1" step="0.01" value="${I.rough??0.55}"><span>${Math.round((I.rough??0.55)*100)}%</span></div></div>
        <div class="prop-row"><label>Opasitas</label><div class="range-row"><input type="range" id="mOpac" min="0.05" max="1" step="0.01" value="${I.opacity??1}"><span>${Math.round((I.opacity??1)*100)}%</span></div></div>
        <div class="prop-row"><label>Emissive</label><div class="color-head"><input type="color" id="mEm" value="${It(I.emissive||"#000000")}"><input type="range" id="mEmInt" min="0" max="3" step="0.05" value="${I.emissiveIntensity??0}" style="flex:1;accent-color:var(--accent)"></div></div>
      `,g.append(ie);let _e=ie.querySelector("#mColor"),ct=ie.querySelector("#mHex");_e.oninput=()=>{ct.value=_e.value,N.material.color.set(_e.value)},_e.onchange=()=>{I.color=_e.value,ke()},ct.onchange=()=>{if(/^#[0-9a-f]{6}$/i.test(ct.value.trim()))I.color=ct.value.trim().toLowerCase(),ke()};let Oe=ie.querySelector("#swGrid"),yt=()=>{let Be=Re.toLowerCase(),Mt=ks.filter((Bt)=>(De==="Semua"||Bt.group===De)&&(!Be||Bt.name.toLowerCase().includes(Be)||Bt.hex.includes(Be)));Oe.replaceChildren(),Mt.slice(0,240).forEach((Bt)=>{let Xt=document.createElement("button");Xt.className="swatch"+(Bt.hex===I.color.toLowerCase()?" active":""),Xt.style.background=Bt.hex,Xt.title=`${Bt.name} (${Bt.hex})`,Xt.onclick=()=>{I.color=Bt.hex,ke()},Oe.append(Xt)})};yt(),ie.querySelector("#cSearch").oninput=(Be)=>{Re=Be.target.value,yt()},ie.querySelector("#cGroup").onchange=(Be)=>{De=Be.target.value,yt()};let Se=(Be,Mt)=>{let Bt=ie.querySelector(Be),Xt=Bt.nextElementSibling;Bt.oninput=()=>{let nn=+Bt.value;if(Xt)Xt.textContent=Math.round(nn*100)+"%";if(Mt==="metal")N.material.metalness=nn;else if(Mt==="rough")N.material.roughness=nn;else if(Mt==="opacity")N.material.opacity=nn,N.material.transparent=nn<1;else if(Mt==="emissiveIntensity")N.material.emissiveIntensity=nn},Bt.onchange=()=>{I[Mt]=+Bt.value,ke()}};Se("#mMetal","metal"),Se("#mRough","rough"),Se("#mOpac","opacity"),Se("#mEmInt","emissiveIntensity"),ie.querySelector("#mEm").onchange=(Be)=>{I.emissive=Be.target.value,ke()}}else if(J==="anim"){if(!I.anim)I.anim={type:"none",speed:1,amp:0.5,axis:"y",easing:"sine",keys:[]};let ie=I.anim,ne=document.createElement("div");ne.style.display="flex",ne.style.flexDirection="column",ne.style.gap="9px",ne.innerHTML=`
        <div class="prop-row"><label>Mode</label>
          <select class="prop-select" id="aType">
            <option value="none" ${ie.type==="none"?"selected":""}>Tidak ada</option>
            <option value="spin" ${ie.type==="spin"?"selected":""}>Putar (Spin)</option>
            <option value="float" ${ie.type==="float"?"selected":""}>Melayang (Float)</option>
            <option value="bounce" ${ie.type==="bounce"?"selected":""}>Memantul (Bounce)</option>
            <option value="pulse" ${ie.type==="pulse"?"selected":""}>Denyut (Pulse)</option>
            <option value="sway" ${ie.type==="sway"?"selected":""}>Ayun (Sway)</option>
            <option value="orbit" ${ie.type==="orbit"?"selected":""}>Orbit</option>
            <option value="keyframes" ${ie.type==="keyframes"?"selected":""}>Timeline Keyframes (${ie.keys?.length||0})</option>
          </select>
        </div>
        <div class="prop-row"><label>Sumbu</label>
          <select class="prop-select" id="aAxis">
            <option value="x" ${ie.axis==="x"?"selected":""}>X</option>
            <option value="y" ${ie.axis==="y"?"selected":""}>Y</option>
            <option value="z" ${ie.axis==="z"?"selected":""}>Z</option>
          </select>
        </div>
        <div class="prop-row"><label>Easing</label>
          <select class="prop-select" id="aEase">
            <option value="sine" ${ie.easing==="sine"?"selected":""}>Sine</option>
            <option value="linear" ${ie.easing==="linear"?"selected":""}>Linear</option>
            <option value="easeInOut" ${ie.easing==="easeInOut"?"selected":""}>Ease In-Out</option>
            <option value="bounce" ${ie.easing==="bounce"?"selected":""}>Bounce</option>
          </select>
        </div>
        <div class="prop-row"><label>Cepat</label><div class="range-row"><input type="range" id="aSpeed" min="0.1" max="8" step="0.1" value="${ie.speed??1}"><span>${(ie.speed??1).toFixed(1)}x</span></div></div>
        <div class="prop-row"><label>Jarak</label><div class="range-row"><input type="range" id="aAmp" min="0.05" max="4" step="0.05" value="${ie.amp??0.5}"><span>${(ie.amp??0.5).toFixed(2)}</span></div></div>
        <div class="btn-pair">
          <button class="prop-btn active" id="aPlayBtn">${Fe?"Jeda Animasi":"Putar Animasi"}</button>
          <button class="prop-btn" id="aAddKey">+ Keyframe (${Q.toFixed(2)}s)</button>
          <button class="prop-btn" id="aOpenTl">Buka Timeline</button>
          <button class="prop-btn danger" id="aClear">Hapus Animasi</button>
        </div>
      `,g.append(ne),ne.querySelector("#aType").onchange=(_e)=>{ie.type=_e.target.value,ke()},ne.querySelector("#aAxis").onchange=(_e)=>{ie.axis=_e.target.value,ke()},ne.querySelector("#aEase").onchange=(_e)=>{ie.easing=_e.target.value,ke()},ne.querySelector("#aSpeed").onchange=(_e)=>{ie.speed=+_e.target.value,ke()},ne.querySelector("#aAmp").onchange=(_e)=>{ie.amp=+_e.target.value,ke()},ne.querySelector("#aPlayBtn").onclick=()=>ee(),ne.querySelector("#aAddKey").onclick=()=>se(z,Q),ne.querySelector("#aOpenTl").onclick=()=>ue("animate"),ne.querySelector("#aClear").onclick=()=>{I.anim={type:"none",speed:1,amp:0.5,axis:"y",easing:"sine",keys:[]},ke()}}}o("#propTabs").querySelectorAll("[data-ptab]").forEach((I)=>{I.onclick=()=>{J=I.dataset.ptab,o("#propTabs").querySelectorAll("[data-ptab]").forEach((N)=>N.classList.toggle("active",N===I)),G()}});function re(I){if(z=I,I>=0&&y.children[I]&&X!=="select"&&!s[I]?.locked)R.attach(y.children[I]);else R.detach();b(),G(),pe()}function se(I,N){if(I<0||!s[I])return;let ie=s[I];if(!ie.anim)ie.anim={type:"keyframes",speed:1,amp:0.5,axis:"y",easing:"sine",keys:[]};ie.anim.type="keyframes";let ne=Math.round(N*20)/20;ie.anim.keys=(ie.anim.keys||[]).filter((_e)=>Math.abs(_e.t-ne)>0.02),ie.anim.keys.push({t:ne,p:[...ie.p],r:[...ie.r],s:[...ie.s]}),ie.anim.keys.sort((_e,ct)=>_e.t-ct.t),ke()}function fe(I,N){if(I<0||!s[I]?.anim?.keys)return;s[I].anim.keys=s[I].anim.keys.filter((ie)=>Math.abs(ie.t-N)>0.06),ke()}function pe(){if(S.textContent=`${Q.toFixed(2)} / ${ce.toFixed(2)} s`,o("#tlPlay").innerHTML=`${yn(Fe?"pause":"play",13)} ${Fe?"Jeda":"Putar"}`,o("#tlPlay").classList.toggle("active",Fe),_.hidden)return;f.replaceChildren();let I=Math.min(100,Math.max(0,Q/ce*100));s.forEach((N,ie)=>{let ne=document.createElement("div");ne.className="tl-row"+(ie===z?" active":""),ne.innerHTML=`<div class="tl-label">${It(N.name)}</div><div class="tl-lane"></div>`;let _e=ne.querySelector(".tl-lane");(N.anim?.keys||[]).forEach((Oe)=>{let yt=Math.min(100,Math.max(0,Oe.t/ce*100)),Se=document.createElement("div");Se.className="tl-key",Se.style.left=yt+"%",Se.title=`Keyframe ${Oe.t.toFixed(2)}s`,_e.append(Se)});let ct=document.createElement("div");ct.className="tl-playhead",ct.style.left=I+"%",_e.append(ct),_e.onclick=(Oe)=>{let yt=_e.getBoundingClientRect();Q=Math.max(0,Math.min(ce,(Oe.clientX-yt.left)/yt.width*ce)),re(ie),Z(Q)},ne.querySelector(".tl-label").onclick=()=>re(ie),f.append(ne)})}function Z(I){s.forEach((N,ie)=>{let ne=y.children[ie];if(!ne)return;let _e=N.anim;if(!_e||_e.type==="none"){if(!et||ie!==z)ne.position.fromArray(N.p),ne.rotation.fromArray(N.r),ne.scale.fromArray(N.s);return}let ct=_e.speed??1,Oe=_e.amp??0.5,yt=_e.axis==="x"?0:_e.axis==="z"?2:1;if(_e.type==="keyframes"&&_e.keys?.length){let Se=_e.keys;if(Se.length===1||I<=Se[0].t)ne.position.fromArray(Se[0].p||N.p),ne.rotation.fromArray(Se[0].r||N.r),ne.scale.fromArray(Se[0].s||N.s);else if(I>=Se[Se.length-1].t){let Be=Se[Se.length-1];ne.position.fromArray(Be.p||N.p),ne.rotation.fromArray(Be.r||N.r),ne.scale.fromArray(Be.s||N.s)}else for(let Be=0;Be<Se.length-1;Be++)if(I>=Se[Be].t&&I<=Se[Be+1].t){let Mt=Vx((I-Se[Be].t)/Math.max(0.0001,Se[Be+1].t-Se[Be].t),_e.easing||"sine");ne.position.fromArray(wc(Se[Be].p||N.p,Se[Be+1].p||N.p,Mt)),ne.rotation.fromArray(wc(Se[Be].r||N.r,Se[Be+1].r||N.r,Mt)),ne.scale.fromArray(wc(Se[Be].s||N.s,Se[Be+1].s||N.s,Mt));break}}else if(_e.type==="spin"){let Se=[...N.r];Se[yt]+=I*ct*2.2,ne.position.fromArray(N.p),ne.rotation.fromArray(Se),ne.scale.fromArray(N.s)}else if(_e.type==="float"){let Se=[...N.p];Se[1]+=Math.sin(I*ct*3)*Oe,ne.position.fromArray(Se),ne.rotation.fromArray(N.r),ne.scale.fromArray(N.s)}else if(_e.type==="bounce"){let Se=[...N.p];Se[1]+=Math.abs(Math.sin(I*ct*3.5))*Oe*1.4,ne.position.fromArray(Se),ne.rotation.fromArray(N.r),ne.scale.fromArray(N.s)}else if(_e.type==="pulse"){let Se=1+Math.sin(I*ct*4)*Oe*0.35;ne.position.fromArray(N.p),ne.rotation.fromArray(N.r),ne.scale.set(N.s[0]*Se,N.s[1]*Se,N.s[2]*Se)}else if(_e.type==="sway"){let Se=[...N.r];Se[yt]+=Math.sin(I*ct*3)*Oe,ne.position.fromArray(N.p),ne.rotation.fromArray(Se),ne.scale.fromArray(N.s)}else if(_e.type==="orbit"){let Se=I*ct*1.8;ne.position.set(N.p[0]+Math.cos(Se)*Oe*2,N.p[1],N.p[2]+Math.sin(Se)*Oe*2),ne.rotation.fromArray(N.r),ne.scale.fromArray(N.s)}})}function ee(){if(Fe=!Fe,de=performance.now(),!Fe)Z(Q);if(pe(),J==="anim")G()}o("#tlPlay").onclick=ee,o("#tlReset").onclick=()=>{Q=0,Z(0),pe()},o("#tlLoop").onclick=(I)=>{ut=!ut,I.currentTarget.classList.toggle("active",ut)},o("#tlAddKey").onclick=()=>se(z,Q),o("#tlDelKey").onclick=()=>fe(z,Q),o("#tlDur").onchange=(I)=>{ce=Math.max(0.5,Math.min(30,+I.target.value||2)),pe()};function me(I,N){return h.innerHTML=`
      <div class="modal-hd">
        <h3>${It(I)}</h3>
        <button class="rf-mini-btn" id="mClose">Tutup</button>
      </div>
      <div class="modal-body" id="mBody">${N}</div>
    `,h.querySelector("#mClose").onclick=()=>h.close(),h.showModal(),h.querySelector("#mBody")}function Xe(I,N=`Tambah Objek (${On.size.toLocaleString("id-ID")} Bentuk)`){let ie=["Semua",...new Set([...On.values()].map((Se)=>Se.group))],ne="Semua",_e=me(N,`
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <input class="prop-input" id="sSearch" placeholder="Cari di ${On.size} bentuk (balok, tangga, bintang, roda gigi, kristal, simpul…)" style="flex:1;height:38px">
        ${I?"":'<button class="mcp-btn primary" id="sAvatar">+ Karakter Dummy</button>'}
      </div>
      <div class="cat-pills" id="sCats">${ie.map((Se)=>`<button class="cat-pill ${Se==="Semua"?"active":""}" data-g="${It(Se)}">${It(Se)}</button>`).join("")}</div>
      <div class="lib-grid" id="sGrid"></div>
    `),ct=_e.querySelector("#sSearch"),Oe=_e.querySelector("#sGrid");if(!I)_e.querySelector("#sAvatar").onclick=()=>gt(...bc());let yt=()=>{let Se=ct.value.trim().toLowerCase();Oe.replaceChildren();let Be=0;for(let[Mt,Bt]of On){if(ne!=="Semua"&&Bt.group!==ne)continue;if(Se&&!Mt.toLowerCase().includes(Se)&&!Bt.group.toLowerCase().includes(Se))continue;let Xt=document.createElement("button");if(Xt.className="lib-card",Xt.innerHTML=`<strong>${It(Mt)}</strong><small>${It(Bt.group)}</small>`,Xt.onclick=()=>{if(I)I(Mt),h.close();else gt(Bs(Mt,"#e53955",[0,1,0]))},Oe.append(Xt),++Be>=220)break}if(!Be)Oe.innerHTML='<div style="color:var(--muted);padding:16px">Tidak ada bentuk yang cocok.</div>'};_e.querySelectorAll("[data-g]").forEach((Se)=>{Se.onclick=()=>{ne=Se.dataset.g,_e.querySelectorAll("[data-g]").forEach((Be)=>Be.classList.toggle("active",Be===Se)),yt()}}),ct.oninput=yt,yt(),ct.focus()}function P(){me("Ekspor Proyek 3D",`
      <p style="margin:0;color:var(--muted)">Pilih format ekspor. Gunakan <strong>.glb</strong> untuk Roblox Studio &amp; web 3D, atau <strong>.blend</strong> untuk membuka langsung di Blender 4.3.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px">
        <button class="lib-card" data-ext="glb"><strong>.GLB (Disarankan)</strong><small>Roblox Studio, Blender, Unity</small></button>
        <button class="lib-card" data-ext="blend"><strong>.BLEND (Blender Asli)</strong><small>Dirender oleh Blender 4.3.2</small></button>
        <button class="lib-card" data-ext="obj"><strong>.OBJ (Geometri)</strong><small>Format mesh universal</small></button>
        <button class="lib-card" data-ext="json"><strong>.JSON (Cadangan)</strong><small>Simpan data proyek mentah</small></button>
      </div>
    `).querySelectorAll("[data-ext]").forEach((N)=>{N.onclick=async()=>{let ie=N.dataset.ext;try{let ne;if(ie==="blend"){if(await qe,ft)throw Error("Simpan proyek terlebih dahulu");Ue("Blender sedang menyiapkan file .blend…"),ne=await n("blend",{})}else if(ie==="glb")ne=await new ns().parseAsync(y,{binary:!0});else if(ie==="obj")ne=new Sc().parse(y);else ne=JSON.stringify(s,null,2);let _e=document.createElement("a");_e.href=URL.createObjectURL(new Blob([ne])),_e.download="Ruhendar."+ie,_e.click(),setTimeout(()=>URL.revokeObjectURL(_e.href),30000),h.close(),Ue(`File Ruhendar.${ie} siap diunduh`)}catch(ne){Ue(ne.message),h.close()}}})}async function K(){let I=me("MCP AI Hub • Koneksi, Token & Aktivitas Live",'<div style="padding:20px;color:var(--muted)">Memuat data MCP…</div>'),N=!1;async function ie(){let ne=await fetch("/mcp/status");if(!ne.ok){I.innerHTML='<div style="color:var(--red)">Gagal memuat status MCP.</div>';return}let _e=await ne.json();lt=_e;let ct=_e.token||"";I.innerHTML=`
        <div class="mcp-grid">
          <div class="mcp-card">
            <h4>
              <span>Token MCP Permanen</span>
              <span class="mcp-badge">${_e.toolCount.toLocaleString("id-ID")} Tools</span>
            </h4>
            <p style="margin:0;font-size:12px;color:var(--muted)">Token <strong>tidak akan pernah berubah otomatis</strong> saat halaman dibuka ulang. Hanya berubah jika kamu klik tombol <strong>New Token</strong>.</p>
            <div class="mcp-token-row">
              <input id="mcpTkOut" readonly type="${N?"text":"password"}" value="${It(ct||"Token dicabut")}">
              <button class="mcp-btn" id="mcpToggleTk">${N?"Sembunyi":"Lihat"}</button>
              <button class="mcp-btn" id="mcpCopyTk">Salin</button>
            </div>
            <div class="mcp-token-row">
              <input id="mcpEpOut" readonly value="${It(_e.endpoint)}">
              <button class="mcp-btn" id="mcpCopyEp">Salin URL</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="mcp-btn primary" id="mcpNewTk">New Token (Buat Baru)</button>
              <button class="mcp-btn danger" id="mcpRevokeTk">Cabut Token</button>
              <a class="mcp-btn" href="/mcp-ui" target="_blank" style="display:inline-flex;align-items:center;text-decoration:none">Buka Halaman /mcp-ui</a>
            </div>
          </div>

          <div class="mcp-card">
            <h4>
              <span>Konfirmasi Token MCP</span>
              <span class="mcp-badge idle">Verifikasi</span>
            </h4>
            <p style="margin:0;font-size:12px;color:var(--muted)">Masukkan token MCP lalu klik <strong>Konfirmasi</strong> untuk mengecek status koneksi &amp; otorisasi.</p>
            <div class="mcp-token-row">
              <input id="mcpVerifyIn" type="password" placeholder="Tempel token MCP di sini…" value="${It(ct)}">
              <button class="mcp-btn green" id="mcpVerifyBtn">Konfirmasi</button>
            </div>
            <div id="mcpVerifyMsg" style="font-size:12px;min-height:18px;color:var(--muted)"></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto">
              <button class="mcp-btn green" id="mcpTestGpt">Simulasi lokal</button>
              <button class="mcp-btn" id="mcpReload">Muat Ulang</button>
            </div>
          </div>
        </div>

        <div class="mcp-card">
          <h4>
            <span>List Connect (AI Terhubung: ChatGPT, Claude, Cursor, dll)</span>
            <span class="mcp-badge ${_e.onlineCount?"":"idle"}">${_e.onlineCount} online • ${_e.clients.length} total</span>
          </h4>
          <div class="client-list">
            ${_e.clients.length?_e.clients.map((Oe)=>`
              <div class="client-row">
                <div class="client-meta">
                  <strong>${It(Oe.name)} <span class="mcp-badge ${Oe.online?"":"idle"}">${Oe.online?"Online":"Idle"}</span></strong>
                  <small>${Oe.req_count} request • Terakhir ${Yd(Oe.last_seen)} • IP ${It(Oe.ip||"-")}</small>
                </div>
                <button class="mcp-btn danger" data-disc="${It(Oe.id)}">Putuskan</button>
              </div>
            `).join(""):'<div style="color:var(--muted);font-size:12.5px;padding:8px">Belum ada klien AI terhubung. Sambungkan ChatGPT/Claude ke endpoint di atas atau klik <strong>Simulasi lokal</strong>.</div>'}
          </div>
        </div>

        <div class="mcp-card">
          <h4>
            <span>Aktivitas MCP (Kirim &amp; Respon)</span>
            <button class="mcp-btn danger" id="mcpClearLogs">Bersihkan Log</button>
          </h4>
          <div class="log-list">
            ${_e.logs.length?_e.logs.map((Oe)=>`
              <div class="log-item">
                <div class="log-top">
                  <div><strong>${It(Oe.client_name)}</strong> <code>${It(Oe.tool||Oe.method)}</code></div>
                  <div style="display:flex;gap:6px;align-items:center">
                    <span class="mcp-badge ${Oe.status==="OK"?"":"err"}">${It(Oe.status)} • ${Oe.ms} ms</span>
                    <small style="color:var(--dim);font-family:var(--mono)">${Yd(Oe.created_at)}</small>
                  </div>
                </div>
                <div class="log-io">
                  <div><small>KIRIM (REQUEST)</small><pre>${It(Zd(Oe.req_json))}</pre></div>
                  <div><small>RESPON (RESPONSE)</small><pre>${It(Zd(Oe.res_json))}</pre></div>
                </div>
              </div>
            `).join(""):'<div style="color:var(--muted);font-size:12.5px;padding:8px">Belum ada aktivitas kirim/respon MCP.</div>'}
          </div>
        </div>
      `,I.querySelector("#mcpToggleTk").onclick=()=>{N=!N,ie()},I.querySelector("#mcpCopyTk").onclick=async()=>{if(await qd(ct))Ue("Token MCP disalin")},I.querySelector("#mcpCopyEp").onclick=async()=>{if(await qd(_e.endpoint))Ue("URL /mcp disalin")},I.querySelector("#mcpNewTk").onclick=async()=>{if(!confirm("Buat token MCP baru? Token lama akan langsung berhenti bekerja."))return;await n("key",{action:"new"}),N=!0,await ie(),it()},I.querySelector("#mcpRevokeTk").onclick=async()=>{if(!confirm("Cabut token MCP sekarang?"))return;await n("key",{action:"revoke"}),await ie(),it()},I.querySelector("#mcpVerifyBtn").onclick=async()=>{let Oe=I.querySelector("#mcpVerifyMsg"),yt=I.querySelector("#mcpVerifyIn").value;Oe.style.color="var(--muted)",Oe.textContent="Memverifikasi…";let Se=await fetch("/mcp/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({token:yt})}),Be=await Se.json();if(!Se.ok)Oe.style.color="var(--red)",Oe.textContent=Be.error||"Token tidak valid";else Oe.style.color="var(--green)",Oe.textContent=`Terkonfirmasi! Akun ${Be.email} • ${Be.toolCount} MCP tools aktif.`},I.querySelector("#mcpTestGpt").onclick=async()=>{await n("mcp/test",{client:"ChatGPT"}),await ie(),it()},I.querySelector("#mcpReload").onclick=ie,I.querySelector("#mcpClearLogs").onclick=async()=>{await n("mcp/clear-logs",{}),await ie()},I.querySelectorAll("[data-disc]").forEach((Oe)=>{Oe.onclick=async()=>{await n("mcp/disconnect",{client_id:Oe.dataset.disc}),await ie(),it()}})}await ie()}let ae=[["home","Home"],["model","Model"],["animate","Animate"],["view","View"],["mcp","MCP AI"]];function ue(I){if(k=I,_.hidden=I!=="animate",I==="mcp")K();Te(),xe(),pe()}function Te(){let I=o("#topTabs");I.replaceChildren(),ae.forEach(([N,ie])=>{let ne=document.createElement("button");ne.className="rf-tab"+(k===N?" active":""),ne.textContent=ie,ne.onclick=()=>ue(N),I.append(ne)})}function xe(){let I=o("#ribbon");I.replaceChildren();let N=(ne,_e,ct,Oe={})=>{let yt=document.createElement("button");yt.className="rf-rib-btn"+(Oe.active?" active":"")+(Oe.danger?" danger":""),yt.innerHTML=`${yn(ne,18,Oe.color||"currentColor")}<span>${_e}</span>`,yt.onclick=ct,I.append(yt)},ie=()=>{let ne=document.createElement("div");ne.className="rf-sep",I.append(ne)};if(k==="home"||k==="mcp")N("select","Select",()=>he("select"),{active:X==="select"}),N("move","Move",()=>he("translate"),{active:X==="translate",color:"#38bdf8"}),N("rotate","Rotate",()=>he("rotate"),{active:X==="rotate",color:"#38bdf8"}),N("scale","Scale",()=>he("scale"),{active:X==="scale",color:"#38bdf8"}),ie(),N("plus","+ Objek",()=>Xe(),{color:"#34d399"}),N("user","Dummy",()=>gt(...bc()),{color:"#34d399"}),N("copy","Duplikat",()=>Ke()),N("trash","Hapus",()=>Ze(),{danger:!0,color:"#f87171"}),ie(),N("snap","Snap",ge,{active:j}),N("grid","Grid",rt,{active:Me}),ie(),N("plug","MCP Hub",K,{color:"#34d399"}),N("dl","Export",P,{color:"#f5b942"});else if(k==="model")N("cube","Ubah Bentuk",()=>z>=0&&Xe((ne)=>{s[z].kind=ne,ke()},"Ubah Bentuk Objek"),{color:"#a78bfa"}),N("spark","Smooth",()=>{if(s[z])s[z].flat=!1,ke()}),N("grid","Flat",()=>{if(s[z])s[z].flat=!0,ke()}),N("copy","Duplikat",()=>Ke()),N("trash","Hapus",()=>Ze(),{danger:!0,color:"#f87171"}),ie(),N("plus","Balok 2x2",()=>gt(Bs("Balok 2x2x2","#38bdf8",[0,1,0])),{color:"#34d399"}),N("plus","Bintang",()=>gt(Bs("Bintang 5","#f5b942",[0,1,0])),{color:"#34d399"}),N("plus","Roda Gigi",()=>gt(Bs("Roda Gigi 12","#a78bfa",[0,1,0])),{color:"#34d399"});else if(k==="animate"){N(Fe?"pause":"play",Fe?"Jeda":"Putar",ee,{active:Fe,color:"#34d399"}),N("key","+ Keyframe",()=>se(z,Q),{color:"#f5b942"}),N("trash","Hapus Key",()=>fe(z,Q),{danger:!0,color:"#f87171"}),ie();let ne=(_e)=>{if(!s[z])return;s[z].anim={...s[z].anim||{keys:[],easing:"sine"},type:_e,speed:1.2,amp:0.5,axis:"y"},Fe=!0,ke()};N("rotate","Putar Y",()=>ne("spin"),{color:"#38bdf8"}),N("spark","Melayang",()=>ne("float"),{color:"#a78bfa"}),N("move","Mantul",()=>ne("bounce"),{color:"#34d399"}),N("scale","Denyut",()=>ne("pulse"),{color:"#f5b942"})}else if(k==="view")N("cam","Depan",()=>A("front")),N("cam","Kanan",()=>A("right")),N("cam","Atas",()=>A("top")),N("cam","Fokus",()=>A("focus")),N("cam","Semua",()=>A("all")),ie(),N("grid","Grid",rt,{active:Me}),N("sun",te?"Langit Terang":"Studio Gelap",He),N("panel","Panel",Ee)}function Ne(){let I=o("#leftBar");I.replaceChildren(),[["select","Pilih",()=>he("select"),X==="select"],["move","Geser",()=>he("translate"),X==="translate"],["rotate","Putar",()=>he("rotate"),X==="rotate"],["scale","Skala",()=>he("scale"),X==="scale"],["plus","Tambah",()=>Xe(),!1],["copy","Copy",()=>Ke(),!1],["trash","Hapus",()=>Ze(),!1,!0],["cam","Fokus",()=>Ot(!1),!1]].forEach(([ie,ne,_e,ct,Oe])=>{let yt=document.createElement("button");yt.className="rf-tool"+(ct?" active":"")+(Oe?" danger":""),yt.innerHTML=`${yn(ie,17)}<span>${ne}</span>`,yt.onclick=_e,I.append(yt)})}function ge(){j=!j,R.setTranslationSnap(j?0.25:null),R.setRotationSnap(j?Math.PI/12:null),R.setScaleSnap(j?0.25:null),o("#vpSnap").classList.toggle("active",j),xe()}function rt(){Me=!Me,L.visible=Me,D.visible=Me,H.visible=Me,o("#vpGrid").classList.toggle("active",Me),xe()}function He(){te=!te,l.classList.toggle("dark-sky",te),xe()}function Ee(){a.classList.toggle("dock-hidden")}o("#btnUndo").onclick=()=>F(oe,Le),o("#btnRedo").onclick=()=>F(Le,oe),o("#btnMcpPill").onclick=K,o("#vpOnlinePill").onclick=K,o("#btnSky").onclick=He,o("#btnDock").onclick=Ee,o("#btnExport").onclick=P,o("#btnLogout").onclick=async()=>{if(await qe,!ft)i();else Ue("Unduh proyek sebelum keluar.")},o("#wsAdd").onclick=()=>Xe(),o("#wsDel").onclick=()=>Ze(),o("#vpSnap").onclick=ge,o("#vpGrid").onclick=rt,l.querySelectorAll("[data-shade]").forEach((I)=>{I.onclick=()=>{be=I.dataset.shade,l.querySelectorAll("[data-shade]").forEach((N)=>N.classList.toggle("active",N===I)),y.children.forEach((N,ie)=>Ht(N,s[ie]))}}),l.querySelectorAll("[data-cam]").forEach((I)=>{I.onclick=()=>A(I.dataset.cam)}),R.addEventListener("dragging-changed",(I)=>{if(et=I.value,v.enabled=!et,!et&&R.object&&z>=0){let N=R.object;if(Object.assign(s[z],{p:N.position.toArray(),r:N.rotation.toArray().slice(0,3),s:N.scale.toArray()}),oe.push(We),oe.length>50)oe.shift();Le=[],Ve(),G()}});let ot=null;p.addEventListener("pointerdown",(I)=>{ot=R.axis?null:[I.clientX,I.clientY]}),p.addEventListener("pointerup",(I)=>{if(!ot||Math.hypot(I.clientX-ot[0],I.clientY-ot[1])>5)return;let N=p.getBoundingClientRect(),ie=new Ds;ie.setFromCamera({x:(I.clientX-N.x)*2/N.width-1,y:1-(I.clientY-N.y)*2/N.height},T);let ne=ie.intersectObjects(y.children)[0];if(ne)re(y.children.indexOf(ne.object))}),window.addEventListener("keydown",(I)=>{if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)||h.open)return;let N=I.key.toLowerCase();if((I.ctrlKey||I.metaKey)&&N==="z")I.preventDefault(),F(oe,Le);else if((I.ctrlKey||I.metaKey)&&N==="y")I.preventDefault(),F(Le,oe);else if((I.ctrlKey||I.metaKey)&&N==="d")I.preventDefault(),Ke();else if(I.shiftKey&&N==="a")I.preventDefault(),Xe();else if(N==="g")he("translate");else if(N==="r")he("rotate");else if(N==="s")he("scale");else if(N==="f")Ot(!1);else if(N==="delete"||N==="backspace")Ze();else if(N===" ")I.preventDefault(),ee()}),E.setAnimationLoop((I)=>{let N=Math.min(0.1,(I-de)/1000);if(de=I,Fe){if(Q+=N,Q>ce)if(ut)Q%=ce;else Q=ce,Fe=!1;if(Z(Q),!_.hidden){S.textContent=`${Q.toFixed(2)} / ${ce.toFixed(2)} s`;let ie=Math.min(100,Math.max(0,Q/ce*100))+"%";f.querySelectorAll(".tl-playhead").forEach((ne)=>{ne.style.left=ie})}}if(v.update(),l.clientWidth)E.render(x,T)}),Te(),xe(),Ne(),Pt()}export{gS as start};
