var js={Api:"#ff832a",Salju:"#ffffff",Portal:"#a385ff",Hujan:"#53aaff",Percikan:"#ffd563",Aura:"#38efc3",Bintang:"#ffe496","Kunang-kunang":"#d9f95c",Tornado:"#89caff",Galaksi:"#d388ff",Petir:"#b7efff",Gelembung:"#76eaff",KembangApi:"#ff598c",DNA:"#60ffd3",Ombak:"#408fff",Meteor:"#ffb15a"};function co(e){return{type:e,color:js[e],speed:1,size:1,count:140}}var va="188",gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ch=0,Go=1,Ih=2;var fr=1,Ma=2,Es=3,Rs=0,en=1,tn=2,Bi=0,ki=1,pr=2,Ho=3,Vo=4,Ph=5;var Cs=100,Lh=101,Dh=102,Nh=103,Uh=104,Fh=200,Oh=201,Bh=202,kh=203,zh=204,Gh=205,Hh=206,Vh=207,Wh=208,Xh=209,qh=210,Yh=211,Zh=212,$h=213,Kh=214,Jh=0,jh=1,Qh=2,Wo=3,eu=4,tu=5,nu=6,iu=7,su=0,ru=1,au=2,zn=0,Xo=1,qo=2,Yo=3,Zo=4,$o=5,Ko=6,Jo=7;var zi=301,xi=302,mr=303,gr=304,yi=1000,Is=1001,Sa=1002,jt=1003,Ps=1004;var _r=1005;var nn=1006,ba=1007;var vi=1008;var Cn=1009,ou=1010,lu=1011,xr=1012,jo=1013,Mi=1014,mn=1015,Gn=1016,Qo=1017,el=1018,Gi=1020,cu=35902,hu=35899,uu=1021,du=1022,In=1023,Hi=1026,si=1027,fu=1028,tl=1029,Vi=1030,nl=1031;var il=1033,wa=33776,Ta=33777,Aa=33778,Ea=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,Ra=37490,fl=37491,pl=37808,ml=37809,gl=37810,_l=37811,xl=37812,yl=37813,vl=37814,Ml=37815,Sl=37816,bl=37817,wl=37818,Tl=37819,Al=37820,El=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Ll=36284,Ca=36285,Dl=36286;var Nl=2300,Ul=2301;var Fl=0,pu=1,ri="",ai="srgb",Ol="srgb-linear",Bl="linear",wt="srgb";var mu=512,gu=513,_u=514,kl=515,xu=516,yu=517,zl=518,Gl=519;var Hl="300 es",Vl=2000;function pf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var mf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")mf.Float16Array=Float16Array;function gf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function cr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function vu(){let e=cr("canvas");return e.style.display="block",e}var Hc={},bs=null;function Wl(...e){let t="THREE."+e.shift();if(bs)bs("log",t,...e);else console.log(t,...e)}function Mu(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Je(...e){e=Mu(e);let t="THREE."+e.shift();if(bs)bs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Qe(...e){e=Mu(e);let t="THREE."+e.shift();if(bs)bs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function kn(...e){let t=e.join(" ");if(t in Hc)return;Hc[t]=!0,Je(...e)}function Su(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var bu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Hn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vc=1234567,rr=Math.PI/180,ws=180/Math.PI;function Wi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[e&255]+$t[e>>8&255]+$t[e>>16&255]+$t[e>>24&255]+"-"+$t[t&255]+$t[t>>8&255]+"-"+$t[t>>16&15|64]+$t[t>>24&255]+"-"+$t[n&63|128]+$t[n>>8&255]+"-"+$t[n>>16&255]+$t[n>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function ht(e,t,n){return Math.max(t,Math.min(n,e))}function Xl(e,t){return(e%t+t)%t}function _f(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function xf(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function ar(e,t,n){return(1-n)*e+n*t}function yf(e,t,n,i){return ar(e,t,1-Math.exp(-n*i))}function vf(e,t=1){return t-Math.abs(Xl(e,t*2)-t)}function Mf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Sf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function bf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function wf(e,t){return e+Math.random()*(t-e)}function Tf(e){return e*(0.5-Math.random())}function Af(e){if(e!==void 0)Vc=e;let t=Vc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ef(e){return e*rr}function Rf(e){return e*ws}function Cf(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function If(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function yr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Pf(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*p,l*f,o*c);break;case"YXY":e.set(l*f,o*h,l*p,o*c);break;case"ZYZ":e.set(l*p,l*f,o*h,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ql(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=ql(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Tu(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=ql(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Si={DEG2RAD:rr,RAD2DEG:ws,generateUUID:Wi,clamp:ht,euclideanModulo:Xl,mapLinear:_f,inverseLerp:xf,lerp:ar,damp:yf,pingpong:vf,smoothstep:Mf,smootherstep:Sf,randInt:bf,randFloat:wf,randFloatSpread:Tf,seededRandom:Af,degToRad:Ef,radToDeg:Rf,isPowerOfTwo:Cf,ceilPowerOfTwo:If,floorPowerOfTwo:yr,setQuaternionFromProperEuler:Pf,normalize:Tu,denormalize:wu};class de{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],f=s[r+2],p=s[r+3];if(h!==p||o!==d||l!==u||c!==f){let y=o*d+l*u+c*f+h*p;if(y<0)d=-d,u=-u,f=-f,p=-p,y=-y;let _=1-a;if(y<0.9995){let g=Math.acos(y),S=Math.sin(g);_=Math.sin(_*g)/S,a=Math.sin(a*g)/S,o=o*_+d*a,l=l*_+u*a,c=c*_+f*a,h=h*_+p*a}else{o=o*_+d*a,l=l*_+u*a,c=c*_+f*a,h=h*_+p*a;let g=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=g,l*=g,c*=g,h*=g}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*u-l*d,e[t+1]=o*f+c*d+l*h-a*u,e[t+2]=l*f+c*u+a*d-o*h,e[t+3]=c*f-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"YXZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"ZXY":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"ZYX":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"YZX":this._x=d*c*h+l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h-d*u*f;break;case"XZY":this._x=d*c*h-l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h+d*u*f;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ho=new P,Wc=new Pt;class rt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],f=n[8],p=i[0],y=i[3],_=i[6],g=i[1],S=i[4],x=i[7],M=i[2],A=i[5],E=i[8];return s[0]=r*p+a*g+o*M,s[3]=r*y+a*S+o*A,s[6]=r*_+a*x+o*E,s[1]=l*p+c*g+h*M,s[4]=l*y+c*S+h*A,s[7]=l*_+c*x+h*E,s[2]=d*p+u*g+f*M,s[5]=d*y+u*S+f*A,s[8]=d*_+u*x+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,f=t*h+n*d+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return e[0]=h*p,e[1]=(i*l-c*n)*p,e[2]=(a*n-i*r)*p,e[3]=d*p,e[4]=(c*t-i*o)*p,e[5]=(i*s-a*t)*p,e[6]=u*p,e[7]=(n*o-l*t)*p,e[8]=(r*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uo.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var uo=new rt,Xc=new rt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),qc=new rt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Lf(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ft=Lf();function ii(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ss(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var cs;class vr{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(cs===void 0)cs=cr("canvas");cs.width=e.width,cs.height=e.height;let i=cs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ii(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ii(t[n]/255)*255);else t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Df=0;class bi{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(fo(i[r].image));else s.push(fo(i[r]))}else s=fo(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function fo(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return vr.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Je("Texture: Unable to serialize Texture."),{}}var Nf=0,po=new P;class Zt extends Hn{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Zt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Wi(),this.name="",this.source=new bi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=300;Zt.DEFAULT_ANISOTROPY=1;class Rt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],f=o[9],p=o[2],y=o[6],_=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-p)<0.01&&Math.abs(f-y)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+p)<0.1&&Math.abs(f+y)<0.1&&Math.abs(l+u+_-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(u+1)/2,M=(_+1)/2,A=(c+d)/4,E=(h+p)/4,m=(f+y)/4;if(S>x&&S>M)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=A/n,s=E/n;else if(x>M)if(x<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(x),n=A/i,s=m/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=E/s,i=m/s;return this.set(n,i,s,t),this}let g=Math.sqrt((y-f)*(y-f)+(h-p)*(h-p)+(d-c)*(d-c));if(Math.abs(g)<0.001)g=1;return this.x=(y-f)/g,this.y=(h-p)/g,this.z=(d-c)/g,this.w=Math.acos((l+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yl extends Hn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new bi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends Yl{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Ia extends Zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zl extends Zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class _t{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,f,p,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,f,p,y)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,f,p,y){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=a,_[13]=o,_[2]=l,_[6]=c,_[10]=h,_[14]=d,_[3]=u,_[7]=f,_[11]=p,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/hs.setFromMatrixColumn(e,0).length(),s=1/hs.setFromMatrixColumn(e,1).length(),r=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,f=a*c,p=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+f*l,t[5]=d-p*l,t[9]=-a*o,t[2]=p-d*l,t[6]=f+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,f=l*c,p=l*h;t[0]=d+p*a,t[4]=f*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-f,t[6]=p+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,f=l*c,p=l*h;t[0]=d-p*a,t[4]=-r*h,t[8]=f+u*a,t[1]=u+f*a,t[5]=r*c,t[9]=p-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,f=a*c,p=a*h;t[0]=o*c,t[4]=f*l-u,t[8]=d*l+p,t[1]=o*h,t[5]=p*l+d,t[9]=u*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,f=a*o,p=a*l;t[0]=o*c,t[4]=p-d*h,t[8]=f*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+f,t[10]=d-p*h}else if(e.order==="XZY"){let d=r*o,u=r*l,f=a*o,p=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+p,t[5]=r*c,t[9]=u*h-f,t[2]=f*h-u,t[6]=a*c,t[10]=p*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Ff)}lookAt(e,t,n){let i=this.elements;if(cn.subVectors(e,t),cn.lengthSq()===0)cn.z=1;if(cn.normalize(),di.crossVectors(n,cn),di.lengthSq()===0){if(Math.abs(n.z)===1)cn.x+=0.0001;else cn.z+=0.0001;cn.normalize(),di.crossVectors(n,cn)}return di.normalize(),zr.crossVectors(cn,di),i[0]=di.x,i[4]=zr.x,i[8]=cn.x,i[1]=di.y,i[5]=zr.y,i[9]=cn.y,i[2]=di.z,i[6]=zr.z,i[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],f=n[2],p=n[6],y=n[10],_=n[14],g=n[3],S=n[7],x=n[11],M=n[15],A=i[0],E=i[4],m=i[8],v=i[12],I=i[1],N=i[5],D=i[9],W=i[13],z=i[2],U=i[6],Z=i[10],ne=i[14],G=i[3],H=i[7],J=i[11],se=i[15];return s[0]=r*A+a*I+o*z+l*G,s[4]=r*E+a*N+o*U+l*H,s[8]=r*m+a*D+o*Z+l*J,s[12]=r*v+a*W+o*ne+l*se,s[1]=c*A+h*I+d*z+u*G,s[5]=c*E+h*N+d*U+u*H,s[9]=c*m+h*D+d*Z+u*J,s[13]=c*v+h*W+d*ne+u*se,s[2]=f*A+p*I+y*z+_*G,s[6]=f*E+p*N+y*U+_*H,s[10]=f*m+p*D+y*Z+_*J,s[14]=f*v+p*W+y*ne+_*se,s[3]=g*A+S*I+x*z+M*G,s[7]=g*E+S*N+x*U+M*H,s[11]=g*m+S*D+x*Z+M*J,s[15]=g*v+S*W+x*ne+M*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],f=e[3],p=e[7],y=e[11],_=e[15],g=o*u-l*d,S=a*u-l*h,x=a*d-o*h,M=r*u-l*c,A=r*d-o*c,E=r*h-a*c;return t*(p*g-y*S+_*x)-n*(f*g-y*M+_*A)+i*(f*S-p*M+_*E)-s*(f*x-p*A+y*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],f=e[12],p=e[13],y=e[14],_=e[15],g=t*a-n*r,S=t*o-i*r,x=t*l-s*r,M=n*o-i*a,A=n*l-s*a,E=i*l-s*o,m=c*p-h*f,v=c*y-d*f,I=c*_-u*f,N=h*y-d*p,D=h*_-u*p,W=d*_-u*y,z=g*W-S*D+x*N+M*I-A*v+E*m;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/z;return e[0]=(a*W-o*D+l*N)*U,e[1]=(i*D-n*W-s*N)*U,e[2]=(p*E-y*A+_*M)*U,e[3]=(d*A-h*E-u*M)*U,e[4]=(o*I-r*W-l*v)*U,e[5]=(t*W-i*I+s*v)*U,e[6]=(y*x-f*E-_*S)*U,e[7]=(c*E-d*x+u*S)*U,e[8]=(r*D-a*I+l*m)*U,e[9]=(n*I-t*D-s*m)*U,e[10]=(f*A-p*x+_*g)*U,e[11]=(h*x-c*A-u*g)*U,e[12]=(a*v-r*N-o*m)*U,e[13]=(t*N-n*v+i*m)*U,e[14]=(p*S-f*M-y*g)*U,e[15]=(c*M-h*S+d*g)*U,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,f=s*h,p=r*c,y=r*h,_=a*h,g=o*l,S=o*c,x=o*h,{x:M,y:A,z:E}=n;return i[0]=(1-(p+_))*M,i[1]=(u+x)*M,i[2]=(f-S)*M,i[3]=0,i[4]=(u-x)*A,i[5]=(1-(d+_))*A,i[6]=(y+g)*A,i[7]=0,i[8]=(f+S)*E,i[9]=(y-g)*E,i[10]=(1-(d+p))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=hs.set(i[0],i[1],i[2]).length(),a=hs.set(i[4],i[5],i[6]).length(),o=hs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;wn.copy(this);let l=1/r,c=1/a,h=1/o;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=c,wn.elements[5]*=c,wn.elements[6]*=c,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,t.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),f,p;if(o)f=s/(r-s),p=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),p=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),f,p;if(o)f=1/(r-s),p=r/(r-s);else if(a===2000)f=-2/(r-s),p=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),p=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var hs=new P,wn=new _t,Uf=new P(0,0,0),Ff=new P(1,1,1),di=new P,zr=new P,cn=new P,Yc=new _t,Zc=new Pt;class Rn{constructor(e=0,t=0,n=0,i=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ht(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ht(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-ht(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Mr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Of=0,$c=new P,us=new Pt,Kn=new _t,Gr=new P,Qs=new P,Bf=new P,kf=new Pt,Kc=new P(1,0,0),Jc=new P(0,1,0),jc=new P(0,0,1),Qc={type:"added"},zf={type:"removed"},ds={type:"childadded",child:null},mo={type:"childremoved",child:null},go=!0,_o=!0;class zt extends Hn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();let e=new P,t=new Rn,n=new Pt,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new rt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=go,this.matrixWorldAutoUpdate=_o,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(jc,e)}translateOnAxis(e,t){return $c.copy(e).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Gr.copy(e);else Gr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Kn.lookAt(Qs,Gr,this.up);else Kn.lookAt(Gr,Qs,this.up);if(this.quaternion.setFromRotationMatrix(Kn),i)Kn.extractRotation(i.matrixWorld),us.setFromRotationMatrix(Kn),this.quaternion.premultiply(us.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Qe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qc),ds.child=e,this.dispatchEvent(ds),ds.child=null;else Qe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),mo.child=e,this.dispatchEvent(mo),mo.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qc),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),go=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o=e}}zt.DEFAULT_UP=new P(0,1,0);class ni extends zt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Gf={type:"move"};class Sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let p of e.hand.values()){let y=t.getJointPose(p,n),_=this._getHandJoint(l,p);if(y!==null)_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius;_.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,f=0.005;if(l.inputState.pinching&&d>u+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Gf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function xo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=Xl(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=xo(r,s,e+0.3333333333333333),this.g=xo(r,s,e),this.b=xo(r,s,e-0.3333333333333333)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Au[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Je("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ft.workingToColorSpace(Kt.copy(this),e),Math.round(ht(Kt.r*255,0,255))*65536+Math.round(ht(Kt.g*255,0,255))*256+Math.round(ht(Kt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Kt.copy(this),t);let{r:n,g:i,b:s}=Kt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e="srgb"){ft.workingToColorSpace(Kt.copy(this),e);let{r:t,g:n,b:i}=Kt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Tn),e.getHSL(Ii),Tn.s===0)Tn.h=Ii.h;if(Ii.s===0)Ii.h=Tn.h;let n=ar(Tn.h,Ii.h,t),i=ar(Tn.s,Ii.s,t),s=ar(Tn.l,Ii.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Kt=new nt;nt.NAMES=Au;class Xi extends zt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var An=new P,Jn=new P,yo=new P,jn=new P,fs=new P,ps=new P,eh=new P,vo=new P,Mo=new P,So=new P,bo=new Rt,wo=new Rt,To=new Rt;class ti{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),An.subVectors(e,t),i.cross(An);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){An.subVectors(i,t),Jn.subVectors(n,t),yo.subVectors(e,t);let r=An.dot(An),a=An.dot(Jn),o=An.dot(yo),l=Jn.dot(Jn),c=Jn.dot(yo),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,f=(r*c-a*o)*d;return s.set(1-u-f,f,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,jn)===null)return!1;return jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,jn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,jn.x),o.addScaledVector(r,jn.y),o.addScaledVector(a,jn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return bo.setScalar(0),wo.setScalar(0),To.setScalar(0),bo.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,n),To.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(bo,s.x),r.addScaledVector(wo,s.y),r.addScaledVector(To,s.z),r}static isFrontFacing(e,t,n,i){return An.subVectors(n,t),Jn.subVectors(e,t),An.cross(Jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),An.cross(Jn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ti.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;fs.subVectors(i,n),ps.subVectors(s,n),vo.subVectors(e,n);let o=fs.dot(vo),l=ps.dot(vo);if(o<=0&&l<=0)return t.copy(n);Mo.subVectors(e,i);let c=fs.dot(Mo),h=ps.dot(Mo);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(fs,r);So.subVectors(e,s);let u=fs.dot(So),f=ps.dot(So);if(f>=0&&u<=f)return t.copy(s);let p=u*l-o*f;if(p<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(ps,a);let y=c*f-u*h;if(y<=0&&h-c>=0&&u-f>=0)return eh.subVectors(s,i),a=(h-c)/(h-c+(u-f)),t.copy(i).addScaledVector(eh,a);let _=1/(y+p+d);return r=p*_,a=d*_,t.copy(n).addScaledVector(fs,r).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _n{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,En);else En.fromBufferAttribute(s,r);En.applyMatrix4(e.matrixWorld),this.expandByPoint(En)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Hr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Hr.copy(n.boundingBox)}Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(er),Vr.subVectors(this.max,er),ms.subVectors(e.a,er),gs.subVectors(e.b,er),_s.subVectors(e.c,er),!Ao(Hf,ms,gs,_s,Vr))return!1;fi.subVectors(gs,ms),pi.subVectors(_s,gs),Pi.subVectors(ms,_s);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Pi.z,Pi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Pi.z,0,-Pi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Pi.y,Pi.x,0];if(!Ao(t,ms,gs,_s,Vr))return!1;return Wr.crossVectors(fi,pi),t=[Wr.x,Wr.y,Wr.z],Ao(t,ms,gs,_s,Vr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(En).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Qn=[new P,new P,new P,new P,new P,new P,new P,new P],En=new P,Hr=new _n,ms=new P,gs=new P,_s=new P,fi=new P,pi=new P,Pi=new P,er=new P,Vr=new P,Wr=new P,Li=new P,Hf=[1,0,0,0,1,0,0,0,1];function Ao(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Li.fromArray(e,r);let o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=n.dot(Li),h=i.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kt=new P,Xr=new de,Vf=0;class Ot extends Hn{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.array)}}class br extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class wr extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Wf=new _n,tr=new P,Eo=new P;class oi{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Wf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(tr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(Eo)),this.expandByPoint(tr.copy(e.center).sub(Eo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Xf=0,fn=new _t,Ro=new zt,xs=new P,hn=new _n,nr=new _n,On=new P,qr=new P,Yr=new P;class St extends Hn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((pf(e))?wr:br)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new rt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new _n;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(hn.setFromBufferAttribute(s),this.morphTargetsRelative)qr.addVectors(this.boundingBox.min,hn.min),Yr.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(qr),this.boundingBox.expandByPoint(Yr);else this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new oi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(nr.setFromBufferAttribute(a),this.morphTargetsRelative)qr.addVectors(hn.min,nr.min),Yr.addVectors(hn.max,nr.max),hn.expandByPoint(qr),hn.expandByPoint(Yr);else hn.expandByPoint(nr.min),hn.expandByPoint(nr.max)}hn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)On.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(On));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(On.fromBufferAttribute(a,l),o)xs.fromBufferAttribute(e,l),On.add(xs);i=Math.max(i,n.distanceToSquared(On))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new P,o[v]=new P;let c=new P,h=new P,d=new P,u=new de,f=new de,p=new de,y=new P,_=new P;function g(v,I,N){l[v]=l[I]=l[N]=1,c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,N),u.fromBufferAttribute(s,v),f.fromBufferAttribute(s,I),p.fromBufferAttribute(s,N),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let D=1/(f.x*p.y-p.x*f.y);if(!isFinite(D))return;y.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(D),_.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(D),a[v].add(y),a[I].add(y),a[N].add(y),o[v].add(_),o[I].add(_),o[N].add(_)}let S=this.groups;if(S.length===0)S=[{start:0,count:e.count}];for(let v=0,I=S.length;v<I;++v){let N=S[v],{start:D,count:W}=N;for(let z=D,U=Math.min(e.count,D+W);z<U;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new P,M=new P,A=new P,E=new P;function m(v){A.fromBufferAttribute(i,v),E.copy(A);let I=a[v];if(x.copy(I),x.sub(A.multiplyScalar(A.dot(I))).normalize(),x.lengthSq()===0){if(Math.abs(E.x)<0.9)x.set(1,0,0);else x.set(0,1,0);x.crossVectors(E,x).normalize()}M.crossVectors(E,I);let D=M.dot(o[v])<0?-1:1;r.setXYZW(v,x.x,x.y,x.z,D)}for(let v=0,I=n.count;v<I;++v)if(l[v])m(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),p=e.getX(d+1),y=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,f=0;for(let p=0,y=o.length;p<y;p++){if(a.isInterleavedBufferAttribute)u=o[p]*a.data.stride+a.offset;else u=o[p]*c;for(let _=0;_<c;_++)d[f++]=l[u++]}return new Ot(d,c,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new St,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Co=new P,qf=new P,Yf=new rt;class pn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Co.subVectors(n,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Co),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yf.getNormalMatrix(e),i=this.coplanarPoint(Co).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Zf=0;class li extends Hn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new nt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new pn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new de().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var ei=new P,Io=new P,Zr=new P,$r=new P;class wi{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Io.copy(e).add(t).multiplyScalar(0.5),Zr.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(Io);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Zr),a=$r.dot(this.direction),o=-$r.dot(Zr),l=$r.lengthSq(),c=Math.abs(1-r*r),h,d,u,f;if(c>0)if(h=r*o-a,d=r*a-o,f=s*c,h>=0)if(d>=-f)if(d<=f){let p=1/c;h*=p,d*=p,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-f)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=f)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Io).addScaledVector(Zr,d);return u}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),i=ei.dot(ei)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,f=t.x-r.x,p=t.y-r.y,y=t.z-r.z,_=n.x-r.x,g=n.y-r.y,S=n.z-r.z,x=Math.abs(o),M=Math.abs(l),A=Math.abs(c),E,m,v,I,N,D,W,z,U,Z,ne,G;if(x>=M&&x>=A)if(v=o,D=h,U=f,G=_,o>=0)E=l,m=c,I=d,N=u,W=p,z=y,Z=g,ne=S;else E=c,m=l,I=u,N=d,W=y,z=p,Z=S,ne=g;else if(M>=A)if(v=l,D=d,U=p,G=g,l>=0)E=c,m=o,I=u,N=h,W=y,z=f,Z=S,ne=_;else E=o,m=c,I=h,N=u,W=f,z=y,Z=_,ne=S;else if(v=c,D=u,U=y,G=S,c>=0)E=o,m=l,I=h,N=d,W=f,z=p,Z=_,ne=g;else E=l,m=o,I=d,N=h,W=p,z=f,Z=g,ne=_;if(v===0)return null;let H=E/v,J=m/v,se=1/v,Ee=I-H*D,Re=N-J*D,ae=W-H*U,me=z-J*U,Oe=Z-H*G,ze=ne-J*G,Ve=Oe*me-ze*ae,Ie=Ee*ze-Re*Oe,ut=ae*Re-me*Ee;if(i){if(Ve<0||Ie<0||ut<0)return null}else if((Ve<0||Ie<0||ut<0)&&(Ve>0||Ie>0||ut>0))return null;let et=Ve+Ie+ut;if(et===0)return null;let Ye=se*(Ve*D+Ie*U+ut*G);if(et>0?Ye<0:Ye>0)return null;return this.at(Ye/et,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ls extends li{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var th=new _t,Di=new wi,Kr=new oi,nh=new P,Jr=new P,jr=new P,Qr=new P,ih=new P,sh=new P,rh=new P,ea=new de,ta=new de,na=new de,Po=new Rt,ia=new Rt,ah=new P,sa=new P;class Fe extends zt{constructor(e=new St,t=new Ls){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ia.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(Po.fromBufferAttribute(r[l],t),a)ia.addScaledVector(Po,h);else ia.addScaledVector(Po.sub(n),h)}n.add(ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Kr.copy(n.boundingSphere),Kr.applyMatrix4(s),Di.copy(e.ray).recast(e.near),Kr.containsPoint(Di.origin)===!1){if(Di.intersectSphere(Kr,nh)===null)return;if(Di.origin.distanceToSquared(nh)>(e.far-e.near)**2)return}if(th.copy(s).invert(),Di.copy(e.ray).applyMatrix4(th),n.boundingBox!==null){if(Di.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Di)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let f=0,p=d.length;f<p;f++){let y=d[f],_=r[y.materialIndex],g=Math.max(y.start,u.start),S=Math.min(a.count,Math.min(y.start+y.count,u.start+u.count));for(let x=g,M=S;x<M;x+=3){let A=a.getX(x),E=a.getX(x+1),m=a.getX(x+2);if(i=ra(this,_,e,n,l,c,h,A,E,m),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),p=Math.min(a.count,u.start+u.count);for(let y=f,_=p;y<_;y+=3){let g=a.getX(y),S=a.getX(y+1),x=a.getX(y+2);if(i=ra(this,r,e,n,l,c,h,g,S,x),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,p=d.length;f<p;f++){let y=d[f],_=r[y.materialIndex],g=Math.max(y.start,u.start),S=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let x=g,M=S;x<M;x+=3){let A=x,E=x+1,m=x+2;if(i=ra(this,_,e,n,l,c,h,A,E,m),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let y=f,_=p;y<_;y+=3){let g=y,S=y+1,x=y+2;if(i=ra(this,r,e,n,l,c,h,g,S,x),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function $f(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;sa.copy(o),sa.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(sa);if(c<n.near||c>n.far)return null;return{distance:c,point:sa.clone(),object:e}}function ra(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Jr),e.getVertexAttribute("position",l,jr),e.getVertexAttribute("position",c,Qr);let h=$f(e,t,n,i,Jr,jr,Qr,ah);if(h){let d=new P;if(ti.getBarycoord(ah,Jr,jr,Qr,d),s)e.getVertexAttribute("uv",o,ea),e.getVertexAttribute("uv",l,ta),e.getVertexAttribute("uv",c,na),h.uv=new de().addScaledVector(ea,d.x).addScaledVector(ta,d.y).addScaledVector(na,d.z);if(r)e.getVertexAttribute("uv1",o,ea),e.getVertexAttribute("uv1",l,ta),e.getVertexAttribute("uv1",c,na),h.uv1=new de().addScaledVector(ea,d.x).addScaledVector(ta,d.y).addScaledVector(na,d.z);if(a){if(e.getVertexAttribute("normal",o,ih),e.getVertexAttribute("normal",l,sh),e.getVertexAttribute("normal",c,rh),h.normal=new P().addScaledVector(ih,d.x).addScaledVector(sh,d.y).addScaledVector(rh,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new P,materialIndex:0};ti.getNormal(Jr,jr,Qr,u.normal),h.face=u,h.barycoord=d}return h}class $l extends Zt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Ni=new oi,Kf=new de(0.5,0.5),aa=new P;class Fi{constructor(e=new pn,t=new pn,n=new pn,i=new pn,s=new pn,r=new pn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],y=s[10],_=s[11],g=s[12],S=s[13],x=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,_-f,M-g).normalize(),i[1].setComponents(l+r,u+c,_+f,M+g).normalize(),i[2].setComponents(l+a,u+h,_+p,M+S).normalize(),i[3].setComponents(l-a,u-h,_-p,M-S).normalize(),n)i[4].setComponents(o,d,y,x).normalize(),i[5].setComponents(l-o,u-d,_-y,M-x).normalize();else if(i[4].setComponents(l-o,u-d,_-y,M-x).normalize(),t===2000)i[5].setComponents(l+o,u+d,_+y,M+x).normalize();else if(t===2001)i[5].setComponents(o,d,y,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);let t=Kf.distanceTo(e.center);return Ni.radius=0.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(aa.x=i.normal.x>0?e.max.x:e.min.x,aa.y=i.normal.y>0?e.max.y:e.min.y,aa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var oh=new _t;class Pa{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(oh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Fi;n[i].setFromProjectionMatrix(oh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Fi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Pa().copy(this)}}class qi extends li{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var _a=new P,xa=new P,lh=new _t,ir=new wi,oa=new oi,Lo=new P,ch=new P;class xn extends zt{constructor(e=new St,t=new qi){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)_a.fromBufferAttribute(t,i-1),xa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_a.distanceTo(xa);e.setAttribute("lineDistance",new st(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=s,e.ray.intersectsSphere(oa)===!1)return;lh.copy(i).invert(),ir.copy(e.ray).applyMatrix4(lh);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=u,y=f-1;p<y;p+=l){let _=c.getX(p),g=c.getX(p+1),S=la(this,e,ir,o,_,g,p);if(S)t.push(S)}if(this.isLineLoop){let p=c.getX(f-1),y=c.getX(u),_=la(this,e,ir,o,p,y,f-1);if(_)t.push(_)}}else{let u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let p=u,y=f-1;p<y;p+=l){let _=la(this,e,ir,o,p,p+1,p);if(_)t.push(_)}if(this.isLineLoop){let p=la(this,e,ir,o,f-1,u,f-1);if(p)t.push(p)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function la(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(_a.fromBufferAttribute(o,s),xa.fromBufferAttribute(o,r),n.distanceSqToSegment(_a,xa,Lo,ch)>i)return;Lo.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Lo);if(c<t.near||c>t.far)return;return{distance:c,point:ch.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var hh=new P,uh=new P;class La extends xn{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)hh.fromBufferAttribute(t,i),uh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hh.distanceTo(uh);e.setAttribute("lineDistance",new st(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tr extends li{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var dh=new _t,Oo=new wi,ca=new oi,ha=new P;class Da extends zt{constructor(e=new St,t=new Tr){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(ca.copy(n.boundingSphere),ca.applyMatrix4(i),ca.radius+=s,e.ray.intersectsSphere(ca)===!1)return;dh.copy(i).invert(),Oo.copy(e.ray).applyMatrix4(dh);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let f=d,p=u;f<p;f++){let y=l.getX(f);ha.fromBufferAttribute(h,y),fh(ha,y,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let f=d,p=u;f<p;f++)ha.fromBufferAttribute(h,f),fh(ha,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function fh(e,t,n,i,s,r,a){let o=Oo.distanceSqToPoint(e);if(o<n){let l=new P;Oo.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Yi extends Zt{constructor(e=[],t,n,i,s,r,a,o,l,c,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Na extends Zt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zi extends Zt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti extends Zt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ua extends Ti{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Fa extends Zt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bt extends St{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2));function f(p,y,_,g,S,x,M,A,E,m,v){let I=x/E,N=M/m,D=x/2,W=M/2,z=A/2,U=E+1,Z=m+1,ne=0,G=0,H=new P;for(let J=0;J<Z;J++){let se=J*N-W;for(let Ee=0;Ee<U;Ee++){let Re=Ee*I-D;H[p]=Re*g,H[y]=se*S,H[_]=z,l.push(H.x,H.y,H.z),H[p]=0,H[y]=0,H[_]=A>0?1:-1,c.push(H.x,H.y,H.z),h.push(Ee/E),h.push(1-J/m),ne+=1}}for(let J=0;J<m;J++)for(let se=0;se<E;se++){let Ee=d+se+U*J,Re=d+se+U*(J+1),ae=d+(se+1)+U*(J+1),me=d+(se+1)+U*J;o.push(Ee,Re,me),o.push(Re,ae,me),G+=6}a.addGroup(u,G,v),u+=G,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ds extends St{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=t/2,h=Math.PI/2*e,d=t,u=2*h+d,f=n*2+s,p=i+1,y=new P,_=new P;for(let g=0;g<=f;g++){let S=0,x=0,M=0,A=0;if(g<=n){let v=g/n,I=v*Math.PI/2;x=-c-e*Math.cos(I),M=e*Math.sin(I),A=-e*Math.cos(I),S=v*h}else if(g<=n+s){let v=(g-n)/s;x=-c+v*t,M=e,A=0,S=h+v*d}else{let v=(g-n-s)/n,I=v*Math.PI/2;x=c+e*Math.sin(I),M=e*Math.cos(I),A=e*Math.sin(I),S=h+d+v*h}let E=Math.max(0,Math.min(1,S/u)),m=0;if(g===0)m=-0.5/i;else if(g===f)m=0.5/i;for(let v=0;v<=i;v++){let I=v/i,N=I*Math.PI*2,D=Math.sin(N),W=Math.cos(N);_.x=-M*W,_.y=x,_.z=M*D,a.push(_.x,_.y,_.z),y.set(-M*W,A,M*D),y.normalize(),o.push(y.x,y.y,y.z),l.push(I+m,E)}if(g>0){let v=(g-1)*p;for(let I=0;I<i;I++){let N=v+I,D=v+I+1,W=g*p+I,z=g*p+I+1;r.push(N,D,W),r.push(D,z,W)}}}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Tt extends St{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],f=0,p=[],y=n/2,_=0;if(g(),r===!1){if(e>0)S(!0);if(t>0)S(!1)}this.setIndex(c),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function g(){let x=new P,M=new P,A=0,E=(t-e)/n;for(let m=0;m<=s;m++){let v=[],I=m/s,N=I*(t-e)+e;for(let D=0;D<=i;D++){let W=D/i,z=W*o+a,U=Math.sin(z),Z=Math.cos(z);M.x=N*U,M.y=-I*n+y,M.z=N*Z,h.push(M.x,M.y,M.z),x.set(U,E,Z).normalize(),d.push(x.x,x.y,x.z),u.push(W,1-I),v.push(f++)}p.push(v)}for(let m=0;m<i;m++)for(let v=0;v<s;v++){let I=p[v][m],N=p[v+1][m],D=p[v+1][m+1],W=p[v][m+1];if(e>0||v!==0)c.push(I,N,W),A+=3;if(t>0||v!==s-1)c.push(N,D,W),A+=3}l.addGroup(_,A,0),_+=A}function S(x){let M=f,A=new de,E=new P,m=0,v=x===!0?e:t,I=x===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,y*I,0),d.push(0,I,0),u.push(0.5,0.5),f++;let N=f;for(let D=0;D<=i;D++){let z=D/i*o+a,U=Math.cos(z),Z=Math.sin(z);E.x=v*Z,E.y=y*I,E.z=v*U,h.push(E.x,E.y,E.z),d.push(0,I,0),A.x=U*0.5+0.5,A.y=Z*0.5*I+0.5,u.push(A.x,A.y),f++}for(let D=0;D<i;D++){let W=M+D,z=N+D;if(x===!0)c.push(z,z+1,W);else c.push(z+1,z,W);m+=3}l.addGroup(_,m,x===!0?1:2),_+=m}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vn extends Tt{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Vn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $i extends St{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(s.slice(),3)),this.setAttribute("uv",new st(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(g){let S=new P,x=new P,M=new P;for(let A=0;A<t.length;A+=3)u(t[A+0],S),u(t[A+1],x),u(t[A+2],M),o(S,x,M,g)}function o(g,S,x,M){let A=M+1,E=[];for(let m=0;m<=A;m++){E[m]=[];let v=g.clone().lerp(x,m/A),I=S.clone().lerp(x,m/A),N=A-m;for(let D=0;D<=N;D++)if(D===0&&m===A)E[m][D]=v;else E[m][D]=v.clone().lerp(I,D/N)}for(let m=0;m<A;m++)for(let v=0;v<2*(A-m)-1;v++){let I=Math.floor(v/2);if(v%2===0)d(E[m][I+1]),d(E[m+1][I]),d(E[m][I]);else d(E[m][I+1]),d(E[m+1][I+1]),d(E[m+1][I])}}function l(g){let S=new P;for(let x=0;x<s.length;x+=3)S.x=s[x+0],S.y=s[x+1],S.z=s[x+2],S.normalize().multiplyScalar(g),s[x+0]=S.x,s[x+1]=S.y,s[x+2]=S.z}function c(){let g=new P;for(let S=0;S<s.length;S+=3){g.x=s[S+0],g.y=s[S+1],g.z=s[S+2];let x=y(g)/2/Math.PI+0.5,M=_(g)/Math.PI+0.5;r.push(x,1-M)}f(),h()}function h(){for(let g=0;g<r.length;g+=6){let S=r[g+0],x=r[g+2],M=r[g+4],A=Math.max(S,x,M),E=Math.min(S,x,M);if(A>0.9&&E<0.1){if(S<0.2)r[g+0]+=1;if(x<0.2)r[g+2]+=1;if(M<0.2)r[g+4]+=1}}}function d(g){s.push(g.x,g.y,g.z)}function u(g,S){let x=g*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function f(){let g=new P,S=new P,x=new P,M=new P,A=new de,E=new de,m=new de;for(let v=0,I=0;v<s.length;v+=9,I+=6){g.set(s[v+0],s[v+1],s[v+2]),S.set(s[v+3],s[v+4],s[v+5]),x.set(s[v+6],s[v+7],s[v+8]),A.set(r[I+0],r[I+1]),E.set(r[I+2],r[I+3]),m.set(r[I+4],r[I+5]),M.copy(g).add(S).add(x).divideScalar(3);let N=y(M);p(A,I+0,g,N),p(E,I+2,S,N),p(m,I+4,x,N)}}function p(g,S,x,M){if(M<0&&g.x===1)r[S]=g.x-1;if(x.x===0&&x.z===0)r[S]=M/2/Math.PI+0.5}function y(g){return Math.atan2(g.z,-g.x)}function _(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.vertices,e.indices,e.radius,e.detail)}}class Ns extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ns(e.radius,e.detail)}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new de:new P);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],s=[],r=[],a=new P,o=new _t;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(ht(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,f))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(ht(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],u*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ar extends yn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new de){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Kl extends Ar{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Jl(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var ph=new P,mh=new P,Do=new Jl,No=new Jl,Uo=new Jl;class Us extends yn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else mh.subVectors(i[0],i[1]).add(i[0]),l=mh;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else ph.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=ph;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,f=Math.pow(l.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(c),u);if(p<0.0001)p=1;if(f<0.0001)f=p;if(y<0.0001)y=p;Do.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,f,p,y),No.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,f,p,y),Uo.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,f,p,y)}else if(this.curveType==="catmullrom")Do.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),No.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),Uo.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(Do.calc(o),No.calc(o),Uo.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gh(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Jf(e,t){let n=1-e;return n*n*t}function jf(e,t){return 2*(1-e)*e*t}function Qf(e,t){return e*e*t}function or(e,t,n,i){return Jf(e,t)+jf(e,n)+Qf(e,i)}function ep(e,t){let n=1-e;return n*n*n*t}function tp(e,t){let n=1-e;return 3*n*n*e*t}function np(e,t){return 3*(1-e)*e*e*t}function ip(e,t){return e*e*e*t}function lr(e,t,n,i,s){return ep(e,t)+tp(e,n)+np(e,i)+ip(e,s)}class Oa extends yn{constructor(e=new de,t=new de,n=new de,i=new de){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(lr(e,i.x,s.x,r.x,a.x),lr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jl extends yn{constructor(e=new P,t=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(lr(e,i.x,s.x,r.x,a.x),lr(e,i.y,s.y,r.y,a.y),lr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ba extends yn{constructor(e=new de,t=new de){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ql extends yn{constructor(e=new P,t=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ka extends yn{constructor(e=new de,t=new de,n=new de){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(or(e,i.x,s.x,r.x),or(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class za extends yn{constructor(e=new P,t=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(or(e,i.x,s.x,r.x),or(e,i.y,s.y,r.y),or(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ga extends yn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(gh(a,o.x,l.x,c.x,h.x),gh(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}}var ya=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Us,CubicBezierCurve:Oa,CubicBezierCurve3:jl,EllipseCurve:Ar,LineCurve:Ba,LineCurve3:Ql,QuadraticBezierCurve:ka,QuadraticBezierCurve3:za,SplineCurve:Ga});class ec extends yn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ya[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ts extends ec{constructor(e){super();if(this.type="Path",this.currentPoint=new de,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ba(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ka(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Oa(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ga(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new Ar(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class sn extends Ts{constructor(e){super(e);this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ts().fromJSON(i))}return this}}function sp(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Eu(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=cp(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,d=l;for(let u=n;u<s;u+=n){let f=e[u],p=e[u+1];if(f<o)o=f;if(p<l)l=p;if(f>h)h=f;if(p>d)d=p}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return hr(r,a,n,o,l,c,0),a}function Eu(e,t,n,i,s){let r;if(s===vp(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=_h(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=_h(a/i|0,e[a],e[a+1],r);if(r&&As(r,r.next))dr(r),r=r.next;return r}function Oi(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(As(n,n.next)||Ut(n.prev,n,n.next)===0)){if(dr(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function hr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)pp(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?ap(e,i,s,r):rp(e)){t.push(l.i,e.i,c.i),dr(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)hr(Oi(e),t,n,i,s,r,1);else if(a===1)e=op(Oi(e),t),hr(e,t,n,i,s,r,2);else if(a===2)lp(e,t,n,i,s,r);break}}}function rp(e){let t=e.prev,n=e,i=e.next;if(Ut(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;while(p!==t){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&sr(s,o,r,l,a,c,p.x,p.y)&&Ut(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ap(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),y=Math.max(o,l,c),_=Math.max(h,d,u),g=Bo(f,p,t,n,i),S=Bo(y,_,t,n,i),{prevZ:x,nextZ:M}=e;while(x&&x.z>=g&&M&&M.z<=S){if(x.x>=f&&x.x<=y&&x.y>=p&&x.y<=_&&x!==s&&x!==a&&sr(o,h,l,d,c,u,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,M.x>=f&&M.x<=y&&M.y>=p&&M.y<=_&&M!==s&&M!==a&&sr(o,h,l,d,c,u,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(x&&x.z>=g){if(x.x>=f&&x.x<=y&&x.y>=p&&x.y<=_&&x!==s&&x!==a&&sr(o,h,l,d,c,u,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.prevZ}while(M&&M.z<=S){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=_&&M!==s&&M!==a&&sr(o,h,l,d,c,u,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function op(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!As(i,s)&&Cu(i,n,n.next,s)&&ur(i,s)&&ur(s,i))t.push(i.i,n.i,s.i),dr(n),dr(n.next),n=e=s;n=n.next}while(n!==e);return Oi(n)}function lp(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&_p(a,o)){let l=Iu(a,o);a=Oi(a,a.next),l=Oi(l,l.next),hr(a,t,n,i,s,r,0),hr(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function cp(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Eu(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(gp(c))}s.sort(hp);for(let r=0;r<s.length;r++)n=up(s[r],n);return n}function hp(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function up(e,t){let n=dp(e,t);if(!n)return t;let i=Iu(n,e);return Oi(i,i.next),Oi(n,n.next)}function dp(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(As(e,n))return n;do{if(As(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Ru(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(ur(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&fp(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function fp(e,t){return Ut(e.prev,e,t.prev)<0&&Ut(t.next,e,e.next)<0}function pp(e,t,n,i){let s=e;do{if(s.z===0)s.z=Bo(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,mp(s)}function mp(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Bo(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function gp(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Ru(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function sr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Ru(e,t,n,i,s,r,a,o)}function _p(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!xp(e,t)&&(ur(e,t)&&ur(t,e)&&yp(e,t)&&(Ut(e.prev,e,t.prev)||Ut(e,t.prev,t))||As(e,t)&&Ut(e.prev,e,e.next)>0&&Ut(t.prev,t,t.next)>0)}function Ut(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function As(e,t){return e.x===t.x&&e.y===t.y}function Cu(e,t,n,i){let s=da(Ut(e,t,n)),r=da(Ut(e,t,i)),a=da(Ut(n,i,e)),o=da(Ut(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&ua(e,n,t))return!0;if(r===0&&ua(e,i,t))return!0;if(a===0&&ua(n,e,i))return!0;if(o===0&&ua(n,t,i))return!0;return!1}function ua(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function da(e){return e>0?1:e<0?-1:0}function xp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ur(e,t){return Ut(e.prev,e,e.next)<0?Ut(e,t,e.next)>=0&&Ut(e,e.prev,t)>=0:Ut(e,t,e.prev)<0||Ut(e,e.next,t)<0}function yp(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Iu(e,t){let n=ko(e.i,e.x,e.y),i=ko(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function _h(e,t,n,i){let s=ko(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function dr(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function ko(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vp(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Pu{static triangulate(e,t,n=2){return sp(e,t,n)}}class Ui{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Ui.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];xh(e),yh(n,e);let r=e.length;t.forEach(xh);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,yh(n,t[o]);let a=Pu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function xh(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function yh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class rn extends St{constructor(e=new sn([new de(0.5,0.5),new de(-0.5,0.5),new de(-0.5,-0.5),new de(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,f=t.bevelSize!==void 0?t.bevelSize:u-0.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Mp,S,x=!1,M,A,E,m;if(_){S=_.getSpacedPoints(c),x=!0,d=!1;let oe=_.isCatmullRomCurve3?_.closed:!1;M=_.computeFrenetFrames(c,oe),A=new P,E=new P,m=new P}if(!d)y=0,u=0,f=0,p=0;let v=a.extractPoints(l),{shape:I,holes:N}=v;if(!Ui.isClockWise(I))I=I.reverse();for(let oe=0,ye=N.length;oe<ye;oe++){let ue=N[oe];if(Ui.isClockWise(ue))N[oe]=ue.reverse()}function W(oe){let Te=oe[0];for(let Be=1;Be<=oe.length;Be++){let Ze=Be%oe.length,Xe=oe[Ze],qe=Xe.x-Te.x,ot=Xe.y-Te.y,mt=qe*qe+ot*ot,F=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(Te.x),Math.abs(Te.y)),$e=0.000000000000000000010000000000000001*F*F;if(mt<=$e){oe.splice(Ze,1),Be--;continue}Te=Xe}}W(I),N.forEach(W);let z=N.length,U=I;for(let oe=0;oe<z;oe++){let ye=N[oe];I=I.concat(ye)}function Z(oe,ye,ue){if(!ye)Qe("ExtrudeGeometry: vec does not exist");return oe.clone().addScaledVector(ye,ue)}let ne=I.length;function G(oe,ye,ue){let Te,Be,Ze,Xe=oe.x-ye.x,qe=oe.y-ye.y,ot=ue.x-oe.x,mt=ue.y-oe.y,F=Xe*Xe+qe*qe,$e=Xe*mt-qe*ot;if(Math.abs($e)>Number.EPSILON){let it=Math.sqrt(F),Lt=Math.sqrt(ot*ot+mt*mt),Ae=ye.x-qe/it,xt=ye.y+Xe/it,Ke=ue.x-mt/Lt,je=ue.y+ot/Lt,Ft=((Ke-Ae)*mt-(je-xt)*ot)/(Xe*mt-qe*ot);Te=Ae+Xe*Ft-oe.x,Be=xt+qe*Ft-oe.y;let C=Te*Te+Be*Be;if(C<=2)return new de(Te,Be);else Ze=Math.sqrt(C/2)}else{let it=!1;if(Xe>Number.EPSILON){if(ot>Number.EPSILON)it=!0}else if(Xe<-Number.EPSILON){if(ot<-Number.EPSILON)it=!0}else if(Math.sign(qe)===Math.sign(mt))it=!0;if(it)Te=-qe,Be=Xe,Ze=Math.sqrt(F);else Te=Xe,Be=qe,Ze=Math.sqrt(F/2)}return new de(Te/Ze,Be/Ze)}let H=[];for(let oe=0,ye=U.length,ue=ye-1,Te=oe+1;oe<ye;oe++,ue++,Te++){if(ue===ye)ue=0;if(Te===ye)Te=0;H[oe]=G(U[oe],U[ue],U[Te])}let J=[],se,Ee=H.concat();for(let oe=0,ye=z;oe<ye;oe++){let ue=N[oe];se=[];for(let Te=0,Be=ue.length,Ze=Be-1,Xe=Te+1;Te<Be;Te++,Ze++,Xe++){if(Ze===Be)Ze=0;if(Xe===Be)Xe=0;se[Te]=G(ue[Te],ue[Ze],ue[Xe])}J.push(se),Ee=Ee.concat(se)}let Re;if(y===0)Re=Ui.triangulateShape(U,N);else{let oe=[],ye=[];for(let ue=0;ue<y;ue++){let Te=ue/y,Be=u*Math.cos(Te*Math.PI/2),Ze=f*Math.sin(Te*Math.PI/2)+p;for(let Xe=0,qe=U.length;Xe<qe;Xe++){let ot=Z(U[Xe],H[Xe],Ze);if(Ie(ot.x,ot.y,-Be),Te===0)oe.push(ot)}for(let Xe=0,qe=z;Xe<qe;Xe++){let ot=N[Xe];se=J[Xe];let mt=[];for(let F=0,$e=ot.length;F<$e;F++){let it=Z(ot[F],se[F],Ze);if(Ie(it.x,it.y,-Be),Te===0)mt.push(it)}if(Te===0)ye.push(mt)}}Re=Ui.triangulateShape(oe,ye)}let ae=Re.length,me=f+p;for(let oe=0;oe<ne;oe++){let ye=d?Z(I[oe],Ee[oe],me):I[oe];if(!x)Ie(ye.x,ye.y,0);else E.copy(M.normals[0]).multiplyScalar(ye.x),A.copy(M.binormals[0]).multiplyScalar(ye.y),m.copy(S[0]).add(E).add(A),Ie(m.x,m.y,m.z)}for(let oe=1;oe<=c;oe++)for(let ye=0;ye<ne;ye++){let ue=d?Z(I[ye],Ee[ye],me):I[ye];if(!x)Ie(ue.x,ue.y,h/c*oe);else E.copy(M.normals[oe]).multiplyScalar(ue.x),A.copy(M.binormals[oe]).multiplyScalar(ue.y),m.copy(S[oe]).add(E).add(A),Ie(m.x,m.y,m.z)}for(let oe=y-1;oe>=0;oe--){let ye=oe/y,ue=u*Math.cos(ye*Math.PI/2),Te=f*Math.sin(ye*Math.PI/2)+p;for(let Be=0,Ze=U.length;Be<Ze;Be++){let Xe=Z(U[Be],H[Be],Te);Ie(Xe.x,Xe.y,h+ue)}for(let Be=0,Ze=N.length;Be<Ze;Be++){let Xe=N[Be];se=J[Be];for(let qe=0,ot=Xe.length;qe<ot;qe++){let mt=Z(Xe[qe],se[qe],Te);if(!x)Ie(mt.x,mt.y,h+ue);else Ie(mt.x,mt.y+S[c-1].y,S[c-1].x+ue)}}}Oe(),ze();function Oe(){let oe=i.length/3;if(d){let ye=0,ue=ne*ye;for(let Te=0;Te<ae;Te++){let Be=Re[Te];ut(Be[2]+ue,Be[1]+ue,Be[0]+ue)}ye=c+y*2,ue=ne*ye;for(let Te=0;Te<ae;Te++){let Be=Re[Te];ut(Be[0]+ue,Be[1]+ue,Be[2]+ue)}}else{for(let ye=0;ye<ae;ye++){let ue=Re[ye];ut(ue[2],ue[1],ue[0])}for(let ye=0;ye<ae;ye++){let ue=Re[ye];ut(ue[0]+ne*c,ue[1]+ne*c,ue[2]+ne*c)}}n.addGroup(oe,i.length/3-oe,0)}function ze(){let oe=i.length/3,ye=0;Ve(U,ye),ye+=U.length;for(let ue=0,Te=N.length;ue<Te;ue++){let Be=N[ue];Ve(Be,ye),ye+=Be.length}n.addGroup(oe,i.length/3-oe,1)}function Ve(oe,ye){let ue=oe.length;while(--ue>=0){let Te=ue,Be=ue-1;if(Be<0)Be=oe.length-1;for(let Ze=0,Xe=c+y*2;Ze<Xe;Ze++){let qe=ne*Ze,ot=ne*(Ze+1),mt=ye+Te+qe,F=ye+Be+qe,$e=ye+Be+ot,it=ye+Te+ot;et(mt,F,$e,it)}}}function Ie(oe,ye,ue){o.push(oe),o.push(ye),o.push(ue)}function ut(oe,ye,ue){Ye(oe),Ye(ye),Ye(ue);let Te=i.length/3,Be=g.generateTopUV(n,i,Te-3,Te-2,Te-1);at(Be[0]),at(Be[1]),at(Be[2])}function et(oe,ye,ue,Te){Ye(oe),Ye(ye),Ye(Te),Ye(ye),Ye(ue),Ye(Te);let Be=i.length/3,Ze=g.generateSideWallUV(n,i,Be-6,Be-3,Be-2,Be-1);at(Ze[0]),at(Ze[1]),at(Ze[3]),at(Ze[1]),at(Ze[2]),at(Ze[3])}function Ye(oe){i.push(o[oe*3+0]),i.push(o[oe*3+1]),i.push(o[oe*3+2])}function at(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new ya[i.type]().fromJSON(i);return new rn(n,e.options)}}var Mp={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],y=t[r*3],_=t[r*3+1],g=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new de(a,1-l),new de(c,1-d),new de(u,1-p),new de(y,1-g)];else return[new de(o,1-l),new de(h,1-d),new de(f,1-p),new de(_,1-g)]}};function Sp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Fs extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fs(e.radius,e.detail)}}class Os extends St{constructor(e=[new de(0,-0.5),new de(0.5,0),new de(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,h=new P,d=new de,u=new P,f=new P,p=new P,y=0,_=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:y=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,u.x=_*1,u.y=-y,u.z=_*0,p.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:p.normalize(),o.push(p.x,p.y,p.z);break;default:y=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,u.x=_*1,u.y=-y,u.z=_*0,f.copy(u),u.x+=p.x,u.y+=p.y,u.z+=p.z,u.normalize(),o.push(u.x,u.y,u.z),p.copy(f)}for(let g=0;g<=t;g++){let S=n+g*c*i,x=Math.sin(S),M=Math.cos(S);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*x,h.y=e[A].y,h.z=e[A].x*M,r.push(h.x,h.y,h.z),d.x=g/t,d.y=A/(e.length-1),a.push(d.x,d.y);let E=o[3*A+0]*x,m=o[3*A+1],v=o[3*A+0]*M;l.push(E,m,v)}}for(let g=0;g<t;g++)for(let S=0;S<e.length-1;S++){let x=S+g*e.length,M=x,A=x+e.length,E=x+e.length+1,m=x+1;s.push(M,A,m),s.push(E,m,A)}this.setIndex(s),this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.points,e.segments,e.phiStart,e.phiLength)}}class Wn extends $i{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t);this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wn(e.radius,e.detail)}}class ci extends St{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],f=[],p=[],y=[];for(let _=0;_<c;_++){let g=_*d-r;for(let S=0;S<l;S++){let x=S*h-s;f.push(x,-g,0),p.push(0,0,1),y.push(S/a),y.push(1-_/o)}}for(let _=0;_<o;_++)for(let g=0;g<a;g++){let S=g+l*_,x=g+l*(_+1),M=g+1+l*(_+1),A=g+1+l*_;u.push(S,x,A),u.push(x,M,A)}this.setIndex(u),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(p,3)),this.setAttribute("uv",new st(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pn extends St{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new P,d=new P,u=[],f=[],p=[],y=[];for(let _=0;_<=n;_++){let g=[],S=_/n,x=r+S*a,M=e*Math.cos(x),A=Math.sqrt(e*e-M*M),E=0;if(_===0&&r===0)E=0.5/t;else if(_===n&&o===Math.PI)E=-0.5/t;for(let m=0;m<=t;m++){let v=m/t,I=i+v*s;h.x=-A*Math.cos(I),h.y=M,h.z=A*Math.sin(I),f.push(h.x,h.y,h.z),d.copy(h).normalize(),p.push(d.x,d.y,d.z),y.push(v+E,1-S),g.push(l++)}c.push(g)}for(let _=0;_<n;_++)for(let g=0;g<t;g++){let S=c[_][g+1],x=c[_][g],M=c[_+1][g],A=c[_+1][g+1];if(_!==0||r>0)u.push(S,x,A);if(_!==n-1||o<Math.PI)u.push(x,M,A)}this.setIndex(u),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(p,3)),this.setAttribute("uv",new st(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Er extends $i{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t);this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Er(e.radius,e.detail)}}class an extends St{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new P,u=new P,f=new P;for(let p=0;p<=n;p++){let y=r+p/n*a;for(let _=0;_<=i;_++){let g=_/i*s;u.x=(e+t*Math.cos(y))*Math.cos(g),u.y=(e+t*Math.cos(y))*Math.sin(g),u.z=t*Math.sin(y),l.push(u.x,u.y,u.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/i),h.push(p/n)}}for(let p=1;p<=n;p++)for(let y=1;y<=i;y++){let _=(i+1)*p+y-1,g=(i+1)*(p-1)+y-1,S=(i+1)*(p-1)+y,x=(i+1)*p+y;o.push(_,g,x),o.push(g,S,x)}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Rr extends St{constructor(e=1,t=0.4,n=64,i=8,s=2,r=3){super();this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new P,d=new P,u=new P,f=new P,p=new P,y=new P,_=new P;for(let S=0;S<=n;++S){let x=S/n*s*Math.PI*2;g(x,s,r,e,u),g(x+0.01,s,r,e,f),y.subVectors(f,u),_.addVectors(f,u),p.crossVectors(y,_),_.crossVectors(p,y),p.normalize(),_.normalize();for(let M=0;M<=i;++M){let A=M/i*Math.PI*2,E=-t*Math.cos(A),m=t*Math.sin(A);h.x=u.x+(E*_.x+m*p.x),h.y=u.y+(E*_.y+m*p.y),h.z=u.z+(E*_.z+m*p.z),o.push(h.x,h.y,h.z),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(S/n),c.push(M/i)}}for(let S=1;S<=n;S++)for(let x=1;x<=i;x++){let M=(i+1)*(S-1)+(x-1),A=(i+1)*S+(x-1),E=(i+1)*S+x,m=(i+1)*(S-1)+x;a.push(M,A,m),a.push(A,E,m)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2));function g(S,x,M,A,E){let m=Math.cos(S),v=Math.sin(S),I=M/x*S,N=Math.cos(I);E.x=A*(2+N)*0.5*m,E.y=A*(2+N)*v*0.5,E.z=A*Math.sin(I)*0.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Bs extends St{constructor(e=new za(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new P,o=new P,l=new de,c=new P,h=[],d=[],u=[],f=[];p(),this.setIndex(f),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function p(){for(let S=0;S<t;S++)y(S);y(s===!1?t:0),g(),_()}function y(S){c=e.getPointAt(S/t,c);let x=r.normals[S],M=r.binormals[S];for(let A=0;A<=i;A++){let E=A/i*Math.PI*2,m=Math.sin(E),v=-Math.cos(E);o.x=v*x.x+m*M.x,o.y=v*x.y+m*M.y,o.z=v*x.z+m*M.z,o.normalize(),d.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}function _(){for(let S=1;S<=t;S++)for(let x=1;x<=i;x++){let M=(i+1)*(S-1)+(x-1),A=(i+1)*S+(x-1),E=(i+1)*S+x,m=(i+1)*(S-1)+x;f.push(M,A,m),f.push(A,E,m)}}function g(){for(let S=0;S<=t;S++)for(let x=0;x<=i;x++)l.x=S/t,l.y=x/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bs(new ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ki(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(vh(s))if(s.isRenderTargetTexture)Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Jt(e){let t={};for(let n=0;n<e.length;n++){let i=Ki(e[n]);for(let s in i)t[s]=i[s]}return t}function vh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function tc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ft.workingColorSpace}var Lu={clone:Ki,merge:Jt},wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends li{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new de().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class nc extends hi{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ks extends li{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ic extends li{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sc extends li{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ys(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function fa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ji{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class rc extends Ji{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),p=f*f,y=p*f,_=-d*y+2*d*p-d*f,g=(1+d)*y+(-1.5-2*d)*p+(-0.5+d)*f+1,S=(-1-u)*y+(1.5+u)*p+0.5*f,x=u*y-u*p;for(let M=0;M!==a;++M)s[M]=_*r[c+M]+g*r[l+M]+S*r[o+M]+x*r[h+M];return s}}class ac extends Ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class oc extends Ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class lc extends Ji{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),p=1-f;for(let y=0;y!==a;++y)s[y]=r[l+y]*p+r[o+y]*f;return s}let d=a*2,u=e-1;for(let f=0;f!==a;++f){let p=r[l+f],y=r[o+f],_=u*d+f*2,g=h[_],S=h[_+1],x=e*d+f*2,M=c[x],A=c[x+1],E=Ep(n,t,g,M,i);s[f]=Du(E,p,S,A,y)}return s}}function Du(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Ap(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Ep(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Du(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=Ap(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class vn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(fa(e.settings))n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(fa(this.settings))Mh(this.settings.inTangents,e),Mh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(fa(this.settings))Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Qe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Qe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Qe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Qe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(gf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let f=0;f!==n;++f){let p=t[h+f];if(p!==t[d+f]||p!==t[u+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,fa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Mh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Sh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=2301;class ji extends vn{constructor(e,t,n){super(e,t,n)}}ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=2300;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;class cc extends vn{constructor(e,t,n,i){super(e,t,n,i)}}cc.prototype.ValueTypeName="color";class hc extends vn{constructor(e,t,n,i){super(e,t,n,i)}}hc.prototype.ValueTypeName="number";class uc extends Ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Pt.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Ha extends vn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}}Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;class Qi extends vn{constructor(e,t,n){super(e,t,n)}}Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=2300;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;class dc extends vn{constructor(e,t,n,i){super(e,t,n,i)}}dc.prototype.ValueTypeName="vector";class fc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],f=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Nu=new fc;class pc{constructor(e){if(this.manager=e!==void 0?e:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}pc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Va extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Wa extends Va{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Fo=new _t,bh=new P,wh=new P;class mc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(bh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fo,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var pa=new P,ma=new Pt,Bn=new P;class Xa extends zt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(pa,ma,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(pa,ma,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(pa,ma,Bn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var mi=new P,Th=new de,Ah=new de;class Qt extends Xa{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(rr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Ah),t.subVectors(Ah,Th)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class qa extends Xa{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Uu extends mc{constructor(){super(new qa(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ya extends Va{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Uu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var vs=-90,Ms=1;class Cr extends zt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qt(vs,Ms,e,t);i.layers=this.layers,this.add(i);let s=new Qt(vs,Ms,e,t);s.layers=this.layers,this.add(s);let r=new Qt(vs,Ms,e,t);r.layers=this.layers,this.add(r);let a=new Qt(vs,Ms,e,t);a.layers=this.layers,this.add(a);let o=new Qt(vs,Ms,e,t);o.layers=this.layers,this.add(o);let l=new Qt(vs,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=p,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class gc extends Qt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var _c="\\[\\]\\.:\\/",Rp=new RegExp("["+_c+"]","g"),xc="[^"+_c+"]",Cp="[^"+_c.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",xc),Pp=/(WCOD+)?/.source.replace("WCOD",Cp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),Np=new RegExp("^"+Ip+Pp+Lp+Dp+"$"),Up=["material","materials","bones","map"],ga=["__proto__","constructor","prototype"];class Fu{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new gt(e,t,n);else return new gt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(e){let t=Np.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Up.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=gt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(ga.includes(n)||ga.includes(t.objectIndex)||ga.includes(i)||ga.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=Fu;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);var Eh=new _t;class zs{constructor(e,t,n=0,i=1/0){this.ray=new wi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Eh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eh),this}intersectObject(e,t=!0,n=[]){return zo(e,this,n,t),n.sort(Rh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)zo(e[i],this,n,t);return n.sort(Rh),n}}function Rh(e,t){return e.distance-t.distance}function zo(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)zo(r[a],t,n,!0)}}class Ir{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(ht(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Ou{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class Za extends La{constructor(e=10,t=10,n=4473924,i=8947848){n=new nt(n),i=new nt(i);let s=t/2,r=e/t,a=e/2,o=[],l=[];for(let d=0,u=0,f=-a;d<=t;d++,f+=r){o.push(-a,0,f,a,0,f),o.push(f,0,-a,f,0,a);let p=d===s?n:i;p.toArray(l,u),u+=3,p.toArray(l,u),u+=3,p.toArray(l,u),u+=3,p.toArray(l,u),u+=3}let c=new St;c.setAttribute("position",new st(o,3)),c.setAttribute("color",new st(l,3));let h=new qi({vertexColors:!0,toneMapped:!1});super(c,h);this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class $a extends La{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,0.6,0,0,1,0,0.6,1,0,0,0,1,0,0.6,1],i=new St;i.setAttribute("position",new st(t,3)),i.setAttribute("color",new st(n,3));let s=new qi({vertexColors:!0,toneMapped:!1});super(i,s);this.type="AxesHelper"}setColors(e,t,n){let i=new nt,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Gs extends Hn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function yc(e,t,n,i){let s=Fp(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Fp(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Je("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function rd(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Vp(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let y=u[f],_=u[p];if(_.start<=y.start+y.count+1)y.count=Math.max(y.count,_.start+_.count-y.start);else++f,u[f]=_}u.length=f+1;for(let p=0,y=u.length;p<y;p++){let _=u[p];e.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fm=`#define PI 3.141592653589793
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
} // validated`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Im=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ANISOTROPY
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,Gm=`uniform sampler2D dfgLUT;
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
}`,Hm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform float backgroundBlurriness;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:Yp,alphatest_fragment:Zp,alphatest_pars_fragment:$p,aomap_fragment:Kp,aomap_pars_fragment:Jp,batching_pars_vertex:jp,batching_vertex:Qp,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:om,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:dm,common:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:_m,emissivemap_pars_fragment:xm,colorspace_fragment:ym,colorspace_pars_fragment:vm,envmap_fragment:Mm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Um,envmap_vertex:Tm,fog_vertex:Am,fog_pars_vertex:Em,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Im,lightmap_pars_fragment:Pm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Nm,lights_toon_fragment:Fm,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:km,lights_physical_fragment:zm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Hm,lights_fragment_maps:Vm,lights_fragment_end:Wm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:$m,map_fragment:Km,map_pars_fragment:Jm,map_particle_fragment:jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:ag,normal_fragment_begin:og,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:_g,packing:xg,premultiplied_alpha_fragment:yg,project_vertex:vg,dithering_fragment:Mg,dithering_pars_fragment:Sg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Eg,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Ig,skinning_vertex:Pg,skinnormal_vertex:Lg,specularmap_fragment:Dg,specularmap_pars_fragment:Ng,tonemapping_fragment:Ug,tonemapping_pars_fragment:Fg,transmission_fragment:Og,transmission_pars_fragment:Bg,uv_pars_fragment:kg,uv_pars_vertex:zg,uv_vertex:Gg,worldpos_vertex:Hg,background_vert:Vg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Yg,cube_frag:Zg,depth_vert:$g,depth_frag:Kg,distance_vert:Jg,distance_frag:jg,equirect_vert:Qg,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:_0,points_frag:x0,shadow_vert:y0,shadow_frag:v0,sprite_vert:M0,sprite_frag:S0};class eo extends gn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Na(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bt(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Bi});s.uniforms.tEquirect.value=t;let r=new Fe(i,s),a=t.minFilter;if(t.minFilter===vi)t.minFilter=nn;return new Cr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class bc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Fe(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===zi||e.mapping===xi){if(this._cubemapMaterial===null)this._cubemapMaterial=ku(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Bu(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=ku(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Bu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ja(e,t,n){return new eo(e,{minFilter:vi,generateMipmaps:t,type:Gn,colorSpace:Ol,depthBuffer:n})}function Hs(e,t,n){return new hi({name:e,uniforms:t,vertexShader:dt.cube_vert,fragmentShader:n,side:en,blending:Bi,depthTest:!1,depthWrite:!1})}function Bu(e){return Hs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ku(e){return Hs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var b0=256,zu=256,w0=512;class ad{constructor(e){this._cubeMapGenerator=new bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(yr(6/s),16),b0),a=Math.min(2*r,zu),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ja(r,!1,!1),n.texture.minFilter=nn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=T0();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===zi||e.mapping===xi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(yr(i),zu),w0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ja(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function T0(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new de(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},qn={basic:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Jt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Jt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new nt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Jt([De.points,De.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Jt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Jt([De.common,De.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Jt([De.sprite,De.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Jt([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Jt([De.lights,De.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};qn.physical={uniforms:Jt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ka={r:0,b:0,g:0},A0=new _t,od=new rt;od.set(-1,0,0,0,1,0,0,0,1);function E0(e,t,n,i,s,r){let a=new nt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function y(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let m=E.mapping;if((m===zi||m===xi||m===mr||m===gr)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=_(A);else E=t.get(E)}return E}function _(A){let E=A.background,m=f.get(A);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m);let v=A.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==v){let I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;if(p===null)p=new ad(e);if(m.renderTarget=p.fromTexture(E,v,m.renderTarget),m.texture!==E){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);E.addEventListener("dispose",m.onTextureDispose),m.texture=E}m.version=E.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function g(A){let E=!1,m=y(A);if(m===null)x(a,o);else if(m&&m.isColor)x(m,1),E=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(A,E){let m=y(E);if(m&&m.isCubeTexture){if(c===void 0)c=new Fe(new bt(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Ki(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(od);if(c.material.toneMapped=ft.getTransfer(m.colorSpace)!==wt,h!==m||d!==m.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=m,d=m.version,u=e.toneMapping;c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new Fe(new ci(2,2),new hi({name:"BackgroundMaterial",uniforms:Ki(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ft.getTransfer(m.colorSpace)!==wt,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),h!==m||d!==m.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=m,d=m.version,u=e.toneMapping;l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)}}function x(A,E){A.getRGB(Ka,tc(e)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,E,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,p!==null)p.dispose(),p=null}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,x(a,o)},render:g,addToRenderList:S,dispose:M}}function R0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,W,z,U,Z){let ne=!1,G=d(D,U,z,W);if(r!==G)r=G,c(r.object);if(ne=f(D,U,z,Z),ne)p(D,U,z,Z);if(Z!==null)t.update(Z,e.ELEMENT_ARRAY_BUFFER);if(ne||a){if(a=!1,M(D,W,z,U),Z!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer)}}function l(){return e.createVertexArray()}function c(D){return e.bindVertexArray(D)}function h(D){return e.deleteVertexArray(D)}function d(D,W,z,U){let Z=U.wireframe===!0,ne=i[W.id];if(ne===void 0)ne={},i[W.id]=ne;let G=D.isInstancedMesh===!0?D.id:0,H=ne[G];if(H===void 0)H={},ne[G]=H;let J=H[z.id];if(J===void 0)J={},H[z.id]=J;let se=J[Z];if(se===void 0)se=u(l()),J[Z]=se;return se}function u(D){let W=[],z=[],U=[];for(let Z=0;Z<n;Z++)W[Z]=0,z[Z]=0,U[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:z,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,W,z,U){let Z=r.attributes,ne=W.attributes,G=0,H=z.getAttributes();for(let J in H)if(H[J].location>=0){let Ee=Z[J],Re=ne[J];if(Re===void 0){if(J==="instanceMatrix"&&D.instanceMatrix)Re=D.instanceMatrix;if(J==="instanceColor"&&D.instanceColor)Re=D.instanceColor}if(Ee===void 0)return!0;if(Ee.attribute!==Re)return!0;if(Re&&Ee.data!==Re.data)return!0;G++}if(r.attributesNum!==G)return!0;if(r.index!==U)return!0;return!1}function p(D,W,z,U){let Z={},ne=W.attributes,G=0,H=z.getAttributes();for(let J in H)if(H[J].location>=0){let Ee=ne[J];if(Ee===void 0){if(J==="instanceMatrix"&&D.instanceMatrix)Ee=D.instanceMatrix;if(J==="instanceColor"&&D.instanceColor)Ee=D.instanceColor}let Re={};if(Re.attribute=Ee,Ee&&Ee.data)Re.data=Ee.data;Z[J]=Re,G++}r.attributes=Z,r.attributesNum=G,r.index=U}function y(){let D=r.newAttributes;for(let W=0,z=D.length;W<z;W++)D[W]=0}function _(D){g(D,0)}function g(D,W){let z=r.newAttributes,U=r.enabledAttributes,Z=r.attributeDivisors;if(z[D]=1,U[D]===0)e.enableVertexAttribArray(D),U[D]=1;if(Z[D]!==W)e.vertexAttribDivisor(D,W),Z[D]=W}function S(){let D=r.newAttributes,W=r.enabledAttributes;for(let z=0,U=W.length;z<U;z++)if(W[z]!==D[z])e.disableVertexAttribArray(z),W[z]=0}function x(D,W,z,U,Z,ne,G){if(G===!0)e.vertexAttribIPointer(D,W,z,Z,ne);else e.vertexAttribPointer(D,W,z,U,Z,ne)}function M(D,W,z,U){y();let Z=U.attributes,ne=z.getAttributes(),G=W.defaultAttributeValues;for(let H in ne){let J=ne[H];if(J.location>=0){let se=Z[H];if(se===void 0){if(H==="instanceMatrix"&&D.instanceMatrix)se=D.instanceMatrix;if(H==="instanceColor"&&D.instanceColor)se=D.instanceColor}if(se!==void 0){let Ee=se.normalized,Re=se.itemSize,ae=t.get(se);if(ae===void 0)continue;let{buffer:me,type:Oe,bytesPerElement:ze}=ae,Ve=Oe===e.INT||Oe===e.UNSIGNED_INT||se.gpuType===jo;if(se.isInterleavedBufferAttribute){let Ie=se.data,ut=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,et=se.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let Ye=0;Ye<J.locationSize;Ye++)g(J.location+Ye,Ie.meshPerAttribute);if(D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=Ie.meshPerAttribute*Ie.count}else for(let Ye=0;Ye<J.locationSize;Ye++)_(J.location+Ye);e.bindBuffer(e.ARRAY_BUFFER,me);for(let Ye=0;Ye<J.locationSize;Ye++)x(J.location+Ye,Re/J.locationSize,Oe,Ee,ut*ze,(et+Re/J.locationSize*Ye)*ze,Ve)}else{if(se.isInstancedBufferAttribute){for(let Ie=0;Ie<J.locationSize;Ie++)g(J.location+Ie,se.meshPerAttribute);if(D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=se.meshPerAttribute*se.count}else for(let Ie=0;Ie<J.locationSize;Ie++)_(J.location+Ie);e.bindBuffer(e.ARRAY_BUFFER,me);for(let Ie=0;Ie<J.locationSize;Ie++)x(J.location+Ie,Re/J.locationSize,Oe,Ee,Re*ze,Re/J.locationSize*Ie*ze,Ve)}}else if(G!==void 0){let Ee=G[H];if(Ee!==void 0)switch(Ee.length){case 2:e.vertexAttrib2fv(J.location,Ee);break;case 3:e.vertexAttrib3fv(J.location,Ee);break;case 4:e.vertexAttrib4fv(J.location,Ee);break;default:e.vertexAttrib1fv(J.location,Ee)}}}}S()}function A(){I();for(let D in i){let W=i[D];for(let z in W){let U=W[z];for(let Z in U){let ne=U[Z];for(let G in ne)h(ne[G].object),delete ne[G];delete U[Z]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let W=i[D.id];for(let z in W){let U=W[z];for(let Z in U){let ne=U[Z];for(let G in ne)h(ne[G].object),delete ne[G];delete U[Z]}}delete i[D.id]}function m(D){for(let W in i){let z=i[W];for(let U in z){let Z=z[U];if(Z[D.id]===void 0)continue;let ne=Z[D.id];for(let G in ne)h(ne[G].object),delete ne[G];delete Z[D.id]}}}function v(D){for(let W in i){let z=i[W],U=D.isInstancedMesh===!0?D.id:0,Z=z[U];if(Z===void 0)continue;for(let ne in Z){let G=Z[ne];for(let H in G)h(G[H].object),delete G[H];delete Z[ne]}if(delete z[U],Object.keys(z).length===0)delete i[W]}}function I(){if(N(),a=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:N,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:_,disableUnusedAttributes:S}}function C0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){if(m!==In&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(m){let v=m===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(m!==Cn&&m!==mn&&!v&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:M,maxSamples:A,samples:E}}function P0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new pn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let{clippingPlanes:p,clipIntersection:y,clipShadows:_}=d,g=e.get(d);if(!s||p===null||p.length===0||r&&!_)if(r)h(null);else c();else{let S=r?0:i,x=S*4,M=g.clippingState||null;l.value=M,M=h(p,u,x,f);for(let A=0;A!==x;++A)M[A]=n[A];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let y=d!==null?d.length:0,_=null;if(y!==0){if(_=l.value,p!==!0||_===null){let g=f+y*4,S=u.matrixWorldInverse;if(o.getNormalMatrix(S),_===null||_.length<g)_=new Float32Array(g);for(let x=0,M=f;x!==y;++x,M+=4)a.copy(d[x]).applyMatrix4(S,o),a.normal.toArray(_,M),_[M+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}}var Gu=256,L0=3,D0=20,ld=256,cd=16,N0=3,U0=new P,F0=new nt;class Qa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=U0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:f}=o,p=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,p===null)e.background=o.getClearColor(F0);let y=new Cr(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=f,e.background=p,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gu,yr(e))}_fromTexture(e,t){if(e.mapping===zi||e.mapping===xi)this._setSize(e.image.length===0?Gu:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ja(e,!1,!1),n=Math.log2(e)-L0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ja(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=O0(),this._integrationMaterial=B0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/cd);for(let r=0;r<=n;r++){let a=Qa.lodToRoughness(r,n);if(r>n-N0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(ld*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=k0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function O0(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function B0(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function k0(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D0}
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
	`)}function z0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){if(u===null||u===void 0)return null;if(f)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===mr||f===gr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new eo(p.height);return y.fromEquirectangularTexture(e,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===mr||f===gr,y=f===zi||f===xi;if(p||y){let _=n.get(u),g=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g){if(i===null)i=new Qa(e);return _=p?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture}else if(_!==void 0)return _.texture;else{let S=u.image;if(p&&S&&S.height>0||y&&S&&l(S)){if(i===null)i=new Qa(e);return _=p?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",h),_.texture}else return null}}}return u}function o(u,f){if(f===mr)u.mapping=zi;else if(f===gr)u.mapping=xi;return u}function l(u){let f=0,p=6;for(let y=0;y<p;y++)if(u[y]!==void 0)f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);if(p!==void 0)t.delete(f),p.dispose()}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=n.get(f);if(p!==void 0)n.delete(f),p.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function G0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)kn("WebGLRenderer: "+i+" extension not supported.");return s}}}function H0(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((p)=>delete s[p]);function o(p){l(p.target)}function l(p){if(p.index!==null)t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);if(y)t.remove(y),r.delete(p);if(i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;n.memory.geometries--}function c(p,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function h(p){let y=p.attributes;for(let _ in y)t.update(y[_],e.ARRAY_BUFFER)}function d(p){let y=p.index,_=p.attributes.position,g=0;if(_===void 0)return;let S=y!==null?y.count:_.count-1,M=new(_.count>=65535?wr:br)(Math.ceil(S/3)*6,1),A=M.array;if(y!==null){let m=y.array;g=y.version;for(let v=0,I=0;v<S;v+=3){let N=m[v+0],D=m[v+1],W=m[v+2];A[I++]=N,A[I++]=D,A[I++]=D,A[I++]=W,A[I++]=W,A[I++]=N}}else{g=_.version;for(let m=0,v=0;m<S;m+=3){let I=m+0,N=m+1,D=m+2;A[v++]=I,A[v++]=N,A[v++]=N,A[v++]=D,A[v++]=D,A[v++]=I}}M.version=g;let E=r.get(p);if(E)t.remove(E);r.set(p,M)}function u(p){let y=r.get(p);if(y){let _=p.index;if(_!==null){if(y.version<_.version)d(p)}}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function V0(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){if(f===0)return;e.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f)}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let _=0;_<f;_++)y+=u[_];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function W0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function X0(e,t,n){let i=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let I=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",I)};if(u!==void 0)u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],x=0;if(f===!0)x=1;if(p===!0)x=2;if(y===!0)x=3;let M=o.attributes.position.count*x,A=1;if(M>t.maxTextureSize)A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize;let E=new Float32Array(M*A*4*d),m=new Ia(E,M,A,d);m.type=mn,m.needsUpdate=!0;let v=x*4;for(let N=0;N<d;N++){let D=_[N],W=g[N],z=S[N],U=M*A*4*N;for(let Z=0;Z<D.count;Z++){let ne=Z*v;if(f===!0)s.fromBufferAttribute(D,Z),E[U+ne+0]=s.x,E[U+ne+1]=s.y,E[U+ne+2]=s.z,E[U+ne+3]=0;if(p===!0)s.fromBufferAttribute(W,Z),E[U+ne+4]=s.x,E[U+ne+5]=s.y,E[U+ne+6]=s.z,E[U+ne+7]=0;if(y===!0)s.fromBufferAttribute(z,Z),E[U+ne+8]=s.x,E[U+ne+9]=s.y,E[U+ne+10]=s.z,E[U+ne+11]=z.itemSize===4?s.w:1}}u={count:d,texture:m,size:new de(M,A)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function q0(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var Y0={[Xo]:"LINEAR_TONE_MAPPING",[qo]:"REINHARD_TONE_MAPPING",[Yo]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[Ko]:"AGX_TONE_MAPPING",[Jo]:"NEUTRAL_TONE_MAPPING",[$o]:"CUSTOM_TONE_MAPPING"};function Z0(e,t,n,i,s,r){let a=new gn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new St;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let d=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(h,d),f=new qa(-1,1,1,-1,0,1),p=null,y=null,_=!1,g,S=null,x=[],M=!1,A=performance.now();this.setSize=function(E,m){if(a.setSize(E,m),o!==null)o.setSize(E,m);if(l!==null)l.setSize(E,m);for(let v=0;v<x.length;v++){let I=x[v];if(I.setSize)I.setSize(E,m)}},this.setEffects=function(E){x=E,M=x.length>0&&x[0].isRenderPass===!0;let{width:m,height:v}=a;if(x.length>0&&o===null)o=new gn(m,v,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(m,v,{type:Gn,depthBuffer:!1,stencilBuffer:!1});let I=s===!0&&x.some((N)=>N.needsDepthTexture===!0);if(I!==(a.depthTexture!==null)){if(I===!0&&c===null){if(c=new Ti(m,v),r===!0)c.format=si,c.type=Gi}a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I}for(let N=0;N<x.length;N++){let D=x[N];if(D.setSize)D.setSize(m,v);if(I&&D.needsDepthTexture===!0&&D.setDepthTexture)D.setDepthTexture(c)}},this.begin=function(E,m){if(_)return!1;if(E.toneMapping===zn&&x.length===0)return!1;if(S=m,m!==null){let{width:v,height:I}=m;if(a.width!==v||a.height!==I)this.setSize(v,I)}if(M===!1)E.setRenderTarget(a);return g=E.toneMapping,E.toneMapping=zn,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=g,_=!0;let m=performance.now(),v=(m-A)/1000;A=m;let I=a,N=o;for(let D=0;D<x.length;D++){let W=x[D];if(W.enabled===!1)continue;if(W.render(E,N,I,v),W.needsSwap!==!1)I=N,N=N===o?l:o}if(p!==E.outputColorSpace||y!==E.toneMapping){if(p=E.outputColorSpace,y=E.toneMapping,d.defines={},ft.getTransfer(p)===wt)d.defines.SRGB_TRANSFER="";let D=Y0[y];if(D)d.defines[D]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(S),E.render(u,f),S=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var hd=new Zt,ud=new Ti(1,1),dd=new Ua(1),fd=new Ia,pd=new Zl,md=new Na,Hu=[],Vu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function Vs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Hu[s];if(r===void 0)r=new Float32Array(s),Hu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Wt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Xt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function to(e,t){let n=Vu[t];if(n===void 0)n=new Int32Array(t),Vu[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function $0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function K0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Wt(n,t))return;e.uniform2fv(this.addr,t),Xt(n,t)}}function J0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Wt(n,t))return;e.uniform3fv(this.addr,t),Xt(n,t)}}function j0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Wt(n,t))return;e.uniform4fv(this.addr,t),Xt(n,t)}}function Q0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Wt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xt(n,t)}else{if(Wt(n,i))return;qu.set(i),e.uniformMatrix2fv(this.addr,!1,qu),Xt(n,i)}}function e_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Wt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xt(n,t)}else{if(Wt(n,i))return;Xu.set(i),e.uniformMatrix3fv(this.addr,!1,Xu),Xt(n,i)}}function t_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Wt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xt(n,t)}else{if(Wt(n,i))return;Wu.set(i),e.uniformMatrix4fv(this.addr,!1,Wu),Xt(n,i)}}function n_(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function i_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Wt(n,t))return;e.uniform2iv(this.addr,t),Xt(n,t)}}function s_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Wt(n,t))return;e.uniform3iv(this.addr,t),Xt(n,t)}}function r_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Wt(n,t))return;e.uniform4iv(this.addr,t),Xt(n,t)}}function a_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function o_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Wt(n,t))return;e.uniform2uiv(this.addr,t),Xt(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Wt(n,t))return;e.uniform3uiv(this.addr,t),Xt(n,t)}}function c_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Wt(n,t))return;e.uniform4uiv(this.addr,t),Xt(n,t)}}function no(e){if(e.version===0)e.compareFunction=Gl,e.needsUpdate=!0;return e}function h_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=no(ud);else r=hd;n.setTexture2D(t||r,s)}function u_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||pd,s)}function d_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=no(dd);else r=md;n.setTextureCube(t||r,s)}function f_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||fd,s)}function p_(e){switch(e){case 5126:return $0;case 35664:return K0;case 35665:return J0;case 35666:return j0;case 35674:return Q0;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}function m_(e,t){e.uniform1fv(this.addr,t)}function g_(e,t){let n=Vs(t,this.size,2);e.uniform2fv(this.addr,n)}function __(e,t){let n=Vs(t,this.size,3);e.uniform3fv(this.addr,n)}function x_(e,t){let n=Vs(t,this.size,4);e.uniform4fv(this.addr,n)}function y_(e,t){let n=Vs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function v_(e,t){let n=Vs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function M_(e,t){let n=Vs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function S_(e,t){e.uniform1iv(this.addr,t)}function b_(e,t){e.uniform2iv(this.addr,t)}function w_(e,t){e.uniform3iv(this.addr,t)}function T_(e,t){e.uniform4iv(this.addr,t)}function A_(e,t){e.uniform1uiv(this.addr,t)}function E_(e,t){e.uniform2uiv(this.addr,t)}function R_(e,t){e.uniform3uiv(this.addr,t)}function C_(e,t){e.uniform4uiv(this.addr,t)}function I_(e,t,n){let i=this.cache,s=t.length,r=to(n,s);if(!Wt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=no(ud);else a=hd;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function P_(e,t,n){let i=this.cache,s=t.length,r=to(n,s);if(!Wt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||pd,r[a])}function L_(e,t,n){let i=this.cache,s=t.length,r=to(n,s);if(!Wt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=no(dd);else a=md;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function D_(e,t,n){let i=this.cache,s=t.length,r=to(n,s);if(!Wt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||fd,r[a])}function N_(e){switch(e){case 5126:return m_;case 35664:return g_;case 35665:return __;case 35666:return x_;case 35674:return y_;case 35675:return v_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return b_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return E_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}class gd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p_(t.type)}}class _d{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N_(t.type)}}class xd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var vc=/(\w+)(\])?(\[|\.)?/g;function Yu(e,t){e.seq.push(t),e.map[t.id]=t}function U_(e,t,n){let i=e.name,s=i.length;vc.lastIndex=0;while(!0){let r=vc.exec(i),a=vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Yu(n,c===void 0?new gd(o,e,t):new _d(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new xd(o),Yu(n,d);n=d}}}class Dr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);U_(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Zu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var F_=37297,O_=0;function B_(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var $u=new rt;function k_(e){ft._getMatrix($u,ft.workingColorSpace,e);let t=`mat3( ${$u.elements.map((n)=>n.toFixed(4))} )`;switch(ft.getTransfer(e)){case Bl:return[t,"LinearTransferOETF"];case wt:return[t,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ku(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+B_(e.getShaderSource(t),o)}else return r}function z_(e,t){let n=k_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G_={[Xo]:"Linear",[qo]:"Reinhard",[Yo]:"Cineon",[Zo]:"ACESFilmic",[Ko]:"AgX",[Jo]:"Neutral",[$o]:"Custom"};function H_(e,t){let n=G_[t];if(n===void 0)return Je("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ja=new P;function V_(){ft.getLuminanceCoefficients(Ja);let e=Ja.x.toFixed(4),t=Ja.y.toFixed(4),n=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function W_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function X_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function q_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Lr(e){return e!==""}function Ju(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ju(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(e){return e.replace(Y_,Z_)}function Z_(e,t){let n=dt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(n)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(e){return e.replace($_,K_)}function K_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var J_={[fr]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function j_(e){return J_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q_={[xi]:"ENVMAP_MODE_REFRACTION"};function ex(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Q_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tx={[su]:"ENVMAP_BLENDING_MULTIPLY",[ru]:"ENVMAP_BLENDING_MIX",[au]:"ENVMAP_BLENDING_ADD"};function nx(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return tx[e.combine]||"ENVMAP_BLENDING_NONE"}function ix(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=j_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ex(n),d=nx(n),u=W_(n),f=X_(r),p=s.createProgram(),y,_,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Lr).join(`
`),y.length>0)y+=`
`;if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Lr).join(`
`),_.length>0)_+=`
`}else y=[ed(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),_=[ed(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==zn?"#define TONE_MAPPING":"",n.toneMapping!==zn?dt.tonemapping_pars_fragment:"",n.toneMapping!==zn?H_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,z_("linearToOutputTexel",n.outputColorSpace),V_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Lr).join(`
`);if(a=Sc(a),a=Ju(a,n),a=ju(a,n),o=Sc(o),o=Ju(o,n),o=ju(o,n),a=Qu(a),o=Qu(o),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",n.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_;let S=g+y+a,x=g+_+o,M=Zu(s,s.VERTEX_SHADER,S),A=Zu(s,s.FRAGMENT_SHADER,x);if(s.attachShader(p,M),s.attachShader(p,A),n.index0AttributeName!==void 0)s.bindAttribLocation(p,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(p,0,"position");s.linkProgram(p);function E(N){if(e.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(A)||"",U=D.trim(),Z=W.trim(),ne=z.trim(),G=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,p,M,A);else{let J=Ku(s,M,"vertex"),se=Ku(s,A,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+U+`
`+J+`
`+se)}else if(U!=="")Je("WebGLProgram: Program Info Log:",U);else if(Z===""||ne==="")H=!1;if(H)N.diagnostics={runnable:G,programLog:U,vertexShader:{log:Z,prefix:y},fragmentShader:{log:ne,prefix:_}}}s.deleteShader(M),s.deleteShader(A),m=new Dr(s,p),v=q_(s,p)}let m;this.getUniforms=function(){if(m===void 0)E(this);return m};let v;this.getAttributes=function(){if(v===void 0)E(this);return v};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(I===!1)I=s.getProgramParameter(p,F_);return I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=O_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var sx=0;class yd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new vd(e),t.set(e,n);return n}}class vd{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}}function rx(e){return e===Vi||e===Ra||e===Ca}function ax(e,t,n,i,s,r){let a=new Mr,o=new yd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function p(m,v,I,N,D,W){let z=N.fog,U=D.geometry,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?N.environment:null,ne=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=t.get(m.envMap||Z,ne),H=u[m.type],J=i.precision;if(m.precision!==null){if(J=i.getMaxPrecision(m.precision),J!==m.precision)Je("WebGLProgram.getParameters:",m.precision,"not supported, using",J,"instead.")}let se=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Ee=se!==void 0?se.length:0,Re=0;if(U.morphAttributes.position!==void 0)Re=1;if(U.morphAttributes.normal!==void 0)Re=2;if(U.morphAttributes.color!==void 0)Re=3;let ae,me,Oe,ze;if(H){let Ce=qn[H];ae=Ce.vertexShader,me=Ce.fragmentShader}else{ae=m.vertexShader,me=m.fragmentShader;let Ce=o.getVertexShaderStage(m),ct=o.getFragmentShaderStage(m);o.update(m,Ce,ct),Oe=Ce.id,ze=ct.id}let Ve=e.getRenderTarget(),Ie=e.state.buffers.depth.getReversed(),ut=D.isInstancedMesh===!0,et=D.isBatchedMesh===!0,Ye=!!m.map,at=!!m.matcap,oe=!!G,ye=oe&&G.isPMREMTexture===!0,ue=!!m.aoMap,Te=!!m.lightMap,Be=!!m.bumpMap&&m.wireframe===!1,Ze=!!m.normalMap,Xe=!!m.displacementMap,qe=!!m.emissiveMap,ot=!!m.metalnessMap,mt=!!m.roughnessMap,F=m.anisotropy>0,$e=m.clearcoat>0,it=m.diffuseRoughness>0,Lt=m.dispersion>0,Ae=m.retroreflectivity>0,xt=m.iridescence>0,Ke=m.sheen>0,je=m.transmission>0,Ft=F&&!!m.anisotropyMap,C=$e&&!!m.clearcoatMap,b=$e&&!!m.clearcoatNormalMap,V=$e&&!!m.clearcoatRoughnessMap,he=it&&!!m.diffuseRoughnessMap,le=xt&&!!m.iridescenceMap,Se=xt&&!!m.iridescenceThicknessMap,be=Ke&&!!m.sheenColorMap,j=Ke&&!!m.sheenRoughnessMap,re=!!m.specularMap,_e=!!m.specularColorMap,We=!!m.specularIntensityMap,L=je&&!!m.transmissionMap,ie=je&&!!m.thicknessMap,ce=!!m.gradientMap,xe=!!m.alphaMap,Le=m.alphaTest>0,Pe=!!m.alphaHash,Ne=!!m.extensions,Me=zn;if(m.toneMapped){if(Ve===null||Ve.isXRRenderTarget===!0)Me=e.toneMapping}let lt=ye?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ge={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:ae,fragmentShader:me,defines:m.defines,customVertexShaderID:Oe,customFragmentShaderID:ze,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:J,batching:et,batchingColor:et&&D._colorsTexture!==null,instancing:ut,instancingColor:ut&&D.instanceColor!==null,instancingMorph:ut&&D.morphTexture!==null,outputColorSpace:Ve===null?e.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ye,matcap:at,envMap:oe,envMapMode:oe&&G.mapping,envMapPMREM:ye,envMapMaxLod:ye?lt.length-1:null,envMapSize:ye?lt[0].width:null,aoMap:ue,lightMap:Te,bumpMap:Be,normalMap:Ze,displacementMap:Xe,emissiveMap:qe,normalMapObjectSpace:Ze&&m.normalMapType===pu,normalMapTangentSpace:Ze&&m.normalMapType===Fl,packedNormalMap:Ze&&m.normalMapType===Fl&&rx(m.normalMap.format),metalnessMap:ot,roughnessMap:mt,anisotropy:F,anisotropyMap:Ft,clearcoat:$e,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:it,diffuseRoughnessMap:he,dispersion:Lt,retroreflection:Ae,iridescence:xt,iridescenceMap:le,iridescenceThicknessMap:Se,sheen:Ke,sheenColorMap:be,sheenRoughnessMap:j,specularMap:re,specularColorMap:_e,specularIntensityMap:We,transmission:je,transmissionMap:L,thicknessMap:ie,gradientMap:ce,opaque:m.transparent===!1&&m.blending===ki&&m.alphaToCoverage===!1,alphaMap:xe,alphaTest:Le,alphaHash:Pe,combine:m.combine,mapUv:Ye&&f(m.map.channel),aoMapUv:ue&&f(m.aoMap.channel),lightMapUv:Te&&f(m.lightMap.channel),bumpMapUv:Be&&f(m.bumpMap.channel),normalMapUv:Ze&&f(m.normalMap.channel),displacementMapUv:Xe&&f(m.displacementMap.channel),emissiveMapUv:qe&&f(m.emissiveMap.channel),metalnessMapUv:ot&&f(m.metalnessMap.channel),roughnessMapUv:mt&&f(m.roughnessMap.channel),anisotropyMapUv:Ft&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(m.sheenRoughnessMap.channel),specularMapUv:re&&f(m.specularMap.channel),specularColorMapUv:_e&&f(m.specularColorMap.channel),specularIntensityMapUv:We&&f(m.specularIntensityMap.channel),transmissionMapUv:L&&f(m.transmissionMap.channel),thicknessMapUv:ie&&f(m.thicknessMap.channel),alphaMapUv:xe&&f(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ze||F),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ye||xe),fog:!!z,useFog:m.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&Ze===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ie,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Re,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter((Ce)=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:Ye&&m.map.isVideoTexture===!0&&ft.getTransfer(m.map.colorSpace)===wt,decodeVideoTextureEmissive:qe&&m.emissiveMap.isVideoTexture===!0&&ft.getTransfer(m.emissiveMap.colorSpace)===wt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===tn,flipSided:m.side===en,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ne&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&m.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function y(m){let v=[];if(m.shaderID)v.push(m.shaderID);else v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let I in m.defines)v.push(I),v.push(m.defines[I]);if(m.isRawShaderMaterial===!1)_(v,m),g(v,m);return v.push(m.customProgramCacheKey),v.join()}function _(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function g(m,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(m.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);m.push(a.mask)}function S(m){let v=u[m.type],I;if(v){let N=qn[v];I=Lu.clone(N.uniforms)}else I=m.uniforms;return I}function x(m,v){let I=h.get(v);if(I!==void 0)++I.usedTimes;else I=new ix(e,v,m,s),c.push(I),h.set(v,I);return I}function M(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:S,acquireProgram:x,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function ox(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function lx(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function td(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function nd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;if(u.isInstancedMesh)f+=2;if(u.isSkinnedMesh)f+=1;return f}function o(u,f,p,y,_,g){let S=e[t];if(S===void 0)S={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:_,group:g},e[t]=S;else S.id=u.id,S.object=u,S.geometry=f,S.material=p,S.materialVariant=a(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=_,S.group=g;return t++,S}function l(u,f,p,y,_,g,S){if(S.reversedDepth===!0)_=-_;let x=o(u,f,p,y,_,g);if(p.transmission>0)i.push(x);else if(p.transparent===!0)s.push(x);else n.push(x)}function c(u,f,p,y,_,g){let S=o(u,f,p,y,_,g);if(p.transmission>0)i.unshift(S);else if(p.transparent===!0)s.unshift(S);else n.unshift(S)}function h(u,f){if(n.length>1)n.sort(u||lx);if(i.length>1)i.sort(f||td);if(s.length>1)s.sort(f||td)}function d(){for(let u=t,f=e.length;u<f;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function cx(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new nd,e.set(i,[a]);else if(s>=r.length)a=new nd,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function hx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new nt};break;case"SpotLight":n={position:new P,direction:new P,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function ux(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var dx=0;function fx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function px(e){let t=new hx,n=ux(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new _t,a=new _t;function o(c){let h=0,d=0,u=0,f=0,p=0,y=0,_=0,g=0,S=0,x=0,M=0,A=0,E=0,m=0,v=0,I=0;c.sort(fx);for(let D=0,W=c.length;D<W;D++){let z=c[D],{color:U,intensity:Z,distance:ne}=z,G=null;if(z.shadow&&z.shadow.map)if(z.shadow.map.texture.format===Vi)G=z.shadow.map.texture;else G=z.shadow.map.depthTexture||z.shadow.map.texture;if(z.isAmbientLight)h+=U.r*Z,d+=U.g*Z,u+=U.b*Z;else if(z.isSunLight){let H=t.get(z);if(H.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,se=n.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[p]=se,i.sunShadowMap[p]=G;let Ee=J.getViewportCount();for(let Re=0;Re<Ee;Re++)i.sunShadowMatrix[y+Re]=J.getMatrix(Re),i.sunShadowCascade[y+Re]=J._cascadeData[Re];y+=Ee,p++}i.sun[f]=H,f++}else if(z.isDirectionalLight){let H=t.get(z);if(H.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,se=n.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.directionalShadow[_]=se,i.directionalShadowMap[_]=G,i.directionalShadowMatrix[_]=z.shadow.matrix,A++}i.directional[_]=H,_++}else if(z.isSpotLight){let H=t.get(z);H.position.setFromMatrixPosition(z.matrixWorld),H.color.copy(U).multiplyScalar(Z),H.distance=ne,H.coneCos=Math.cos(z.angle),H.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),H.decay=z.decay,i.spot[S]=H;let J=z.shadow;if(z.map){if(i.spotLightMap[v]=z.map,v++,J.updateMatrices(z),z.castShadow)I++}if(i.spotLightMatrix[S]=J.matrix,z.castShadow){let se=n.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.spotShadow[S]=se,i.spotShadowMap[S]=G,m++}S++}else if(z.isRectAreaLight){let H=t.get(z);H.color.copy(U).multiplyScalar(Z),H.halfWidth.set(z.width*0.5,0,0),H.halfHeight.set(0,z.height*0.5,0),i.rectArea[x]=H,x++}else if(z.isPointLight){let H=t.get(z);if(H.color.copy(z.color).multiplyScalar(z.intensity),H.distance=z.distance,H.decay=z.decay,z.castShadow){let J=z.shadow,se=n.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,se.shadowCameraNear=J.camera.near,se.shadowCameraFar=J.camera.far,i.pointShadow[g]=se,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=z.shadow.matrix,E++}i.point[g]=H,g++}else if(z.isHemisphereLight){let H=t.get(z);H.skyColor.copy(z.color).multiplyScalar(Z),H.groundColor.copy(z.groundColor).multiplyScalar(Z),i.hemi[M]=H,M++}}if(x>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2;else i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;if(N.sunLength!==f||N.directionalLength!==_||N.pointLength!==g||N.spotLength!==S||N.rectAreaLength!==x||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==A||N.numPointShadows!==E||N.numSpotShadows!==m||N.numSpotMaps!==v)i.sun.length=f,i.directional.length=_,i.spot.length=S,i.rectArea.length=x,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+v-I,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=I,N.sunLength=f,N.directionalLength=_,N.pointLength=g,N.spotLength=S,N.rectAreaLength=x,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=A,N.numPointShadows=E,N.numSpotShadows=m,N.numSpotMaps=v,i.version=dx++}function l(c,h){let d=0,u=0,f=0,p=0,y=0,_=0,g=h.matrixWorldInverse;for(let S=0,x=c.length;S<x;S++){let M=c[S];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*0.5,0,0),A.halfHeight.set(0,M.height*0.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=i.hemi[_];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function id(e){let t=new px(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mx(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new id(e),t.set(s,[o]);else if(r>=a.length)o=new id(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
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
}`,xx=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],yx=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],sd=new _t,Pr=new P,Mc=new P;function vx(e,t,n){let i=new Fi,s=new de,r=new de,a=new Rt,o=new ic,l=new sc,c={},h=n.maxTextureSize,d={[Rs]:en,[en]:Rs,[tn]:tn},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:gx,fragmentShader:_x}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new Ot(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Fe(p,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let g=this.type;this.render=function(E,m,v){if(_.enabled===!1)return;if(_.autoUpdate===!1&&_.needsUpdate===!1)return;if(E.length===0)return;if(this.type===Ma)Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr;let I=e.getRenderTarget(),N=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),W=e.state;if(W.setBlending(Bi),W.buffers.depth.getReversed()===!0)W.buffers.color.setClear(0,0,0,0);else W.buffers.color.setClear(1,1,1,1);W.buffers.depth.setTest(!0),W.setScissorTest(!1);let z=g!==this.type;if(z)m.traverse(function(U){if(U.material)if(Array.isArray(U.material))U.material.forEach((Z)=>Z.needsUpdate=!0);else U.material.needsUpdate=!0});for(let U=0,Z=E.length;U<Z;U++){let ne=E[U],G=ne.shadow;if(G===void 0){Je("WebGLShadowMap:",ne,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let H=G.getFrameExtents();if(s.multiply(H),r.copy(G.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/H.x),s.x=r.x*H.x,G.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/H.y),s.y=r.y*H.y,G.mapSize.y=r.y}let J=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=J,G.map===null||z===!0){if(G.map!==null){if(G.map.depthTexture!==null)G.map.depthTexture.dispose(),G.map.depthTexture=null;G.map.dispose()}if(this.type===Es){if(ne.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new gn(s.x,s.y,{format:Vi,type:Gn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),G.map.texture.name=ne.name+".shadowMap",G.map.depthTexture=new Ti(s.x,s.y,mn),G.map.depthTexture.name=ne.name+".shadowMapDepth",G.map.depthTexture.format=Hi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=jt,G.map.depthTexture.magFilter=jt}else{if(ne.isPointLight)G.map=new eo(s.x),G.map.depthTexture=new Ua(s.x,Mi);else G.map=new gn(s.x,s.y),G.map.depthTexture=new Ti(s.x,s.y,Mi);if(G.map.depthTexture.name=ne.name+".shadowMap",G.map.depthTexture.format=Hi,this.type===fr)G.map.depthTexture.compareFunction=J?zl:kl,G.map.depthTexture.minFilter=nn,G.map.depthTexture.magFilter=nn;else G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=jt,G.map.depthTexture.magFilter=jt}G.camera.updateProjectionMatrix()}if(G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y))G.map.setSize(s.x,s.y);let se=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();if(ne.isPointLight!==!0)G.updateMatrices(ne,v);let Ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let Re=0;Re<se;Re++){let ae=G.getCamera(Re);if(ne.isPointLight){let{camera:me,matrix:Oe}=G,ze=ne.distance||me.far;if(ze!==me.far)me.far=ze,me.updateProjectionMatrix();Pr.setFromMatrixPosition(ne.matrixWorld),me.position.copy(Pr),Mc.copy(me.position),Mc.add(xx[Re]),me.up.copy(yx[Re]),me.lookAt(Mc),me.updateMatrixWorld(),Oe.makeTranslation(-Pr.x,-Pr.y,-Pr.z),sd.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),G._frustum.setFromProjectionMatrix(sd,me.coordinateSystem,me.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,Re),e.clear();else{if(Re===0)e.setRenderTarget(G.map),e.clear();let me=G.getViewport(Re);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),W.viewport(a)}i=G.getFrustum(Re),M(m,v,ae,ne,Ee,this.type)}if(G.isPointLightShadow!==!0&&this.type===Es)S(G,v);G.needsUpdate=!1}g=this.type,_.needsUpdate=!1,e.setRenderTarget(I,N,D)};function S(E,m){let v=t.update(y);if(u.defines.VSM_SAMPLES!==E.blurSamples)u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new gn(s.x,s.y,{format:Vi,type:Gn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(m,null,v,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(m,null,v,f,y,null)}function x(E,m,v,I){let N=null,D=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)N=D;else if(N=v.isPointLight===!0?l:o,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let W=N.uuid,z=m.uuid,U=c[W];if(U===void 0)U={},c[W]=U;let Z=U[z];if(Z===void 0)Z=N.clone(),U[z]=Z,m.addEventListener("dispose",A);N=Z}if(N.visible=m.visible,N.wireframe=m.wireframe,I===Es)N.side=m.shadowSide!==null?m.shadowSide:m.side;else N.side=m.shadowSide!==null?m.shadowSide:d[m.side];if(N.alphaMap=m.alphaMap,N.alphaTest=m.alphaToCoverage===!0?0.5:m.alphaTest,N.map=m.map,N.clipShadows=m.clipShadows,N.clippingPlanes=m.clippingPlanes,N.clipIntersection=m.clipIntersection,N.displacementMap=m.displacementMap,N.displacementScale=m.displacementScale,N.displacementBias=m.displacementBias,N.wireframeLinewidth=m.wireframeLinewidth,N.linewidth=m.linewidth,v.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let W=e.properties.get(N);W.light=v}return N}function M(E,m,v,I,N,D){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&D===Es)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let U=t.update(E),Z=E.material;if(Array.isArray(Z)){let ne=U.groups;for(let G=0,H=ne.length;G<H;G++){let J=ne[G],se=Z[J.materialIndex];if(se&&se.visible){let Ee=x(E,se,I,D);E.onBeforeShadow(e,E,m,v,U,Ee,J),e.renderBufferDirect(v,null,U,Ee,E,J),E.onAfterShadow(e,E,m,v,U,Ee,J)}}}else if(Z.visible){let ne=x(E,Z,I,D);E.onBeforeShadow(e,E,m,v,U,ne,null),e.renderBufferDirect(v,null,U,ne,E,null),E.onAfterShadow(e,E,m,v,U,ne,null)}}}let z=E.children;for(let U=0,Z=z.length;U<Z;U++)M(z[U],m,v,I,N,D)}function A(E){E.target.removeEventListener("dispose",A);for(let v in c){let I=c[v],N=E.target.uuid;if(N in I)I[N].dispose(),delete I[N]}}}function Mx(e,t){function n(){let L=!1,ie=new Rt,ce=null,xe=new Rt(0,0,0,0);return{setMask:function(Le){if(ce!==Le&&!L)e.colorMask(Le,Le,Le,Le),ce=Le},setLocked:function(Le){L=Le},setClear:function(Le,Pe,Ne,Me,lt){if(lt===!0)Le*=Me,Pe*=Me,Ne*=Me;if(ie.set(Le,Pe,Ne,Me),xe.equals(ie)===!1)e.clearColor(Le,Pe,Ne,Me),xe.copy(ie)},reset:function(){L=!1,ce=null,xe.set(-1,0,0,0)}}}function i(){let L=!1,ie=!1,ce=null,xe=null,Le=null;return{setReversed:function(Pe){if(ie!==Pe){let Ne=t.get("EXT_clip_control");if(Pe)Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT);else Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);ie=Pe;let Me=Le;Le=null,this.setClear(Me)}},getReversed:function(){return ie},setTest:function(Pe){if(Pe)Ie(e.DEPTH_TEST);else ut(e.DEPTH_TEST)},setMask:function(Pe){if(ce!==Pe&&!L)e.depthMask(Pe),ce=Pe},setFunc:function(Pe){if(ie)Pe=bu[Pe];if(xe!==Pe){switch(Pe){case Jh:e.depthFunc(e.NEVER);break;case jh:e.depthFunc(e.ALWAYS);break;case Qh:e.depthFunc(e.LESS);break;case Wo:e.depthFunc(e.LEQUAL);break;case eu:e.depthFunc(e.EQUAL);break;case tu:e.depthFunc(e.GEQUAL);break;case nu:e.depthFunc(e.GREATER);break;case iu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}xe=Pe}},setLocked:function(Pe){L=Pe},setClear:function(Pe){if(Le!==Pe){if(Le=Pe,ie)Pe=1-Pe;e.clearDepth(Pe)}},reset:function(){L=!1,ce=null,xe=null,Le=null,ie=!1}}}function s(){let L=!1,ie=null,ce=null,xe=null,Le=null,Pe=null,Ne=null,Me=null,lt=null;return{setTest:function(Ge){if(!L)if(Ge)Ie(e.STENCIL_TEST);else ut(e.STENCIL_TEST)},setMask:function(Ge){if(ie!==Ge&&!L)e.stencilMask(Ge),ie=Ge},setFunc:function(Ge,Ce,ct){if(ce!==Ge||xe!==Ce||Le!==ct)e.stencilFunc(Ge,Ce,ct),ce=Ge,xe=Ce,Le=ct},setOp:function(Ge,Ce,ct){if(Pe!==Ge||Ne!==Ce||Me!==ct)e.stencilOp(Ge,Ce,ct),Pe=Ge,Ne=Ce,Me=ct},setLocked:function(Ge){L=Ge},setClear:function(Ge){if(lt!==Ge)e.clearStencil(Ge),lt=Ge},reset:function(){L=!1,ie=null,ce=null,xe=null,Le=null,Pe=null,Ne=null,Me=null,lt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],y=null,_=!1,g=null,S=null,x=null,M=null,A=null,E=null,m=null,v=new nt(0,0,0),I=0,N=!1,D=null,W=null,z=null,U=null,Z=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,H=0,J=e.getParameter(e.VERSION);if(J.indexOf("WebGL")!==-1)H=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=H>=1;else if(J.indexOf("OpenGL ES")!==-1)H=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=H>=2;let se=null,Ee={},Re=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),me=new Rt().fromArray(Re),Oe=new Rt().fromArray(ae);function ze(L,ie,ce,xe){let Le=new Uint8Array(4),Pe=e.createTexture();e.bindTexture(L,Pe),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ne=0;Ne<ce;Ne++)if(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texImage3D(ie,0,e.RGBA,1,1,xe,0,e.RGBA,e.UNSIGNED_BYTE,Le);else e.texImage2D(ie+Ne,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Le);return Pe}let Ve={};Ve[e.TEXTURE_2D]=ze(e.TEXTURE_2D,e.TEXTURE_2D,1),Ve[e.TEXTURE_CUBE_MAP]=ze(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[e.TEXTURE_2D_ARRAY]=ze(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ve[e.TEXTURE_3D]=ze(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ie(e.DEPTH_TEST),a.setFunc(Wo),Ze(!1),Xe(Go),Ie(e.CULL_FACE),Te(Bi);function Ie(L){if(h[L]!==!0)e.enable(L),h[L]=!0}function ut(L){if(h[L]!==!1)e.disable(L),h[L]=!1}function et(L,ie){if(L===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===ie&&u[e.READ_FRAMEBUFFER]===ie)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ie),u[e.DRAW_FRAMEBUFFER]=ie,u[e.READ_FRAMEBUFFER]=ie,!0}if(u[L]===ie)return!1;return e.bindFramebuffer(L,ie),u[L]=ie,!0}function Ye(L){if(L===e.FRAMEBUFFER)L=e.DRAW_FRAMEBUFFER;return u[L]||null}function at(L,ie){let ce=p,xe=!1;if(L){if(ce=f.get(ie),ce===void 0)ce=[],f.set(ie,ce);let Le=L.textures;if(ce.length!==Le.length||ce[0]!==e.COLOR_ATTACHMENT0){for(let Pe=0,Ne=Le.length;Pe<Ne;Pe++)ce[Pe]=e.COLOR_ATTACHMENT0+Pe;ce.length=Le.length,xe=!0}}else if(ce[0]!==e.BACK)ce[0]=e.BACK,xe=!0;if(xe)e.drawBuffers(ce)}function oe(L){if(y!==L)return e.useProgram(L),y=L,!0;return!1}let ye={[Cs]:e.FUNC_ADD,[Lh]:e.FUNC_SUBTRACT,[Dh]:e.FUNC_REVERSE_SUBTRACT};ye[Nh]=e.MIN,ye[Uh]=e.MAX;let ue={[Fh]:e.ZERO,[Oh]:e.ONE,[Bh]:e.SRC_COLOR,[zh]:e.SRC_ALPHA,[qh]:e.SRC_ALPHA_SATURATE,[Wh]:e.DST_COLOR,[Hh]:e.DST_ALPHA,[kh]:e.ONE_MINUS_SRC_COLOR,[Gh]:e.ONE_MINUS_SRC_ALPHA,[Xh]:e.ONE_MINUS_DST_COLOR,[Vh]:e.ONE_MINUS_DST_ALPHA,[Yh]:e.CONSTANT_COLOR,[Zh]:e.ONE_MINUS_CONSTANT_COLOR,[$h]:e.CONSTANT_ALPHA,[Kh]:e.ONE_MINUS_CONSTANT_ALPHA};function Te(L,ie,ce,xe,Le,Pe,Ne,Me,lt,Ge){if(L===Bi){if(_===!0)ut(e.BLEND),_=!1;return}if(_===!1)Ie(e.BLEND),_=!0;if(L!==Ph){if(L!==g||Ge!==N){if(S!==Cs||A!==Cs)e.blendEquation(e.FUNC_ADD),S=Cs,A=Cs;if(Ge)switch(L){case ki:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case pr:e.blendFunc(e.ONE,e.ONE);break;case Ho:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Vo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",L);break}else switch(L){case ki:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case pr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ho:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vo:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",L);break}x=null,M=null,E=null,m=null,v.set(0,0,0),I=0,g=L,N=Ge}return}if(Le=Le||ie,Pe=Pe||ce,Ne=Ne||xe,ie!==S||Le!==A)e.blendEquationSeparate(ye[ie],ye[Le]),S=ie,A=Le;if(ce!==x||xe!==M||Pe!==E||Ne!==m)e.blendFuncSeparate(ue[ce],ue[xe],ue[Pe],ue[Ne]),x=ce,M=xe,E=Pe,m=Ne;if(Me.equals(v)===!1||lt!==I)e.blendColor(Me.r,Me.g,Me.b,lt),v.copy(Me),I=lt;g=L,N=!1}function Be(L,ie){L.side===tn?ut(e.CULL_FACE):Ie(e.CULL_FACE);let ce=L.side===en;if(ie)ce=!ce;Ze(ce),L.blending===ki&&L.transparent===!1?Te(Bi):Te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let xe=L.stencilWrite;if(o.setTest(xe),xe)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ie(e.SAMPLE_ALPHA_TO_COVERAGE):ut(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(L){if(D!==L){if(L)e.frontFace(e.CW);else e.frontFace(e.CCW);D=L}}function Xe(L){if(L!==Ch){if(Ie(e.CULL_FACE),L!==W)if(L===Go)e.cullFace(e.BACK);else if(L===Ih)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ut(e.CULL_FACE);W=L}function qe(L){if(L!==z){if(G)e.lineWidth(L);z=L}}function ot(L,ie,ce){if(L){if(Ie(e.POLYGON_OFFSET_FILL),U!==ie||Z!==ce){if(U=ie,Z=ce,a.getReversed())ie=-ie,ce=-ce;e.polygonOffset(ie,ce)}}else ut(e.POLYGON_OFFSET_FILL)}function mt(L){if(L)Ie(e.SCISSOR_TEST);else ut(e.SCISSOR_TEST)}function F(L){if(L===void 0)L=e.TEXTURE0+ne-1;if(se!==L)e.activeTexture(L),se=L}function $e(L,ie,ce){if(ce===void 0)if(se===null)ce=e.TEXTURE0+ne-1;else ce=se;let xe=Ee[ce];if(xe===void 0)xe={type:void 0,texture:void 0},Ee[ce]=xe;if(xe.type!==L||xe.texture!==ie){if(se!==ce)e.activeTexture(ce),se=ce;e.bindTexture(L,ie||Ve[L]),xe.type=L,xe.texture=ie}}function it(){let L=Ee[se];if(L!==void 0&&L.type!==void 0)e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function Lt(){try{e.compressedTexImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Ae(){try{e.compressedTexImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function xt(){try{e.texSubImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Ke(){try{e.texSubImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Ft(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function C(){try{e.texStorage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function b(){try{e.texStorage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function V(){try{e.texImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function he(){try{e.texImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function le(L){if(d[L]!==void 0)return d[L];else return e.getParameter(L)}function Se(L,ie){if(d[L]!==ie)e.pixelStorei(L,ie),d[L]=ie}function be(L){if(me.equals(L)===!1)e.scissor(L.x,L.y,L.z,L.w),me.copy(L)}function j(L){if(Oe.equals(L)===!1)e.viewport(L.x,L.y,L.z,L.w),Oe.copy(L)}function re(L,ie){let ce=c.get(ie);if(ce===void 0)ce=new WeakMap,c.set(ie,ce);let xe=ce.get(L);if(xe===void 0)xe=e.getUniformBlockIndex(ie,L.name),e.uniformBlockBinding(ie,xe,xe),ce.set(L,xe)}function _e(L,ie,ce){let Le=c.get(ie).get(L);if(l[Le]!==ce)e.bindBufferBase(e.UNIFORM_BUFFER,Le,ce),l[Le]=ce}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,Ee={},u={},l={},f=new WeakMap,p=[],y=null,_=!1,g=null,S=null,x=null,M=null,A=null,E=null,m=null,v=new nt(0,0,0),I=0,N=!1,D=null,W=null,z=null,U=null,Z=null,me.set(0,0,e.canvas.width,e.canvas.height),Oe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ie,disable:ut,bindFramebuffer:et,getBoundFramebuffer:Ye,drawBuffers:at,useProgram:oe,setBlending:Te,setMaterial:Be,setFlipSided:Ze,setCullFace:Xe,setLineWidth:qe,setPolygonOffset:ot,setScissorTest:mt,activeTexture:F,bindTexture:$e,unbindTexture:it,compressedTexImage2D:Lt,compressedTexImage3D:Ae,texImage2D:V,texImage3D:he,pixelStorei:Se,getParameter:le,updateUBOMapping:re,uniformBlockBinding:_e,texStorage2D:C,texStorage3D:b,texSubImage2D:xt,texSubImage3D:Ke,compressedTexSubImage2D:je,compressedTexSubImage3D:Ft,scissor:be,viewport:j,reset:We}}function Sx(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,y=new FinalizationRegistry((C)=>p.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function g(C,b){return _?new OffscreenCanvas(C,b):cr("canvas")}function S(C,b,V){let he=1,le=Ft(C);if(le.width>V||le.height>V)he=V/Math.max(le.width,le.height);if(he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Se=Math.floor(he*le.width),be=Math.floor(he*le.height);if(u===void 0)u=g(Se,be);let j=b?g(Se,be):u;return j.width=Se,j.height=be,j.getContext("2d").drawImage(C,0,0,Se,be),Je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Se+"x"+be+")."),j}else{if("data"in C)Je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+").");return C}return C}function x(C){if(C.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function M(C){e.generateMipmap(C)}function A(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(C,b,V,he,le,Se=!1){if(C!==null){if(e[C]!==void 0)return e[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let be;if(he){if(be=t.get("EXT_texture_norm16"),!be)Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let j=b;if(b===e.RED){if(V===e.FLOAT)j=e.R32F;if(V===e.HALF_FLOAT)j=e.R16F;if(V===e.UNSIGNED_BYTE)j=e.R8;if(V===e.UNSIGNED_SHORT&&be)j=be.R16_EXT;if(V===e.SHORT&&be)j=be.R16_SNORM_EXT}if(b===e.RED_INTEGER){if(V===e.UNSIGNED_BYTE)j=e.R8UI;if(V===e.UNSIGNED_SHORT)j=e.R16UI;if(V===e.UNSIGNED_INT)j=e.R32UI;if(V===e.BYTE)j=e.R8I;if(V===e.SHORT)j=e.R16I;if(V===e.INT)j=e.R32I}if(b===e.RG){if(V===e.FLOAT)j=e.RG32F;if(V===e.HALF_FLOAT)j=e.RG16F;if(V===e.UNSIGNED_BYTE)j=e.RG8;if(V===e.UNSIGNED_SHORT&&be)j=be.RG16_EXT;if(V===e.SHORT&&be)j=be.RG16_SNORM_EXT}if(b===e.RG_INTEGER){if(V===e.UNSIGNED_BYTE)j=e.RG8UI;if(V===e.UNSIGNED_SHORT)j=e.RG16UI;if(V===e.UNSIGNED_INT)j=e.RG32UI;if(V===e.BYTE)j=e.RG8I;if(V===e.SHORT)j=e.RG16I;if(V===e.INT)j=e.RG32I}if(b===e.RGB_INTEGER){if(V===e.UNSIGNED_BYTE)j=e.RGB8UI;if(V===e.UNSIGNED_SHORT)j=e.RGB16UI;if(V===e.UNSIGNED_INT)j=e.RGB32UI;if(V===e.BYTE)j=e.RGB8I;if(V===e.SHORT)j=e.RGB16I;if(V===e.INT)j=e.RGB32I}if(b===e.RGBA_INTEGER){if(V===e.UNSIGNED_BYTE)j=e.RGBA8UI;if(V===e.UNSIGNED_SHORT)j=e.RGBA16UI;if(V===e.UNSIGNED_INT)j=e.RGBA32UI;if(V===e.BYTE)j=e.RGBA8I;if(V===e.SHORT)j=e.RGBA16I;if(V===e.INT)j=e.RGBA32I}if(b===e.RGB){if(V===e.UNSIGNED_SHORT&&be)j=be.RGB16_EXT;if(V===e.SHORT&&be)j=be.RGB16_SNORM_EXT;if(V===e.UNSIGNED_INT_5_9_9_9_REV)j=e.RGB9_E5;if(V===e.UNSIGNED_INT_10F_11F_11F_REV)j=e.R11F_G11F_B10F}if(b===e.RGBA){let re=Se?Bl:ft.getTransfer(le);if(V===e.FLOAT)j=e.RGBA32F;if(V===e.HALF_FLOAT)j=e.RGBA16F;if(V===e.UNSIGNED_BYTE)j=re===wt?e.SRGB8_ALPHA8:e.RGBA8;if(V===e.UNSIGNED_SHORT&&be)j=be.RGBA16_EXT;if(V===e.SHORT&&be)j=be.RGBA16_SNORM_EXT;if(V===e.UNSIGNED_SHORT_4_4_4_4)j=e.RGBA4;if(V===e.UNSIGNED_SHORT_5_5_5_1)j=e.RGB5_A1}if(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)t.get("EXT_color_buffer_float");return j}function m(C,b){let V;if(C){if(b===null||b===Mi||b===Gi)V=e.DEPTH24_STENCIL8;else if(b===mn)V=e.DEPTH32F_STENCIL8;else if(b===xr)V=e.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===Mi||b===Gi)V=e.DEPTH_COMPONENT24;else if(b===mn)V=e.DEPTH_COMPONENT32F;else if(b===xr)V=e.DEPTH_COMPONENT16;return V}function v(C,b){if(x(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==nn)return Math.log2(Math.max(b.width,b.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return b.mipmaps.length;else return 1}function I(C){let b=new WeakRef(C);i.get(C).__ref=b,p.add(b),y.register(C,b,b)}function N(C){let b=i.get(C).__ref;if(b===void 0)return;p.delete(b),y.unregister(b)}function D(C){z(C.target)}function W(C){U(C.target)}function z(C){if(C.removeEventListener("dispose",D),N(C),ne(C),C.isVideoTexture)h.delete(C);if(C.isHTMLTexture)d.delete(C)}function U(C){C.removeEventListener("dispose",W),N(C),H(C)}function Z(){for(let C of p){let b=C.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)U(b);else z(b)}p.clear(),d.clear()}function ne(C){let b=i.get(C);if(b.__webglInit===void 0)return;let V=C.source,he=f.get(V);if(he){let le=he[b.__cacheKey];if(le.usedTimes--,le.usedTimes===0)G(C);if(Object.keys(he).length===0)f.delete(V)}i.remove(C)}function G(C){let b=i.get(C);e.deleteTexture(b.__webglTexture);let V=C.source,he=f.get(V);delete he[b.__cacheKey],a.memory.textures--}function H(C){let b=i.get(C);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C)z(V);if(C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let Se=0;Se<b.__webglFramebuffer[le].length;Se++)e.deleteFramebuffer(b.__webglFramebuffer[le][Se]);else e.deleteFramebuffer(b.__webglFramebuffer[le]);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)e.deleteFramebuffer(b.__webglFramebuffer[le]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)e.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let le=0;le<b.__webglColorRenderbuffer.length;le++)if(b.__webglColorRenderbuffer[le])e.deleteRenderbuffer(b.__webglColorRenderbuffer[le])}if(b.__webglDepthRenderbuffer)e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let he=C.textures;for(let le=0,Se=he.length;le<Se;le++){let be=i.get(he[le]);if(be.__webglTexture)e.deleteTexture(be.__webglTexture),a.memory.textures--;i.remove(he[le])}i.remove(C)}let J=0;function se(){J=0}function Ee(){return J}function Re(C){J=C}function ae(){let C=J;if(C>=s.maxTextures)Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return J+=1,C}function me(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Oe(C,b){let V=i.get(C);if(C.isVideoTexture)Ke(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let he=C.image;if(he===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(V,C,b);return}}else if(C.isExternalTexture)V.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+b)}function ze(C,b){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Te(V,C,b);return}else if(C.isExternalTexture)V.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+b)}function Ve(C,b){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Te(V,C,b);return}n.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+b)}function Ie(C,b){let V=i.get(C);if(C.version>0&&V.__version!==C.version){Be(V,C,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+b)}let ut={[yi]:e.REPEAT,[Is]:e.CLAMP_TO_EDGE,[Sa]:e.MIRRORED_REPEAT},et={[jt]:e.NEAREST,[Ps]:e.NEAREST_MIPMAP_NEAREST,[_r]:e.NEAREST_MIPMAP_LINEAR,[nn]:e.LINEAR,[ba]:e.LINEAR_MIPMAP_NEAREST,[vi]:e.LINEAR_MIPMAP_LINEAR},Ye={[mu]:e.NEVER,[Gl]:e.ALWAYS,[gu]:e.LESS,[kl]:e.LEQUAL,[_u]:e.EQUAL,[zl]:e.GEQUAL,[xu]:e.GREATER,[yu]:e.NOTEQUAL};function at(C,b){let{magFilter:V,minFilter:he}=b;if(b.type===mn&&b.format!==Hi&&b.format!==si&&t.has("OES_texture_float_linear")===!1){if(V!==jt||he!==jt&&he!==Ps)kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=jt,he=he!==jt&&he!==nn&&b.mipmaps.length>0?Ps:jt}if(e.texParameteri(C,e.TEXTURE_WRAP_S,ut[b.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ut[b.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,ut[b.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,et[V]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,et[he]),b.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Ye[b.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===jt)return;if(b.minFilter!==_r&&b.minFilter!==vi)return;if(b.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let le=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function oe(C,b){let V=!1;if(C.__webglInit===void 0)C.__webglInit=!0,b.addEventListener("dispose",D),I(b);let he=b.source,le=f.get(he);if(le===void 0)le={},f.set(he,le);let Se=me(b);if(Se!==C.__cacheKey){if(le[Se]===void 0)le[Se]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,V=!0;le[Se].usedTimes++;let be=le[C.__cacheKey];if(be!==void 0){if(le[C.__cacheKey].usedTimes--,be.usedTimes===0)G(b)}C.__cacheKey=Se,C.__webglTexture=le[Se].texture}return V}function ye(C,b,V){return Math.floor(Math.floor(C/V)/b)}function ue(C,b,V,he){let Se=C.updateRanges;if(Se.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,V,he,b.data);else{Se.sort((We,L)=>We.start-L.start);let be=0;for(let We=1;We<Se.length;We++){let L=Se[be],ie=Se[We],ce=L.start+L.count,xe=ye(ie.start,b.width,4),Le=ye(L.start,b.width,4);if(ie.start<=ce+1&&xe===Le&&ye(ie.start+ie.count-1,b.width,4)===xe)L.count=Math.max(L.count,ie.start+ie.count-L.start);else++be,Se[be]=ie}Se.length=be+1;let j=n.getParameter(e.UNPACK_ROW_LENGTH),re=n.getParameter(e.UNPACK_SKIP_PIXELS),_e=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let We=0,L=Se.length;We<L;We++){let ie=Se[We],ce=Math.floor(ie.start/4),xe=Math.ceil(ie.count/4),Le=ce%b.width,Pe=Math.floor(ce/b.width),Ne=xe,Me=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(e.UNPACK_SKIP_ROWS,Pe),n.texSubImage2D(e.TEXTURE_2D,0,Le,Pe,Ne,1,V,he,b.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,j),n.pixelStorei(e.UNPACK_SKIP_PIXELS,re),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}function Te(C,b,V){let he=e.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)he=e.TEXTURE_2D_ARRAY;if(b.isData3DTexture)he=e.TEXTURE_3D;let le=oe(C,b),Se=b.source;n.bindTexture(he,C.__webglTexture,e.TEXTURE0+V);let be=i.get(Se);if(Se.version!==be.__version||le===!0){if(n.activeTexture(e.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Me=ft.getPrimaries(ft.workingColorSpace),lt=b.colorSpace===ri?null:ft.getPrimaries(b.colorSpace),Ge=b.colorSpace===ri||Me===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let re=S(b.image,!1,s.maxTextureSize);re=je(b,re);let _e=r.convert(b.format,b.colorSpace),We=r.convert(b.type),L=E(b.internalFormat,_e,We,b.normalized,b.colorSpace,b.isVideoTexture);at(he,b);let ie,ce=b.mipmaps,xe=b.isVideoTexture!==!0,Le=be.__version===void 0||le===!0,Pe=Se.dataReady,Ne=v(b,re);if(b.isDepthTexture){if(L=m(b.format===si,b.type),Le)if(xe)n.texStorage2D(e.TEXTURE_2D,1,L,re.width,re.height);else n.texImage2D(e.TEXTURE_2D,0,L,re.width,re.height,0,_e,We,null)}else if(b.isDataTexture)if(ce.length>0){if(xe&&Le)n.texStorage2D(e.TEXTURE_2D,Ne,L,ce[0].width,ce[0].height);for(let Me=0,lt=ce.length;Me<lt;Me++)if(ie=ce[Me],xe){if(Pe)n.texSubImage2D(e.TEXTURE_2D,Me,0,0,ie.width,ie.height,_e,We,ie.data)}else n.texImage2D(e.TEXTURE_2D,Me,L,ie.width,ie.height,0,_e,We,ie.data);b.generateMipmaps=!1}else if(xe){if(Le)n.texStorage2D(e.TEXTURE_2D,Ne,L,re.width,re.height);if(Pe)ue(b,re,_e,We)}else n.texImage2D(e.TEXTURE_2D,0,L,re.width,re.height,0,_e,We,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(xe&&Le)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,L,ce[0].width,ce[0].height,re.depth);for(let Me=0,lt=ce.length;Me<lt;Me++)if(ie=ce[Me],b.format!==In)if(_e!==null)if(xe){if(Pe)if(b.layerUpdates.size>0){let Ge=yc(ie.width,ie.height,b.format,b.type);for(let Ce of b.layerUpdates){let ct=ie.data.subarray(Ce*Ge/ie.data.BYTES_PER_ELEMENT,(Ce+1)*Ge/ie.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Me,0,0,Ce,ie.width,ie.height,1,_e,ct)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Me,0,0,0,ie.width,ie.height,re.depth,_e,ie.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Me,L,ie.width,ie.height,re.depth,0,ie.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(xe){if(Pe)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Me,0,0,0,ie.width,ie.height,re.depth,_e,We,ie.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Me,L,ie.width,ie.height,re.depth,0,_e,We,ie.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(xe&&Le)n.texStorage2D(e.TEXTURE_2D,Ne,L,ce[0].width,ce[0].height);for(let Me=0,lt=ce.length;Me<lt;Me++)if(ie=ce[Me],b.format!==In)if(_e!==null)if(xe){if(Pe)n.compressedTexSubImage2D(e.TEXTURE_2D,Me,0,0,ie.width,ie.height,_e,ie.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Me,L,ie.width,ie.height,0,ie.data);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(xe){if(Pe)n.texSubImage2D(e.TEXTURE_2D,Me,0,0,ie.width,ie.height,_e,We,ie.data)}else n.texImage2D(e.TEXTURE_2D,Me,L,ie.width,ie.height,0,_e,We,ie.data)}else if(b.isDataArrayTexture)if(xe){if(Le)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,L,re.width,re.height,re.depth);if(Pe)if(b.layerUpdates.size>0){let Me=yc(re.width,re.height,b.format,b.type);for(let lt of b.layerUpdates){let Ge=re.data.subarray(lt*Me/re.data.BYTES_PER_ELEMENT,(lt+1)*Me/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,lt,re.width,re.height,1,_e,We,Ge)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,We,re.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,L,re.width,re.height,re.depth,0,_e,We,re.data);else if(b.isData3DTexture)if(xe){if(Le)n.texStorage3D(e.TEXTURE_3D,Ne,L,re.width,re.height,re.depth);if(Pe)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,We,re.data)}else n.texImage3D(e.TEXTURE_3D,0,L,re.width,re.height,re.depth,0,_e,We,re.data);else if(b.isFramebufferTexture){if(Le)if(xe)n.texStorage2D(e.TEXTURE_2D,Ne,L,re.width,re.height);else{let Me=re.width,lt=re.height;for(let Ge=0;Ge<Ne;Ge++)n.texImage2D(e.TEXTURE_2D,Ge,L,Me,lt,0,_e,We,null),Me>>=1,lt>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let Me=e.canvas;if(Me.getAttribute("content")!=="drawable")Me.setAttribute("content","drawable");if(!re.hasAttribute("drawable"))re.setAttribute("drawable","");if(re.parentNode!==Me){Me.appendChild(re),d.add(b),Me.onpaint=(ct)=>{let Ct=ct.changedElements;for(let Ht of d)if(Ct.includes(Ht.image))Ht.needsUpdate=!0},Me.requestPaint();return}let lt;try{lt=Me.getElementImageDefaultSize(re)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;Me.requestPaint();return}let Ge=Math.ceil(lt.width),Ce=Math.ceil(lt.height);if(Ge===0||Ce===0)return;if(Le||C.__width!==Ge||C.__height!==Ce)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ge,Ce,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=Ge,C.__height=Ce;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,re,{width:Ge,height:Ce}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ce.length>0){if(xe&&Le){let Me=Ft(ce[0]);n.texStorage2D(e.TEXTURE_2D,Ne,L,Me.width,Me.height)}for(let Me=0,lt=ce.length;Me<lt;Me++)if(ie=ce[Me],xe){if(Pe)n.texSubImage2D(e.TEXTURE_2D,Me,0,0,_e,We,ie)}else n.texImage2D(e.TEXTURE_2D,Me,L,_e,We,ie);b.generateMipmaps=!1}else if(xe){if(Le){let Me=Ft(re);n.texStorage2D(e.TEXTURE_2D,Ne,L,Me.width,Me.height)}if(Pe)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,We,re)}else n.texImage2D(e.TEXTURE_2D,0,L,_e,We,re);if(x(b)&&b.mipmapsAutoUpdate===!0)M(he);if(be.__version=Se.version,b.onUpdate)b.onUpdate(b)}C.__version=b.version}function Be(C,b,V){if(b.image.length!==6)return;let he=oe(C,b),le=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+V);let Se=i.get(le);if(le.version!==Se.__version||he===!0){n.activeTexture(e.TEXTURE0+V);let be=ft.getPrimaries(ft.workingColorSpace),j=b.colorSpace===ri?null:ft.getPrimaries(b.colorSpace),re=b.colorSpace===ri||be===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,We=b.image[0]&&b.image[0].isDataTexture,L=[];for(let Ce=0;Ce<6;Ce++){if(!_e&&!We)L[Ce]=S(b.image[Ce],!0,s.maxCubemapSize);else L[Ce]=We?b.image[Ce].image:b.image[Ce];L[Ce]=je(b,L[Ce])}let ie=L[0],ce=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),Le=E(b.internalFormat,ce,xe,b.normalized,b.colorSpace),Pe=b.isVideoTexture!==!0,Ne=Se.__version===void 0||he===!0,Me=le.dataReady,lt=v(b,ie);at(e.TEXTURE_CUBE_MAP,b);let Ge;if(b.isDepthTexture){if(Le=m(b.format===si,b.type),Ne)if(Pe)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Le,ie.width,ie.height);else for(let Ce=0;Ce<6;Ce++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,ie.width,ie.height,0,ce,xe,null)}else if(_e){if(Pe&&Ne)n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Le,ie.width,ie.height);for(let Ce=0;Ce<6;Ce++){Ge=L[Ce].mipmaps;for(let ct=0;ct<Ge.length;ct++){let Ct=Ge[ct];if(b.format!==In)if(ce!==null)if(Pe){if(Me)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,0,0,Ct.width,Ct.height,ce,Ct.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,Le,Ct.width,Ct.height,0,Ct.data);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Pe){if(Me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,0,0,Ct.width,Ct.height,ce,xe,Ct.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,Le,Ct.width,Ct.height,0,ce,xe,Ct.data)}}}else{if(Ge=b.mipmaps,Pe&&Ne){if(Ge.length>0)lt++;let Ce=Ft(L[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Le,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(We){if(Pe){if(Me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,L[Ce].width,L[Ce].height,ce,xe,L[Ce].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,L[Ce].width,L[Ce].height,0,ce,xe,L[Ce].data);for(let ct=0;ct<Ge.length;ct++){let Ht=Ge[ct].image[Ce].image;if(Pe){if(Me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,0,0,Ht.width,Ht.height,ce,xe,Ht.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,Le,Ht.width,Ht.height,0,ce,xe,Ht.data)}}else{if(Pe){if(Me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ce,xe,L[Ce])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,ce,xe,L[Ce]);for(let ct=0;ct<Ge.length;ct++){let Ct=Ge[ct];if(Pe){if(Me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,0,0,ce,xe,Ct.image[Ce])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,Le,ce,xe,Ct.image[Ce])}}}if(x(b)&&b.mipmapsAutoUpdate===!0)M(e.TEXTURE_CUBE_MAP);if(Se.__version=le.version,b.onUpdate)b.onUpdate(b)}C.__version=b.version}function Ze(C,b,V,he,le,Se){let be=r.convert(V.format,V.colorSpace),j=r.convert(V.type),re=E(V.internalFormat,be,j,V.normalized,V.colorSpace),_e=i.get(b),We=i.get(V);if(We.__renderTarget=b,!_e.__hasExternalTextures){let L=Math.max(1,b.width>>Se),ie=Math.max(1,b.height>>Se);if(le===e.TEXTURE_3D||le===e.TEXTURE_2D_ARRAY)n.texImage3D(le,Se,re,L,ie,b.depth,0,be,j,null);else n.texImage2D(le,Se,re,L,ie,0,be,j,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),xt(b))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,he,le,We.__webglTexture,0,Ae(b));else if(le===e.TEXTURE_2D||le>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,he,le,We.__webglTexture,Se);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xe(C,b,V){if(e.bindRenderbuffer(e.RENDERBUFFER,C),b.depthBuffer){let he=b.depthTexture,le=he&&he.isDepthTexture?he.type:null,Se=m(b.stencilBuffer,le),be=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(xt(b))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(b),Se,b.width,b.height);else if(V)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(b),Se,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,Se,b.width,b.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,be,e.RENDERBUFFER,C)}else{let he=b.textures;for(let le=0;le<he.length;le++){let Se=he[le],be=r.convert(Se.format,Se.colorSpace),j=r.convert(Se.type),re=E(Se.internalFormat,be,j,Se.normalized,Se.colorSpace);if(xt(b))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(b),re,b.width,b.height);else if(V)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(b),re,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,re,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function qe(C,b,V){let he=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(b.depthTexture);le.__renderTarget=b;let Se=he?b.depthTexture.image[0]:b.depthTexture.image;if(!le.__webglTexture||Se.width!==b.width||Se.height!==b.height)Se.width=b.width,Se.height=b.height,b.depthTexture.needsUpdate=!0;if(he)Ie(b.depthTexture,0);else Oe(b.depthTexture,0);let be=le.__webglTexture,j=Ae(b),re=he?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,_e=b.depthTexture.format===si?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Hi)if(xt(b))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,re,be,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,re,be,0);else if(b.depthTexture.format===si)if(xt(b))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,re,be,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,re,be,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(C){let b=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let he=C.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(he){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",le)};he.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=he}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let he=0;he<6;he++)qe(b.__webglFramebuffer[he],C,he);else if(C.texture.mipmaps.length>0)qe(b.__webglFramebuffer[0],C,0);else qe(b.__webglFramebuffer,C,0);else if(V){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=e.createRenderbuffer(),Xe(b.__webglDepthbuffer[he],C,!1);else{let le=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer[he];e.bindRenderbuffer(e.RENDERBUFFER,Se),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,Se)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Xe(b.__webglDepthbuffer,C,!1);else{let le=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Se),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,Se)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(C,b,V){let he=i.get(C);if(b!==void 0)Ze(he.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(V!==void 0)ot(C)}function F(C){let b=C.texture,V=i.get(C),he=i.get(b);C.addEventListener("dispose",W),I(C);let le=C.textures,Se=C.isWebGLCubeRenderTarget===!0,be=le.length>1;if(!be){if(he.__webglTexture===void 0)he.__webglTexture=e.createTexture();he.__version=b.version,a.memory.textures++}if(Se){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let re=0;re<b.mipmaps.length;re++)V.__webglFramebuffer[j][re]=e.createFramebuffer()}else V.__webglFramebuffer[j]=e.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)V.__webglFramebuffer[j]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(be)for(let j=0,re=le.length;j<re;j++){let _e=i.get(le[j]);if(_e.__webglTexture===void 0)_e.__webglTexture=e.createTexture(),a.memory.textures++}if(C.samples>0&&xt(C)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<le.length;j++){let re=le[j];V.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let _e=r.convert(re.format,re.colorSpace),We=r.convert(re.type),L=E(re.internalFormat,_e,We,re.normalized,re.colorSpace,C.isXRRenderTarget===!0),ie=Ae(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,L,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,V.__webglColorRenderbuffer[j])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)V.__webglDepthRenderbuffer=e.createRenderbuffer(),Xe(V.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Se){n.bindTexture(e.TEXTURE_CUBE_MAP,he.__webglTexture),at(e.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)Ze(V.__webglFramebuffer[j][re],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,re);else Ze(V.__webglFramebuffer[j],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);if(x(b))M(e.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(be){for(let j=0,re=le.length;j<re;j++){let _e=le[j],We=i.get(_e),L=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)L=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(L,We.__webglTexture),at(L,_e),Ze(V.__webglFramebuffer,C,_e,e.COLOR_ATTACHMENT0+j,L,0),x(_e))M(L)}n.unbindTexture()}else{let j=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)j=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(j,he.__webglTexture),at(j,b),b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)Ze(V.__webglFramebuffer[re],C,b,e.COLOR_ATTACHMENT0,j,re);else Ze(V.__webglFramebuffer,C,b,e.COLOR_ATTACHMENT0,j,0);if(x(b))M(j);else if(b.mipmaps.length>0)e.texParameteri(j,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)ot(C)}function $e(C){let b=C.textures;for(let V=0,he=b.length;V<he;V++){let le=b[V];if(x(le)&&le.mipmapsAutoUpdate===!0){let Se=A(C),be=i.get(le).__webglTexture;n.bindTexture(Se,be),M(Se),n.unbindTexture()}}}let it=[];function Lt(C){if(C.samples>0){if(xt(C)===!1){let{textures:b,width:V,height:he}=C,le=e.COLOR_BUFFER_BIT,Se=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=i.get(C),j=b.length>1;if(j)for(let _e=0;_e<b.length;_e++)n.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(C.resolveDepthBuffer){if(C.depthBuffer)le|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)le|=e.STENCIL_BUFFER_BIT}if(j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let We=i.get(b[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,We,0)}if(e.blitFramebuffer(0,0,V,he,0,0,V,he,le,e.NEAREST),l===!0){if(it.length=0,it.push(e.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)it.push(Se);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,it)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let _e=0;_e<b.length;_e++){n.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let We=i.get(b[_e]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,We,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function Ae(C){return Math.min(s.maxSamples,C.samples)}function xt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ke(C){let b=a.render.frame;if(h.get(C)!==b)h.set(C,b),C.update()}function je(C,b){let{colorSpace:V,format:he,type:le}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return b;if(V!==Ol&&V!==ri)if(ft.getTransfer(V)===wt){if(he!==In||le!==Cn)Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Qe("WebGLTextures: Unsupported texture color space:",V);return b}function Ft(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=ae,this.resetTextureUnits=se,this.getTextureUnits=Ee,this.setTextureUnits=Re,this.setTexture2D=Oe,this.setTexture2DArray=ze,this.setTexture3D=Ve,this.setTextureCube=Ie,this.rebindTextures=mt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=xt,this.dispose=Z}function bx(e,t){function n(i,s=ri){let r,a=ft.getTransfer(s);if(i===Cn)return e.UNSIGNED_BYTE;if(i===Qo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===el)return e.UNSIGNED_SHORT_5_5_5_1;if(i===cu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===hu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ou)return e.BYTE;if(i===lu)return e.SHORT;if(i===xr)return e.UNSIGNED_SHORT;if(i===jo)return e.INT;if(i===Mi)return e.UNSIGNED_INT;if(i===mn)return e.FLOAT;if(i===Gn)return e.HALF_FLOAT;if(i===uu)return e.ALPHA;if(i===du)return e.RGB;if(i===In)return e.RGBA;if(i===Hi)return e.DEPTH_COMPONENT;if(i===si)return e.DEPTH_STENCIL;if(i===fu)return e.RED;if(i===tl)return e.RED_INTEGER;if(i===Vi)return e.RG;if(i===nl)return e.RG_INTEGER;if(i===il)return e.RGBA_INTEGER;if(i===wa||i===Ta||i===Aa||i===Ea)if(a===wt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===Ra||i===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===cl)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ul)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ra)return r.COMPRESSED_RG11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===_l||i===xl||i===yl||i===vl||i===Ml||i===Sl||i===bl||i===wl||i===Tl||i===Al||i===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_l)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Al)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cl||i===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rl)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pl||i===Ll||i===Ca||i===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Gi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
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

}`;class Md{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fa(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new hi({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new ci(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sd extends Hn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,f=null,p=typeof XRWebGLBinding<"u",y=new Md,_={},g=t.getContextAttributes(),S=null,x=null,M=[],A=[],E=new de,m=null,v=null,I=new Qt;I.viewport=new Rt;let N=new Qt;N.viewport=new Rt;let D=[I,N],W=new gc,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let me=M[ae];if(me===void 0)me=new Sr,M[ae]=me;return me.getTargetRaySpace()},this.getControllerGrip=function(ae){let me=M[ae];if(me===void 0)me=new Sr,M[ae]=me;return me.getGripSpace()},this.getHand=function(ae){let me=M[ae];if(me===void 0)me=new Sr,M[ae]=me;return me.getHandSpace()};function Z(ae){let me=A.indexOf(ae.inputSource);if(me===-1)return;let Oe=M[me];if(Oe!==void 0)Oe.update(ae.inputSource,ae.frame,l||r),Oe.dispatchEvent({type:ae.type,data:ae.inputSource})}function ne(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",G);for(let ae=0;ae<M.length;ae++){let me=A[ae];if(me===null)continue;A[ae]=null,M[ae].disconnect(me)}z=null,U=null,y.reset();for(let ae in _)delete _[ae];if(e.setRenderTarget(S),u=null,d=null,h=null,i=null,x=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(m),e.setSize(E.width,E.height,!1),v!==null){let ae=v.camera;ae.fov=v.fov,ae.zoom=v.zoom,ae.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){if(s=ae,n.isPresenting===!0)Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){if(a=ae,n.isPresenting===!0)Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&p)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",G),g.xrCompatible!==!0)await t.makeXRCompatible();if(m=e.getPixelRatio(),e.getSize(E),!(p&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Oe),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new gn(u.framebufferWidth,u.framebufferHeight,{format:In,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Oe=null,ze=null,Ve=null;if(g.depth)Ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=g.stencil?si:Hi,ze=g.stencil?Gi:Mi;let Ie={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ie),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new gn(d.textureWidth,d.textureHeight,{format:In,type:Cn,depthTexture:new Ti(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Re.setContext(i),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function G(ae){for(let me=0;me<ae.removed.length;me++){let Oe=ae.removed[me],ze=A.indexOf(Oe);if(ze>=0)A[ze]=null,M[ze].disconnect(Oe)}for(let me=0;me<ae.added.length;me++){let Oe=ae.added[me],ze=A.indexOf(Oe);if(ze===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=A.length){A.push(Oe),ze=Ie;break}else if(A[Ie]===null){A[Ie]=Oe,ze=Ie;break}if(ze===-1)break}let Ve=M[ze];if(Ve)Ve.connect(Oe)}}function H(ae,me){if(me===null)ae.matrixWorld.copy(ae.matrix);else ae.matrixWorld.multiplyMatrices(me.matrixWorld,ae.matrix);ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let{near:me,far:Oe}=ae;if(y.texture!==null){if(y.depthNear>0)me=y.depthNear;if(y.depthFar>0)Oe=y.depthFar}if(W.near=N.near=I.near=me,W.far=N.far=I.far=Oe,z!==W.near||U!==W.far)i.updateRenderState({depthNear:W.near,depthFar:W.far}),z=W.near,U=W.far;W.layers.mask=ae.layers.mask|6,I.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;let ze=ae.parent,Ve=W.cameras;H(W,ze);for(let Ie=0;Ie<Ve.length;Ie++)H(Ve[Ie],ze);if(W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),v===null&&ae.isPerspectiveCamera)v={camera:ae,fov:ae.fov,zoom:ae.zoom};J(ae,W,ze)};function J(ae,me,Oe){if(Oe===null)ae.matrix.copy(me.matrixWorld);else ae.matrix.copy(Oe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(me.matrixWorld);if(ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(me.projectionMatrix),ae.projectionMatrixInverse.copy(me.projectionMatrixInverse),ae.isPerspectiveCamera)ae.fov=ws*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1}this.getCamera=function(){return W},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(ae){if(o=ae,d!==null)d.fixedFoveation=ae;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=ae},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(W)},this.getCameraTexture=function(ae){return _[ae]};let se=null;function Ee(ae,me){if(c=me.getViewerPose(l||r),f=me,c!==null){let Oe=c.views;if(u!==null)e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x);let ze=!1;if(Oe.length!==W.cameras.length)W.cameras.length=0,ze=!0;for(let et=0;et<Oe.length;et++){let Ye=Oe[et],at=null;if(u!==null)at=u.getViewport(Ye);else{let ye=h.getViewSubImage(d,Ye);if(at=ye.viewport,et===0)e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x)}let oe=D[et];if(oe===void 0)oe=new Qt,oe.layers.enable(et),oe.viewport=new Rt,D[et]=oe;if(oe.matrix.fromArray(Ye.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ye.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(at.x,at.y,at.width,at.height),et===0)W.matrix.copy(oe.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale);if(ze===!0)W.cameras.push(oe)}let Ve=i.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){h=n.getBinding();let et=h.getDepthInformation(Oe[0]);if(et&&et.isValid&&et.texture)y.init(et,i.renderState)}if(Ve&&Ve.includes("camera-access")&&p){e.state.unbindTexture(),h=n.getBinding();for(let et=0;et<Oe.length;et++){let Ye=Oe[et].camera;if(Ye){let at=_[Ye];if(!at)at=new Fa,_[Ye]=at;let oe=h.getCameraImage(Ye);at.sourceTexture=oe}}}}for(let Oe=0;Oe<M.length;Oe++){let ze=A[Oe],Ve=M[Oe];if(ze!==null&&Ve!==void 0)Ve.update(ze,me,l||r)}if(se)se(ae,me);if(me.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:me});f=null}let Re=new rd;Re.setAnimationLoop(Ee),this.setAnimationLoop=function(ae){se=ae},this.dispose=function(){}}}var Ax=new _t,bd=new rt;bd.set(-1,0,0,0,1,0,0,0,1);function Ex(e,t){function n(_,g){if(_.matrixAutoUpdate===!0)_.updateMatrix();g.value.copy(_.matrix)}function i(_,g){if(g.color.getRGB(_.fogColor.value,tc(e)),g.isFog)_.fogNear.value=g.near,_.fogFar.value=g.far;else if(g.isFogExp2)_.fogDensity.value=g.density}function s(_,g,S,x,M){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(_,g);else if(g.isMeshLambertMaterial){if(r(_,g),g.envMap)_.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(_,g),d(_,g);else if(g.isMeshPhongMaterial){if(r(_,g),h(_,g),g.envMap)_.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(_,g),u(_,g),g.isMeshPhysicalMaterial)f(_,g,M)}else if(g.isMeshMatcapMaterial)r(_,g),p(_,g);else if(g.isMeshDepthMaterial)r(_,g);else if(g.isMeshDistanceMaterial)r(_,g),y(_,g);else if(g.isMeshNormalMaterial)r(_,g);else if(g.isLineBasicMaterial){if(a(_,g),g.isLineDashedMaterial)o(_,g)}else if(g.isPointsMaterial)l(_,g,S,x);else if(g.isSpriteMaterial)c(_,g);else if(g.isShadowMaterial)_.color.value.copy(g.color),_.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(_,g){if(_.opacity.value=g.opacity,g.color)_.diffuse.value.copy(g.color);if(g.emissive)_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)_.map.value=g.map,n(g.map,_.mapTransform);if(g.alphaMap)_.alphaMap.value=g.alphaMap,n(g.alphaMap,_.alphaMapTransform);if(g.bumpMap){if(_.bumpMap.value=g.bumpMap,n(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===en)_.bumpScale.value*=-1}if(g.normalMap){if(_.normalMap.value=g.normalMap,n(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===en)_.normalScale.value.negate()}if(g.displacementMap)_.displacementMap.value=g.displacementMap,n(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias;if(g.emissiveMap)_.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,_.emissiveMapTransform);if(g.specularMap)_.specularMap.value=g.specularMap,n(g.specularMap,_.specularMapTransform);if(g.alphaTest>0)_.alphaTest.value=g.alphaTest;let S=t.get(g),{envMap:x,envMapRotation:M}=S;if(x){if(_.envMap.value=x,_.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1)_.envMapRotation.value.premultiply(bd);_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio}if(g.lightMap)_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,_.lightMapTransform);if(g.aoMap)_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,_.aoMapTransform)}function a(_,g){if(_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map)_.map.value=g.map,n(g.map,_.mapTransform)}function o(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,S,x){if(_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*S,_.scale.value=x*0.5,g.map)_.map.value=g.map,n(g.map,_.uvTransform);if(g.alphaMap)_.alphaMap.value=g.alphaMap,n(g.alphaMap,_.alphaMapTransform);if(g.alphaTest>0)_.alphaTest.value=g.alphaTest}function c(_,g){if(_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map)_.map.value=g.map,n(g.map,_.mapTransform);if(g.alphaMap)_.alphaMap.value=g.alphaMap,n(g.alphaMap,_.alphaMapTransform);if(g.alphaTest>0)_.alphaTest.value=g.alphaTest}function h(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,0.0001)}function d(_,g){if(g.gradientMap)_.gradientMap.value=g.gradientMap}function u(_,g){if(_.metalness.value=g.metalness,g.metalnessMap)_.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,_.metalnessMapTransform);if(_.roughness.value=g.roughness,g.roughnessMap)_.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,_.roughnessMapTransform);if(g.envMap)_.envMapIntensity.value=g.envMapIntensity}function f(_,g,S){if(_.ior.value=g.ior,g.diffuseRoughness>0){if(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform)}if(g.sheen>0){if(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)_.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,_.sheenColorMapTransform);if(g.sheenRoughnessMap)_.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,_.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)_.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,_.clearcoatMapTransform);if(g.clearcoatRoughnessMap)_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(_.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en)_.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)_.dispersion.value=g.dispersion;if(g.retroreflectivity>0)_.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)_.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,_.iridescenceMapTransform);if(g.iridescenceThicknessMap)_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform)}if(g.transmission>0){if(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap)_.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,_.transmissionMapTransform);if(_.thickness.value=g.thickness,g.thicknessMap)_.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,_.thicknessMapTransform);_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)_.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,_.anisotropyMapTransform)}if(_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap)_.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,_.specularColorMapTransform);if(g.specularIntensityMap)_.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,_.specularIntensityMapTransform)}function p(_,g){if(g.matcap)_.matcap.value=g.matcap}function y(_,g){let S=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rx(e,t,n,i){let s={},r={};function a(S,x){let M=x.program;i.uniformBlockBinding(S,M,s[S.id])}function o(S,x){let M=s[S.id];if(M===void 0)p(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",_);let A=x.program;i.updateUBOMapping(S,A);let E=t.render.frame;if(r[S.id]!==E)c(S),r[S.id]=E}function l(S){let x=e.createBuffer(),{__size:M,usage:A}=S;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,M,A),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(S){let x=s[S.id],{uniforms:M,__cache:A}=S;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let E=0,m=M.length;E<m;E++){let v=M[E];if(Array.isArray(v))for(let I=0,N=v.length;I<N;I++)h(v[I],E,I,A);else h(v,E,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(S,x,M,A){if(u(S,x,M,A)===!0){let{__offset:E,value:m}=S;if(Array.isArray(m)){let v=0;for(let I=0;I<m.length;I++){let N=m[I],D=y(N,!0);d(N,S.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,S.__data)}}function d(S,x,M){if(typeof S==="number"||typeof S==="boolean")x[M]=S;else if(S.isMatrix3)x[M]=S.elements[0],x[M+1]=S.elements[1],x[M+2]=S.elements[2],x[M+3]=0,x[M+4]=S.elements[3],x[M+5]=S.elements[4],x[M+6]=S.elements[5],x[M+7]=0,x[M+8]=S.elements[6],x[M+9]=S.elements[7],x[M+10]=S.elements[8],x[M+11]=0;else if(ArrayBuffer.isView(S))x.set(S.subarray(0,x.length-M),M);else S.toArray(x,M)}function u(S,x,M,A){let E=S.value,m=x+"_"+M;if(Array.isArray(E)){if(A[m]===void 0)A[m]=[];let v=A[m],I=!1;for(let N=0;N<E.length;N++)if(f(E[N],v,N)===!0)I=!0;return I}return f(E,A,m)}function f(S,x,M){if(x[M]===void 0){if(typeof S==="number"||typeof S==="boolean")x[M]=S;else if(ArrayBuffer.isView(S))x[M]=S.slice();else x[M]=S.clone();return!0}else{let A=x[M];if(typeof S==="number"||typeof S==="boolean"){if(A!==S)return x[M]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(S){let x=S.uniforms,M=0,A=16;for(let m=0,v=x.length;m<v;m++){let I=Array.isArray(x[m])?x[m]:[x[m]];for(let N=0,D=I.length;N<D;N++){let W=I[N],z=Array.isArray(W.value)?W.value:[W.value],U=Array.isArray(x[m])||Array.isArray(W.value),Z=M;for(let G=0,H=z.length;G<H;G++){let J=z[G],se=y(J,U),Ee=M%A,Re=Ee%se.boundary,ae=Ee+Re;if(M+=Re,ae!==0&&A-ae<se.storage)M+=A-ae;if(G===0)Z=M;M+=se.storage}let ne=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new ne((M-Z)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Z}}let E=M%A;if(E>0)M+=A-E;return S.__size=M,S.__cache={},this}function y(S,x){let M={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")M.boundary=4,M.storage=4;else if(S.isVector2)M.boundary=8,M.storage=8;else if(S.isVector3||S.isColor)M.boundary=16,M.storage=12;else if(S.isVector4)M.boundary=16,M.storage=16;else if(S.isMatrix3)M.boundary=16,M.storage=48;else if(S.isMatrix4)M.boundary=16,M.storage=64;else if(S.isTexture)Je("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))M.boundary=16,M.storage=S.byteLength;else Je("WebGLRenderer: Unsupported uniform value type.",S);if(x===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function _(S){let x=S.target;x.removeEventListener("dispose",_),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var Cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function Ix(){if(Xn===null)Xn=new $l(Cx,16,16,Vi,Gn),Xn.name="DFG_LUT",Xn.minFilter=nn,Xn.magFilter=nn,Xn.wrapS=Is,Xn.wrapT=Is,Xn.generateMipmaps=!1,Xn.needsUpdate=!0;return Xn}class wc{constructor(e={}){let{canvas:t=vu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Cn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let p=u,y=new Set([il,nl,tl]),_=new Set([Cn,Mi,xr,Gi,Qo,el]),g=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,A=null,E=[],m=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,D=null,W=null,z=null,U=null;this._outputColorSpace=ai;let Z=0,ne=0,G=null,H=-1,J=null,se=new Rt,Ee=new Rt,Re=null,ae=new nt(0),me=0,{width:Oe,height:ze}=t,Ve=1,Ie=null,ut=null,et=new Rt(0,0,Oe,ze),Ye=new Rt(0,0,Oe,ze),at=!1,oe=new Fi,ye=new Pa,ue=!1,Te=!1,Be=new _t,Ze=new P,Xe=new Rt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function mt(){return G===null?Ve:1}let F=n;function $e(w,O){return t.getContext(w,O)}let it,Lt,Ae,xt,Ke,je,Ft,C,b,V,he,le,Se,be,j,re,_e,We,L,ie,ce,xe,Le;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${va}`);if(t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),F===null){if(F=$e("webgl2",w),F===null)if($e("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(w){throw t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Qe("WebGLRenderer: "+w.message),w}function Pe(){if(it=new G0(F),it.init(),ce=new bx(F,it),Lt=new I0(F,it,e,ce),Ae=new Mx(F,it),Lt.reversedDepthBuffer&&d)Ae.buffers.depth.setReversed(!0);W=F.createFramebuffer(),z=F.createFramebuffer(),U=F.createFramebuffer(),xt=new W0(F),Ke=new ox,je=new Sx(F,it,Ae,Ke,Lt,ce,xt),Ft=new z0(I),C=new Vp(F),xe=new R0(F,C),b=new H0(F,C,xt,xe),V=new q0(F,b,C,xe,xt),We=new X0(F,Lt,je),j=new P0(Ke),he=new ax(I,Ft,it,Lt,xe,j),le=new Ex(I,Ke),Se=new cx,be=new mx(it),_e=new E0(I,Ft,Ae,V,f,o),re=new vx(I,V,Lt),Le=new Rx(F,xt,Lt,Ae),L=new C0(F,it,xt),ie=new V0(F,it,xt),xt.programs=he.programs,I.capabilities=Lt,I.extensions=it,I.properties=Ke,I.renderLists=Se,I.shadowMap=re,I.state=Ae,I.info=xt}if(p!==Cn)v=new Z0(p,t.width,t.height,a,i,s);let Ne=new Sd(I,F);this.xr=Ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=it.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=it.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(w){if(w===void 0||w===Ve)return;Ve=w,this.setSize(Oe,ze,!1)},this.getSize=function(w){return w.set(Oe,ze)},this.setSize=function(w,O,K=!0){if(Ne.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Oe=w,ze=O,t.width=Math.floor(w*Ve),t.height=Math.floor(O*Ve),K===!0)t.style.width=w+"px",t.style.height=O+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Oe*Ve,ze*Ve).floor()},this.setDrawingBufferSize=function(w,O,K){if(Oe=w,ze=O,Ve=K,t.width=Math.floor(w*K),t.height=Math.floor(O*K),v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,w,O)},this.setEffects=function(w){if(p===Cn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(se)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,O,K,X){if(w.isVector4)et.set(w.x,w.y,w.z,w.w);else et.set(w,O,K,X);Ae.viewport(se.copy(et).multiplyScalar(mt()).round())},this.getScissor=function(w){return w.copy(Ye)},this.setScissor=function(w,O,K,X){if(w.isVector4)Ye.set(w.x,w.y,w.z,w.w);else Ye.set(w,O,K,X);Ae.scissor(Ee.copy(Ye).multiplyScalar(mt()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(w){Ae.setScissorTest(at=w)},this.setOpaqueSort=function(w){Ie=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,K=!0){let X=0;if(w){let q=!1;if(G!==null){let we=G.texture.format;q=y.has(we)}if(q){let we=G.texture.type,He=_.has(we),T=_e.getClearColor(),R=_e.getClearAlpha(),{r:k,g:B,b:Y}=T;if(He)g[0]=k,g[1]=B,g[2]=Y,g[3]=R,F.clearBufferuiv(F.COLOR,0,g);else S[0]=k,S[1]=B,S[2]=Y,S[3]=R,F.clearBufferiv(F.COLOR,0,S)}else X|=F.COLOR_BUFFER_BIT}if(O)X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(K)X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(X!==0)F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),v!==null)v.dispose();_e.dispose(),Se.dispose(),be.dispose(),je.dispose(),Ke.dispose(),Ft.dispose(),V.dispose(),b.dispose(),xe.dispose(),Le.dispose(),he.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Br),Ne.removeEventListener("sessionend",qs),Dn.stop()};function Me(w){w.preventDefault(),Wl("WebGLRenderer: Context Lost."),N=!0}function lt(){Wl("WebGLRenderer: Context Restored."),N=!1;let w=xt.autoReset,O=re.enabled,K=re.autoUpdate,X=re.needsUpdate,q=re.type;Pe(),xt.autoReset=w,re.enabled=O,re.autoUpdate=K,re.needsUpdate=X,re.type=q}function Ge(w){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ce(w){let O=w.target;O.removeEventListener("dispose",Ce),ct(O)}function ct(w){Ct(w),Ke.remove(w)}function Ct(w){let O=Ke.get(w).programs;if(O!==void 0){if(O.forEach(function(K){he.releaseProgram(K)}),w.isShaderMaterial||w.isNodeMaterial)he.releaseShaderCache(w)}}this.renderBufferDirect=function(w,O,K,X,q,we){if(O===null)O=qe;let He=q.isMesh&&q.matrixWorld.determinantAffine()<0,T=kr(w,O,K,X,q);Ae.setMaterial(X,He);let R=K.index,k=1;if(X.wireframe===!0){if(R=b.getWireframeAttribute(K),R===void 0)return;k=2}let B=K.drawRange,Y=K.attributes.position,ee=B.start*k,ge=(B.start+B.count)*k;if(we!==null)ee=Math.max(ee,we.start*k),ge=Math.min(ge,(we.start+we.count)*k);if(R!==null)ee=Math.max(ee,0),ge=Math.min(ge,R.count);else if(Y!==void 0&&Y!==null)ee=Math.max(ee,0),ge=Math.min(ge,Y.count);let Q=ge-ee;if(Q<0||Q===1/0)return;xe.setup(q,X,T,K,R);let te,fe=L;if(R!==null)te=C.get(R),fe=ie,fe.setIndex(te);if(q.isMesh)if(X.wireframe===!0)Ae.setLineWidth(X.wireframeLinewidth*mt()),fe.setMode(F.LINES);else fe.setMode(F.TRIANGLES);else if(q.isLine){let Ue=X.linewidth;if(Ue===void 0)Ue=1;if(Ae.setLineWidth(Ue*mt()),q.isLineSegments)fe.setMode(F.LINES);else if(q.isLineLoop)fe.setMode(F.LINE_LOOP);else fe.setMode(F.LINE_STRIP)}else if(q.isPoints)fe.setMode(F.POINTS);else if(q.isSprite)fe.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(!it.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ue,_multiDrawCounts:pe,_multiDrawCount:tt}=q,ke=R?C.get(R).bytesPerElement:1,Dt=Ke.get(X).currentProgram.getUniforms();for(let Et=0;Et<tt;Et++)Dt.setValue(F,"_gl_DrawID",Et),fe.render(Ue[Et]/ke,pe[Et])}else fe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)fe.renderInstances(ee,Q,q.count);else if(K.isInstancedBufferGeometry){let Ue=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,pe=Math.min(K.instanceCount,Ue);fe.renderInstances(ee,Q,pe)}else fe.render(ee,Q)};function Ht(w,O,K,X){if(D!==null&&w.isNodeMaterial)D.setObject(X,w);if(ue===!0)j.setState(w,K,!1);if(w.transparent===!0&&w.side===tn&&w.forceSinglePass===!1)w.side=en,w.needsUpdate=!0,Un(w,O,X),w.side=Rs,w.needsUpdate=!0,Un(w,O,X),w.side=tn;else Un(w,O,X)}this.compile=function(w,O,K=null){if(K===null)K=w;if(D!==null)D.renderStart(w,O,K);if(A=be.get(K),A.init(O),m.push(A),K.traverseVisible(function(q){if(q.isLight&&q.layers.test(O.layers)){if(A.pushLight(q),q.castShadow)A.pushShadow(q)}}),w!==K)w.traverseVisible(function(q){if(q.isLight&&q.layers.test(O.layers)){if(A.pushLight(q),q.castShadow)A.pushShadow(q)}});if(A.setupLights(),D!==null)D.updateLights(A.state.lightsArray);if(Te=this.localClippingEnabled,ue=j.init(this.clippingPlanes,Te),ue===!0)j.setGlobalState(this.clippingPlanes,O);if(D!==null)re.render(A.state.shadowsArray,K,O);let X=new Set;if(w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let we=q.material;if(we)if(Array.isArray(we))for(let He=0;He<we.length;He++){let T=we[He];Ht(T,K,O,q),X.add(T)}else Ht(we,K,O,q),X.add(we)}),A=m.pop(),D!==null)D.renderEnd();return X},this.compileAsync=function(w,O,K=null){let X=this.compile(w,O,K);return new Promise((q)=>{function we(){if(X.forEach(function(He){let R=Ke.get(He).currentProgram;if(R===void 0||R.isReady())X.delete(He)}),X.size===0){q(w);return}setTimeout(we,10)}if(it.get("KHR_parallel_shader_compile")!==null)we();else setTimeout(we,10)})};let ss=null;function rs(w){if(ss)ss(w)}function Br(){Dn.stop()}function qs(){Dn.start()}let Dn=new rd;if(Dn.setAnimationLoop(rs),typeof self<"u")Dn.setContext(self);this.setAnimationLoop=function(w){ss=w,Ne.setAnimationLoop(w),w===null?Dn.stop():Dn.start()},Ne.addEventListener("sessionstart",Br),Ne.addEventListener("sessionend",qs),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(D!==null)D.renderStart(w,O);let K=Ne.enabled===!0&&Ne.isPresenting===!0,X=v!==null&&(G===null||K)&&v.begin(I,G);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Ne.enabled===!0&&Ne.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Ne.cameraAutoUpdate===!0)Ne.updateCamera(O);O=Ne.getCamera()}if(w.isScene===!0)w.onBeforeRender(I,w,O,G);if(A=be.get(w,m.length),A.init(O),A.state.textureUnits=je.getTextureUnits(),m.push(A),Be.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)ye.setFromArrayCamera(O);else oe.setFromProjectionMatrix(Be,Vl,O.reversedDepth);if(Te=this.localClippingEnabled,ue=j.init(this.clippingPlanes,Te),M=Se.get(w,E.length),M.init(),E.push(M),this.info.render.frame++,Ne.enabled===!0&&Ne.isPresenting===!0){let He=I.xr.getDepthSensingMesh();if(He!==null)Mn(He,O,-1/0,I.sortObjects)}if(Mn(w,O,0,I.sortObjects),M.finish(),D!==null)D.updateLights(A.state.lightsArray);if(I.sortObjects===!0)M.sort(Ie,ut);if(ot=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,ot)_e.addToRenderList(M,w);if(this.info.autoReset===!0)this.info.reset();if(ue===!0)j.beginShadows();let q=A.state.shadowsArray;if(re.render(q,w,O),ue===!0)j.endShadows();if((X&&v.hasRenderPass())===!1){let He=M.opaque,T=M.transmissive;if(A.setupLights(),O.isArrayCamera){let R=O.cameras;if(T.length>0)for(let k=0,B=R.length;k<B;k++){let Y=R[k];Zs(He,T,w,Y)}if(ot)_e.render(w);for(let k=0,B=R.length;k<B;k++){let Y=R[k];Ys(M,w,Y,Y.viewport)}}else{if(T.length>0)Zs(He,T,w,O);if(ot)_e.render(w);Ys(M,w,O)}}if(G!==null&&ne===0)je.updateMultisampleRenderTarget(G),je.updateRenderTargetMipmap(G);if(X)v.end(I);if(w.isScene===!0)w.onAfterRender(I,w,O);if(xe.resetDefaultState(),H=-1,J=null,m.pop(),m.length>0){if(A=m[m.length-1],je.setTextureUnits(A.state.textureUnits),ue===!0)j.setGlobalState(I.clippingPlanes,A.state.camera)}else A=null;if(E.pop(),E.length>0)M=E[E.length-1];else M=null;if(D!==null)D.renderEnd()};function Mn(w,O,K,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(O)}else if(w.isLight){if(A.pushLight(w),w.castShadow)A.pushShadow(w)}else if(w.isSprite){let He=O.isArrayCamera?ye:oe;if(!w.frustumCulled||w.intersectsFrustum(He)){if(X)Xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Be);let T=V.update(w),R=w.material;if(R.visible)M.push(w,T,R,K,Xe.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let He=O.isArrayCamera?ye:oe;if(!w.frustumCulled||w.intersectsFrustum(He)){let T=V.update(w),R=w.material;if(X){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Xe.copy(w.boundingSphere.center)}else{if(T.boundingSphere===null)T.computeBoundingSphere();Xe.copy(T.boundingSphere.center)}Xe.applyMatrix4(w.matrixWorld).applyMatrix4(Be)}if(Array.isArray(R)){let k=T.groups;for(let B=0,Y=k.length;B<Y;B++){let ee=k[B],ge=R[ee.materialIndex];if(ge&&ge.visible)M.push(w,T,ge,K,Xe.z,ee,O)}}else if(R.visible)M.push(w,T,R,K,Xe.z,null,O)}}}let we=w.children;for(let He=0,T=we.length;He<T;He++)Mn(we[He],O,K,X)}function Ys(w,O,K,X){let{opaque:q,transmissive:we,transparent:He}=w;if(A.setupLightsView(K),ue===!0)j.setGlobalState(I.clippingPlanes,K);if(X)Ae.viewport(se.copy(X));if(q.length>0)Nn(q,O,K);if(we.length>0)Nn(we,O,K);if(He.length>0)Nn(He,O,K);Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Zs(w,O,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[X.id]===void 0){let ee=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[X.id]=new gn(1,1,{generateMipmaps:!0,type:ee?Gn:Cn,minFilter:vi,samples:Math.max(4,Lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let we=A.state.transmissionRenderTarget[X.id],He=X.viewport||se;we.setSize(He.z*I.transmissionResolutionScale,He.w*I.transmissionResolutionScale);let T=I.getRenderTarget(),R=I.getActiveCubeFace(),k=I.getActiveMipmapLevel();if(I.setRenderTarget(we),I.getClearColor(ae),me=I.getClearAlpha(),me<1)I.setClearColor(16777215,0.5);if(I.clear(),ot)_e.render(K);let B=I.toneMapping;I.toneMapping=zn;let Y=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(A.setupLightsView(X),ue===!0)j.setGlobalState(I.clippingPlanes,X);if(Nn(w,K,X),je.updateMultisampleRenderTarget(we),je.updateRenderTargetMipmap(we),it.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ge=0,Q=O.length;ge<Q;ge++){let te=O[ge],{object:fe,geometry:Ue,material:pe,group:tt}=te;if(pe.side===tn&&fe.layers.test(X.layers)){let ke=pe.side;pe.side=en,pe.needsUpdate=!0,as(fe,K,X,Ue,pe,tt),pe.side=ke,pe.needsUpdate=!0,ee=!0}}if(ee===!0)je.updateMultisampleRenderTarget(we),je.updateRenderTargetMipmap(we)}if(I.setRenderTarget(T,R,k),I.setClearColor(ae,me),Y!==void 0)X.viewport=Y;I.toneMapping=B}function Nn(w,O,K){let X=O.isScene===!0?O.overrideMaterial:null;for(let q=0,we=w.length;q<we;q++){let He=w[q],{object:T,geometry:R,group:k}=He,B=He.material;if(B.allowOverride===!0&&X!==null)B=X;if(T.layers.test(K.layers))as(T,O,K,R,B,k)}}function as(w,O,K,X,q,we){if(D!==null&&q.isNodeMaterial)D.setObject(w,q);if(w.onBeforeRender(I,O,K,X,q,we),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(I,O,K,X,w,we),q.transparent===!0&&q.side===tn&&q.forceSinglePass===!1)q.side=en,q.needsUpdate=!0,I.renderBufferDirect(K,O,X,q,w,we),q.side=Rs,q.needsUpdate=!0,I.renderBufferDirect(K,O,X,q,w,we),q.side=tn;else I.renderBufferDirect(K,O,X,q,w,we);w.onAfterRender(I,O,K,X,q,we)}function os(w){let O=0;for(let K of w)if(K.texture!==null)O++;return O}function Un(w,O,K){if(O.isScene!==!0)O=qe;let X=Ke.get(w),q=A.state.lights,we=A.state.shadowsArray,He=q.state.version,T=he.getParameters(w,q.state,we,O,K,A.state.lightProbeGridArray),R=he.getProgramCacheKey(T),k=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let B=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(X.envMap=Ft.get(w.envMap||X.environment,B),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,k===void 0)w.addEventListener("dispose",Ce),k=new Map,X.programs=k,X.programVariants=new Map;let Y=k.get(R);if(Y!==void 0){if(X.currentProgram===Y&&X.lightsStateVersion===He)return dn(w,T),Y}else{if(T.uniforms=he.getUniforms(w),D!==null&&w.isNodeMaterial)D.build(w,K,T);w.onBeforeCompile(T,I),Y=he.acquireProgram(T,R),k.set(R,Y),X.uniforms=T.uniforms}let ee=X.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)ee.clippingPlanes=j.uniform;if(dn(w,T),X.needsLights=Ks(w),X.lightsStateVersion=He,X.needsLights)ee.ambientLightColor.value=q.state.ambient,ee.sunLights.value=q.state.sun,ee.sunLightShadows.value=q.state.sunShadow,ee.directionalLights.value=q.state.directional,ee.directionalLightShadows.value=q.state.directionalShadow,ee.spotLights.value=q.state.spot,ee.spotLightShadows.value=q.state.spotShadow,ee.rectAreaLights.value=q.state.rectArea,ee.ltc_1.value=q.state.rectAreaLTC1,ee.ltc_2.value=q.state.rectAreaLTC2,ee.pointLights.value=q.state.point,ee.pointLightShadows.value=q.state.pointShadow,ee.hemisphereLights.value=q.state.hemi,ee.sunShadowMatrix.value=q.state.sunShadowMatrix,ee.sunShadowCascade.value=q.state.sunShadowCascade,ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ee.spotLightMatrix.value=q.state.spotLightMatrix,ee.spotLightMap.value=q.state.spotLightMap,ee.pointShadowMatrix.value=q.state.pointShadowMatrix;return X.numLightProbeGrids=os(A.state.lightProbeGridArray),X.currentProgram=Y,X.uniformsList=null,Y}function $n(w,O,K,X,q){let we=Ke.get(w),He=we.currentProgram.id+","+X+","+q,T=we.programVariants.get(He);if(T===void 0)T=Un(w,O,K),we.programVariants.set(He,T);else we.currentProgram=T,we.uniformsList=null,we.outputColorSpace=X,we.toneMapping=q;return T}function $s(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Dr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function dn(w,O){let K=Ke.get(w);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function kr(w,O,K,X,q){if(O.isScene!==!0)O=qe;je.resetTextureUnits();let we=O.fog,He=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,T=G===null?I.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ft.workingColorSpace,R=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,k=Ft.get(X.envMap||He,R),B=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Y=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ee=!!K.morphAttributes.position,ge=!!K.morphAttributes.normal,Q=!!K.morphAttributes.color,te=zn;if(X.toneMapped){if(G===null||G.isXRRenderTarget===!0)te=I.toneMapping}let fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ue=fe!==void 0?fe.length:0,pe=Ke.get(X),tt=A.state.lights;if(ue===!0){if(Te===!0||w!==J){let It=w===J&&X.id===H;j.setState(X,w,It)}}let ke=!1,Dt=!1;if(X.version===pe.__version){if(pe.needsLights&&pe.lightsStateVersion!==tt.state.version)ke=!0;else if(q.isBatchedMesh&&pe.batching===!1)ke=!0;else if(!q.isBatchedMesh&&pe.batching===!0)ke=!0;else if(q.isBatchedMesh&&pe.batchingColor===!0&&q._colorsTexture===null)ke=!0;else if(q.isBatchedMesh&&pe.batchingColor===!1&&q._colorsTexture!==null)ke=!0;else if(q.isInstancedMesh&&pe.instancing===!1)ke=!0;else if(!q.isInstancedMesh&&pe.instancing===!0)ke=!0;else if(q.isSkinnedMesh&&pe.skinning===!1)ke=!0;else if(!q.isSkinnedMesh&&pe.skinning===!0)ke=!0;else if(q.isInstancedMesh&&pe.instancingColor===!0&&q.instanceColor===null)ke=!0;else if(q.isInstancedMesh&&pe.instancingColor===!1&&q.instanceColor!==null)ke=!0;else if(q.isInstancedMesh&&pe.instancingMorph===!0&&q.morphTexture===null)ke=!0;else if(q.isInstancedMesh&&pe.instancingMorph===!1&&q.morphTexture!==null)ke=!0;else if(pe.envMap!==k)ke=!0;else if(X.fog===!0&&pe.fog!==we)ke=!0;else if(pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==j.numPlanes||pe.numIntersection!==j.numIntersection))ke=!0;else if(pe.vertexAlphas!==B)ke=!0;else if(pe.vertexTangents!==Y)ke=!0;else if(pe.morphTargets!==ee)ke=!0;else if(pe.morphNormals!==ge)ke=!0;else if(pe.morphColors!==Q)ke=!0;else if(pe.morphTargetsCount!==Ue)ke=!0;else if(pe.numLightProbeGrids!==os(A.state.lightProbeGridArray))ke=!0;else if(pe.outputColorSpace!==T||pe.toneMapping!==te)Dt=!0}else ke=!0,pe.__version=X.version;let Et=pe.currentProgram;if(ke===!0||Dt===!0){if(Et=Dt===!0?$n(X,O,q,T,te):Un(X,O,q),D&&X.isNodeMaterial)D.onUpdateProgram(X,Et,pe)}let ls=!1,Sn=!1,Ci=!1,yt=Et.getUniforms(),Yt=pe.uniforms;if(Ae.useProgram(Et.program))ls=!0,Sn=!0,Ci=!0;if(X.id!==H)H=X.id,Sn=!0;if(ls||J!==w){if(Ae.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();yt.setValue(F,"projectionMatrix",w.projectionMatrix),yt.setValue(F,"viewMatrix",w.matrixWorldInverse);let Vt=yt.map.cameraPosition;if(Vt!==void 0)Vt.setValue(F,Ze.setFromMatrixPosition(w.matrixWorld));if(Lt.logarithmicDepthBuffer)yt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)yt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0);if(J!==w)J=w,Sn=!0,Ci=!0}if(pe.needsLights){if(tt.state.sunShadowMap.length>0)yt.setValue(F,"sunShadowMap",tt.state.sunShadowMap,je);if(tt.state.directionalShadowMap.length>0)yt.setValue(F,"directionalShadowMap",tt.state.directionalShadowMap,je);if(tt.state.spotShadowMap.length>0)yt.setValue(F,"spotShadowMap",tt.state.spotShadowMap,je);if(tt.state.pointShadowMap.length>0)yt.setValue(F,"pointShadowMap",tt.state.pointShadowMap,je)}if(q.isSkinnedMesh){yt.setOptional(F,q,"bindMatrix"),yt.setOptional(F,q,"bindMatrixInverse");let It=q.skeleton;if(It){if(It.boneTexture===null)It.computeBoneTexture();yt.setValue(F,"boneTexture",It.boneTexture,je)}}if(q.isBatchedMesh){if(yt.setOptional(F,q,"batchingTexture"),yt.setValue(F,"batchingTexture",q._matricesTexture,je),yt.setOptional(F,q,"batchingIdTexture"),yt.setValue(F,"batchingIdTexture",q._indirectTexture,je),yt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null)yt.setValue(F,"batchingColorTexture",q._colorsTexture,je)}let bn=K.morphAttributes;if(bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)We.update(q,K,Et);if(Sn||pe.receiveShadow!==q.receiveShadow)pe.receiveShadow=q.receiveShadow,yt.setValue(F,"receiveShadow",q.receiveShadow);if((X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null)Yt.envMapIntensity.value=O.environmentIntensity;if(Yt.dfgLUT!==void 0)Yt.dfgLUT.value=Ix();if(Sn){if(yt.setValue(F,"toneMappingExposure",I.toneMappingExposure),pe.needsLights)Ri(Yt,Ci);if(we&&X.fog===!0)le.refreshFogUniforms(Yt,we);if(le.refreshMaterialUniforms(Yt,X,Ve,ze,A.state.transmissionRenderTarget[w.id]),pe.needsLights&&pe.numLightProbeGrids>0){let It=x,Vt=0;for(let Fn of A.state.lightProbeGridArray){if(Fn.texture===null)continue;It.textures[Vt]=Fn.texture,It.min[Vt]=Fn.boundingBox.min,It.max[Vt]=Fn.boundingBox.max,It.resolution[Vt]=Fn.resolution,It.intensity[Vt]=Fn.intensity,Vt++}for(let Fn in It)It[Fn].length=Vt;Yt.probesSH.value=It.textures,Yt.probesMin.value=It.min,Yt.probesMax.value=It.max,Yt.probesResolution.value=It.resolution,Yt.probesIntensity.value=It.intensity}Dr.upload(F,$s(pe),Yt,je)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)Dr.upload(F,$s(pe),Yt,je),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)yt.setValue(F,"center",q.center);if(yt.setValue(F,"modelViewMatrix",q.modelViewMatrix),yt.setValue(F,"normalMatrix",q.normalMatrix),yt.setValue(F,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let It=X.uniformsGroups;for(let Vt=0,Fn=It.length;Vt<Fn;Vt++){let Gc=It[Vt];Le.update(Gc,Et),Le.bind(Gc,Et)}}return Et}function Ri(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Ks(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,O,K){let X=Ke.get(w);if(X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;Ke.get(w.texture).__webglTexture=O,Ke.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let K=Ke.get(w);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,K=0){G=w,Z=O,ne=K;let X=null,q=!1,we=!1;if(w){let T=Ke.get(w);if(T.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(F.FRAMEBUFFER,T.__webglFramebuffer),se.copy(w.viewport),Ee.copy(w.scissor),Re=w.scissorTest,Ae.viewport(se),Ae.scissor(Ee),Ae.setScissorTest(Re),H=-1;return}else if(T.__webglFramebuffer===void 0)je.setupRenderTarget(w);else if(T.__hasExternalTextures)je.rebindTextures(w,Ke.get(w.texture).__webglTexture,Ke.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let B=w.depthTexture;if(T.__boundDepthTexture!==B){if(B!==null&&Ke.has(B)&&(w.width!==B.image.width||w.height!==B.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(w)}}let R=w.texture;if(R.isData3DTexture||R.isDataArrayTexture||R.isCompressedArrayTexture)we=!0;let k=Ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(k[O]))X=k[O][K];else X=k[O];q=!0}else if(w.samples>0&&je.useMultisampledRTT(w)===!1)X=Ke.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(k))X=k[K];else X=k;se.copy(w.viewport),Ee.copy(w.scissor),Re=w.scissorTest}else se.copy(et).multiplyScalar(Ve).round(),Ee.copy(Ye).multiplyScalar(Ve).round(),Re=at;if(K!==0)X=W;if(Ae.bindFramebuffer(F.FRAMEBUFFER,X))Ae.drawBuffers(w,X);if(Ae.viewport(se),Ae.scissor(Ee),Ae.setScissorTest(Re),q){let T=Ke.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,T.__webglTexture,K)}else if(we){let T=O;for(let R=0;R<w.textures.length;R++){let k=Ke.get(w.textures[R]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+R,k.__webglTexture,K,T)}}else if(w!==null&&K!==0){let T=Ke.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,T.__webglTexture,K)}H=-1};function Js(w){let O=Ke.get(w);if(O.__readFormat!==w.format||O.__readType!==w.type)O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Lt.textureFormatReadable(w.format),O.__typeReadable=Lt.textureTypeReadable(w.type);return O}if(this.readRenderTargetPixels=function(w,O,K,X,q,we,He,T=0){if(!(w&&w.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let R=Ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0)R=R[He];if(Array.isArray(R))R=R[0];if(R){let k=Ae.getBoundFramebuffer(F.READ_FRAMEBUFFER);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,R);try{let B=w.textures[T],{format:Y,type:ee}=B;if(w.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+T);let ge=Js(B);if(ge.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=w.width-X&&(K>=0&&K<=w.height-q))F.readPixels(O,K,X,q,ce.convert(Y),ce.convert(ee),we)}finally{Ae.bindFramebuffer(F.READ_FRAMEBUFFER,k)}}},this.readRenderTargetPixelsAsync=async function(w,O,K,X,q,we,He,T=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let R=Ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0)R=R[He];if(Array.isArray(R))R=R[0];if(R)if(O>=0&&O<=w.width-X&&(K>=0&&K<=w.height-q)){let k=Ae.getBoundFramebuffer(F.READ_FRAMEBUFFER);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,R);let B=w.textures[T],{format:Y,type:ee}=B;if(w.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+T);let ge=Js(B);if(ge.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Q=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Q),F.bufferData(F.PIXEL_PACK_BUFFER,we.byteLength,F.STREAM_READ),F.readPixels(O,K,X,q,ce.convert(Y),ce.convert(ee),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(F.READ_FRAMEBUFFER,k);let te=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Su(F,te,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Q),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,we),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Q),F.deleteSync(te),we}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,K=0){let X=Math.pow(2,-K),q=Math.floor(w.image.width*X),we=Math.floor(w.image.height*X),He=O!==null?O.x:0,T=O!==null?O.y:0;je.setTexture2D(w,0),Ae.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,He,T,q,we),Ae.unbindTexture()},this.copyTextureToTexture=function(w,O,K=null,X=null,q=0,we=0){let He,T,R,k,B,Y,ee,ge,Q,te=w.isCompressedTexture?w.mipmaps[we]:w.image;if(K!==null)He=K.max.x-K.min.x,T=K.max.y-K.min.y,R=K.isBox3?K.max.z-K.min.z:1,k=K.min.x,B=K.min.y,Y=K.isBox3?K.min.z:0;else{let yt=Math.pow(2,-q);if(He=Math.floor(w.width*yt),T=Math.floor(w.height*yt),w.isDataArrayTexture)R=te.depth;else if(w.isData3DTexture)R=Math.floor(te.depth*yt);else R=1;k=0,B=0,Y=0}if(X!==null)ee=X.x,ge=X.y,Q=X.z;else ee=0,ge=0,Q=0;let fe=ce.convert(O.format),Ue=ce.convert(O.type),pe;if(O.isData3DTexture)je.setTexture3D(O,0),pe=F.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)je.setTexture2DArray(O,0),pe=F.TEXTURE_2D_ARRAY;else je.setTexture2D(O,0),pe=F.TEXTURE_2D;Ae.activeTexture(F.TEXTURE0),Ae.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),Ae.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Ae.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let tt=Ae.getParameter(F.UNPACK_ROW_LENGTH),ke=Ae.getParameter(F.UNPACK_IMAGE_HEIGHT),Dt=Ae.getParameter(F.UNPACK_SKIP_PIXELS),Et=Ae.getParameter(F.UNPACK_SKIP_ROWS),ls=Ae.getParameter(F.UNPACK_SKIP_IMAGES);Ae.pixelStorei(F.UNPACK_ROW_LENGTH,te.width),Ae.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te.height),Ae.pixelStorei(F.UNPACK_SKIP_PIXELS,k),Ae.pixelStorei(F.UNPACK_SKIP_ROWS,B),Ae.pixelStorei(F.UNPACK_SKIP_IMAGES,Y);let Sn=w.isDataArrayTexture||w.isData3DTexture,Ci=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let yt=Ke.get(w),Yt=Ke.get(O),bn=Ke.get(yt.__renderTarget),It=Ke.get(Yt.__renderTarget);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Vt=0;Vt<R;Vt++){if(Sn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(w).__webglTexture,q,Y+Vt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(O).__webglTexture,we,Q+Vt);F.blitFramebuffer(k,B,k+He,B+T,ee,ge,ee+He,ge+T,F.DEPTH_BUFFER_BIT,F.NEAREST)}Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Ke.has(w)){let yt=Ke.get(w),Yt=Ke.get(O);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,z),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let bn=0;bn<R;bn++){if(Sn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,q,Y+bn);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,q);if(Ci)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.__webglTexture,we,Q+bn);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yt.__webglTexture,we);if(q!==0)F.blitFramebuffer(k,B,k+He,B+T,ee,ge,ee+He,ge+T,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Ci)F.copyTexSubImage3D(pe,we,ee,ge,Q+bn,k,B,He,T);else F.copyTexSubImage2D(pe,we,ee,ge,k,B,He,T)}Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Ci)if(w.isDataTexture||w.isData3DTexture)F.texSubImage3D(pe,we,ee,ge,Q,He,T,R,fe,Ue,te.data);else if(O.isCompressedArrayTexture)F.compressedTexSubImage3D(pe,we,ee,ge,Q,te.width,te.height,R,fe,te.data);else F.texSubImage3D(pe,we,ee,ge,Q,He,T,R,fe,Ue,te);else if(w.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,we,ee,ge,He,T,fe,Ue,te.data);else if(w.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,we,ee,ge,te.width,te.height,fe,te.data);else F.texSubImage2D(F.TEXTURE_2D,we,ee,ge,He,T,fe,Ue,te);if(Ae.pixelStorei(F.UNPACK_ROW_LENGTH,tt),Ae.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ke),Ae.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),Ae.pixelStorei(F.UNPACK_SKIP_ROWS,Et),Ae.pixelStorei(F.UNPACK_SKIP_IMAGES,ls),we===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)F.generateMipmap(pe);Ae.unbindTexture()},this.initRenderTarget=function(w){if(Ke.get(w).__webglFramebuffer===void 0)je.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)je.setTextureCube(w,0);else if(w.isData3DTexture)je.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)je.setTexture2DArray(w,0);else je.setTexture2D(w,0);Ae.unbindTexture()},this.resetState=function(){Z=0,ne=0,G=null,Ae.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}function Ad(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new St;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;if(r[p]===void 0)r[p]=[];r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;if(a[p]===void 0)a[p]=[];a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let f=e[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Td(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][u]);let p=Td(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Td(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?mn:h.gpuType;if(s===-1)s=d;if(s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new Ot(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<n;p++){let y=h.getComponent(u,p);o.setComponent(u+d,p,y)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var Px=new Float64Array(1),gS=new Int32Array(Px.buffer);var Ln=new Map;function ve(e,t,n){if(!Ln.has(t))Ln.set(t,{group:e,make:n})}function Gt(e,t=0.5,n=!1){let i=new sn;return e.forEach(([s,r],a)=>a?i.lineTo(s,r):i.moveTo(s,r)),i.closePath(),new rn(i,{depth:t,bevelEnabled:n,bevelThickness:n?0.04:0,bevelSize:n?0.03:0,bevelSegments:n?2:1}).center()}function es(e,t,n,i=0.5){let s=new sn;for(let a=0;a<=n;a++){let o=a/n*Math.PI*2,l=Math.cos(o)*e,c=Math.sin(o)*e;a?s.lineTo(l,c):s.moveTo(l,c)}let r=new Ts;for(let a=0;a<=n;a++){let o=a/n*Math.PI*2,l=Math.cos(o)*t,c=Math.sin(o)*t;a?r.lineTo(l,c):r.moveTo(l,c)}return s.holes.push(r),new rn(s,{depth:i,bevelEnabled:!1}).center()}function Yn(e,t=24){let n=new Os(e.map(([i,s])=>new de(Math.max(0.001,i),s)),t);return n.center(),n}function Ed(e,t,n,i=0.08){let s=[],r=Math.max(48,Math.round(e*24));for(let a=0;a<=r;a++){let o=a/r,l=o*e*Math.PI*2;s.push(new P(Math.cos(l)*t,(o-0.5)*n,Math.sin(l)*t))}return new Bs(new Us(s),r,i,10,!1)}function Rd(e=1.6,t=1.6,n=0.3,i=0.5){let s=new sn,r=e/2,a=Math.max(0.1,r-n),o=Math.max(0.2,t-r);return s.moveTo(-r,0),s.lineTo(-r,o),s.absarc(0,o,r,Math.PI,0,!0),s.lineTo(r,0),s.lineTo(a,0),s.lineTo(a,o),s.absarc(0,o,a,0,Math.PI,!1),s.lineTo(-a,0),s.closePath(),new rn(s,{depth:i,bevelEnabled:!1}).center()}function Lx(e=5,t=1.2,n=1.2,i=1.4){let s=new sn;s.moveTo(0,0),s.lineTo(i,0);for(let r=0;r<e;r++){let a=(r+1)/e*n,o=i-r/e*i,l=i-(r+1)/e*i;s.lineTo(o,a),s.lineTo(l,a)}return s.lineTo(0,0),s.closePath(),new rn(s,{depth:t,bevelEnabled:!1}).center()}ve("Dasar","Kubus",()=>new bt(1,1,1));ve("Dasar","Bola",()=>new Pn(0.55,28,20));ve("Dasar","Bola Halus",()=>new Pn(0.55,48,32));ve("Dasar","Bola Low-Poly",()=>new Fs(0.55,1));ve("Dasar","Setengah Bola",()=>new Pn(0.6,28,16,0,Math.PI*2,0,Math.PI/2));ve("Dasar","Silinder",()=>new Tt(0.5,0.5,1.2,28));ve("Dasar","Kerucut",()=>new Vn(0.55,1.3,28));ve("Dasar","Cincin",()=>new an(0.55,0.18,18,42));ve("Dasar","Cincin Tebal",()=>new an(0.5,0.28,20,40));ve("Dasar","Cincin Tipis",()=>new an(0.65,0.08,14,48));ve("Dasar","Kapsul",()=>new Ds(0.35,0.7,10,22));ve("Dasar","Pil Panjang",()=>new Ds(0.26,1.2,10,22));ve("Dasar","Intan",()=>new Wn(0.6));ve("Dasar","Kristal",()=>new Fs(0.6));ve("Dasar","Dodeka",()=>new Ns(0.6));ve("Dasar","Piramida",()=>new Er(0.65));ve("Dasar","Piramida Persegi",()=>new Vn(0.7,1.1,4));ve("Dasar","Piramida Segi 5",()=>new Vn(0.7,1.1,5));ve("Dasar","Piramida Segi 6",()=>new Vn(0.7,1.1,6));ve("Dasar","Piramida Segi 8",()=>new Vn(0.7,1.1,8));ve("Dasar","Baji",()=>Gt([[-0.5,-0.5],[0.5,-0.5],[-0.5,0.5]],1));ve("Dasar","Tanjakan",()=>Gt([[-0.8,-0.4],[0.8,-0.4],[0.8,0.4]],1));ve("Dasar","Tanjakan Landai",()=>Gt([[-1.2,-0.3],[1.2,-0.3],[1.2,0.3]],1));ve("Dasar","Tanjakan Curam",()=>Gt([[-0.5,-0.7],[0.5,-0.7],[0.5,0.7]],1));ve("Dasar","Segitiga Sama Sisi",()=>Gt([[0,0.65],[-0.6,-0.45],[0.6,-0.45]],0.5));ve("Dasar","Trapesium",()=>Gt([[-0.7,-0.45],[0.7,-0.45],[0.4,0.45],[-0.4,0.45]],0.6));ve("Dasar","Jajar Genjang",()=>Gt([[-0.7,-0.4],[0.4,-0.4],[0.7,0.4],[-0.4,0.4]],0.6));ve("Dasar","Belah Ketupat",()=>Gt([[0,0.7],[0.5,0],[0,-0.7],[-0.5,0]],0.5));ve("Dasar","Salib 3D",()=>Gt([[-0.22,0.7],[0.22,0.7],[0.22,0.22],[0.7,0.22],[0.7,-0.22],[0.22,-0.22],[0.22,-0.7],[-0.22,-0.7],[-0.22,-0.22],[-0.7,-0.22],[-0.7,0.22],[-0.22,0.22]],0.45));ve("Dasar","Huruf L",()=>Gt([[-0.5,0.7],[-0.1,0.7],[-0.1,-0.3],[0.6,-0.3],[0.6,-0.7],[-0.5,-0.7]],0.5));ve("Dasar","Huruf T",()=>Gt([[-0.7,0.7],[0.7,0.7],[0.7,0.3],[0.2,0.3],[0.2,-0.7],[-0.2,-0.7],[-0.2,0.3],[-0.7,0.3]],0.5));ve("Dasar","Huruf U",()=>Gt([[-0.6,0.7],[-0.25,0.7],[-0.25,-0.3],[0.25,-0.3],[0.25,0.7],[0.6,0.7],[0.6,-0.7],[-0.6,-0.7]],0.5));ve("Dasar","Huruf H",()=>Gt([[-0.6,0.7],[-0.25,0.7],[-0.25,0.15],[0.25,0.15],[0.25,0.7],[0.6,0.7],[0.6,-0.7],[0.25,-0.7],[0.25,-0.15],[-0.25,-0.15],[-0.25,-0.7],[-0.6,-0.7]],0.5));ve("Dasar","Panah 3D",()=>Gt([[0,0.8],[0.65,0.15],[0.25,0.15],[0.25,-0.8],[-0.25,-0.8],[-0.25,0.15],[-0.65,0.15]],0.35));ve("Dasar","Hati 3D",()=>{let e=new sn;return e.moveTo(0,-0.55),e.bezierCurveTo(0.75,-0.05,0.75,0.65,0,0.3),e.bezierCurveTo(-0.75,0.65,-0.75,-0.05,0,-0.55),new rn(e,{depth:0.32,bevelEnabled:!0,bevelThickness:0.06,bevelSize:0.05,bevelSegments:3}).center()});ve("Dasar","Bulan Sabit",()=>{let e=new sn;return e.absarc(0,0,0.65,-Math.PI*0.7,Math.PI*0.7,!1),e.absarc(0.28,0,0.52,Math.PI*0.58,-Math.PI*0.58,!0),new rn(e,{depth:0.25,bevelEnabled:!1}).center()});ve("Dasar","Perisai",()=>Gt([[0,0.75],[0.58,0.5],[0.5,-0.15],[0,-0.75],[-0.5,-0.15],[-0.58,0.5]],0.22,!0));ve("Dasar","Bilah Pedang",()=>Gt([[0,1.3],[0.18,0.9],[0.14,-1.1],[-0.14,-1.1],[-0.18,0.9]],0.08,!0));ve("Dasar","Mahkota",()=>Gt([[-0.65,-0.35],[0.65,-0.35],[0.72,0.45],[0.35,0.05],[0,0.55],[-0.35,0.05],[-0.72,0.45]],0.35));ve("Dasar","Kubah",()=>new Pn(0.7,28,16,0,Math.PI*2,0,Math.PI*0.5));ve("Dasar","Pipa Bulat",()=>es(0.55,0.36,28,1.4));ve("Dasar","Bingkai Persegi",()=>es(0.7,0.48,4,0.3));ve("Dasar","Lengkung",()=>Rd(1.6,1.6,0.3,0.5));for(let e=1;e<=5;e++)for(let t=1;t<=5;t++)for(let n=1;n<=5;n++)ve("Balok",`Balok ${e}x${t}x${n}`,()=>new bt(e*0.5,t*0.5,n*0.5));for(let e=2;e<=16;e++)ve("Arsitektur",`Tangga ${e} Anak`,()=>Lx(e,1.2,1.2,1.6));for(let e=1;e<=12;e++)ve("Arsitektur",`Lengkung Tipe ${e}`,()=>Rd(1.2+e*0.12,1.2+e*0.1,0.18+e%3*0.08,0.35+e%4*0.15));for(let e=1;e<=12;e++)ve("Arsitektur",`Pilar Klasik ${e}`,()=>Yn([[0.45,-1],[0.45,-0.82],[0.3,-0.75],[0.26,0],[0.24,0.72],[0.42,0.84],[0.42,1]],6+e*2));for(let e=1;e<=12;e++)ve("Arsitektur",`Atap Pelana ${e}`,()=>Gt([[-0.6-e*0.08,-0.35],[0.6+e*0.08,-0.35],[0,0.35+e*0.06]],1+e*0.15));for(let e=1;e<=12;e++)ve("Arsitektur",`Kubah Menara ${e}`,()=>Yn([[0.01,1],[0.25+e*0.03,0.7],[0.5+e*0.02,0.2],[0.55,-0.3],[0.45,-0.7],[0.5,-1]],16+e%3*8));for(let e=1;e<=10;e++)ve("Arsitektur",`Dinding Panel ${e}`,()=>new bt(1+e*0.4,2.2,0.22));for(let e=1;e<=10;e++)ve("Arsitektur",`Lantai Ubin ${e}`,()=>new bt(1+e*0.5,0.16,1+e*0.5));for(let e=1;e<=10;e++)ve("Arsitektur",`Balkon ${e}`,()=>es(0.8+e*0.06,0.55+e*0.04,4,0.45));for(let e=1;e<=16;e++)ve("Properti",`Vas ${e}`,()=>Yn([[0.22,-0.8],[0.38+e%4*0.08,-0.4],[0.52-e%3*0.06,0.1],[0.18+e%5*0.04,0.55],[0.32+e%3*0.07,0.8]],24));for(let e=1;e<=16;e++)ve("Properti",`Piala ${e}`,()=>Yn([[0.38,-0.8],[0.12,-0.65],[0.09,-0.15],[0.42+e%4*0.07,0.25],[0.48+e%3*0.06,0.78],[0.42,0.8]],24));for(let e=1;e<=16;e++)ve("Properti",`Botol ${e}`,()=>Yn([[0.32+e%4*0.04,-0.85],[0.34+e%3*0.04,0.1],[0.14,0.45],[0.13,0.82],[0.17,0.86]],22));for(let e=1;e<=16;e++)ve("Properti",`Lampu Gantung ${e}`,()=>Yn([[0.08,0.85],[0.14,0.5],[0.45+e%5*0.08,-0.2],[0.62+e%4*0.08,-0.75]],20));for(let e=1;e<=16;e++)ve("Properti",`Mangkuk ${e}`,()=>Yn([[0.22,-0.4],[0.5+e%4*0.07,-0.2],[0.68+e%3*0.06,0.35],[0.62+e%3*0.06,0.36],[0.2,-0.3]],24));for(let e=1;e<=20;e++)ve("Alam",`Batu ${e}`,()=>new Ns(0.55+e%4*0.1,e%3));for(let e=1;e<=20;e++)ve("Alam",`Kristal ${e}`,()=>new Tt(0.02,0.25+e%4*0.08,1.1+e%5*0.3,4+e%6));for(let e=1;e<=20;e++)ve("Alam",`Pohon Kerucut ${e}`,()=>new Vn(0.45+e%5*0.1,1.2+e%4*0.35,5+e%7));for(let e=1;e<=20;e++)ve("Alam",`Jamur ${e}`,()=>Yn([[0.15,-0.7],[0.18,0],[0.55+e%5*0.08,0.1],[0.62+e%4*0.07,0.35],[0.35,0.65],[0.02,0.78]],18));for(let e=1;e<=20;e++)ve("Mekanik",`Pegas ${e}`,()=>Ed(2+e*0.5,0.45,1.4,0.05+e%3*0.02));for(let e=1;e<=20;e++)ve("Mekanik",`Spiral ${e}`,()=>Ed(1.5+e*0.4,0.3+e%5*0.1,1.6,0.07));for(let e=1;e<=20;e++)ve("Mekanik",`Hidung Roket ${e}`,()=>Yn([[0.01,1.1],[0.22,0.65],[0.42+e%4*0.05,0.1],[0.48+e%3*0.05,-0.9]],20));for(let e=1;e<=15;e++)ve("Mekanik",`Turbin ${e}`,()=>es(0.65+e%4*0.08,0.32+e%3*0.05,6+e,0.5));for(let e=1;e<=15;e++)ve("Mekanik",`Piring UFO ${e}`,()=>Yn([[0.02,0.42],[0.35,0.34],[0.85+e%4*0.1,0.06],[0.88+e%4*0.1,-0.04],[0.38,-0.25],[0.02,-0.3]],28));for(let e=3;e<=32;e++)ve("Prisma",`Prisma ${e}`,()=>new Tt(0.65,0.65,1.4,e)),ve("Limas",`Limas ${e}`,()=>new Tt(0,0.72,1.4,e)),ve("Frustum",`Frustum ${e}`,()=>new Tt(0.38,0.72,1.4,e)),ve("Tabung",`Tabung Berlubang ${e}`,()=>es(0.65,0.42,e,1.1));for(let e=3;e<=32;e++)ve("Bintang",`Bintang ${e}`,()=>{let t=new sn;for(let n=0;n<2*e;n++){let i=n*Math.PI/e,s=n%2===0?0.8:0.38;n?t.lineTo(Math.sin(i)*s,Math.cos(i)*s):t.moveTo(Math.sin(i)*s,Math.cos(i)*s)}return t.closePath(),new rn(t,{depth:0.32,bevelEnabled:!1}).center()}),ve("Roda Gigi",`Roda Gigi ${e}`,()=>{let t=new sn;for(let n=0;n<4*e;n++){let i=n*Math.PI/(2*e),s=n%4<2?0.8:0.64;n?t.lineTo(Math.sin(i)*s,Math.cos(i)*s):t.moveTo(Math.sin(i)*s,Math.cos(i)*s)}return t.closePath(),new rn(t,{depth:0.28,bevelEnabled:!1}).center()}),ve("Bingkai",`Bingkai Segi ${e}`,()=>es(0.75,0.54,e,0.26));for(let e=3;e<=32;e++)ve("Bintang",`Bintang Tajam ${e}`,()=>{let t=new sn;for(let n=0;n<2*e;n++){let i=n*Math.PI/e,s=n%2===0?0.88:0.22;n?t.lineTo(Math.sin(i)*s,Math.cos(i)*s):t.moveTo(Math.sin(i)*s,Math.cos(i)*s)}return t.closePath(),new rn(t,{depth:0.26,bevelEnabled:!1}).center()}),ve("Bunga",`Kelopak ${e}`,()=>{let t=new sn,n=e*10;for(let i=0;i<=n;i++){let s=i/n*Math.PI*2,r=0.52+0.28*Math.sin(s*e);i?t.lineTo(Math.cos(s)*r,Math.sin(s)*r):t.moveTo(Math.cos(s)*r,Math.sin(s)*r)}return t.closePath(),new rn(t,{depth:0.24,bevelEnabled:!1}).center()});for(let e=2;e<=15;e++)for(let t=2;t<=21;t++){let n=e,i=t;while(i)[n,i]=[i,n%i];if(n===1)ve("Simpul",`Simpul ${e}:${t}`,()=>new Rr(0.65,0.08,180,10,e,t))}for(let e=1;e<=10;e++)for(let t=1;t<=6;t++)ve("Cincin",`Cincin R${e}-T${t}`,()=>new an(0.3+e*0.07,0.04+t*0.035,16,36));var Dx={"Vas leher panjang":[[0,0],[0.28,0],[0.46,0.32],[0.41,0.55],[0.14,0.82],[0.14,1.2],[0.2,1.23],[0.1,1.23],[0.1,0.8],[0,0.4]],"Pot tanaman":[[0,0],[0.33,0],[0.47,0.68],[0.52,0.68],[0.52,0.78],[0.42,0.78],[0.31,0.08],[0,0.08]],Mangkuk:[[0,0],[0.21,0],[0.42,0.13],[0.52,0.4],[0.47,0.4],[0.38,0.18],[0.17,0.06],[0,0.06]],"Cawan piala":[[0,0],[0.34,0],[0.34,0.06],[0.07,0.13],[0.07,0.52],[0.36,0.69],[0.44,1.1],[0.38,1.1],[0.29,0.72],[0,0.6]],"Botol kaca":[[0,0],[0.34,0],[0.34,0.76],[0.14,0.95],[0.14,1.24],[0.17,1.25],[0.17,1.32],[0.1,1.32],[0.1,0.91],[0,0.76]],Guci:[[0,0],[0.3,0],[0.52,0.35],[0.5,0.68],[0.25,0.89],[0.31,0.96],[0.31,1],[0.22,1],[0.2,0.86],[0,0.62]],"Bidak pion":[[0,0],[0.36,0],[0.36,0.1],[0.26,0.17],[0.12,0.55],[0.22,0.59],[0.14,0.65],[0.22,0.8],[0.15,0.97],[0,1.02]],"Meja bundar":[[0,0],[0.5,0],[0.5,0.08],[0.09,0.15],[0.09,0.89],[0.82,0.89],[0.82,1],[0,1]],"Bangku bar":[[0,0],[0.32,0],[0.32,0.07],[0.06,0.1],[0.06,0.82],[0.36,0.89],[0.36,1],[0.3,1.06],[0,1.06]],"Kap lampu":[[0.55,0],[0.24,0.65],[0.19,0.65],[0.5,0],[0.55,0]],"Air mancur":[[0,0],[0.55,0],[0.55,0.17],[0.45,0.17],[0.45,0.1],[0.12,0.1],[0.12,0.54],[0.39,0.69],[0.39,0.76],[0.1,0.64],[0.07,1],[0,1]],"Pilar klasik":[[0,0],[0.4,0],[0.4,0.14],[0.28,0.22],[0.23,0.31],[0.23,1.72],[0.36,1.85],[0.41,1.85],[0.41,2],[0,2]]};for(let[e,t]of Object.entries(Dx))for(let n of[8,48])ve("Interior",e+(n===8?" faset":""),()=>new Os(t.map(([i,s])=>new de(i,s)),n).center());for(let e=3;e<=18;e++)for(let t of[1,2,3,4])ve("Ornamen",`Pilar ulir ${e}-${t}`,()=>{let n=new Tt(0.48,0.48,1.6,e,48),i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getY(s)*t*0.8,a=i.getX(s),o=i.getZ(s);i.setXYZ(s,a*Math.cos(r)-o*Math.sin(r),i.getY(s),a*Math.sin(r)+o*Math.cos(r))}return n.computeVertexNormals(),n}),ve("Pegas",`Spiral ${e}-${t}`,()=>{let n=new Us(Array.from({length:16*e+1},(i,s)=>new P(0.46*Math.cos(s*Math.PI/8),s*0.1/e-0.8,0.46*Math.sin(s*Math.PI/8))));return new Bs(n,e*18,0.015+t*0.007,8,!1)}),ve("Ornamen",`Medali ${e}-${t}`,()=>Gt(Array.from({length:e*10},(n,i)=>{let s=i*Math.PI/(5*e),r=0.66+0.034*t*Math.cos(e*s);return[r*Math.cos(s),r*Math.sin(s)]}),0.14,!0).center()),ve("Ornamen",`Kipas ${e}-${t}`,()=>{let n=t*Math.PI*0.375;return Gt([[0,0],...Array.from({length:2*e+1},(i,s)=>{let r=(s/(2*e)-0.5)*n,a=s%2?0.93:0.79;return[a*Math.sin(r),a*Math.cos(r)]})],0.1).center()});var Ac=["Polos","Kayu","Bata","Marmer","Tenun","Kotak","Ubin","Bintik"],Tc=new Map;function Ec(e){if(typeof document>"u"||!Ac.includes(e)||e==="Polos")return null;if(Tc.has(e))return Tc.get(e);let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),i=n.createImageData(256,256),s=(a)=>Math.sin(a*Math.PI/128);for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=Math.sin(o*23.43+a*52.76)*43758.5,c=l-Math.floor(l),h=245;switch(e){case"Kayu":h=200+27*s(16*a+45*s(o)+15*s(3*o+a))+15*c+12*s(48*a+100*s(o));break;case"Bata":h=a%32<3||(o+32*Math.floor(a/32))%64<3?116:224+30*c;break;case"Marmer":h=250-104*Math.pow(Math.abs(s(2*o+a+52*s(o+2*a)+7*s(6*a+o))),14)-9*c;break;case"Tenun":h=183+58*s(32*((o>>3^a>>3)&1?o:a))+12*c;break;case"Kotak":h=(o>>5^a>>5)&1?124:255;break;case"Ubin":h=Math.min(o%64,a%64)<3?92:248-0.28*(a%64);break;case"Bintik":h=Math.hypot(o%32-16,a%32-16)<8?116:250;break}i.data.set([h,h,h,255],(a*256+o)*4)}n.putImageData(i,0,0);let r=new Zi(t);return r.colorSpace=ai,r.wrapS=r.wrapT=yi,Tc.set(e,r),r}function Cd(e){let t=Ln.get(e.kind)||Ln.get("Kubus"),n=new ks({color:e.color||"#ff865e",map:Ec(e.texture),metalness:e.metal??0.08,roughness:e.rough??0.55,flatShading:!!e.flat,wireframe:!!e.wire,transparent:(e.opacity??1)<1,opacity:e.opacity??1,emissive:new nt(e.emissive||"#000000"),emissiveIntensity:e.emissiveIntensity??0}),i=new Fe(t.make(),n);return i.name=e.name||e.kind,i.position.fromArray(e.p||[0,1,0]),i.rotation.fromArray(e.r||[0,0,0]),i.scale.fromArray(e.s||[1,1,1]),i.visible=e.visible!==!1,i.castShadow=!0,i.receiveShadow=!0,i}function Ws(e="Kubus",t="#ff865e",n=[0,1,0],i=[1,1,1],s=e){return{kind:Ln.has(e)?e:"Kubus",color:t,name:s,p:[...n],s:[...i],r:[0,0,0],metal:0.08,rough:0.55,flat:!1,wire:!1,visible:!0,locked:!1,opacity:1,emissive:"#000000",emissiveIntensity:0,anim:{type:"none",speed:1,amp:0.5,axis:"y",keys:[]}}}function Rc(){return[["Kepala",0,3.5,1,1,"#f0c597"],["Badan",0,2.25,1.6,1.5,"#2d63b8"],["Lengan Kiri",-1.12,2.25,0.6,1.45,"#f0c597"],["Lengan Kanan",1.12,2.25,0.6,1.45,"#f0c597"],["Kaki Kiri",-0.41,0.75,0.77,1.5,"#235946"],["Kaki Kanan",0.41,0.75,0.77,1.5,"#235946"]].map(([e,t,n,i,s,r])=>Ws("Kubus",r,[t,n,0],[i,s,e==="Kepala"?1:0.75],e))}function Ai(e){return Ad(e.map((n)=>n.index?n.toNonIndexed():n)).center()}for(let e=3;e<=12;e++)for(let t=1;t<=10;t++){let n=0.55+t*0.095,i=` ${e}-${t}`,s=(l,c,h)=>new bt(l,c,h),r=(l,c,h,d=16)=>new Tt(l,c,h,d),a=(l)=>Array.from({length:e},(c,h)=>l(h,h/(e-1))),o=(l)=>a((c)=>l(c).rotateY(c*2*Math.PI/e));ve("Kota","Gedung teras"+i,()=>Ai(a((l,c)=>s(1-0.45*c,n*0.22,1-0.45*c).rotateY(l*t*0.025).translate(0,l*n*0.22,0)))),ve("Kota","Pagar taman"+i,()=>Ai([...a((l)=>s(0.105,n,0.1).translate(l*0.24,0,0)),...[-1,1].map((l)=>s(e*0.24,0.08,0.09).translate((e-1)*0.12,l*n*0.28,0.06))])),ve("Kota","Jembatan lengkung"+i,()=>Ai(a((l,c)=>s(0.32,0.12,0.9).rotateZ(Math.atan((1-2*c)*n*2/(e*0.29))).translate(l*0.29,2*c*(1-c)*n,0)))),ve("Fantasi","Mahkota"+i,()=>Ai([es(0.78,0.66,48,0.22).rotateX(Math.PI/2),...o(()=>r(0,0.19,n*0.58,5).translate(0,n*0.29,0.71))])),ve("Fantasi","Kristal gugus"+i,()=>Ai([r(0.03,0.3,1.8,6),...o((l)=>r(0.01,0.18,n*(1+0.15*(l%3)),5).rotateX(0.38).translate(0,-0.22,0.44))])),ve("Mesin","Turbin rotor"+i,()=>Ai([r(0.21,0.21,0.4),...o(()=>s(0.24,0.06,0.85).rotateZ(t*0.115).translate(0,0,0.58))])),ve("Taman","Pinus bertingkat"+i,()=>Ai([r(0.1,0.15,0.6,8).translate(0,-0.44,0),...a((l,c)=>r(0,0.78-0.48*c,n*0.7,7).translate(0,l*n*0.2,0))])),ve("Taman","Bunga teratai"+i,()=>Ai([r(0.19,0.24,0.15),...o(()=>new Pn(1,10,6).scale(0.21,0.07,0.49).rotateX(-t*0.09).translate(0,0.12,0.46))]))}var Id={type:"change"},Ic={type:"start"},Ld={type:"end"},io=new wi,Pd=new pn,Nx=Math.cos(70*Si.DEG2RAD),qt=new P,on=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cc=0.000001;class Pc extends Gs{constructor(e,t=null){super(e,t);if(this.state=vt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gi.ROTATE,MIDDLE:gi.DOLLY,RIGHT:gi.PAN},this.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Pt,this._lastTargetPosition=new P,this._quat=new Pt().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ir,this._sphericalDelta=new Ir,this._scale=1,this._panOffset=new P,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new P,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fx.bind(this),this._onPointerDown=Ux.bind(this),this._onPointerUp=Ox.bind(this),this._onContextMenu=Wx.bind(this),this._onMouseWheel=zx.bind(this),this._onKeyDown=Gx.bind(this),this._onTouchStart=Hx.bind(this),this._onTouchMove=Vx.bind(this),this._onMouseDown=Bx.bind(this),this._onMouseMove=kx.bind(this),this._interceptControlDown=Xx.bind(this),this._interceptControlUp=qx.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Id),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(qt.copy(t).sub(this.target),qt.applyQuaternion(this._quat),this._spherical.setFromVector3(qt),this.autoRotate&&this.state===vt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=on;else if(n>Math.PI)n-=on;if(i<-Math.PI)i+=on;else if(i>Math.PI)i-=on;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(qt.setFromSpherical(this._spherical),qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(qt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=qt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(io.origin.copy(this.object.position),io.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(io.direction))<Nx)this.object.lookAt(this.target);else Pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),io.intersectPlane(Pd,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Cc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cc||this._lastTargetPosition.distanceToSquared(this.target)>Cc)return this.dispatchEvent(Id),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return on/60*this.autoRotateSpeed*e;else return on/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qt.setFromMatrixColumn(t,0),qt.multiplyScalar(-e),this._panOffset.add(qt)}_panUp(e,t){if(this.screenSpacePanning===!0)qt.setFromMatrixColumn(t,1);else qt.setFromMatrixColumn(t,0),qt.crossVectors(this.object.up,qt);qt.multiplyScalar(e),this._panOffset.add(qt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;qt.copy(i).sub(this.target);let s=qt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new de,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Ux(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Fx(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Ox(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ld),this.state=vt.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Bx(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=vt.DOLLY;break;case gi.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=vt.ROTATE}break;case gi.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=vt.PAN}break;default:this.state=vt.NONE}if(this.state!==vt.NONE)this.dispatchEvent(Ic)}function kx(e){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function zx(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE)return;e.preventDefault(),this.dispatchEvent(Ic),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ld)}function Gx(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Hx(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case _i.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(e),this.state=vt.TOUCH_ROTATE;break;case _i.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(e),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case _i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=vt.TOUCH_DOLLY_PAN;break;case _i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}if(this.state!==vt.NONE)this.dispatchEvent(Ic)}function Vx(e){switch(this._trackPointer(e),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=vt.NONE}}function Wx(e){if(this.enabled===!1)return;e.preventDefault()}function Xx(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function qx(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var ts=new zs,Bt=new P,Ei=new P,Nt=new Pt,Dd={X:new P(1,0,0),Y:new P(0,1,0),Z:new P(0,0,1)},Lc={type:"change"},Nd={type:"mouseDown",mode:null},Ud={type:"mouseUp",mode:null},Fd={type:"objectChange"};class Nc extends Gs{constructor(e,t=null){super(void 0,t);let n=new kd(this);this._root=n;let i=new zd;this._gizmo=i,n.add(i);let s=new Gd;this._plane=s,n.add(s);let r=this;function a(S,x){let M=x;Object.defineProperty(r,S,{get:function(){return M!==void 0?M:x},set:function(A){if(M!==A)M=A,s[S]=A,i[S]=A,r.dispatchEvent({type:S+"-changed",value:A}),r.dispatchEvent(Lc)}}),r[S]=x,s[S]=x,i[S]=x}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let o=new P,l=new P,c=new Pt,h=new Pt,d=new P,u=new Pt,f=new P,p=new P,y=new P,_=0,g=new P;if(a("worldPosition",o),a("worldPositionStart",l),a("worldQuaternion",c),a("worldQuaternionStart",h),a("cameraPosition",d),a("cameraQuaternion",u),a("pointStart",f),a("pointEnd",p),a("rotationAxis",y),a("rotationAngle",_),a("eye",g),this._offset=new P,this._startNorm=new P,this._endNorm=new P,this._cameraScale=new P,this._parentPosition=new P,this._parentQuaternion=new Pt,this._parentQuaternionInv=new Pt,this._parentScale=new P,this._worldScaleStart=new P,this._worldQuaternionInv=new Pt,this._worldScale=new P,this._positionStart=new P,this._quaternionStart=new Pt,this._scaleStart=new P,this._getPointer=Yx.bind(this),this._onPointerDown=$x.bind(this),this._onPointerHover=Zx.bind(this),this._onPointerMove=Kx.bind(this),this._onPointerUp=Jx.bind(this),t!==null)this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;if(e!==null)ts.setFromCamera(e,this.camera);let t=Dc(this._gizmo.picker[this.mode],ts);if(t)this.axis=t.object.name;else this.axis=null}pointerDown(e){if(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)return;if(this.axis!==null){if(e!==null)ts.setFromCamera(e,this.camera);this._plane.updateMatrixWorld();let t=Dc(this._plane,ts,!0);if(t)this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart);this.dragging=!0,Nd.mode=this.mode,this.dispatchEvent(Nd)}}pointerMove(e){let t=this.axis,n=this.mode,i=this.object,s=this.space;if(n==="scale")s="local";else if(t==="E"||t==="XYZE"||t==="XYZ")s="world";if(i===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;if(e!==null)ts.setFromCamera(e,this.camera);let r=Dc(this._plane,ts,!0);if(!r)return;if(this.pointEnd.copy(r.point).sub(this.worldPositionStart),n==="translate"){if(this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ")this._offset.applyQuaternion(this._worldQuaternionInv);if(t.indexOf("X")===-1)this._offset.x=0;if(t.indexOf("Y")===-1)this._offset.y=0;if(t.indexOf("Z")===-1)this._offset.z=0;if(s==="local"&&t!=="XYZ")this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale);else this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale);if(i.position.copy(this._offset).add(this._positionStart),this.translationSnap){if(s==="local"){if(i.position.applyQuaternion(Nt.copy(this._quaternionStart).invert()),t.search("X")!==-1)i.position.x=Math.round(i.position.x/this.translationSnap)*this.translationSnap;if(t.search("Y")!==-1)i.position.y=Math.round(i.position.y/this.translationSnap)*this.translationSnap;if(t.search("Z")!==-1)i.position.z=Math.round(i.position.z/this.translationSnap)*this.translationSnap;i.position.applyQuaternion(this._quaternionStart)}if(s==="world"){if(i.getWorldPosition(Bt),t.search("X")!==-1)Bt.x=Math.round(Bt.x/this.translationSnap)*this.translationSnap;if(t.search("Y")!==-1)Bt.y=Math.round(Bt.y/this.translationSnap)*this.translationSnap;if(t.search("Z")!==-1)Bt.z=Math.round(Bt.z/this.translationSnap)*this.translationSnap;i.position.copy(i.parent.worldToLocal(Bt))}}i.position.x=Math.max(this.minX,Math.min(this.maxX,i.position.x)),i.position.y=Math.max(this.minY,Math.min(this.maxY,i.position.y)),i.position.z=Math.max(this.minZ,Math.min(this.maxZ,i.position.z))}else if(n==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();if(this.pointEnd.dot(this.pointStart)<0)a*=-1;Ei.set(a,a,a)}else{if(Bt.copy(this.pointStart),Ei.copy(this.pointEnd),Bt.applyQuaternion(this._worldQuaternionInv),Ei.applyQuaternion(this._worldQuaternionInv),Ei.divide(Bt),t.search("X")===-1)Ei.x=1;if(t.search("Y")===-1)Ei.y=1;if(t.search("Z")===-1)Ei.z=1}if(i.scale.copy(this._scaleStart).multiply(Ei),this.scaleSnap){if(t.search("X")!==-1)i.scale.x=Math.round(i.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap;if(t.search("Y")!==-1)i.scale.y=Math.round(i.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap;if(t.search("Z")!==-1)i.scale.z=Math.round(i.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap}}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(Bt.setFromMatrixPosition(this.camera.matrixWorld)),o=!1;if(t==="XYZE")this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(Bt.copy(this.rotationAxis).cross(this.eye))*a;else if(t==="X"||t==="Y"||t==="Z"){if(this.rotationAxis.copy(Dd[t]),Bt.copy(Dd[t]),s==="local")Bt.applyQuaternion(this.worldQuaternion);if(Bt.cross(this.eye),Bt.length()===0)o=!0;else this.rotationAngle=this._offset.dot(Bt.normalize())*a}if(t==="E"||o)this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1;if(this.rotationSnap)this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap;if(s==="local"&&t!=="E"&&t!=="XYZE")i.quaternion.copy(this._quaternionStart),i.quaternion.multiply(Nt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize();else this.rotationAxis.applyQuaternion(this._parentQuaternionInv),i.quaternion.copy(Nt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),i.quaternion.multiply(this._quaternionStart).normalize()}this.dispatchEvent(Lc),this.dispatchEvent(Fd)}pointerUp(e){if(e!==null&&e.button!==0)return;if(this.dragging&&this.axis!==null)Ud.mode=this.mode,this.dispatchEvent(Ud);this.dragging=!1,this.axis=null}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){if(!this.enabled)return;if(this.dragging)this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Lc),this.dispatchEvent(Fd),this.pointStart.copy(this.pointEnd)}getRaycaster(){return ts}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,n,i){let s=this._gizmo.materialLib;if(s.xAxis.color.set(e),s.yAxis.color.set(t),s.zAxis.color.set(n),s.active.color.set(i),s.xAxisTransparent.color.set(e),s.yAxisTransparent.color.set(t),s.zAxisTransparent.color.set(n),s.activeTransparent.color.set(i),s.xAxis._color)s.xAxis._color.set(e);if(s.yAxis._color)s.yAxis._color.set(t);if(s.zAxis._color)s.zAxis._color.set(n);if(s.active._color)s.active._color.set(i);if(s.xAxisTransparent._color)s.xAxisTransparent._color.set(e);if(s.yAxisTransparent._color)s.yAxisTransparent._color.set(t);if(s.zAxisTransparent._color)s.zAxisTransparent._color.set(n);if(s.activeTransparent._color)s.activeTransparent._color.set(i)}}function Yx(e){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:e.button};else{let t=this.domElement.getBoundingClientRect(),n=this.viewport,i,s,r,a;if(n!==null)i=n.x,s=t.height-n.y-n.w,r=n.z,a=n.w;else i=0,s=0,r=t.width,a=t.height;return{x:(e.clientX-t.left-i)/r*2-1,y:-(e.clientY-t.top-s)/a*2+1,button:e.button}}}function Zx(e){if(!this.enabled)return;switch(e.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(e));break}}function $x(e){if(!this.enabled)return;if(!document.pointerLockElement)this.domElement.setPointerCapture(e.pointerId);this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(e)),this.pointerDown(this._getPointer(e))}function Kx(e){if(!this.enabled)return;this.pointerMove(this._getPointer(e))}function Jx(e){if(!this.enabled)return;this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(e))}function Dc(e,t,n){let i=t.intersectObject(e,!0);for(let s=0;s<i.length;s++)if(i[s].object.visible||n)return i[s];return!1}var so=new Rn,At=new P(0,1,0),Od=new P(0,0,0),Bd=new _t,ro=new Pt,oo=new Pt,Zn=new P,lo=new _t,Fr=new P(1,0,0),ns=new P(0,1,0),Or=new P(0,0,1),ao=new P,Nr=new P,Ur=new P;class kd extends zt{constructor(e){super();this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;if(t.object!==void 0){if(t.object.updateMatrixWorld(),t.object.parent===null)console.error("TransformControls: The attached 3D object must be a part of the scene graph.");else t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale);t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()}if(t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera)t.camera.getWorldDirection(t.eye).negate();else t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize();if(this.parent)lo.copy(this.parent.matrixWorld).invert(),lo.decompose(this.position,this.quaternion,this.scale);super.updateMatrixWorld(e)}dispose(){super.dispose(),this.traverse(function(e){if(e.geometry)e.geometry.dispose();if(e.material)e.material.dispose()})}}class zd extends zt{constructor(){super();this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new Ls({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new qi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=e.clone();n.opacity=0.15;let i=t.clone();i.opacity=0.5;let s=e.clone();s.color.setHex(16711680);let r=e.clone();r.color.setHex(65280);let a=e.clone();a.color.setHex(255);let o=e.clone();o.color.setHex(16711680),o.opacity=0.5;let l=e.clone();l.color.setHex(65280),l.opacity=0.5;let c=e.clone();c.color.setHex(255),c.opacity=0.5;let h=e.clone();h.opacity=0.25;let d=e.clone();d.color.setHex(16776960),d.opacity=0.25;let u=e.clone();u.color.setHex(16776960);let f=e.clone();f.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:r,zAxis:a,active:u,xAxisTransparent:o,yAxisTransparent:l,zAxisTransparent:c,activeTransparent:d};let p=new Tt(0,0.04,0.1,12);p.translate(0,0.05,0);let y=new bt(0.08,0.08,0.08);y.translate(0,0.04,0);let _=new St;_.setAttribute("position",new st([0,0,0,1,0,0],3));let g=new Tt(0.0075,0.0075,0.5,3);g.translate(0,0.25,0);function S(U,Z){let ne=new an(U,0.0075,3,64,Z*Math.PI*2);return ne.rotateY(Math.PI/2),ne.rotateX(Math.PI/2),ne}function x(){let U=new St;return U.setAttribute("position",new st([0,0,0,1,1,1],3)),U}let M={X:[[new Fe(p,s),[0.5,0,0],[0,0,-Math.PI/2]],[new Fe(p,s),[-0.5,0,0],[0,0,Math.PI/2]],[new Fe(g,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new Fe(p,r),[0,0.5,0]],[new Fe(p,r),[0,-0.5,0],[Math.PI,0,0]],[new Fe(g,r)]],Z:[[new Fe(p,a),[0,0,0.5],[Math.PI/2,0,0]],[new Fe(p,a),[0,0,-0.5],[-Math.PI/2,0,0]],[new Fe(g,a),null,[Math.PI/2,0,0]]],XYZ:[[new Fe(new Wn(0.1,0),h),[0,0,0]]],XY:[[new Fe(new bt(0.15,0.15,0.01),c),[0.15,0.15,0]]],YZ:[[new Fe(new bt(0.15,0.15,0.01),o),[0,0.15,0.15],[0,Math.PI/2,0]]],XZ:[[new Fe(new bt(0.15,0.15,0.01),l),[0.15,0,0.15],[-Math.PI/2,0,0]]]},A={X:[[new Fe(new Tt(0.2,0,0.6,4),n),[0.3,0,0],[0,0,-Math.PI/2]],[new Fe(new Tt(0.2,0,0.6,4),n),[-0.3,0,0],[0,0,Math.PI/2]]],Y:[[new Fe(new Tt(0.2,0,0.6,4),n),[0,0.3,0]],[new Fe(new Tt(0.2,0,0.6,4),n),[0,-0.3,0],[0,0,Math.PI]]],Z:[[new Fe(new Tt(0.2,0,0.6,4),n),[0,0,0.3],[Math.PI/2,0,0]],[new Fe(new Tt(0.2,0,0.6,4),n),[0,0,-0.3],[-Math.PI/2,0,0]]],XYZ:[[new Fe(new Wn(0.2,0),n)]],XY:[[new Fe(new bt(0.2,0.2,0.01),n),[0.15,0.15,0]]],YZ:[[new Fe(new bt(0.2,0.2,0.01),n),[0,0.15,0.15],[0,Math.PI/2,0]]],XZ:[[new Fe(new bt(0.2,0.2,0.01),n),[0.15,0,0.15],[-Math.PI/2,0,0]]]},E={START:[[new Fe(new Wn(0.01,2),i),null,null,null,"helper"]],END:[[new Fe(new Wn(0.01,2),i),null,null,null,"helper"]],DELTA:[[new xn(x(),i),null,null,null,"helper"]],X:[[new xn(_,i),[-1000,0,0],null,[1e6,1,1],"helper"]],Y:[[new xn(_,i),[0,-1000,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new xn(_,i),[0,0,-1000],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},m={XYZE:[[new Fe(S(0.5,1),f),null,[0,Math.PI/2,0]]],X:[[new Fe(S(0.5,0.5),s)]],Y:[[new Fe(S(0.5,0.5),r),null,[0,0,-Math.PI/2]]],Z:[[new Fe(S(0.5,0.5),a),null,[0,Math.PI/2,0]]],E:[[new Fe(S(0.75,1),d),null,[0,Math.PI/2,0]]]},v={AXIS:[[new xn(_,i),[-1000,0,0],null,[1e6,1,1],"helper"]]},I={XYZE:[[new Fe(new Pn(0.25,10,8),n)]],X:[[new Fe(new an(0.5,0.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new Fe(new an(0.5,0.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new Fe(new an(0.5,0.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new Fe(new an(0.75,0.1,2,24),n)]]},N={X:[[new Fe(y,s),[0.5,0,0],[0,0,-Math.PI/2]],[new Fe(g,s),[0,0,0],[0,0,-Math.PI/2]],[new Fe(y,s),[-0.5,0,0],[0,0,Math.PI/2]]],Y:[[new Fe(y,r),[0,0.5,0]],[new Fe(g,r)],[new Fe(y,r),[0,-0.5,0],[0,0,Math.PI]]],Z:[[new Fe(y,a),[0,0,0.5],[Math.PI/2,0,0]],[new Fe(g,a),[0,0,0],[Math.PI/2,0,0]],[new Fe(y,a),[0,0,-0.5],[-Math.PI/2,0,0]]],XY:[[new Fe(new bt(0.15,0.15,0.01),c),[0.15,0.15,0]]],YZ:[[new Fe(new bt(0.15,0.15,0.01),o),[0,0.15,0.15],[0,Math.PI/2,0]]],XZ:[[new Fe(new bt(0.15,0.15,0.01),l),[0.15,0,0.15],[-Math.PI/2,0,0]]],XYZ:[[new Fe(new bt(0.1,0.1,0.1),h)]]},D={X:[[new Fe(new Tt(0.2,0,0.6,4),n),[0.3,0,0],[0,0,-Math.PI/2]],[new Fe(new Tt(0.2,0,0.6,4),n),[-0.3,0,0],[0,0,Math.PI/2]]],Y:[[new Fe(new Tt(0.2,0,0.6,4),n),[0,0.3,0]],[new Fe(new Tt(0.2,0,0.6,4),n),[0,-0.3,0],[0,0,Math.PI]]],Z:[[new Fe(new Tt(0.2,0,0.6,4),n),[0,0,0.3],[Math.PI/2,0,0]],[new Fe(new Tt(0.2,0,0.6,4),n),[0,0,-0.3],[-Math.PI/2,0,0]]],XY:[[new Fe(new bt(0.2,0.2,0.01),n),[0.15,0.15,0]]],YZ:[[new Fe(new bt(0.2,0.2,0.01),n),[0,0.15,0.15],[0,Math.PI/2,0]]],XZ:[[new Fe(new bt(0.2,0.2,0.01),n),[0.15,0,0.15],[-Math.PI/2,0,0]]],XYZ:[[new Fe(new bt(0.2,0.2,0.2),n),[0,0,0]]]},W={X:[[new xn(_,i),[-1000,0,0],null,[1e6,1,1],"helper"]],Y:[[new xn(_,i),[0,-1000,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new xn(_,i),[0,0,-1000],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function z(U){let Z=new zt;for(let ne in U)for(let G=U[ne].length;G--;){let H=U[ne][G][0].clone(),J=U[ne][G][1],se=U[ne][G][2],Ee=U[ne][G][3],Re=U[ne][G][4];if(H.name=ne,H.tag=Re,J)H.position.set(J[0],J[1],J[2]);if(se)H.rotation.set(se[0],se[1],se[2]);if(Ee)H.scale.set(Ee[0],Ee[1],Ee[2]);H.updateMatrix();let ae=H.geometry.clone();ae.applyMatrix4(H.matrix),H.geometry=ae,H.renderOrder=1/0,H.position.set(0,0,0),H.rotation.set(0,0,0),H.scale.set(1,1,1),Z.add(H)}return Z}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=z(M)),this.add(this.gizmo.rotate=z(m)),this.add(this.gizmo.scale=z(N)),this.add(this.picker.translate=z(A)),this.add(this.picker.rotate=z(I)),this.add(this.picker.scale=z(D)),this.add(this.helper.translate=z(E)),this.add(this.helper.rotate=z(v)),this.add(this.helper.scale=z(W)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:oo;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let i=[];i=i.concat(this.picker[this.mode].children),i=i.concat(this.gizmo[this.mode].children),i=i.concat(this.helper[this.mode].children);for(let s=0;s<i.length;s++){let r=i[s];r.visible=!0,r.rotation.set(0,0,0),r.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera)a=(this.camera.top-this.camera.bottom)/this.camera.zoom;else a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7);if(r.scale.set(1,1,1).multiplyScalar(a*this.size/4),r.tag==="helper"){if(r.visible=!1,r.name==="AXIS"){if(r.visible=!!this.axis,this.axis==="X"){if(Nt.setFromEuler(so.set(0,0,0)),r.quaternion.copy(n).multiply(Nt),Math.abs(At.copy(Fr).applyQuaternion(n).dot(this.eye))>0.9)r.visible=!1}if(this.axis==="Y"){if(Nt.setFromEuler(so.set(0,0,Math.PI/2)),r.quaternion.copy(n).multiply(Nt),Math.abs(At.copy(ns).applyQuaternion(n).dot(this.eye))>0.9)r.visible=!1}if(this.axis==="Z"){if(Nt.setFromEuler(so.set(0,Math.PI/2,0)),r.quaternion.copy(n).multiply(Nt),Math.abs(At.copy(Or).applyQuaternion(n).dot(this.eye))>0.9)r.visible=!1}if(this.axis==="XYZE")Nt.setFromEuler(so.set(0,Math.PI/2,0)),At.copy(this.rotationAxis),r.quaternion.setFromRotationMatrix(Bd.lookAt(Od,At,ns)),r.quaternion.multiply(Nt),r.visible=this.dragging;if(this.axis==="E")r.visible=!1}else if(r.name==="START")r.position.copy(this.worldPositionStart),r.visible=this.dragging;else if(r.name==="END")r.position.copy(this.worldPosition),r.visible=this.dragging;else if(r.name==="DELTA")r.position.copy(this.worldPositionStart),r.quaternion.copy(this.worldQuaternionStart),Bt.set(0.0000000001,0.0000000001,0.0000000001).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),Bt.applyQuaternion(this.worldQuaternionStart.clone().invert()),r.scale.copy(Bt),r.visible=this.dragging;else{if(r.quaternion.copy(n),this.dragging)r.position.copy(this.worldPositionStart);else r.position.copy(this.worldPosition);if(this.axis)r.visible=this.axis.search(r.name)!==-1}continue}if(r.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"){if(r.name==="X"){if(Math.abs(At.copy(Fr).applyQuaternion(n).dot(this.eye))>0.99)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="Y"){if(Math.abs(At.copy(ns).applyQuaternion(n).dot(this.eye))>0.99)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="Z"){if(Math.abs(At.copy(Or).applyQuaternion(n).dot(this.eye))>0.99)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="XY"){if(Math.abs(At.copy(Or).applyQuaternion(n).dot(this.eye))<0.2)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="YZ"){if(Math.abs(At.copy(Fr).applyQuaternion(n).dot(this.eye))<0.2)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}if(r.name==="XZ"){if(Math.abs(At.copy(ns).applyQuaternion(n).dot(this.eye))<0.2)r.scale.set(0.0000000001,0.0000000001,0.0000000001),r.visible=!1}}else if(this.mode==="rotate"){if(ro.copy(n),At.copy(this.eye).applyQuaternion(Nt.copy(n).invert()),r.name.search("E")!==-1)r.quaternion.setFromRotationMatrix(Bd.lookAt(this.eye,Od,ns));if(r.name==="X")Nt.setFromAxisAngle(Fr,Math.atan2(-At.y,At.z)),Nt.multiplyQuaternions(ro,Nt),r.quaternion.copy(Nt);if(r.name==="Y")Nt.setFromAxisAngle(ns,Math.atan2(At.x,At.z)),Nt.multiplyQuaternions(ro,Nt),r.quaternion.copy(Nt);if(r.name==="Z")Nt.setFromAxisAngle(Or,Math.atan2(At.y,At.x)),Nt.multiplyQuaternions(ro,Nt),r.quaternion.copy(Nt)}if(r.visible=r.visible&&(r.name.indexOf("X")===-1||this.showX),r.visible=r.visible&&(r.name.indexOf("Y")===-1||this.showY),r.visible=r.visible&&(r.name.indexOf("Z")===-1||this.showZ),r.visible=r.visible&&(r.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),r.visible=r.visible&&(r.name.indexOf("XY")===-1||this.showXY),r.visible=r.visible&&(r.name.indexOf("YZ")===-1||this.showYZ),r.visible=r.visible&&(r.name.indexOf("XZ")===-1||this.showXZ),r.visible=r.visible&&(r.name!=="E"||this.showE),r.visible=r.visible&&(r.name!=="XYZE"||this.showXYZE),r.material._color=r.material._color||r.material.color.clone(),r.material._opacity=r.material._opacity||r.material.opacity,r.material.color.copy(r.material._color),r.material.opacity=r.material._opacity,this.enabled&&this.axis){if(r.name===this.axis)r.material.color.copy(this.materialLib.active.color),r.material.opacity=1;else if(this.axis.split("").some(function(o){return r.name===o}))r.material.color.copy(this.materialLib.active.color),r.material.opacity=1}}super.updateMatrixWorld(e)}}class Gd extends Fe{constructor(){super(new ci(1e5,1e5,2,2),new Ls({visible:!1,wireframe:!0,side:tn,transparent:!0,opacity:0.1,toneMapped:!1}));this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;if(this.position.copy(this.worldPosition),this.mode==="scale")t="local";switch(ao.copy(Fr).applyQuaternion(t==="local"?this.worldQuaternion:oo),Nr.copy(ns).applyQuaternion(t==="local"?this.worldQuaternion:oo),Ur.copy(Or).applyQuaternion(t==="local"?this.worldQuaternion:oo),At.copy(Nr),this.mode){case"translate":case"scale":switch(this.axis){case"X":At.copy(this.eye).cross(ao),Zn.copy(ao).cross(At);break;case"Y":At.copy(this.eye).cross(Nr),Zn.copy(Nr).cross(At);break;case"Z":At.copy(this.eye).cross(Ur),Zn.copy(Ur).cross(At);break;case"XY":Zn.copy(Ur);break;case"YZ":Zn.copy(ao);break;case"XZ":At.copy(Ur),Zn.copy(Nr);break;case"XYZ":case"E":Zn.set(0,0,0);break}break;case"rotate":default:Zn.set(0,0,0)}if(Zn.length()===0)this.quaternion.copy(this.cameraQuaternion);else lo.lookAt(Bt.set(0,0,0),Zn,At),this.quaternion.setFromRotationMatrix(lo);super.updateMatrixWorld(e)}}var Hd={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class is{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Zd(e)}),this.register(function(e){return new $d(e)}),this.register(function(e){return new Qd(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new Kd(e)}),this.register(function(e){return new Jd(e)}),this.register(function(e){return new jd(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new lf(e)})}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,i){let s=new Yd,r=[];for(let a=0,o=this.pluginCallbacks.length;a<o;a++)r.push(this.pluginCallbacks[a](s));s.setPlugins(r),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,i).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,i,s,t)})}}var pt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Uc="KHR_mesh_quantization",un={};un[jt]=pt.NEAREST;un[Ps]=pt.NEAREST_MIPMAP_NEAREST;un[_r]=pt.NEAREST_MIPMAP_LINEAR;un[nn]=pt.LINEAR;un[ba]=pt.LINEAR_MIPMAP_NEAREST;un[vi]=pt.LINEAR_MIPMAP_LINEAR;un[Is]=pt.CLAMP_TO_EDGE;un[yi]=pt.REPEAT;un[Sa]=pt.MIRRORED_REPEAT;var Vd={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},jx=new nt,Wd=12,Qx=1179937895,ey=2,Xd=8,ty=1313821514,ny=5130562;function ui(e,t){return e.length===t.length&&e.every(function(n,i){return n===t[i]})}function iy(e){return new TextEncoder().encode(e).buffer}function sy(e){return ui(e.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function ry(e,t,n){let i={min:Array(e.itemSize).fill(Number.POSITIVE_INFINITY),max:Array(e.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=t;s<t+n;s++)for(let r=0;r<e.itemSize;r++){let a;if(e.itemSize>4)a=e.array[s*e.itemSize+r];else{if(r===0)a=e.getX(s);else if(r===1)a=e.getY(s);else if(r===2)a=e.getZ(s);else if(r===3)a=e.getW(s);if(e.normalized===!0)a=Si.normalize(a,e.array)}i.min[r]=Math.min(i.min[r],a),i.max[r]=Math.max(i.max[r],a)}return i}function qd(e){return Math.ceil(e/4)*4}function Fc(e,t=0){let n=qd(e.byteLength);if(n!==e.byteLength){let i=new Uint8Array(n);if(i.set(new Uint8Array(e)),t!==0)for(let s=e.byteLength;s<n;s++)i[s]=t;return i.buffer}return e}function Oc(){if(typeof document>"u"&&typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);return document.createElement("canvas")}function ay(e,t){if(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){let n;if(t==="image/jpeg")n=0.92;else if(t==="image/webp")n=0.8;return e.convertToBlob({type:t,quality:n})}else return new Promise((n)=>e.toBlob(n,t))}class Yd{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+va}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){if(this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0)this.options.trs=!0;await this.processInputAsync(e),await Promise.all(this.pending);let i=this,{buffers:s,json:r}=i;n=i.options;let{extensionsUsed:a,extensionsRequired:o}=i,l=new Blob(s,{type:"application/octet-stream"}),c=Object.keys(a),h=Object.keys(o);if(c.length>0)r.extensionsUsed=c;if(h.length>0)r.extensionsRequired=h;if(r.buffers&&r.buffers.length>0)r.buffers[0].byteLength=l.size;if(n.copyright)r.asset.copyright=n.copyright;if(n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(l),d.onloadend=function(){let u=Fc(d.result),f=new DataView(new ArrayBuffer(Xd));f.setUint32(0,u.byteLength,!0),f.setUint32(4,ny,!0);let p=Fc(iy(JSON.stringify(r)),32),y=new DataView(new ArrayBuffer(Xd));y.setUint32(0,p.byteLength,!0),y.setUint32(4,ty,!0);let _=new ArrayBuffer(Wd),g=new DataView(_);g.setUint32(0,Qx,!0),g.setUint32(4,ey,!0);let S=Wd+y.byteLength+p.byteLength+f.byteLength+u.byteLength;g.setUint32(8,S,!0);let x=new Blob([_,y,p,f,u],{type:"application/octet-stream"}),M=new FileReader;M.readAsArrayBuffer(x),M.onloadend=function(){t(M.result)}}}else if(r.buffers&&r.buffers.length>0){let d=new FileReader;d.readAsDataURL(l),d.onloadend=function(){let u=d.result;r.buffers[0].uri=u,t(r)}}else t(r)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,i=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&s.gltfExtensions){if(t.extensions===void 0)t.extensions={};for(let r in s.gltfExtensions)t.extensions[r]=s.gltfExtensions[r],i[r]=!0;delete s.gltfExtensions}if(Object.keys(s).length>0)t.extras=s}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new P;for(let i=0,s=e.count;i<s;i++)if(Math.abs(n.fromBufferAttribute(e,i).length()-1)>0.0005)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),i=new P;for(let s=0,r=n.count;s<r;s++){if(i.fromBufferAttribute(n,s),i.x===0&&i.y===0&&i.z===0)i.setX(1);else i.normalize();n.setXYZ(s,i.x,i.y,i.z)}return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,i={};if(t.offset.x!==0||t.offset.y!==0)i.offset=t.offset.toArray(),n=!0;if(t.rotation!==0)i.rotation=t.rotation,n=!0;if(t.repeat.x!==1||t.repeat.y!==1)i.scale=t.repeat.toArray(),n=!0;if(n)e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(u){if(u.colorSpace===ai)return function(p){return p<0.04045?p*0.0773993808:Math.pow(p*0.9478672986+0.0521327014,2.4)};return function(p){return p}}if(e instanceof Yi)e=await this.decompressTextureAsync(e);if(t instanceof Yi)t=await this.decompressTextureAsync(t);let i=e?e.image:null,s=t?t.image:null,r=Math.max(i?i.width:0,s?s.width:0),a=Math.max(i?i.height:0,s?s.height:0),o=Oc();o.width=r,o.height=a;let l=o.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,r,a);let c=l.getImageData(0,0,r,a);if(i){l.drawImage(i,0,0,r,a);let u=n(e),f=l.getImageData(0,0,r,a).data;for(let p=2;p<f.length;p+=4)c.data[p]=u(f[p]/256)*256}if(s){l.drawImage(s,0,0,r,a);let u=n(t),f=l.getImageData(0,0,r,a).data;for(let p=1;p<f.length;p+=4)c.data[p]=u(f[p]/256)*256}l.putImageData(c,0,0);let d=(e||t).clone();if(d.source=new bi(o),d.colorSpace=ri,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel)console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match.");return console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async buildNormalMapTextureAsync(e,t,n){if(e instanceof Yi)e=await this.decompressTextureAsync(e);let i=e.image,s=Oc();s.width=i.width,s.height=i.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0,s.width,s.height);let a=r.getImageData(0,0,s.width,s.height),o=a.data;for(let c=0;c<o.length;c+=4){if(t)o[c+0]=255-o[c+0];if(n)o[c+1]=255-o[c+1]}r.putImageData(a,0,0);let l=e.clone();return l.source=new bi(s),l}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;if(!t.buffers)t.buffers=[{byteLength:0}];return n.push(e),0}processBufferView(e,t,n,i,s){let r=this.json;if(!r.bufferViews)r.bufferViews=[];let a;switch(t){case pt.BYTE:case pt.UNSIGNED_BYTE:a=1;break;case pt.SHORT:case pt.UNSIGNED_SHORT:a=2;break;default:a=4}let o=e.itemSize*a;if(s===pt.ARRAY_BUFFER)o=Math.ceil(o/4)*4;let l=qd(i*o),c=new DataView(new ArrayBuffer(l)),h=0;for(let f=n;f<n+i;f++){for(let p=0;p<e.itemSize;p++){let y;if(e.itemSize>4)y=e.array[f*e.itemSize+p];else{if(p===0)y=e.getX(f);else if(p===1)y=e.getY(f);else if(p===2)y=e.getZ(f);else if(p===3)y=e.getW(f);if(e.normalized===!0)y=Si.normalize(y,e.array)}if(t===pt.FLOAT)c.setFloat32(h,y,!0);else if(t===pt.INT)c.setInt32(h,y,!0);else if(t===pt.UNSIGNED_INT)c.setUint32(h,y,!0);else if(t===pt.SHORT)c.setInt16(h,y,!0);else if(t===pt.UNSIGNED_SHORT)c.setUint16(h,y,!0);else if(t===pt.BYTE)c.setInt8(h,y);else if(t===pt.UNSIGNED_BYTE)c.setUint8(h,y);h+=a}if(h%o!==0)h+=o-h%o}let d={buffer:this.processBuffer(c.buffer),byteOffset:this.byteOffset,byteLength:l};if(s!==void 0)d.target=s;if(s===pt.ARRAY_BUFFER)d.byteStride=o;return this.byteOffset+=l,r.bufferViews.push(d),{id:r.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;if(!n.bufferViews)n.bufferViews=[];return new Promise(function(i){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let r=Fc(s.result),a={buffer:t.processBuffer(r),byteOffset:t.byteOffset,byteLength:r.byteLength};t.byteOffset+=r.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,i){let s=this.json,r={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=pt.FLOAT;else if(e.array.constructor===Int32Array)a=pt.INT;else if(e.array.constructor===Uint32Array)a=pt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=pt.SHORT;else if(e.array.constructor===Uint16Array)a=pt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=pt.BYTE;else if(e.array.constructor===Uint8Array)a=pt.UNSIGNED_BYTE;else throw Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0)n=0;if(i===void 0||i===1/0)i=e.count;if(i===0)return null;let o=ry(e,n,i),l;if(t!==void 0)l=e===t.index?pt.ELEMENT_ARRAY_BUFFER:pt.ARRAY_BUFFER;let c=this.processBufferView(e,a,n,i,l),h={bufferView:c.id,byteOffset:c.byteOffset,componentType:a,count:i,max:o.max,min:o.min,type:r[e.itemSize]};if(e.normalized===!0)h.normalized=!0;if(!s.accessors)s.accessors=[];return s.accessors.push(h)-1}processImage(e,t,n,i="image/png"){if(e!==null){let s=this,{cache:r,json:a,options:o,pending:l}=s;if(!r.images.has(e))r.images.set(e,{});let c=r.images.get(e),h=i+":flipY/"+n.toString();if(c[h]!==void 0)return c[h];if(!a.images)a.images=[];let d={mimeType:i},u=Oc();u.width=Math.min(e.width,o.maxTextureSize),u.height=Math.min(e.height,o.maxTextureSize);let f=u.getContext("2d",{willReadFrequently:!0});if(n===!0)f.translate(0,u.height),f.scale(1,-1);if(e.data!==void 0){if(t!==In)console.error("GLTFExporter: Only RGBAFormat is supported.",t);if(e.width>o.maxTextureSize||e.height>o.maxTextureSize)console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let y=new Uint8ClampedArray(e.height*e.width*4);for(let _=0;_<y.length;_+=4)y[_+0]=e.data[_+0],y[_+1]=e.data[_+1],y[_+2]=e.data[_+2],y[_+3]=e.data[_+3];f.putImageData(new ImageData(y,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)f.drawImage(e,0,0,u.width,u.height);else throw Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");if(o.binary===!0)l.push(ay(u,i).then((y)=>s.processBufferViewImage(y)).then((y)=>{d.bufferView=y}));else d.uri=vr.getDataURL(u,i);let p=a.images.push(d)-1;return c[h]=p,p}else throw Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;if(!t.samplers)t.samplers=[];let n={magFilter:un[e.magFilter],minFilter:un[e.minFilter],wrapS:un[e.wrapS],wrapT:un[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,i=this.cache,s=this.json;if(i.textures.has(e))return i.textures.get(e);if(!s.textures)s.textures=[];if(e instanceof Yi)e=await this.decompressTextureAsync(e,n.maxTextureSize);let r=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,r),o={sampler:this.processSampler(e)};if(r==="image/webp")o.extensions=o.extensions||{},o.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0;else o.source=a;if(e.name)o.name=e.name;await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,o)});let l=s.textures.push(o)-1;return i.textures.set(e,l),l}async processMaterialAsync(e,t){let n=this.cache,i=this.json,s=t!==void 0&&t.hasAttribute("tangent"),r=e.normalMap?e.uuid+":"+s:e.uuid;if(n.materials.has(r))return n.materials.get(r);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;if(!i.materials)i.materials=[];let a={pbrMetallicRoughness:{}};if(e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0)console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let o=e.color.toArray().concat([e.opacity]);if(!ui(o,[1,1,1,1]))a.pbrMetallicRoughness.baseColorFactor=o;if(e.isMeshStandardMaterial)a.pbrMetallicRoughness.metallicFactor=e.metalness,a.pbrMetallicRoughness.roughnessFactor=e.roughness;else a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1;if(e.metalnessMap||e.roughnessMap){let c=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),h={index:await this.processTextureAsync(c),texCoord:c.channel};this.applyTextureTransform(h,c),a.pbrMetallicRoughness.metallicRoughnessTexture=h}if(e.map){let c={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(c,e.map),a.pbrMetallicRoughness.baseColorTexture=c}if(e.emissive){let c=e.emissive;if(Math.max(c.r,c.g,c.b)>0)a.emissiveFactor=e.emissive.toArray();if(e.emissiveMap){let d={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(d,e.emissiveMap),a.emissiveTexture=d}}if(e.normalMap){let c=e.normalScale,h=c.x<0,d=s?c.y<0:c.y>0,u=e.normalMap;if(h||d){if(n.normalMaps.has(e.normalMap)===!1)n.normalMaps.set(e.normalMap,{});let p=n.normalMaps.get(e.normalMap),y=`${h}:${d}`;if(p[y]===void 0)p[y]=await this.buildNormalMapTextureAsync(e.normalMap,h,d);u=p[y]}let f={index:await this.processTextureAsync(u),texCoord:e.normalMap.channel};if(Math.abs(c.x)!==1)f.scale=Math.abs(c.x);this.applyTextureTransform(f,e.normalMap),a.normalTexture=f}if(e.aoMap){let c={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};if(e.aoMapIntensity!==1)c.strength=e.aoMapIntensity;this.applyTextureTransform(c,e.aoMap),a.occlusionTexture=c}if(e.transparent)a.alphaMode="BLEND";else if(e.alphaTest>0)a.alphaMode="MASK",a.alphaCutoff=e.alphaTest;if(e.side===tn)a.doubleSided=!0;if(e.name!=="")a.name=e.name;this.serializeUserData(e,a),await this._invokeAllAsync(async function(c){c.writeMaterialAsync&&await c.writeMaterialAsync(e,a)});let l=i.materials.push(a)-1;return n.materials.set(r,l),l}async processMeshAsync(e){let t=this.cache,n=this.json,i=[e.geometry.uuid];if(Array.isArray(e.material))for(let x=0,M=e.material.length;x<M;x++)i.push(e.material[x].uuid);else i.push(e.material.uuid);let s=i.join(":");if(t.meshes.has(s))return t.meshes.get(s);let r=e.geometry,a;if(e.isLineSegments)a=pt.LINES;else if(e.isLineLoop)a=pt.LINE_LOOP;else if(e.isLine)a=pt.LINE_STRIP;else if(e.isPoints)a=pt.POINTS;else a=e.material.wireframe?pt.LINES:pt.TRIANGLES;let o={},l={},c=[],h=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},u=r.getAttribute("normal");if(u!==void 0&&!this.isNormalizedNormalAttribute(u))console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),r.setAttribute("normal",this.createNormalizedNormalAttribute(u));let f=null;for(let x in r.attributes){if(x.slice(0,5)==="morph")continue;let M=r.attributes[x];if(x=d[x]||x.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(x)&&!x.startsWith("_"))x="_"+x;if(t.attributes.has(this.getUID(M))){l[x]=t.attributes.get(this.getUID(M));continue}f=null;let E=M.array;if(x==="JOINTS_0"&&!(E instanceof Uint16Array)&&!(E instanceof Uint8Array))console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),f=is.Utils.toTypedBufferAttribute(M,Uint16Array);else if((E instanceof Uint32Array||E instanceof Int32Array)&&!x.startsWith("_"))console.warn(`GLTFExporter: Attribute "${x}" converted to type FLOAT.`),f=is.Utils.toTypedBufferAttribute(M,Float32Array);let m=this.processAccessor(f||M,r);if(m!==null){if(!x.startsWith("_"))this.detectMeshQuantization(x,M);l[x]=m,t.attributes.set(this.getUID(M),m)}}if(u!==void 0)r.setAttribute("normal",u);if(Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let x=[],M=[],A={};if(e.morphTargetDictionary!==void 0)for(let E in e.morphTargetDictionary)A[e.morphTargetDictionary[E]]=E;for(let E=0;E<e.morphTargetInfluences.length;++E){let m={},v=!1;for(let I in r.morphAttributes){if(I!=="position"&&I!=="normal"){if(!v)console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),v=!0;continue}let N=r.morphAttributes[I][E],D=I.toUpperCase(),W=r.attributes[I];if(t.attributes.has(this.getUID(N,!0))){m[D]=t.attributes.get(this.getUID(N,!0));continue}let z=N.clone();if(!r.morphTargetsRelative)for(let U=0,Z=N.count;U<Z;U++)for(let ne=0;ne<N.itemSize;ne++){if(ne===0)z.setX(U,N.getX(U)-W.getX(U));if(ne===1)z.setY(U,N.getY(U)-W.getY(U));if(ne===2)z.setZ(U,N.getZ(U)-W.getZ(U));if(ne===3)z.setW(U,N.getW(U)-W.getW(U))}m[D]=this.processAccessor(z,r),t.attributes.set(this.getUID(W,!0),m[D])}if(h.push(m),x.push(e.morphTargetInfluences[E]),e.morphTargetDictionary!==void 0)M.push(A[E])}if(o.weights=x,M.length>0)o.extras={},o.extras.targetNames=M}let p=Array.isArray(e.material);if(p&&r.groups.length===0)return null;let y=!1;if(p&&r.index===null){let x=[];for(let M=0,A=r.attributes.position.count;M<A;M++)x[M]=M;r.setIndex(x),y=!0}let _=p?e.material:[e.material],g=p?r.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let x=0,M=g.length;x<M;x++){let A={mode:a,attributes:l};if(this.serializeUserData(r,A),h.length>0)A.targets=h;if(r.index!==null){let m=this.getUID(r.index);if(g[x].start!==void 0||g[x].count!==void 0)m+=":"+g[x].start+":"+g[x].count;if(t.attributes.has(m))A.indices=t.attributes.get(m);else A.indices=this.processAccessor(r.index,r,g[x].start,g[x].count),t.attributes.set(m,A.indices);if(A.indices===null)delete A.indices}let E=await this.processMaterialAsync(_[g[x].materialIndex],r);if(E!==null)A.material=E;c.push(A)}if(y===!0)r.setIndex(null);if(o.primitives=c,!n.meshes)n.meshes=[];await this._invokeAllAsync(function(x){x.writeMesh&&x.writeMesh(e,o)});let S=n.meshes.push(o)-1;return t.meshes.set(s,S),S}detectMeshQuantization(e,t){if(this.extensionsUsed[Uc])return;let n=void 0;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}if(t.normalized)n+=" normalized";let i=e.split("_",1)[0];if(Hd[i]&&Hd[i].includes(n))this.extensionsUsed[Uc]=!0,this.extensionsRequired[Uc]=!0}processCamera(e){let t=this.json;if(!t.cameras)t.cameras=[];let n=e.isOrthographicCamera,i={type:n?"orthographic":"perspective"};if(n)i.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?0.001:e.far,znear:e.near<0?0:e.near};else i.perspective={aspectRatio:e.aspect,yfov:Si.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?0.001:e.far,znear:e.near<0?0:e.near};if(e.name!=="")i.name=e.name;return t.cameras.push(i)-1}processAnimation(e,t){let n=this.json,i=this.nodeMap;if(!n.animations)n.animations=[];e=is.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,r=[],a=[];for(let l=0;l<s.length;++l){let c=s[l],h=gt.parseTrackName(c.name),d=gt.findNode(t,h.nodeName),u=Vd[h.propertyName];if(h.objectName==="bones")if(d.isSkinnedMesh===!0)d=d.skeleton.getBoneByName(h.objectIndex);else d=void 0;if(!d||!u){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',c.name);continue}let f=1,p=c.values.length/c.times.length;if(u===Vd.morphTargetInfluences)p/=d.morphTargetInfluences.length;let y;if(c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0)y="CUBICSPLINE",p/=3;else if(c.getInterpolation()===Nl)y="STEP";else y="LINEAR";a.push({input:this.processAccessor(new Ot(c.times,f)),output:this.processAccessor(new Ot(c.values,p)),interpolation:y}),r.push({sampler:a.length-1,target:{node:i.get(d),path:u}})}let o={name:e.name||"clip_"+n.animations.length,samplers:a,channels:r};return this.serializeUserData(e,o),n.animations.push(o),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,i=t.nodes[n.get(e)],s=e.skeleton;if(s===void 0)return null;let r=e.skeleton.bones[0];if(r===void 0)return null;let a=[],o=new Float32Array(s.bones.length*16),l=new _t;for(let h=0;h<s.bones.length;++h)a.push(n.get(s.bones[h])),l.copy(s.boneInverses[h]),l.multiply(e.bindMatrix).toArray(o,h*16);if(t.skins===void 0)t.skins=[];return t.skins.push({inverseBindMatrices:this.processAccessor(new Ot(o,16)),joints:a,skeleton:n.get(r)}),i.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,i=this.nodeMap;if(!t.nodes)t.nodes=[];if(e.pivot!==null)return await this._processNodeWithPivotAsync(e);let s={};if(n.trs){let a=e.quaternion.toArray(),o=e.position.toArray(),l=e.scale.toArray();if(!ui(a,[0,0,0,1]))s.rotation=a;if(!ui(o,[0,0,0]))s.translation=o;if(!ui(l,[1,1,1]))s.scale=l}else{if(e.matrixAutoUpdate)e.updateMatrix();if(sy(e.matrix)===!1)s.matrix=e.matrix.elements}if(e.name!=="")s.name=String(e.name);if(this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);if(a!==null)s.mesh=a}else if(e.isCamera)s.camera=this.processCamera(e);if(e.isSkinnedMesh)this.skins.push(e);let r=t.nodes.push(s)-1;if(i.set(e,r),e.children.length>0){let a=[];for(let o=0,l=e.children.length;o<l;o++){let c=e.children[o];if(c.visible||n.onlyVisible===!1){let h=await this.processNodeAsync(c);if(h!==null)a.push(h)}}if(a.length>0)s.children=a}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,s)}),r}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,i=this.nodeMap,s=e.pivot,r={},a=e.quaternion.toArray(),o=[e.position.x+s.x,e.position.y+s.y,e.position.z+s.z],l=e.scale.toArray();if(!ui(a,[0,0,0,1]))r.rotation=a;if(!ui(o,[0,0,0]))r.translation=o;if(!ui(l,[1,1,1]))r.scale=l;if(r.extras={pivot:s.toArray()},e.name!=="")r.name=String(e.name);this.serializeUserData(e,r);let c=t.nodes.push(r)-1;i.set(e,c);let h={},d=[-s.x,-s.y,-s.z];if(!ui(d,[0,0,0]))h.translation=d;if(e.isMesh||e.isLine||e.isPoints){let p=await this.processMeshAsync(e);if(p!==null)h.mesh=p}else if(e.isCamera)h.camera=this.processCamera(e);if(e.isSkinnedMesh)this.skins.push(e);let f=[t.nodes.push(h)-1];if(e.children.length>0){let p=[];for(let y=0,_=e.children.length;y<_;y++){let g=e.children[y];if(g.visible||n.onlyVisible===!1){let S=await this.processNodeAsync(g);if(S!==null)p.push(S)}}if(p.length>0)h.children=p}return r.children=f,await this._invokeAllAsync(function(p){p.writeNode&&p.writeNode(e,r)}),c}async processSceneAsync(e){let t=this.json,n=this.options;if(!t.scenes)t.scenes=[],t.scene=0;let i={};if(e.name!=="")i.name=e.name;t.scenes.push(i);let s=[];for(let r=0,a=e.children.length;r<a;r++){let o=e.children[r];if(o.visible||n.onlyVisible===!1){let l=await this.processNodeAsync(o);if(l!==null)s.push(l)}}if(s.length>0)i.nodes=s;this.serializeUserData(e,i)}async processObjectsAsync(e){let t=new Xi;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(e)});let n=[];for(let i=0;i<e.length;i++)if(e[i]instanceof Xi)await this.processSceneAsync(e[i]);else n.push(e[i]);if(n.length>0)await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);if(e.length===1)for(let i=0;i<t.animations.length;++i)this.processAnimation(t.animations[i],e[0]);else for(let i=0;i<e.length;i++){let s=t.animations[i]||[];for(let r=0;r<s.length;++r)this.processAnimation(s[r],e[i])}await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}}class Zd{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,{json:i,extensionsUsed:s}=n,r={};if(e.name)r.name=e.name;if(r.color=e.color.toArray(),r.intensity=e.intensity,e.isDirectionalLight)r.type="directional";else if(e.isPointLight){if(r.type="point",e.distance>0)r.range=e.distance}else if(e.isSpotLight){if(r.type="spot",e.distance>0)r.range=e.distance;r.spot={},r.spot.innerConeAngle=(1-e.penumbra)*e.angle,r.spot.outerConeAngle=e.angle}if(e.decay!==void 0&&e.decay!==2)console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2.");if(e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1))console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1.");if(!s[this.name])i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},s[this.name]=!0;let a=i.extensions[this.name].lights;a.push(r),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}}class $d{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=0.9}}class Kd{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let r={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(r,e.clearcoatMap),s.clearcoatTexture=r}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let r={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(r,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=r}if(e.clearcoatNormalMap){let r={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};if(e.clearcoatNormalScale.x!==1)r.scale=e.clearcoatNormalScale.x;n.applyTextureTransform(r,e.clearcoatNormalMap),s.clearcoatNormalTexture=r}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Jd{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class jd{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let r={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(r,e.iridescenceMap),s.iridescenceTexture=r}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,s.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let r={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(r,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=r}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class Qd{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let r={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(r,e.transmissionMap),s.transmissionTexture=r}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class ef{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let r={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(r,e.thicknessMap),s.thicknessTexture=r}if(e.attenuationDistance!==1/0)s.attenuationDistance=e.attenuationDistance;s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class tf{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class nf{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(jx)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.specularIntensityMap){let r={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(r,e.specularIntensityMap),s.specularTexture=r}if(e.specularColorMap){let r={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(r,e.specularColorMap),s.specularColorTexture=r}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class sf{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.sheenRoughnessMap){let r={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(r,e.sheenRoughnessMap),s.sheenRoughnessTexture=r}if(e.sheenColorMap){let r={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(r,e.sheenColorMap),s.sheenColorTexture=r}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class rf{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.anisotropyMap){let r={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(r,e.anisotropyMap),s.anisotropyTexture=r}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class af{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class of{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.bumpMap){let r={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(r,e.bumpMap),s.bumpTexture=r}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class lf{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,i=e,s=new Float32Array(i.count*3),r=new Float32Array(i.count*4),a=new Float32Array(i.count*3),o=i.instanceColor?new Float32Array(i.count*3):null,l=new _t,c=new P,h=new Pt,d=new P,u=new nt;for(let p=0;p<i.count;p++)if(i.getMatrixAt(p,l),l.decompose(c,h,d),c.toArray(s,p*3),h.toArray(r,p*4),d.toArray(a,p*3),o!==null)i.getColorAt(p,u),u.toArray(o,p*3);let f={TRANSLATION:n.processAccessor(new Ot(s,3)),ROTATION:n.processAccessor(new Ot(r,4)),SCALE:n.processAccessor(new Ot(a,3))};if(o!==null)f._COLOR_0=n.processAccessor(new Ot(o,3));t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}}is.Utils={insertKeyframe:function(e,t){let i=e.getValueSize(),s=new e.TimeBufferType(e.times.length+1),r=new e.ValueBufferType(e.values.length+i),a=e.createInterpolant(new e.ValueBufferType(i)),o;if(e.times.length===0){s[0]=t;for(let l=0;l<i;l++)r[l]=0;o=0}else if(t<e.times[0]){if(Math.abs(e.times[0]-t)<0.001)return 0;s[0]=t,s.set(e.times,1),r.set(a.evaluate(t),0),r.set(e.values,i),o=0}else if(t>e.times[e.times.length-1]){if(Math.abs(e.times[e.times.length-1]-t)<0.001)return e.times.length-1;s[s.length-1]=t,s.set(e.times,0),r.set(e.values,0),r.set(a.evaluate(t),e.values.length),o=s.length-1}else for(let l=0;l<e.times.length;l++){if(Math.abs(e.times[l]-t)<0.001)return l;if(e.times[l]<t&&e.times[l+1]>t){s.set(e.times.slice(0,l+1),0),s[l+1]=t,s.set(e.times.slice(l+1),l+2),r.set(e.values.slice(0,(l+1)*i),0),r.set(a.evaluate(t),(l+1)*i),r.set(e.values.slice((l+1)*i),(l+2)*i),o=l+1;break}}return e.times=s,e.values=r,o},mergeMorphTargetTracks:function(e,t){let n=[],i={},s=e.tracks;for(let r=0;r<s.length;++r){let a=s[r],o=gt.parseTrackName(a.name),l=gt.findNode(t,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){n.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(Ul)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[o.propertyIndex];if(h===void 0)throw Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let d;if(i[l.uuid]===void 0){d=a.clone();let f=new d.ValueBufferType(c*d.times.length);for(let p=0;p<d.times.length;p++)f[p*c+h]=d.values[p];d.name=(o.nodeName||"")+".morphTargetInfluences",d.values=f,i[l.uuid]=d,n.push(d);continue}let u=a.createInterpolant(new a.ValueBufferType(1));d=i[l.uuid];for(let f=0;f<d.times.length;f++)d.values[f*c+h]=u.evaluate(d.times[f]);for(let f=0;f<a.times.length;f++){let p=this.insertKeyframe(d,a.times[f]);d.values[p*c+h]=a.values[f]}}return e.tracks=n,e},toTypedBufferAttribute:function(e,t){let n=new Ot(new t(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return n.array.set(e.array),n;for(let i=0,s=e.count;i<s;i++)for(let r=0;r<e.itemSize;r++)n.setComponent(i,r,e.getComponent(i,r));return n}};class Bc{parse(e){let t="",n=0,i=0,s=0,r=new P,a=new nt,o=new P,l=new de,c=[];function h(f){let p=0,y=0,_=0,g=f.geometry,S=new rt,x=g.getAttribute("position"),M=g.getAttribute("normal"),A=g.getAttribute("uv"),E=g.getAttribute("color"),m=g.getIndex();if(t+="o "+f.name+`
`,f.material&&f.material.name)t+="usemtl "+f.material.name+`
`;if(x!==void 0)for(let v=0,I=x.count;v<I;v++,p++){if(r.fromBufferAttribute(x,v),r.applyMatrix4(f.matrixWorld),t+="v "+r.x+" "+r.y+" "+r.z,E!==void 0)a.fromBufferAttribute(E,v),ft.workingToColorSpace(a,ai),t+=" "+a.r+" "+a.g+" "+a.b;t+=`
`}if(A!==void 0)for(let v=0,I=A.count;v<I;v++,_++)l.fromBufferAttribute(A,v),t+="vt "+l.x+" "+l.y+`
`;if(M!==void 0){S.getNormalMatrix(f.matrixWorld);for(let v=0,I=M.count;v<I;v++,y++)o.fromBufferAttribute(M,v),o.applyMatrix3(S).normalize(),t+="vn "+o.x+" "+o.y+" "+o.z+`
`}if(m!==null)for(let v=0,I=m.count;v<I;v+=3){for(let N=0;N<3;N++){let D=m.getX(v+N)+1;c[N]=n+D+(M||A?"/"+(A?i+D:"")+(M?"/"+(s+D):""):"")}t+="f "+c.join(" ")+`
`}else for(let v=0,I=x.count;v<I;v+=3){for(let N=0;N<3;N++){let D=v+N+1;c[N]=n+D+(M||A?"/"+(A?i+D:"")+(M?"/"+(s+D):""):"")}t+="f "+c.join(" ")+`
`}n+=p,i+=_,s+=y}function d(f){let p=0,{geometry:y,type:_}=f,g=y.getAttribute("position"),S=y.getIndex();if(t+="o "+f.name+`
`,g!==void 0)for(let x=0,M=g.count;x<M;x++,p++)r.fromBufferAttribute(g,x),r.applyMatrix4(f.matrixWorld),t+="v "+r.x+" "+r.y+" "+r.z+`
`;if(_==="Line"){if(t+="l ",S!==null)for(let x=0,M=S.count;x<M;x++){let A=S.getX(x)+1;t+=n+A+" "}else for(let x=1,M=g.count;x<=M;x++)t+=n+x+" ";t+=`
`}if(_==="LineSegments")if(S!==null)for(let x=0,M=S.count-1;x<M;x+=2){let A=S.getX(x)+1,E=S.getX(x+1)+1;t+="l "+(n+A)+" "+(n+E)+`
`}else for(let x=1,M=x+1,A=g.count;x<A;x+=2,M=x+1)t+="l "+(n+x)+" "+(n+M)+`
`;n+=p}function u(f){let p=0,y=f.geometry,_=y.getAttribute("position"),g=y.getAttribute("color");if(t+="o "+f.name+`
`,_!==void 0){for(let S=0,x=_.count;S<x;S++,p++){if(r.fromBufferAttribute(_,S),r.applyMatrix4(f.matrixWorld),t+="v "+r.x+" "+r.y+" "+r.z,g!==void 0)a.fromBufferAttribute(g,S),ft.workingToColorSpace(a,ai),t+=" "+a.r+" "+a.g+" "+a.b;t+=`
`}t+="p ";for(let S=1,x=_.count;S<=x;S++)t+=n+S+" ";t+=`
`}n+=p}return e.traverse(function(f){if(f.isMesh===!0)h(f);if(f.isLine===!0)d(f);if(f.isPoints===!0)u(f)}),t}}function hf(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(100,t))/100,n=Math.max(0,Math.min(100,n))/100;let i=(o)=>(o+e/30)%12,s=t*Math.min(n,1-n),r=(o)=>n-s*Math.max(-1,Math.min(i(o)-3,Math.min(9-i(o),1))),a=(o)=>Math.round(o*255).toString(16).padStart(2,"0");return"#"+a(r(0))+a(r(8))+a(r(4))}var oy=[["Merah",0,82],["Merah Tua",350,74],["Koral",12,85],["Oranye",26,90],["Amber",38,92],["Emas",48,86],["Kuning",56,92],["Limau",78,78],["Hijau Daun",112,68],["Zamrud",148,70],["Toska",172,74],["Sian",190,84],["Biru Langit",206,86],["Biru Kobalt",222,82],["Indigo",244,72],["Ungu",268,72],["Violet",288,70],["Magenta",316,78],["Merah Muda",336,84],["Cokelat",24,48],["Pasir",38,42],["Netral",220,8]],ly=[["Sangat Gelap",12,0],["Gelap Dalam",18,2],["Gelap",24,4],["Pekat",30,5],["Tua",36,4],["Klasik",42,2],["Standar",48,0],["Cerah",54,4],["Terang",60,4],["Muda",68,0],["Lembut",76,-8],["Pastel",84,-14],["Pucat",91,-20]],cy=[["",0,0],["Hangat",5,4],["Dingin",-5,-4],["Redup",0,-28]],Xs=[],cf=new Set;function kc(e,t,n){let i=n.toLowerCase();if(cf.has(i))return;cf.add(i),Xs.push({group:e,name:t,hex:i})}var hy=[["Ikonik","Krimson RuForma","#e53955"],["Ikonik","Koral Senja","#ff806c"],["Ikonik","Ungu Studio","#6749ad"],["Ikonik","Krem Hangat","#fff0c8"],["Ikonik","Obsidian","#11121b"],["Ikonik","Putih Salju","#ffffff"],["Ikonik","Hitam Karbon","#0b0c10"],["Ikonik","Perak Metalik","#c8ceda"],["Ikonik","Emas Murni","#f5c542"],["Ikonik","Tembaga","#d97745"],["Ikonik","Perunggu","#a66e38"],["Ikonik","Biru Roblox","#2d63b8"],["Ikonik","Hijau Celana","#235946"],["Ikonik","Kulit Dummy","#f0c597"],["Ikonik","Neon Sian","#00f0ff"],["Ikonik","Neon Pink","#ff2a85"],["Ikonik","Neon Hijau","#39ff14"],["Ikonik","Neon Ungu","#b026ff"]];for(let[e,t,n]of hy)kc(e,t,n);for(let[e,t,n]of oy)for(let[i,s,r]of ly)for(let[a,o,l]of cy){let c=e==="Netral"?Math.max(0,n+(a==="Hangat"?4:0)):Math.max(10,Math.min(100,n+r+l)),h=a?`${e} ${i} ${a}`:`${e} ${i}`;kc(e,h,hf(t+o,c,s))}for(let[e,t,n]of[["Aurora",92,59],["Permata",86,38],["Kabut",58,84],["Senja",74,67],["Samudra",69,29],["Listrik",100,50]])for(let i=0;i<360;i+=2)kc(e,`${e} ${i}°`,hf(i,t,n));var RS=new Map(Xs.map((e)=>[e.name.toLowerCase(),e.hex]));async function uf(e){if(!e)return alert("Belum ada token aktif.");try{return await navigator.clipboard.writeText(e),!0}catch{}let t=document.createElement("textarea");t.value=e,document.body.append(t),t.select();let n=!1;try{n=document.execCommand("copy")}finally{t.remove()}if(!n)window.prompt("Salin secara manual:",e);return n}var uy={select:'<path d="M5 3l14 9-6 2-2 6-6-17z"/>',move:'<path d="M12 2v20M2 12h20M12 2l-3 3m3-3l3 3M12 22l-3-3m3 3l3-3M2 12l3-3m-3 3l3 3M22 12l-3-3m3 3l-3 3"/>',rotate:'<path d="M21 12a9 9 0 1 1-3-6.7M21 3v6h-6"/>',scale:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',plus:'<path d="M12 5v14M5 12h14"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',snap:'<path d="M4 10V6a8 8 0 0 1 16 0v4M4 10h4v5H4zM16 10h4v5h-4z"/>',grid:'<path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/>',undo:'<path d="M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3"/>',redo:'<path d="M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.9 17.9A10.9 10.9 0 0 1 12 19c-6 0-10-7-10-7a18.5 18.5 0 0 1 5-5.9M9.9 4.2A9.1 9.1 0 0 1 12 5c6 0 10 7 10 7a18.5 18.5 0 0 1-2.2 3.2M2 2l20 20"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.4-2"/>',play:'<polygon points="6 4 20 12 6 20 6 4"/>',pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',key:'<polygon points="12 3 21 12 12 21 3 12 12 3"/>',cam:'<circle cx="12" cy="12" r="3"/><path d="M3 7h3l2-3h8l2 3h3v12H3z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',panel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18"/>',plug:'<path d="M12 22v-5M9 8V2M15 8V2M6 8h12v4a6 6 0 0 1-12 0V8z"/>',cube:'<path d="M12 2l9 5v10l-9 5-9-5V7l9-5zM12 22V12M21 7l-9 5-9-5"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',spark:'<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/>'},ln=(e,t=16,n="currentColor")=>`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="${n}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${uy[e]||""}</svg>`;function dy(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#c5ccd6",t.fillRect(0,0,512,512),t.fillStyle="#9aa3b2";for(let s=0;s<8;s++)for(let r=0;r<8;r++)if((r+s)%2===0)t.fillRect(r*64,s*64,64,64);let n=new Zi(e);n.wrapS=n.wrapT=yi,n.repeat.set(32,32),n.anisotropy=8;let i=new Fe(new ci(160,160),new ks({map:n,roughness:0.92,metalness:0.02}));return i.rotation.x=-Math.PI/2,i.position.y=-0.005,i.receiveShadow=!0,i}function fy(e,t){if(t==="linear")return e;if(t==="easeInOut")return e<0.5?2*e*e:1-Math.pow(-2*e+2,2)/2;if(t==="bounce"){if(e<0.36363636363636365)return 7.5625*e*e;if(e<0.7272727272727273)return 7.5625*(e-=0.5454545454545454)*e+0.75;if(e<0.9090909090909091)return 7.5625*(e-=0.8181818181818182)*e+0.9375;return 7.5625*(e-=0.9545454545454546)*e+0.984375}return 0.5-0.5*Math.cos(Math.PI*e)}function zc(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}var Mt=(e)=>String(e??"").replace(/[&<>"]/g,(t)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),df=(e)=>new Date(e).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),ff=(e)=>{try{return JSON.stringify(JSON.parse(e),null,2)}catch{return e||"-"}};function BS({scene:e,rev:t,project:n,camera:i},s,r){let a=e,o=t,l=document.querySelector("#studio");l.innerHTML=`
    <header class="rf-top">
      <div class="rf-top-left">
        <button class="project-back" id="allProjects" title="Kembali ke daftar proyek">‹ Proyek</button>
        <button id="saveProject" title="Save Project (Ctrl+S)">Simpan proyek</button>
        <div class="rf-logo">
          <svg viewBox="0 0 40 44" width="20"><path fill="#ffbf80" d="M20 1 39 11 20 21 1 11Z"/><path fill="#e53955" d="M1 14 18 24V43L1 33Z"/><path fill="#b18aff" d="M22 24 39 14V24L31 29 39 34 22 43Z"/></svg>
          ${Mt(n.name)}
        </div>
        <button class="rf-icon-btn" id="btnUndo" title="Urung (Ctrl+Z)">${ln("undo",15)}</button>
        <button class="rf-icon-btn" id="btnRedo" title="Ulang (Ctrl+Y)">${ln("redo",15)}</button>
      </div>
      <div class="rf-top-center rf-tabs" id="topTabs"></div>
      <div class="rf-top-right">
        <button class="rf-mcp-pill" id="btnMcpPill" title="Buka MCP Hub"><span class="dot"></span><span id="mcpOnlineTxt">MCP AI</span></button>
        <button class="rf-icon-btn" id="btnSky" title="Tema Viewport">${ln("sun",15)}</button>
        <button class="rf-icon-btn" id="btnDock" title="Tampilkan/Sembunyikan Panel">${ln("panel",15)}</button>
        <button class="rf-export-btn" id="btnExport">Export</button>
        <button class="rf-icon-btn" id="btnLogout" title="Keluar akun">Keluar</button>
      </div>
    </header>

    <div class="rf-ribbon" id="ribbon"></div>

    <aside class="rf-left" id="leftBar"></aside>

    <main class="rf-view" id="view">
      <div class="vp-bar-tl">
        <div class="vp-pill">
          <button class="vp-btn" id="vpSnap">${ln("snap",13)} Snap 0.25</button>
          <button class="vp-btn active" id="vpGrid">${ln("grid",13)} Grid</button>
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
      <div id="flight"><div id="stick" role="group" aria-label="Joystick kamera"><i></i></div><div><button aria-label="Naik" data-lift="1">↑</button><button aria-label="Turun" data-lift="-1">↓</button></div></div>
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
          <button class="prop-tab" data-ptab="material">Tekstur & warna</button>
          <button class="prop-tab" data-ptab="anim">Animasi</button>
        </div>
        <div class="prop-body" id="propBody"></div>
      </section>
    </aside>

    <section class="rf-timeline" id="timeline" hidden>
      <div class="tl-bar">
        <button class="tl-btn" id="tlPlay">${ln("play",13)} Putar</button>
        <button class="tl-btn" id="tlReset">0.00s</button>
        <button class="tl-btn active" id="tlLoop">Loop</button>
        <button class="tl-btn" id="tlAddKey">${ln("key",13)} + Keyframe</button>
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
  `;let c=(T)=>l.querySelector(T),h=c("#view"),d=c("#status"),u=c("#modal"),f=c("#wsList"),p=c("#wsTitle"),y=c("#wsSearch"),_=c("#propBody"),g=c("#propSub"),S=c("#timeline"),x=c("#tlTracks"),M=c("#tlReadout"),A=new Xi,E=new ni,m=new Qt(42,1,0.05,1000),v=new wc({antialias:!0,alpha:!0});v.shadowMap.enabled=!0,v.shadowMap.type=Ma,v.setPixelRatio(Math.min(devicePixelRatio,2));let I=v.domElement;h.prepend(I);let N=new Pc(m,I);N.enableDamping=!0,N.dampingFactor=0.08;let D=new Nc(m,I);D.setSize(0.75);let W=dy(),z=new Za(60,60,6121346,9015976);z.position.y=0.002;let U=new $a(30);U.position.y=0.004;let Z=new Ya(16774374,2.2);Z.position.set(8,14,10),Z.castShadow=!0,Z.shadow.mapSize.set(1024,1024),Z.shadow.camera.near=1,Z.shadow.camera.far=50,Z.shadow.camera.left=-16,Z.shadow.camera.right=16,Z.shadow.camera.top=16,Z.shadow.camera.bottom=-16;let ne=new Wa(15988735,6120568,1.35);A.add(E,W,z,U,Z,ne,D.getHelper());function G(){m.position.set(5.5,4.4,9.2),N.target.set(0,1.8,0),N.update()}G(),new ResizeObserver(()=>{let{clientWidth:T,clientHeight:R}=h;if(!T||!R)return;v.setSize(T,R,!1),m.aspect=T/R,m.updateProjectionMatrix()}).observe(h);let H=a.length?0:-1,J="home",se="object",Ee="translate",Re=!1,ae=!0,me="solid",Oe=!1,ze=[],Ve=[],Ie=JSON.stringify(a),ut=Promise.resolve(),et=0,Ye=!1,at=!1,oe=!1,ye=!0,ue=0,Te=2,Be=performance.now(),Ze="",Xe="Semua";function qe(T){d.textContent=T}function ot(){let T=JSON.stringify(a);if(T===Ie)return;Ie=T,et++,qe("Menyimpan…"),ut=ut.then(async()=>{if(Ye)return;try{if(o=(await s("scene",{scene:JSON.parse(T),rev:o,projectId:n.id})).rev,!--et)qe("Tersimpan")}catch(R){Ye=!0,qe(R.message)}})}window.onbeforeunload=(T)=>{if(et)T.preventDefault(),T.returnValue=!0};let mt=null;async function F(){try{let T=await fetch("/mcp/status");if(!T.ok)return;mt=await T.json();let R=mt.onlineCount||0,k=(mt.clients||[]).filter((B)=>B.online).slice(0,2).map((B)=>B.name).join(", ");c("#mcpOnlineTxt").textContent=R?`MCP • ${R} online`:"MCP AI",c("#vpOnlineTxt").textContent=R?`${R} AI online${k?" ("+k+")":""}`:"0 AI online"}catch{}}F(),setInterval(async()=>{if(document.hidden)return;if(F(),et||at||["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName))return;let T=o;try{let R=await s("scene");if(R&&R.project.id!==n.id){if(!et&&!at)location.replace("/");return}if(R&&R.rev>T&&o===T&&!et&&!at)a=R.scene,o=R.rev,Ie=JSON.stringify(a),ze=[],Ve=[],re(),qe("Diperbarui dari MCP");if(R?.camera&&R.rev===o&&!et&&R.camera.serial!==Ke)j(R.camera)}catch{}},4000);function $e(){if(ze.push(Ie),ze.length>50)ze.shift();Ve=[],ot(),re()}function it(T,R){if(!T.length)return;R.push(Ie),a=JSON.parse(T.pop()),ot(),re()}function Lt(T,R){if(T.material.wireframe=me==="wire"||!!R.wire,me==="xray")T.material.transparent=!0,T.material.opacity=0.38;else T.material.opacity=R.opacity??1,T.material.transparent=(R.opacity??1)<1;T.material.needsUpdate=!0}function Ae(){let T=0,R=0;for(let k of E.children){let B=k.geometry;T+=B.attributes.position?.count||0,R+=B.index?B.index.count/3:(B.attributes.position?.count||0)/3}c("#stats").textContent=`${a.length} objek • ${T.toLocaleString("id-ID")} verts • ${Math.round(R).toLocaleString("id-ID")} tris`}let xt,Ke=null;async function je(T=!1){if(clearTimeout(xt),await ut,Ye||et||at||!h.clientWidth){if(T)qe("Periksa penyimpanan dan posisi layar.");return!1}let R=D.getHelper(),k=R.visible;try{R.visible=!1,v.render(A,m);let B=document.createElement("canvas"),Y=Math.min(1,900/I.width,640/I.height);B.width=Math.max(1,Math.round(I.width*Y)),B.height=Math.max(1,Math.round(I.height*Y));let ee=B.getContext("2d");ee.fillStyle=Oe?"#171b29":"#a4c6f2",ee.fillRect(0,0,B.width,B.height),ee.drawImage(I,0,0,B.width,B.height),R.visible=k;let ge=B.toDataURL("image/jpeg",0.78).split(",")[1];if(await s("project/save",{id:n.id,rev:o,jpeg:ge,camera:Ke}),T)qe("Proyek dan pratinjau tersimpan");return!0}catch(B){return qe("Pratinjau: "+B.message),!1}finally{R.visible=k}}function Ft(){clearTimeout(xt),xt=setTimeout(()=>je(),1200)}c("#saveProject").onclick=()=>{ot(),je(!0)},c("#allProjects").onclick=async()=>{if(await je(),!et&&!Ye)location.assign("/")};let C=new ni;A.add(C);let b=document.createElement("canvas");b.width=b.height=64;let V=b.getContext("2d"),he=V.createRadialGradient(32,32,0,32,32,32);he.addColorStop(0,"white"),he.addColorStop(0.38,"#ffffffef"),he.addColorStop(1,"#ffffff00"),V.fillStyle=he,V.fillRect(0,0,64,64);let le=new Zi(b);function Se(){for(let T of C.children)T.geometry.dispose(),T.material.dispose();C.clear(),a.forEach((T,R)=>{let k=T.fx;if(!k||T.visible===!1)return;let B=new St;B.setAttribute("position",new Ot(new Float32Array(k.count*3),3));let Y=new Tr({map:le,color:k.color,size:0.11*k.size,transparent:!0,opacity:0.91,depthWrite:!1,blending:["Api","Aura","Portal","Percikan","Petir","Galaksi","KembangApi","Meteor"].includes(k.type)?pr:ki}),ee=new Da(B,Y);ee.frustumCulled=!1,ee.userData={f:k,index:R},C.add(ee)}),be(performance.now()*0.001)}function be(T){for(let R of C.children){let{f:k,index:B}=R.userData,Y=E.children[B];if(!Y)continue;R.position.copy(Y.position),R.scale.setScalar(k.size);let ee=T*k.speed,ge=R.geometry.attributes.position;for(let Q=0;Q<k.count;Q++){let te=(Q*0.618034+ee*0.56)%1,fe=Q*2.39996+ee,Ue=0.35+0.65*(Q*0.731%1),pe=Math.cos(fe),tt=Math.sin(fe);switch(k.type){case"Tornado":ge.setXYZ(Q,Math.cos(fe+te*9)*te,3*te-1,Math.sin(fe+te*9)*te);break;case"Galaksi":{let ke=ee+Q%3*2.0944+4*Ue+0.16*pe;ge.setXYZ(Q,2*Ue*Math.cos(ke),0.15*tt,2*Ue*Math.sin(ke));break}case"Petir":{let ke=Q/k.count,Dt=Math.floor(ee*9);ge.setXYZ(Q,0.28*Math.sin(15*ke+Dt)+0.11*Math.sin(62*ke+Dt)+0.04*pe,3*ke-1,0.06*tt);break}case"Gelembung":ge.setXYZ(Q,0.8*Math.cos(Q*5)+0.18*pe,2.8*te-0.5,0.8*Math.sin(Q*5)+0.18*tt);break;case"KembangApi":{let ke=ee%1,Dt=2.2*ke*Ue,Et=Q*3.71;ge.setXYZ(Q,Dt*Math.cos(Q)*Math.sin(Et),1.5+Dt*Math.cos(Et)-ke*ke,Dt*Math.sin(Q)*Math.sin(Et));break}case"DNA":{let ke=Q/k.count,Dt=ke*12+ee*2+Q%2*Math.PI;ge.setXYZ(Q,0.63*Math.cos(Dt),ke*3-1.5,0.63*Math.sin(Dt));break}case"Ombak":{let ke=Math.ceil(Math.sqrt(k.count)),Dt=3*(Q%ke/ke-0.5),Et=3*(Math.floor(Q/ke)/ke-0.5);ge.setXYZ(Q,Dt,0.35*Math.sin(4*Dt+3*ee+Et),Et);break}case"Meteor":{let ke=Q/k.count,Dt=ee%1*4-2-1.5*ke;ge.setXYZ(Q,Dt+0.15*pe*ke,-Dt+0.15*tt*ke,0.23*ke*Math.sin(Q));break}case"Api":ge.setXYZ(Q,Ue*pe*(1-te)*0.6,te*2,Ue*tt*(1-te)*0.6);break;case"Portal":ge.setXYZ(Q,pe*(1+0.15*Ue),tt*(1+0.15*Ue),0.1*Math.sin(6*fe+ee));break;case"Salju":ge.setXYZ(Q,2*Math.cos(Q*9)+pe*0.17,3-4*te,2*Math.sin(Q*43));break;case"Hujan":ge.setXYZ(Q,Math.cos(Q)*2-te,3-4*(3*te%1),Math.sin(21*Q)*2);break;case"Percikan":ge.setXYZ(Q,Math.cos(Q)*te*Ue*2,te*(4*Ue-4*te),Math.sin(Q)*te*Ue*2);break;case"Aura":ge.setXYZ(Q,pe,2*te-1,tt);break;case"Bintang":ge.setXYZ(Q,pe*Math.sin(Q)*Ue*2,Math.cos(Q)*Ue*2,tt*Math.sin(Q)*Ue*2);break;default:ge.setXYZ(Q,pe*Ue*2,Math.sin(2*fe+Q)*0.9+0.5,Math.cos(Q+ee*0.6)*Ue*2)}}ge.needsUpdate=!0}}function j(T){if(!T)return;if(Ke=T.serial,m.fov=T.fov,m.updateProjectionMatrix(),ae!==T.grid)Nn();if(Oe!==T.dark)as();if(T.position)m.position.fromArray(T.position),N.target.fromArray(T.target);else{let R=new _n().setFromObject(E.children[T.index]||E);for(let ee of C.children){if(T.index!==void 0&&ee.userData.index!==T.index)continue;ee.geometry.computeBoundingBox(),R.expandByObject(ee)}let k=R.getBoundingSphere(new oi),B={depan:[0,0,1],belakang:[0,0,-1],kanan:[1,0,0],kiri:[-1,0,0],atas:[0,1,0.001],isometrik:[1,0.85,1],rendah:[1,0.08,1.3]}[T.angle],Y=Math.atan(Math.tan(T.fov*Math.PI/360)*Math.min(1,m.aspect));N.target.copy(k.center),m.position.copy(k.center).addScaledVector(new P(...B).normalize(),Math.max(0.5,k.radius)*T.padding/Math.sin(Y))}N.update(),Ft(),qe("Kamera MCP diterapkan")}function re(){Ft(),D.detach();for(let T of E.children)T.geometry.dispose(),T.material.dispose();E.clear(),a.forEach((T)=>{let R=Cd(T);Lt(R,T),E.add(R)}),Se(),Ae(),Ne(a.length?Math.min(Math.max(0,H),a.length-1):-1),Ge()}function _e(T){if(Ee=T,T==="select")D.detach();else if(D.setMode(T),H>=0&&E.children[H]&&!a[H]?.locked)D.attach(E.children[H]);Ys(),Mn()}function We(...T){if(T.length+a.length>500)return qe("Maksimal 500 objek di workspace");if(H=a.length,a.push(...T),u.open)u.close();$e()}function L(T=H){if(T<0||T>=a.length)return;a.splice(T,1),H=Math.min(T,a.length-1),$e()}function ie(T=H){if(T<0||T>=a.length)return;let R=JSON.parse(JSON.stringify(a[T]));R.name=(R.name+" Copy").slice(0,60),R.p[0]+=1.2,We(R)}function ce(T=!1){let R=new _n;if(T||H<0||!E.children[H])R.setFromObject(E);else R.setFromObject(E.children[H]);if(R.isEmpty())return G();let k=R.getCenter(new P),B=R.getSize(new P).length(),Y=Math.max(3,B*1.45);N.target.copy(k),m.position.copy(k).add(new P(Y*0.65,Y*0.5,Y*0.85)),N.update()}function xe(T){let R=N.target.clone(),k=Math.max(4,m.position.distanceTo(R));if(T==="front")m.position.set(R.x,R.y,R.z+k);else if(T==="right")m.position.set(R.x+k,R.y,R.z);else if(T==="top")m.position.set(R.x,R.y+k,R.z+0.01);else if(T==="focus")return ce(!1);else if(T==="all")return ce(!0);N.update()}function Le(){p.textContent=`Workspace (${a.length})`;let T=y.value.trim().toLowerCase();if(f.replaceChildren(),!a.length){f.innerHTML='<div style="padding:14px;color:var(--muted);font-size:12px;text-align:center">Workspace kosong. Klik <strong>+ Objek</strong> untuk menambah bentuk.</div>';return}a.forEach((R,k)=>{if(T&&!R.name.toLowerCase().includes(T)&&!R.kind.toLowerCase().includes(T))return;let B=document.createElement("div");B.className="ws-item"+(k===H?" active":""),B.innerHTML=`
        <span class="ws-dot" style="background:${Mt(R.color)}"></span>
        <span class="ws-name">${Mt(R.name)}</span>
        <span class="ws-kind">${Mt(R.kind)}</span>
        <button class="ws-act" data-act="vis" title="${R.visible===!1?"Tampilkan":"Sembunyikan"}">${ln(R.visible===!1?"eyeOff":"eye",13)}</button>
        <button class="ws-act" data-act="lock" title="${R.locked?"Buka kunci":"Kunci"}">${ln(R.locked?"lock":"unlock",13)}</button>
        <button class="ws-act del" data-act="del" title="Hapus">${ln("trash",13)}</button>
      `,B.onclick=(Y)=>{let ee=Y.target.closest("[data-act]");if(ee){if(Y.stopPropagation(),ee.dataset.act==="vis")R.visible=R.visible===!1,$e();else if(ee.dataset.act==="lock")R.locked=!R.locked,$e();else if(ee.dataset.act==="del")L(k);return}Ne(k)},f.append(B)})}y.oninput=Le;function Pe(){_.replaceChildren();let T=a[H];if(g.textContent=T?T.kind:"",!T){_.innerHTML='<div style="padding:14px 4px;color:var(--muted);font-size:12.5px">Pilih objek di Workspace atau klik langsung di viewport 3D untuk mengedit properti.</div>';return}let R=E.children[H];if(se==="object"){let k=document.createElement("div");k.style.display="flex",k.style.flexDirection="column",k.style.gap="7px",k.innerHTML=`
        <div class="prop-row"><label>Nama</label><input class="prop-input" id="pName" maxlength="60" value="${Mt(T.name)}"></div>
        <div class="prop-row"><label>Bentuk</label><button class="shape-trigger" id="pShapeBtn"><span>${Mt(T.kind)}</span><small>Ubah (${Ln.size})</small></button></div>
      `,_.append(k),k.querySelector("#pName").onchange=(fe)=>{T.name=fe.target.value.trim()||T.kind,$e()},k.querySelector("#pShapeBtn").onclick=()=>Ht((fe)=>{T.kind=fe,$e()},`Ubah bentuk "${T.name}"`),R.geometry.computeBoundingBox();let B=R.geometry.boundingBox,Y=B?[Math.max(0.001,B.max.x-B.min.x),Math.max(0.001,B.max.y-B.min.y),Math.max(0.001,B.max.z-B.min.z)]:[1,1,1],ee=(fe,Ue,pe,tt=0.1)=>{let ke=document.createElement("div");ke.className="prop-row",ke.innerHTML=`<label>${fe}</label><div class="vec3">
          <div class="vec-box x"><i></i><input type="number" step="${tt}" value="${+Ue[0].toFixed(3)}"></div>
          <div class="vec-box y"><i></i><input type="number" step="${tt}" value="${+Ue[1].toFixed(3)}"></div>
          <div class="vec-box z"><i></i><input type="number" step="${tt}" value="${+Ue[2].toFixed(3)}"></div>
        </div>`,ke.querySelectorAll("input").forEach((Et,ls)=>{Et.onchange=()=>{let Sn=parseFloat(Et.value);if(!Number.isFinite(Sn))return;pe(ls,Sn)}}),_.append(ke)},ge=document.createElement("div");ge.className="prop-sec",ge.textContent="Transform",_.append(ge),ee("Posisi",T.p,(fe,Ue)=>{T.p[fe]=Math.max(-1e4,Math.min(1e4,Ue)),$e()},0.1),ee("Rotasi °",T.r.map((fe)=>fe*180/Math.PI),(fe,Ue)=>{T.r[fe]=Ue*Math.PI/180,$e()},5),ee("Skala",T.s,(fe,Ue)=>{T.s[fe]=Math.max(0.01,Math.min(1000,Ue)),$e()},0.1),ee("Ukuran",[T.s[0]*Y[0],T.s[1]*Y[1],T.s[2]*Y[2]],(fe,Ue)=>{T.s[fe]=Math.max(0.01,Math.min(1000,Ue/Y[fe])),$e()},0.1);let Q=document.createElement("div");Q.className="prop-sec",Q.textContent="Permukaan & Aksi",_.append(Q);let te=document.createElement("div");te.className="btn-pair",te.innerHTML=`
        <button class="prop-btn ${!T.flat?"active":""}" id="pSmooth">Shade Smooth</button>
        <button class="prop-btn ${T.flat?"active":""}" id="pFlat">Shade Flat</button>
        <button class="prop-btn ${T.wire?"active":""}" id="pWire">Wireframe</button>
        <button class="prop-btn" id="pReset">Reset Transform</button>
        <button class="prop-btn" id="pDup">Duplikat</button>
        <button class="prop-btn danger" id="pDel">Hapus Objek</button>
      `,_.append(te),te.querySelector("#pSmooth").onclick=()=>{T.flat=!1,$e()},te.querySelector("#pFlat").onclick=()=>{T.flat=!0,$e()},te.querySelector("#pWire").onclick=()=>{T.wire=!T.wire,$e()},te.querySelector("#pReset").onclick=()=>{T.p=[0,1,0],T.r=[0,0,0],T.s=[1,1,1],$e()},te.querySelector("#pDup").onclick=()=>ie(H),te.querySelector("#pDel").onclick=()=>L(H)}else if(se==="material"){let k=document.createElement("div");k.style.display="flex",k.style.flexDirection="column",k.style.gap="8px";let B=["Semua",...new Set(Xs.map((fe)=>fe.group))];k.innerHTML=`
        <div class="prop-sec">Tekstur permukaan</div>
        <div class="finish-grid"></div>
        <div class="prop-sec">Warna (${Xs.length.toLocaleString("id-ID")} palet + bebas)</div>
        <div class="color-head">
          <input type="color" id="mColor" value="${Mt(T.color)}">
          <input type="text" id="mHex" value="${Mt(T.color)}" maxlength="7">
        </div>
        <div style="display:flex;gap:4px">
          <input class="prop-input" id="cSearch" placeholder="Cari warna (merah, emas, neon…)" value="${Mt(Ze)}">
          <select class="prop-select" id="cGroup" style="width:105px">${B.map((fe)=>`<option ${fe===Xe?"selected":""}>${Mt(fe)}</option>`).join("")}</select>
        </div>
        <div class="swatch-grid" id="swGrid"></div>
        <div class="prop-sec">Material PBR</div>
        <div class="prop-row"><label>Logam</label><div class="range-row"><input type="range" id="mMetal" min="0" max="1" step="0.01" value="${T.metal??0.08}"><span>${Math.round((T.metal??0.08)*100)}%</span></div></div>
        <div class="prop-row"><label>Kasar</label><div class="range-row"><input type="range" id="mRough" min="0" max="1" step="0.01" value="${T.rough??0.55}"><span>${Math.round((T.rough??0.55)*100)}%</span></div></div>
        <div class="prop-row"><label>Opasitas</label><div class="range-row"><input type="range" id="mOpac" min="0.05" max="1" step="0.01" value="${T.opacity??1}"><span>${Math.round((T.opacity??1)*100)}%</span></div></div>
        <div class="prop-row"><label>Emissive</label><div class="color-head"><input type="color" id="mEm" value="${Mt(T.emissive||"#000000")}"><input type="range" id="mEmInt" min="0" max="3" step="0.05" value="${T.emissiveIntensity??0}" style="flex:1;accent-color:var(--accent)"></div></div>
      `,_.append(k);for(let fe of Ac){let Ue=document.createElement("button"),pe=document.createElement("canvas");pe.width=96,pe.height=56;let tt=pe.getContext("2d"),ke=Ec(fe);if(tt.fillStyle=T.color,tt.fillRect(0,0,96,56),ke)tt.globalCompositeOperation="multiply",tt.drawImage(ke.image,0,0,96,96);Ue.append(pe,fe),Ue.setAttribute("aria-pressed",fe===(T.texture||"Polos")),Ue.onclick=()=>{if(T.texture!==fe)T.texture=fe,$e()},k.querySelector(".finish-grid").append(Ue)}let Y=k.querySelector("#mColor"),ee=k.querySelector("#mHex");Y.oninput=()=>{ee.value=Y.value,R.material.color.set(Y.value)},Y.onchange=()=>{T.color=Y.value,$e()},ee.onchange=()=>{if(/^#[0-9a-f]{6}$/i.test(ee.value.trim()))T.color=ee.value.trim().toLowerCase(),$e()};let ge=k.querySelector("#swGrid"),Q=()=>{let fe=Ze.toLowerCase(),Ue=Xs.filter((pe)=>(Xe==="Semua"||pe.group===Xe)&&(!fe||pe.name.toLowerCase().includes(fe)||pe.hex.includes(fe)));ge.replaceChildren(),Ue.forEach((pe)=>{let tt=document.createElement("button");tt.className="swatch"+(pe.hex===T.color.toLowerCase()?" active":""),tt.style.background=pe.hex,tt.title=`${pe.name} (${pe.hex})`,tt.onclick=()=>{T.color=pe.hex,$e()},ge.append(tt)})};Q(),k.querySelector("#cSearch").oninput=(fe)=>{Ze=fe.target.value,Q()},k.querySelector("#cGroup").onchange=(fe)=>{Xe=fe.target.value,Q()};let te=(fe,Ue)=>{let pe=k.querySelector(fe),tt=pe.nextElementSibling;pe.oninput=()=>{let ke=+pe.value;if(tt)tt.textContent=Math.round(ke*100)+"%";if(Ue==="metal")R.material.metalness=ke;else if(Ue==="rough")R.material.roughness=ke;else if(Ue==="opacity")R.material.opacity=ke,R.material.transparent=ke<1;else if(Ue==="emissiveIntensity")R.material.emissiveIntensity=ke},pe.onchange=()=>{T[Ue]=+pe.value,$e()}};te("#mMetal","metal"),te("#mRough","rough"),te("#mOpac","opacity"),te("#mEmInt","emissiveIntensity"),k.querySelector("#mEm").onchange=(fe)=>{T.emissive=fe.target.value,$e()}}else if(se==="anim"){if(!T.anim)T.anim={type:"none",speed:1,amp:0.5,axis:"y",easing:"sine",keys:[]};let k=T.anim,B=document.createElement("div");B.style.display="flex",B.style.flexDirection="column",B.style.gap="9px",B.innerHTML=`
        <div class="prop-row"><label>Mode</label>
          <select class="prop-select" id="aType">
            <option value="none" ${k.type==="none"?"selected":""}>Tidak ada</option>
            <option value="spin" ${k.type==="spin"?"selected":""}>Putar (Spin)</option>
            <option value="float" ${k.type==="float"?"selected":""}>Melayang (Float)</option>
            <option value="bounce" ${k.type==="bounce"?"selected":""}>Memantul (Bounce)</option>
            <option value="pulse" ${k.type==="pulse"?"selected":""}>Denyut (Pulse)</option>
            <option value="sway" ${k.type==="sway"?"selected":""}>Ayun (Sway)</option>
            <option value="orbit" ${k.type==="orbit"?"selected":""}>Orbit</option>
            <option value="keyframes" ${k.type==="keyframes"?"selected":""}>Timeline Keyframes (${k.keys?.length||0})</option>
          </select>
        </div>
        <div class="prop-row"><label>Sumbu</label>
          <select class="prop-select" id="aAxis">
            <option value="x" ${k.axis==="x"?"selected":""}>X</option>
            <option value="y" ${k.axis==="y"?"selected":""}>Y</option>
            <option value="z" ${k.axis==="z"?"selected":""}>Z</option>
          </select>
        </div>
        <div class="prop-row"><label>Easing</label>
          <select class="prop-select" id="aEase">
            <option value="sine" ${k.easing==="sine"?"selected":""}>Sine</option>
            <option value="linear" ${k.easing==="linear"?"selected":""}>Linear</option>
            <option value="easeInOut" ${k.easing==="easeInOut"?"selected":""}>Ease In-Out</option>
            <option value="bounce" ${k.easing==="bounce"?"selected":""}>Bounce</option>
          </select>
        </div>
        <div class="prop-row"><label>Cepat</label><div class="range-row"><input type="range" id="aSpeed" min="0.1" max="8" step="0.1" value="${k.speed??1}"><span>${(k.speed??1).toFixed(1)}x</span></div></div>
        <div class="prop-row"><label>Jarak</label><div class="range-row"><input type="range" id="aAmp" min="0.05" max="4" step="0.05" value="${k.amp??0.5}"><span>${(k.amp??0.5).toFixed(2)}</span></div></div>
        <div class="btn-pair">
          <button class="prop-btn active" id="aPlayBtn">${oe?"Jeda Animasi":"Putar Animasi"}</button>
          <button class="prop-btn" id="aAddKey">+ Keyframe (${ue.toFixed(2)}s)</button>
          <button class="prop-btn" id="aOpenTl">Buka Timeline</button>
          <button class="prop-btn danger" id="aClear">Hapus Animasi</button>
        </div>
      `,_.append(B),B.querySelector("#aType").onchange=(Y)=>{k.type=Y.target.value,$e()},B.querySelector("#aAxis").onchange=(Y)=>{k.axis=Y.target.value,$e()},B.querySelector("#aEase").onchange=(Y)=>{k.easing=Y.target.value,$e()},B.querySelector("#aSpeed").onchange=(Y)=>{k.speed=+Y.target.value,$e()},B.querySelector("#aAmp").onchange=(Y)=>{k.amp=+Y.target.value,$e()},B.querySelector("#aPlayBtn").onclick=()=>ct(),B.querySelector("#aAddKey").onclick=()=>Me(H,ue),B.querySelector("#aOpenTl").onclick=()=>qs("animate"),B.querySelector("#aClear").onclick=()=>{T.anim={type:"none",speed:1,amp:0.5,axis:"y",easing:"sine",keys:[]},$e()}}}c("#propTabs").querySelectorAll("[data-ptab]").forEach((T)=>{T.onclick=()=>{se=T.dataset.ptab,c("#propTabs").querySelectorAll("[data-ptab]").forEach((R)=>R.classList.toggle("active",R===T)),Pe()}});function Ne(T){if(H=T,J==="vfx")Mn();if(T>=0&&E.children[T]&&Ee!=="select"&&!a[T]?.locked)D.attach(E.children[T]);else D.detach();Le(),Pe(),Ge()}function Me(T,R){if(T<0||!a[T])return;let k=a[T];if(!k.anim)k.anim={type:"keyframes",speed:1,amp:0.5,axis:"y",easing:"sine",keys:[]};k.anim.type="keyframes";let B=Math.round(R*20)/20;k.anim.keys=(k.anim.keys||[]).filter((Y)=>Math.abs(Y.t-B)>0.02),k.anim.keys.push({t:B,p:[...k.p],r:[...k.r],s:[...k.s]}),k.anim.keys.sort((Y,ee)=>Y.t-ee.t),$e()}function lt(T,R){if(T<0||!a[T]?.anim?.keys)return;a[T].anim.keys=a[T].anim.keys.filter((k)=>Math.abs(k.t-R)>0.06),$e()}function Ge(){if(M.textContent=`${ue.toFixed(2)} / ${Te.toFixed(2)} s`,c("#tlPlay").innerHTML=`${ln(oe?"pause":"play",13)} ${oe?"Jeda":"Putar"}`,c("#tlPlay").classList.toggle("active",oe),S.hidden)return;x.replaceChildren();let T=Math.min(100,Math.max(0,ue/Te*100));a.forEach((R,k)=>{let B=document.createElement("div");B.className="tl-row"+(k===H?" active":""),B.innerHTML=`<div class="tl-label">${Mt(R.name)}</div><div class="tl-lane"></div>`;let Y=B.querySelector(".tl-lane");(R.anim?.keys||[]).forEach((ge)=>{let Q=Math.min(100,Math.max(0,ge.t/Te*100)),te=document.createElement("div");te.className="tl-key",te.style.left=Q+"%",te.title=`Keyframe ${ge.t.toFixed(2)}s`,Y.append(te)});let ee=document.createElement("div");ee.className="tl-playhead",ee.style.left=T+"%",Y.append(ee),Y.onclick=(ge)=>{let Q=Y.getBoundingClientRect();ue=Math.max(0,Math.min(Te,(ge.clientX-Q.left)/Q.width*Te)),Ne(k),Ce(ue)},B.querySelector(".tl-label").onclick=()=>Ne(k),x.append(B)})}function Ce(T){a.forEach((R,k)=>{let B=E.children[k];if(!B)return;let Y=R.anim;if(!Y||Y.type==="none"){if(!at||k!==H)B.position.fromArray(R.p),B.rotation.fromArray(R.r),B.scale.fromArray(R.s);return}let ee=Y.speed??1,ge=Y.amp??0.5,Q=Y.axis==="x"?0:Y.axis==="z"?2:1;if(Y.type==="keyframes"&&Y.keys?.length){let te=Y.keys;if(te.length===1||T<=te[0].t)B.position.fromArray(te[0].p||R.p),B.rotation.fromArray(te[0].r||R.r),B.scale.fromArray(te[0].s||R.s);else if(T>=te[te.length-1].t){let fe=te[te.length-1];B.position.fromArray(fe.p||R.p),B.rotation.fromArray(fe.r||R.r),B.scale.fromArray(fe.s||R.s)}else for(let fe=0;fe<te.length-1;fe++)if(T>=te[fe].t&&T<=te[fe+1].t){let Ue=fy((T-te[fe].t)/Math.max(0.0001,te[fe+1].t-te[fe].t),Y.easing||"sine");B.position.fromArray(zc(te[fe].p||R.p,te[fe+1].p||R.p,Ue)),B.rotation.fromArray(zc(te[fe].r||R.r,te[fe+1].r||R.r,Ue)),B.scale.fromArray(zc(te[fe].s||R.s,te[fe+1].s||R.s,Ue));break}}else if(Y.type==="spin"){let te=[...R.r];te[Q]+=T*ee*2.2,B.position.fromArray(R.p),B.rotation.fromArray(te),B.scale.fromArray(R.s)}else if(Y.type==="float"){let te=[...R.p];te[1]+=Math.sin(T*ee*3)*ge,B.position.fromArray(te),B.rotation.fromArray(R.r),B.scale.fromArray(R.s)}else if(Y.type==="bounce"){let te=[...R.p];te[1]+=Math.abs(Math.sin(T*ee*3.5))*ge*1.4,B.position.fromArray(te),B.rotation.fromArray(R.r),B.scale.fromArray(R.s)}else if(Y.type==="pulse"){let te=1+Math.sin(T*ee*4)*ge*0.35;B.position.fromArray(R.p),B.rotation.fromArray(R.r),B.scale.set(R.s[0]*te,R.s[1]*te,R.s[2]*te)}else if(Y.type==="sway"){let te=[...R.r];te[Q]+=Math.sin(T*ee*3)*ge,B.position.fromArray(R.p),B.rotation.fromArray(te),B.scale.fromArray(R.s)}else if(Y.type==="orbit"){let te=T*ee*1.8;B.position.set(R.p[0]+Math.cos(te)*ge*2,R.p[1],R.p[2]+Math.sin(te)*ge*2),B.rotation.fromArray(R.r),B.scale.fromArray(R.s)}})}function ct(){if(oe=!oe,Be=performance.now(),!oe)Ce(ue);if(Ge(),se==="anim")Pe()}c("#tlPlay").onclick=ct,c("#tlReset").onclick=()=>{ue=0,Ce(0),Ge()},c("#tlLoop").onclick=(T)=>{ye=!ye,T.currentTarget.classList.toggle("active",ye)},c("#tlAddKey").onclick=()=>Me(H,ue),c("#tlDelKey").onclick=()=>lt(H,ue),c("#tlDur").onchange=(T)=>{Te=Math.max(0.5,Math.min(30,+T.target.value||2)),Ge()};function Ct(T,R){return u.innerHTML=`
      <div class="modal-hd">
        <h3>${Mt(T)}</h3>
        <button class="rf-mini-btn" id="mClose">Tutup</button>
      </div>
      <div class="modal-body" id="mBody">${R}</div>
    `,u.querySelector("#mClose").onclick=()=>u.close(),u.showModal(),u.querySelector("#mBody")}function Ht(T,R=`Tambah Objek (${Ln.size.toLocaleString("id-ID")} Bentuk)`){let k=["Semua",...new Set([...Ln.values()].map((te)=>te.group))],B="Semua",Y=Ct(R,`
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <input class="prop-input" id="sSearch" placeholder="Cari di ${Ln.size} bentuk (balok, tangga, bintang, roda gigi, kristal, simpul…)" style="flex:1;height:38px">
        ${T?"":'<button class="mcp-btn primary" id="sAvatar">+ Karakter Dummy</button>'}
      </div>
      <div class="cat-pills" id="sCats">${k.map((te)=>`<button class="cat-pill ${te==="Semua"?"active":""}" data-g="${Mt(te)}">${Mt(te)}</button>`).join("")}</div>
      <div class="lib-grid" id="sGrid"></div>
    `),ee=Y.querySelector("#sSearch"),ge=Y.querySelector("#sGrid");if(!T)Y.querySelector("#sAvatar").onclick=()=>We(...Rc());let Q=()=>{let te=ee.value.trim().toLowerCase();ge.replaceChildren();let fe=0;for(let[Ue,pe]of Ln){if(B!=="Semua"&&pe.group!==B)continue;if(te&&!Ue.toLowerCase().includes(te)&&!pe.group.toLowerCase().includes(te))continue;let tt=document.createElement("button");tt.className="lib-card",tt.innerHTML=`<strong>${Mt(Ue)}</strong><small>${Mt(pe.group)}</small>`,tt.onclick=()=>{if(T)T(Ue),u.close();else We(Ws(Ue,"#e53955",[0,1,0]))},ge.append(tt),fe++}if(!fe)ge.innerHTML='<div style="color:var(--muted);padding:16px">Tidak ada bentuk yang cocok.</div>'};Y.querySelectorAll("[data-g]").forEach((te)=>{te.onclick=()=>{B=te.dataset.g,Y.querySelectorAll("[data-g]").forEach((fe)=>fe.classList.toggle("active",fe===te)),Q()}}),ee.oninput=Q,Q(),ee.focus()}function ss(){Ct("Ekspor Proyek 3D",`
      <p style="margin:0;color:var(--muted)">Pilih format ekspor. Gunakan <strong>.glb</strong> untuk Roblox Studio &amp; web 3D, atau <strong>.blend</strong> untuk membuka langsung di Blender 4.3.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px">
        <button class="lib-card" data-ext="glb"><strong>.GLB (Disarankan)</strong><small>Roblox Studio, Blender, Unity</small></button>
        <button class="lib-card" data-ext="blend"><strong>.BLEND (Blender Asli)</strong><small>Dirender oleh Blender 4.3.2</small></button>
        <button class="lib-card" data-ext="obj"><strong>.OBJ (Geometri)</strong><small>Format mesh universal</small></button>
        <button class="lib-card" data-ext="json"><strong>.JSON (Cadangan)</strong><small>Simpan data proyek mentah</small></button>
      </div>
    `).querySelectorAll("[data-ext]").forEach((R)=>{R.onclick=async()=>{let k=R.dataset.ext;try{let B;if(k==="blend"){if(await ut,Ye)throw Error("Simpan proyek terlebih dahulu");qe("Blender sedang menyiapkan file .blend…"),B=await s("blend",{})}else if(k==="glb")B=await new is().parseAsync(E,{binary:!0});else if(k==="obj")B=new Bc().parse(E);else B=JSON.stringify(a,null,2);let Y=document.createElement("a");Y.href=URL.createObjectURL(new Blob([B])),Y.download="Ruhendar."+k,Y.click(),setTimeout(()=>URL.revokeObjectURL(Y.href),30000),u.close(),qe(`File Ruhendar.${k} siap diunduh`)}catch(B){qe(B.message),u.close()}}})}async function rs(){let T=Ct("MCP AI Hub • Koneksi, Token & Aktivitas Live",'<div style="padding:20px;color:var(--muted)">Memuat data MCP…</div>'),R=!1;async function k(){let B=await fetch("/mcp/status");if(!B.ok){T.innerHTML='<div style="color:var(--red)">Gagal memuat status MCP.</div>';return}let Y=await B.json();mt=Y;let ee=Y.token||"";T.innerHTML=`
        <button class="mcp-btn pairLaunch" data-chatgpt>ChatGPT MCP · Hubungkan dengan ID</button>
        <div class="shot-strip"><img id="shotNow" alt="Kanvas 3D"><div><strong>${Mt(n.name)}</strong><p>Pratinjau kanvas untuk ruhendar_screenshot</p><button class="mcp-btn" id="takeShot">Perbarui screenshot</button></div></div>
        <div class="mcp-grid">
          <div class="mcp-card">
            <h4>
              <span>Token MCP Permanen</span>
              <span class="mcp-badge">${Y.toolCount.toLocaleString("id-ID")} Tools</span>
            </h4>
            <p style="margin:0;font-size:12px;color:var(--muted)">Token <strong>tidak akan pernah berubah otomatis</strong> saat halaman dibuka ulang. Hanya berubah jika kamu klik tombol <strong>New Token</strong>.</p>
            <div class="mcp-token-row">
              <input id="mcpTkOut" readonly type="${R?"text":"password"}" value="${Mt(ee||"Token dicabut")}">
              <button class="mcp-btn" id="mcpToggleTk">${R?"Sembunyi":"Lihat"}</button>
              <button class="mcp-btn" id="mcpCopyTk">Salin</button>
            </div>
            <div class="mcp-token-row">
              <input id="mcpEpOut" readonly value="${Mt(Y.endpoint)}">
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
              <input id="mcpVerifyIn" type="password" placeholder="Tempel token MCP di sini…" value="${Mt(ee)}">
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
            <span class="mcp-badge ${Y.onlineCount?"":"idle"}">${Y.onlineCount} online • ${Y.clients.length} total</span>
          </h4>
          <div class="client-list">
            ${Y.clients.length?Y.clients.map((Q)=>`
              <div class="client-row">
                <div class="client-meta">
                  <strong>${Mt(Q.name)} <span class="mcp-badge ${Q.online?"":"idle"}">${Q.online?"Online":"Idle"}</span></strong>
                  <small>${Q.req_count} request • Terakhir ${df(Q.last_seen)} • IP ${Mt(Q.ip||"-")}</small>
                </div>
                <button class="mcp-btn danger" data-disc="${Mt(Q.id)}">Putuskan</button>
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
            ${Y.logs.length?Y.logs.map((Q)=>`
              <div class="log-item">
                <div class="log-top">
                  <div><strong>${Mt(Q.client_name)}</strong> <code>${Mt(Q.tool||Q.method)}</code></div>
                  <div style="display:flex;gap:6px;align-items:center">
                    <span class="mcp-badge ${Q.status==="OK"?"":"err"}">${Mt(Q.status)} • ${Q.ms} ms</span>
                    <small style="color:var(--dim);font-family:var(--mono)">${df(Q.created_at)}</small>
                  </div>
                </div>
                <div class="log-io">
                  <div><small>KIRIM (REQUEST)</small><pre>${Mt(ff(Q.req_json))}</pre></div>
                  <div><small>RESPON (RESPONSE)</small><pre>${Mt(ff(Q.res_json))}</pre></div>
                </div>
              </div>
            `).join(""):'<div style="color:var(--muted);font-size:12.5px;padding:8px">Belum ada aktivitas kirim/respon MCP.</div>'}
          </div>
        </div>
      `,T.querySelector("#mcpToggleTk").onclick=()=>{R=!R,k()};let ge=async()=>{let Q=await s("mcp/preview"),te=T.querySelector("#shotNow");if(!te)return;if(te.hidden=!Q?.preview,!te.hidden)te.src="data:image/jpeg;base64,"+Q.preview};T.querySelector("#takeShot").onclick=async()=>{if(await je(!0))await ge()},ge(),T.querySelector("#mcpCopyTk").onclick=async()=>{if(await uf(ee))qe("Token MCP disalin")},T.querySelector("#mcpCopyEp").onclick=async()=>{if(await uf(Y.endpoint))qe("URL /mcp disalin")},T.querySelector("#mcpNewTk").onclick=async()=>{if(!confirm("Buat token MCP baru? Token lama akan langsung berhenti bekerja."))return;await s("key",{action:"new"}),R=!0,await k(),F()},T.querySelector("#mcpRevokeTk").onclick=async()=>{if(!confirm("Cabut token MCP sekarang?"))return;await s("key",{action:"revoke"}),await k(),F()},T.querySelector("#mcpVerifyBtn").onclick=async()=>{let Q=T.querySelector("#mcpVerifyMsg"),te=T.querySelector("#mcpVerifyIn").value;Q.style.color="var(--muted)",Q.textContent="Memverifikasi…";let fe=await fetch("/mcp/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({token:te})}),Ue=await fe.json();if(!fe.ok)Q.style.color="var(--red)",Q.textContent=Ue.error||"Token tidak valid";else Q.style.color="var(--green)",Q.textContent=`Terkonfirmasi! Akun ${Ue.email} • ${Ue.toolCount} MCP tools aktif.`},T.querySelector("#mcpTestGpt").onclick=async()=>{await s("mcp/test",{client:"ChatGPT"}),await k(),F()},T.querySelector("#mcpReload").onclick=k,T.querySelector("#mcpClearLogs").onclick=async()=>{await s("mcp/clear-logs",{}),await k()},T.querySelectorAll("[data-disc]").forEach((Q)=>{Q.onclick=async()=>{await s("mcp/disconnect",{client_id:Q.dataset.disc}),await k(),F()}})}await k()}let Br=[["home","Home"],["model","Model"],["vfx","VFX"],["animate","Animate"],["view","View"],["mcp","MCP AI"]];function qs(T){if(J=T,S.hidden=T!=="animate",T==="mcp")rs();Dn(),Mn(),Ge()}function Dn(){let T=c("#topTabs");T.replaceChildren(),Br.forEach(([R,k])=>{let B=document.createElement("button");B.className="rf-tab"+(J===R?" active":""),B.textContent=k,B.onclick=()=>qs(R),T.append(B)})}function Mn(){let T=c("#ribbon");T.replaceChildren();let R=(B,Y,ee,ge={})=>{let Q=document.createElement("button");Q.className="rf-rib-btn"+(ge.active?" active":"")+(ge.danger?" danger":""),Q.innerHTML=`${ln(B,18,ge.color||"currentColor")}<span>${Y}</span>`,Q.onclick=ee,T.append(Q)},k=()=>{let B=document.createElement("div");B.className="rf-sep",T.append(B)};if(J==="home"||J==="mcp")R("select","Select",()=>_e("select"),{active:Ee==="select"}),R("move","Move",()=>_e("translate"),{active:Ee==="translate",color:"#38bdf8"}),R("rotate","Rotate",()=>_e("rotate"),{active:Ee==="rotate",color:"#38bdf8"}),R("scale","Scale",()=>_e("scale"),{active:Ee==="scale",color:"#38bdf8"}),k(),R("plus","+ Objek",()=>Ht(),{color:"#34d399"}),R("user","Dummy",()=>We(...Rc()),{color:"#34d399"}),R("copy","Duplikat",()=>ie()),R("trash","Hapus",()=>L(),{danger:!0,color:"#f87171"}),k(),R("snap","Snap",Zs,{active:Re}),R("grid","Grid",Nn,{active:ae}),k(),R("plug","MCP Hub",rs,{color:"#34d399"}),R("dl","Export",ss,{color:"#f5b942"});else if(J==="model"){R("cube","Ubah Bentuk",()=>H>=0&&Ht((Y)=>{a[H].kind=Y,$e()},"Ubah Bentuk Objek"),{color:"#a78bfa"});let B=(Y)=>{let ee=a[H];if(!ee||ee.locked)return qe("Pilih objek yang tidak terkunci.");Y(ee),$e()};R("spark","Warna & tekstur",()=>{if(l.classList.contains("dock-hidden"))os();c('[data-ptab="material"]').click(),c(".rf-right").scrollTop=9999}),R("rotate","Putar 90°",()=>B((Y)=>Y.r[1]+=Math.PI/2)),R("move","Ke lantai",()=>B((Y)=>{let ee=new _n().setFromObject(E.children[H]);if(!ee.isEmpty())Y.p[1]-=ee.min.y})),R("scale","Skala awal",()=>B((Y)=>Y.s=[1,1,1])),R("copy","Deret 3",()=>{let Y=a[H];if(!Y)return qe("Pilih objek dahulu");let ee=new _n().setFromObject(E.children[H]).getSize(new P).x+0.2;We(...[1,2].map((ge)=>{let Q=structuredClone(Y);return Q.p[0]+=ge*ee,Q}))}),R("spark","Smooth",()=>{if(a[H])a[H].flat=!1,$e()}),R("grid","Flat",()=>{if(a[H])a[H].flat=!0,$e()}),R("copy","Duplikat",()=>ie()),R("trash","Hapus",()=>L(),{danger:!0,color:"#f87171"}),k(),R("plus","Balok 2x2",()=>We(Ws("Balok 2x2x2","#38bdf8",[0,1,0])),{color:"#34d399"}),R("plus","Bintang",()=>We(Ws("Bintang 5","#f5b942",[0,1,0])),{color:"#34d399"}),R("plus","Roda Gigi",()=>We(Ws("Roda Gigi 12","#a78bfa",[0,1,0])),{color:"#34d399"})}else if(J==="vfx"){R("spark","Atur VFX",()=>{let B=a[H];if(!B||B.locked)return qe("Pilih objek yang tidak terkunci");let Y=B.fx||co("Api"),ge=Ct("Atur VFX · "+B.name,`<form id="fxForm">
          <label>Efek<select name="type" class="prop-input">${Object.keys(js).map((te)=>`<option ${Y.type===te?"selected":""}>${te}</option>`).join("")}</select></label>
          <label>Warna<input type="color" name="color" value="${Y.color}"></label>
          ${[["speed","Kecepatan",0.1,5,0.1],["size","Ukuran",0.1,8,0.1],["count","Partikel",8,300,1]].map(([te,fe,Ue,pe,tt])=>`<label>${fe}<input name="${te}" type="range" min="${Ue}" max="${pe}" step="${tt}" value="${Y[te]}"><output>${Y[te]}</output></label>`).join("")}
          <button class="mcp-btn primary">Terapkan efek</button></form>`).querySelector("form"),Q=ge.elements;Q.type.onchange=()=>Q.color.value=js[Q.type.value],ge.oninput=(te)=>{if(te.target.type==="range")te.target.nextElementSibling.value=te.target.value},ge.onsubmit=(te)=>{if(te.preventDefault(),u.close(),!a.includes(B)||B.locked)return qe("Pilih ulang objek");B.fx={type:Q.type.value,color:Q.color.value,speed:+Q.speed.value,size:+Q.size.value,count:+Q.count.value},$e()}},{color:"#ffd263"}),R("trash","Hapus VFX",()=>{if(a[H]&&!a[H].locked)delete a[H].fx,$e()},{danger:!0}),k();for(let[B,Y]of Object.entries(js))R("spark",B,()=>{let ee=a[H];if(!ee||ee.locked)return qe("Pilih objek yang tidak terkunci");ee.fx=co(B),$e()},{color:Y,active:a[H]?.fx?.type===B})}else if(J==="animate"){R(oe?"pause":"play",oe?"Jeda":"Putar",ct,{active:oe,color:"#34d399"}),R("key","+ Keyframe",()=>Me(H,ue),{color:"#f5b942"}),R("trash","Hapus Key",()=>lt(H,ue),{danger:!0,color:"#f87171"}),k();let B=(Y)=>{if(!a[H])return;a[H].anim={...a[H].anim||{keys:[],easing:"sine"},type:Y,speed:1.2,amp:0.5,axis:"y"},oe=!0,$e()};R("rotate","Putar Y",()=>B("spin"),{color:"#38bdf8"}),R("spark","Melayang",()=>B("float"),{color:"#a78bfa"}),R("move","Mantul",()=>B("bounce"),{color:"#34d399"}),R("scale","Denyut",()=>B("pulse"),{color:"#f5b942"})}else if(J==="view")R("cam","Depan",()=>xe("front")),R("cam","Kanan",()=>xe("right")),R("cam","Atas",()=>xe("top")),R("cam","Fokus",()=>xe("focus")),R("cam","Semua",()=>xe("all")),k(),R("grid","Grid",Nn,{active:ae}),R("sun",Oe?"Langit Terang":"Studio Gelap",as),R("panel","Panel",os)}function Ys(){let T=c("#leftBar");T.replaceChildren(),[["select","Pilih",()=>_e("select"),Ee==="select"],["move","Geser",()=>_e("translate"),Ee==="translate"],["rotate","Putar",()=>_e("rotate"),Ee==="rotate"],["scale","Skala",()=>_e("scale"),Ee==="scale"],["plus","Tambah",()=>Ht(),!1],["copy","Copy",()=>ie(),!1],["trash","Hapus",()=>L(),!1,!0],["cam","Fokus",()=>ce(!1),!1]].forEach(([k,B,Y,ee,ge])=>{let Q=document.createElement("button");Q.className="rf-tool"+(ee?" active":"")+(ge?" danger":""),Q.innerHTML=`${ln(k,17)}<span>${B}</span>`,Q.onclick=Y,T.append(Q)})}function Zs(){Re=!Re,D.setTranslationSnap(Re?0.25:null),D.setRotationSnap(Re?Math.PI/12:null),D.setScaleSnap(Re?0.25:null),c("#vpSnap").classList.toggle("active",Re),Mn()}function Nn(){ae=!ae,z.visible=ae,W.visible=ae,U.visible=ae,c("#vpGrid").classList.toggle("active",ae),Mn()}function as(){Oe=!Oe,h.classList.toggle("dark-sky",Oe),Mn()}function os(){l.classList.toggle("dock-hidden")}c("#btnUndo").onclick=()=>it(ze,Ve),c("#btnRedo").onclick=()=>it(Ve,ze),c("#btnMcpPill").onclick=rs,c("#vpOnlinePill").onclick=rs,c("#btnSky").onclick=as,c("#btnDock").onclick=os,c("#btnExport").onclick=ss,c("#btnLogout").onclick=async()=>{if(await ut,!Ye)r();else qe("Unduh proyek sebelum keluar.")},c("#wsAdd").onclick=()=>Ht(),c("#wsDel").onclick=()=>L(),c("#vpSnap").onclick=Zs,c("#vpGrid").onclick=Nn,h.querySelectorAll("[data-shade]").forEach((T)=>{T.onclick=()=>{me=T.dataset.shade,h.querySelectorAll("[data-shade]").forEach((R)=>R.classList.toggle("active",R===T)),E.children.forEach((R,k)=>Lt(R,a[k]))}}),h.querySelectorAll("[data-cam]").forEach((T)=>{T.onclick=()=>xe(T.dataset.cam)}),D.addEventListener("dragging-changed",(T)=>{if(at=T.value,N.enabled=!at,!at&&D.object&&H>=0){let R=D.object;if(Object.assign(a[H],{p:R.position.toArray(),r:R.rotation.toArray().slice(0,3),s:R.scale.toArray()}),ze.push(Ie),ze.length>50)ze.shift();Ve=[],ot(),Pe()}});let Un=null;I.addEventListener("pointerdown",(T)=>{Un=D.axis?null:[T.clientX,T.clientY]}),I.addEventListener("pointerup",(T)=>{if(!Un||Math.hypot(T.clientX-Un[0],T.clientY-Un[1])>5)return;let R=I.getBoundingClientRect(),k=new zs;k.setFromCamera({x:(T.clientX-R.x)*2/R.width-1,y:1-(T.clientY-R.y)*2/R.height},m);let B=k.intersectObjects(E.children)[0];if(B)Ne(E.children.indexOf(B.object))}),window.addEventListener("keydown",(T)=>{if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)||u.open)return;let R=T.key.toLowerCase();if((T.ctrlKey||T.metaKey)&&R==="s"){T.preventDefault(),c("#saveProject").click();return}if((T.ctrlKey||T.metaKey)&&R==="z")T.preventDefault(),it(ze,Ve);else if((T.ctrlKey||T.metaKey)&&R==="y")T.preventDefault(),it(Ve,ze);else if((T.ctrlKey||T.metaKey)&&R==="d")T.preventDefault(),ie();else if(T.shiftKey&&R==="a")T.preventDefault(),Ht();else if(R==="g")_e("translate");else if(R==="r")_e("rotate");else if(R==="s")_e("scale");else if(R==="f")ce(!1);else if(R==="delete"||R==="backspace")L();else if(R===" ")T.preventDefault(),ct()});let $n=c("#stick"),$s=$n.firstElementChild,dn=new Set;c("#flight").hidden=localStorage.showStick==="false";let kr=Math.min(12,Math.max(1,Number(localStorage.flightSpeed)||5)),Ri=new P,Ks=new P,Js=new P,w=new P,O=null,K=0,X=0,q=0;function we(T){if(O!==T.pointerId)return;let R=$n.getBoundingClientRect(),k=T.clientX-R.x-R.width/2,B=T.clientY-R.y-R.height/2,Y=R.width*0.33,ee=Math.max(Y,Math.hypot(k,B));K=k/ee,X=-B/ee,$s.style.transform=`translate(${K*Y}px,${-X*Y}px)`}$n.onpointerdown=(T)=>{if(O!==null)return;O=T.pointerId,$n.setPointerCapture(O),we(T)},$n.onpointermove=we,$n.onlostpointercapture=()=>{O=null,K=X=0,$s.style.transform=""};for(let T of l.querySelectorAll("[data-lift]"))T.onpointerdown=(R)=>{T.setPointerCapture(R.pointerId),q=Number(T.dataset.lift)},T.onlostpointercapture=()=>q=0;window.addEventListener("keydown",(T)=>{if(u.open||T.target.matches("input,textarea,select")||!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","PageUp","PageDown"].includes(T.code))return;T.preventDefault(),dn.add(T.code)}),window.addEventListener("keyup",(T)=>dn.delete(T.code)),window.addEventListener("blur",()=>{dn.clear(),$n.onlostpointercapture(),q=0,Ri.setScalar(0)});function He(T){let R=K+dn.has("ArrowRight")-dn.has("ArrowLeft"),k=X+dn.has("ArrowUp")-dn.has("ArrowDown"),B=q+dn.has("PageUp")-dn.has("PageDown");if(!R&&!k&&!B&&Ri.lengthSq()<0.00001)return;if(m.getWorldDirection(Js),w.setFromMatrixColumn(m.matrixWorld,0),Ks.copy(Js).multiplyScalar(k).addScaledVector(w,R),Ks.y+=B,Ri.lerp(Ks.clampLength(0,1),1-Math.exp(-T*8)),!u.open&&!at)m.position.addScaledVector(Ri,T*kr),N.target.addScaledVector(Ri,T*kr)}if(v.setAnimationLoop((T)=>{let R=Math.min(0.1,(T-Be)/1000);if(Be=T,oe){if(ue+=R,ue>Te)if(ye)ue%=Te;else ue=Te,oe=!1;if(Ce(ue),!S.hidden){M.textContent=`${ue.toFixed(2)} / ${Te.toFixed(2)} s`;let k=Math.min(100,Math.max(0,ue/Te*100))+"%";x.querySelectorAll(".tl-playhead").forEach((B)=>{B.style.left=k})}}if(be(T*0.001),He(R),N.update(),h.clientWidth)v.render(A,m)}),Dn(),Mn(),Ys(),localStorage.showGrid==="false")Nn();if(re(),i)requestAnimationFrame(()=>j(i))}export{BS as start};
