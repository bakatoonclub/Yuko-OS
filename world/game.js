/* RealWorld แดนพเนจร • three.js r170 (MIT, threejs.org) • Lucide (ISC) • ต้นฉบับอยู่ที่ tools/world3d */
var ic="170";var bu=0,Ic=1,Mu=2;var Oh=1,sc=2,oi=3,Di=0,fn=1,yn=2,Ii=0,As=1,ra=2,Pc=3,Lc=4,wu=5,Zi=100,Su=101,Tu=102,Eu=103,Au=104,Cu=200,Ru=201,Iu=202,Pu=203,Po=204,Lo=205,Lu=206,Du=207,Uu=208,Nu=209,Fu=210,zu=211,Ou=212,Bu=213,ku=214,Do=0,Uo=1,No=2,Ps=3,Fo=4,zo=5,Oo=6,Bo=7,rc=0,Vu=1,Hu=2,Pi=0,Wu=1,Gu=2,Xu=3,qu=4,Yu=5,Zu=6,Ju=7;var Bh=300,Ls=301,Ds=302,ko=303,Vo=304,Ba=306,Ho=1e3,$i=1001,Wo=1002,Ln=1003,$u=1004;var Tr=1005;var ti=1006,Ja=1007;var Ki=1008;var ui=1009,kh=1010,Vh=1011,ur=1012,ac=1013,ji=1014,ei=1015,vr=1016,oc=1017,lc=1018,Us=1020,Hh=35902,Wh=1021,Gh=1022,Yn=1023,Xh=1024,qh=1025,Cs=1026,Ns=1027,cc=1028,hc=1029,Yh=1030,uc=1031;var dc=1033,ta=33776,ea=33777,na=33778,ia=33779,Go=35840,Xo=35841,qo=35842,Yo=35843,Zo=36196,Jo=37492,$o=37496,Ko=37808,jo=37809,Qo=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,sa=36492,ul=36494,dl=36495,Zh=36283,fl=36284,pl=36285,ml=36286;var aa=2300,gl=2301,$a=2302,Dc=2400,Uc=2401,Nc=2402;var Ku=3200,ju=3201;var Jh=0,Qu=1,Ci="",wn="srgb",Hs="srgb-linear",ka="linear",De="srgb";var os=7680;var Fc=519,td=512,ed=513,nd=514,$h=515,id=516,sd=517,rd=518,ad=519,xl=35044;var zc="300 es",ci=2e3,oa=2001,Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ka=Math.PI/180,_l=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function rn(i,t,e){return Math.max(t,Math.min(e,i))}function od(i,t){return(i%t+t)%t}function ja(i,t,e){return(1-e)*i+e*t}function Qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],v=s[0],m=s[3],p=s[6],w=s[1],A=s[4],S=s[7],H=s[2],P=s[5],N=s[8];return r[0]=a*v+o*w+l*H,r[3]=a*m+o*A+l*P,r[6]=a*p+o*S+l*N,r[1]=c*v+h*w+u*H,r[4]=c*m+h*A+u*P,r[7]=c*p+h*S+u*N,r[2]=d*v+f*w+x*H,r[5]=d*m+f*A+x*P,r[8]=d*p+f*S+x*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qa.makeScale(t,e)),this}rotate(t){return this.premultiply(Qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qa=new me;function Kh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=la("canvas");return i.style.display="block",i}var Oc={};function ar(i){i in Oc||(Oc[i]=!0,console.warn(i))}function cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ud(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ce={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ci?ka:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bc=[.64,.33,.3,.6,.15,.06],kc=[.2126,.7152,.0722],Vc=[.3127,.329],Hc=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce.define({[Hs]:{primaries:Bc,whitePoint:Vc,transfer:ka,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:kc,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:Bc,whitePoint:Vc,transfer:De,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:kc,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});var ls,vl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=la("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dd=0,ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(to(s[a].image)):r.push(to(s[a]))}else r=to(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fd=0,Sn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$i,s=$i,r=ti,a=Ki,o=Yn,l=ui,c=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Li(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ho:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ho:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Bh;Sn.DEFAULT_ANISOTROPY=1;var Ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(f+1)/2,H=(p+1)/2,P=(h+d)/4,N=(u+v)/4,I=(x+m)/4;return A>S&&A>H?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=P/n,r=N/n):S>H?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=P/s,r=I/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=N/r,s=I/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==x){let m=1-o,p=l*d+c*f+h*x+u*v,w=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let H=Math.sqrt(A),P=Math.atan2(H,p*w);m=Math.sin(m*P)/H,o=Math.sin(o*P)/H}let S=o*w;if(l=l*m+d*S,c=c*m+f*S,h=h*m+x*S,u=u*m+v*S,m===1-o){let H=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=H,c*=H,h*=H,u*=H}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eo=new B,Gc=new Dn,fi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Ar.subVectors(this.max,Ks),cs.subVectors(t.a,Ks),hs.subVectors(t.b,Ks),us.subVectors(t.c,Ks),Mi.subVectors(hs,cs),wi.subVectors(us,hs),Vi.subVectors(cs,us);let e=[0,-Mi.z,Mi.y,0,-wi.z,wi.y,0,-Vi.z,Vi.y,Mi.z,0,-Mi.x,wi.z,0,-wi.x,Vi.z,0,-Vi.x,-Mi.y,Mi.x,0,-wi.y,wi.x,0,-Vi.y,Vi.x,0];return!no(e,cs,hs,us,Ar)||(e=[1,0,0,0,1,0,0,0,1],!no(e,cs,hs,us,Ar))?!1:(Cr.crossVectors(Mi,wi),e=[Cr.x,Cr.y,Cr.z],no(e,cs,hs,us,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new B,new B,new B,new B,new B,new B,new B,new B],Gn=new B,Er=new fi,cs=new B,hs=new B,us=new B,Mi=new B,wi=new B,Vi=new B,Ks=new B,Ar=new B,Cr=new B,Hi=new B;function no(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pd=new fi,js=new B,io=new B,Ni=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(io)),this.expandByPoint(js.copy(t.center).sub(io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new B,so=new B,Rr=new B,Si=new B,ro=new B,Ir=new B,ao=new B,ua=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){so.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(so);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rr),o=Si.dot(this.direction),l=-Si.dot(Rr),c=Si.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(so).addScaledVector(Rr,d),f}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){ro.subVectors(e,t),Ir.subVectors(n,t),ao.crossVectors(ro,Ir);let a=this.direction.dot(ao),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,t);let l=o*this.direction.dot(Ir.crossVectors(Si,Ir));if(l<0)return null;let c=o*this.direction.dot(ro.cross(Si));if(c<0||l+c>a)return null;let h=-o*Si.dot(ao);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,v=c*u;e[0]=d+v*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ti.crossVectors(n,In),Ti.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ti.crossVectors(n,In)),Ti.normalize(),Pr.crossVectors(In,Ti),s[0]=Ti.x,s[4]=Pr.x,s[8]=In.x,s[1]=Ti.y,s[5]=Pr.y,s[9]=In.y,s[2]=Ti.z,s[6]=Pr.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],v=n[6],m=n[10],p=n[14],w=n[3],A=n[7],S=n[11],H=n[15],P=s[0],N=s[4],I=s[8],M=s[12],y=s[1],D=s[5],Z=s[9],g=s[13],k=s[2],q=s[6],j=s[10],yt=s[14],tt=s[3],Pt=s[7],Dt=s[11],Yt=s[15];return r[0]=a*P+o*y+l*k+c*tt,r[4]=a*N+o*D+l*q+c*Pt,r[8]=a*I+o*Z+l*j+c*Dt,r[12]=a*M+o*g+l*yt+c*Yt,r[1]=h*P+u*y+d*k+f*tt,r[5]=h*N+u*D+d*q+f*Pt,r[9]=h*I+u*Z+d*j+f*Dt,r[13]=h*M+u*g+d*yt+f*Yt,r[2]=x*P+v*y+m*k+p*tt,r[6]=x*N+v*D+m*q+p*Pt,r[10]=x*I+v*Z+m*j+p*Dt,r[14]=x*M+v*g+m*yt+p*Yt,r[3]=w*P+A*y+S*k+H*tt,r[7]=w*N+A*D+S*q+H*Pt,r[11]=w*I+A*Z+S*j+H*Dt,r[15]=w*M+A*g+S*yt+H*Yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],v=t[7],m=t[11],p=t[15];return x*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],v=t[13],m=t[14],p=t[15],w=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,A=x*d*c-h*m*c-x*l*f+a*m*f+h*l*p-a*d*p,S=h*v*c-x*u*c+x*o*f-a*v*f-h*o*p+a*u*p,H=x*u*l-h*v*l-x*o*d+a*v*d+h*o*m-a*u*m,P=e*w+n*A+s*S+r*H;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=w*N,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*N,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*N,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*N,t[4]=A*N,t[5]=(h*m*r-x*d*r+x*s*f-e*m*f-h*s*p+e*d*p)*N,t[6]=(x*l*r-a*m*r-x*s*c+e*m*c+a*s*p-e*l*p)*N,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*N,t[8]=S*N,t[9]=(x*u*r-h*v*r-x*n*f+e*v*f+h*n*p-e*u*p)*N,t[10]=(a*v*r-x*o*r+x*n*c-e*v*c-a*n*p+e*o*p)*N,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*N,t[12]=H*N,t[13]=(h*v*s-x*u*s+x*n*d-e*v*d-h*n*m+e*u*m)*N,t[14]=(x*o*s-a*v*s-x*n*l+e*v*l+a*n*m-e*o*m)*N,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,v=a*h,m=a*u,p=o*u,w=l*c,A=l*h,S=l*u,H=n.x,P=n.y,N=n.z;return s[0]=(1-(v+p))*H,s[1]=(f+S)*H,s[2]=(x-A)*H,s[3]=0,s[4]=(f-S)*P,s[5]=(1-(d+p))*P,s[6]=(m+w)*P,s[7]=0,s[8]=(x+A)*N,s[9]=(m-w)*N,s[10]=(1-(d+v))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),o=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let c=1/r,h=1/a,u=1/o;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ci){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,x;if(o===ci)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===oa)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ci){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,x,v;if(o===ci)x=(a+r)*u,v=-2*u;else if(o===oa)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new B,Xn=new we,md=new B(0,0,0),gd=new B(1,1,1),Ti=new B,Pr=new B,In=new B,Xc=new we,qc=new Dn,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xd=0,Yc=new B,fs=new Dn,si=new we,Lr=new B,Qs=new B,_d=new B,vd=new Dn,Zc=new B(1,0,0),Jc=new B(0,1,0),$c=new B(0,0,1),Kc={type:"added"},yd={type:"removed"},ps={type:"childadded",child:null},oo={type:"childremoved",child:null},on=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new bn,n=new Dn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new me}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Qs,Lr,this.up):si.lookAt(Lr,Qs,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(si),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new B(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new B,ri=new B,lo=new B,ai=new B,ms=new B,gs=new B,jc=new B,co=new B,ho=new B,uo=new B,fo=new Ye,po=new Ye,mo=new Ye,Ri=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),ri.subVectors(n,e),lo.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(ri),l=qn.dot(lo),c=ri.dot(ri),h=ri.dot(lo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,n),mo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fo,r.x),a.addScaledVector(po,r.y),a.addScaledVector(mo,r.z),a}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),ri.subVectors(t,e),qn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),qn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,n),gs.subVectors(r,n),co.subVectors(t,n);let l=ms.dot(co),c=gs.dot(co);if(l<=0&&c<=0)return e.copy(n);ho.subVectors(t,s);let h=ms.dot(ho),u=gs.dot(ho);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ms,a);uo.subVectors(t,r);let f=ms.dot(uo),x=gs.dot(uo);if(x>=0&&f<=x)return e.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(gs,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return jc.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(jc,o);let p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=od(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=go(a,r,t+1/3),this.g=go(a,r,t),this.b=go(a,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Ce.fromWorkingColorSpace(dn.copy(this),t),Math.round(rn(dn.r*255,0,255))*65536+Math.round(rn(dn.g*255,0,255))*256+Math.round(rn(dn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=wn){Ce.fromWorkingColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Dr);let n=ja(Ei.h,Dr.h,e),s=ja(Ei.s,Dr.s,e),r=ja(Ei.l,Dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ie;ie.NAMES=jh;var bd=0,pi=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Li(),this.name="",this.blending=As,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Lo,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Po&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mi=class extends pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new B,Ur=new Ht,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xl&&(t.usage=this.usage),t}};var fa=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=0,Bn=new we,xo=new on,xs=new B,Pn=new fi,tr=new fi,tn=new B,We=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kh(t)?pa:fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Pn.min,tr.min),Pn.expandByPoint(tn),tn.addVectors(Pn.max,tr.max),Pn.expandByPoint(tn)):(Pn.expandByPoint(tr.min),Pn.expandByPoint(tr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),tn.add(xs)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new B,l[I]=new B;let c=new B,h=new B,u=new B,d=new Ht,f=new Ht,x=new Ht,v=new B,m=new B;function p(I,M,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),x.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let D=1/(f.x*x.y-x.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(D),o[I].add(v),o[M].add(v),o[y].add(v),l[I].add(m),l[M].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,M=w.length;I<M;++I){let y=w[I],D=y.start,Z=y.count;for(let g=D,k=D+Z;g<k;g+=3)p(t.getX(g+0),t.getX(g+1),t.getX(g+2))}let A=new B,S=new B,H=new B,P=new B;function N(I){H.fromBufferAttribute(s,I),P.copy(H);let M=o[I];A.copy(M),A.sub(H.multiplyScalar(H.dot(M))).normalize(),S.crossVectors(P,M);let D=S.dot(l[I])<0?-1:1;a.setXYZW(I,A.x,A.y,A.z,D)}for(let I=0,M=w.length;I<M;++I){let y=w[I],D=y.start,Z=y.count;for(let g=D,k=D+Z;g<k;g+=3)N(t.getX(g+0)),N(t.getX(g+1)),N(t.getX(g+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=new we,Wi=new ua,Nr=new Ni,th=new B,Fr=new B,zr=new B,Or=new B,_o=new B,Br=new B,eh=new B,kr=new B,Ze=class extends on{constructor(t=new We,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(_o.fromBufferAttribute(u,t),a?Br.addScaledVector(_o,h):Br.addScaledVector(_o.sub(e),h))}e.add(Br)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Nr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Nr,th)===null||Wi.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=a[m.materialIndex],w=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=w,H=A;S<H;S+=3){let P=o.getX(S),N=o.getX(S+1),I=o.getX(S+2);s=Vr(this,p,t,n,c,h,u,P,N,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let w=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);s=Vr(this,a,t,n,c,h,u,w,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=a[m.materialIndex],w=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=w,H=A;S<H;S+=3){let P=S,N=S+1,I=S+2;s=Vr(this,p,t,n,c,h,u,P,N,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let w=m,A=m+1,S=m+2;s=Vr(this,a,t,n,c,h,u,w,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wd(i,t,e,n,s,r,a,o){let l;if(t.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Di,o),l===null)return null;kr.copy(o),kr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:i}}function Vr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Fr),i.getVertexPosition(l,zr),i.getVertexPosition(c,Or);let h=wd(i,t,e,n,Fr,zr,Or,eh);if(h){let u=new B;Ri.getBarycoord(eh,Fr,zr,Or,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,l,c,u,new Ht)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,l,c,u,new Ht)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};Ri.getNormal(Fr,zr,Or,d.normal),h.face=d,h.barycoord=u}return h}var Qi=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function x(v,m,p,w,A,S,H,P,N,I,M){let y=S/N,D=H/I,Z=S/2,g=H/2,k=P/2,q=N+1,j=I+1,yt=0,tt=0,Pt=new B;for(let Dt=0;Dt<j;Dt++){let Yt=Dt*D-g;for(let Zt=0;Zt<q;Zt++){let ge=Zt*y-Z;Pt[v]=ge*w,Pt[m]=Yt*A,Pt[p]=k,c.push(Pt.x,Pt.y,Pt.z),Pt[v]=0,Pt[m]=0,Pt[p]=P>0?1:-1,h.push(Pt.x,Pt.y,Pt.z),u.push(Zt/N),u.push(1-Dt/I),yt+=1}}for(let Dt=0;Dt<I;Dt++)for(let Yt=0;Yt<N;Yt++){let Zt=d+Yt+q*Dt,ge=d+Yt+q*(Dt+1),lt=d+(Yt+1)+q*(Dt+1),vt=d+(Yt+1)+q*Dt;l.push(Zt,ge,vt),l.push(ge,lt,vt),tt+=6}o.addGroup(f,tt,M),f+=tt,d+=yt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Td={clone:Fs,merge:_n},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ma=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new B,nh=new Ht,ih=new Ht,vn=class extends ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,vs=1,Ml=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(_s,vs,t,e);s.layers=this.layers,this.add(s);let r=new vn(_s,vs,t,e);r.layers=this.layers,this.add(r);let a=new vn(_s,vs,t,e);a.layers=this.layers,this.add(a);let o=new vn(_s,vs,t,e);o.layers=this.layers,this.add(o);let l=new vn(_s,vs,t,e);l.layers=this.layers,this.add(l);let c=new vn(_s,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ga=class extends Sn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wl=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ga(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ii});r.uniforms.tEquirect.value=e;let a=new Ze(s,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=ti),new Ml(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vo=new B,Cd=new B,Rd=new me,li=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vo.subVectors(n,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(vo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Ni,Hr=new B,dr=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,a=new li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],v=s[10],m=s[11],p=s[12],w=s[13],A=s[14],S=s[15];if(n[0].setComponents(l-r,d-c,m-f,S-p).normalize(),n[1].setComponents(l+r,d+c,m+f,S+p).normalize(),n[2].setComponents(l+a,d+h,m+x,S+w).normalize(),n[3].setComponents(l-a,d-h,m-x,S-w).normalize(),n[4].setComponents(l-o,d-u,m-v,S-A).normalize(),e===ci)n[5].setComponents(l+o,d+u,m+v,S+A).normalize();else if(e===oa)n[5].setComponents(o,u,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Id(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],v=u[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zs=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],v=[],m=[];for(let p=0;p<h;p++){let w=p*d-a;for(let A=0;A<c;A++){let S=A*u-r;x.push(S,-w,0),v.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let A=w+c*p,S=w+c*(p+1),H=w+1+c*(p+1),P=w+1+c*p;f.push(A,S,P),f.push(S,H,P)}this.setIndex(f),this.setAttribute("position",new Se(x,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nf=`vec3 transformedNormal = objectNormal;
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
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vf=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rf=`PhysicalMaterial material;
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
#endif`,If=`struct PhysicalMaterial {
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
}`,Pf=`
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Op=`#if DEPTH_PACKING == 3200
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
}`,Bp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,Qp=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Pd,alphahash_pars_fragment:Ld,alphamap_fragment:Dd,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:zd,aomap_pars_fragment:Od,batching_pars_vertex:Bd,batching_vertex:kd,begin_vertex:Vd,beginnormal_vertex:Hd,bsdfs:Wd,iridescence_fragment:Gd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Jd,color_fragment:$d,color_pars_fragment:Kd,color_pars_vertex:jd,color_vertex:Qd,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:nf,displacementmap_pars_vertex:sf,displacementmap_vertex:rf,emissivemap_fragment:af,emissivemap_pars_fragment:of,colorspace_fragment:lf,colorspace_pars_fragment:cf,envmap_fragment:hf,envmap_common_pars_fragment:uf,envmap_pars_fragment:df,envmap_pars_vertex:ff,envmap_physical_pars_fragment:Sf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:xf,fog_pars_fragment:_f,gradientmap_pars_fragment:vf,lightmap_pars_fragment:yf,lights_lambert_fragment:bf,lights_lambert_pars_fragment:Mf,lights_pars_begin:wf,lights_toon_fragment:Tf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Af,lights_phong_pars_fragment:Cf,lights_physical_fragment:Rf,lights_physical_pars_fragment:If,lights_fragment_begin:Pf,lights_fragment_maps:Lf,lights_fragment_end:Df,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:zf,map_fragment:Of,map_pars_fragment:Bf,map_particle_fragment:kf,map_particle_pars_fragment:Vf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:Wf,morphinstance_vertex:Gf,morphcolor_vertex:Xf,morphnormal_vertex:qf,morphtarget_pars_vertex:Yf,morphtarget_vertex:Zf,normal_fragment_begin:Jf,normal_fragment_maps:$f,normal_pars_fragment:Kf,normal_pars_vertex:jf,normal_vertex:Qf,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:ap,premultiplied_alpha_fragment:op,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:xp,skinning_pars_vertex:_p,skinning_vertex:vp,skinnormal_vertex:yp,specularmap_fragment:bp,specularmap_pars_fragment:Mp,tonemapping_fragment:wp,tonemapping_pars_fragment:Sp,transmission_fragment:Tp,transmission_pars_fragment:Ep,uv_pars_fragment:Ap,uv_pars_vertex:Cp,uv_vertex:Rp,worldpos_vertex:Ip,background_vert:Pp,background_frag:Lp,backgroundCube_vert:Dp,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Fp,depth_vert:zp,depth_frag:Op,distanceRGBA_vert:Bp,distanceRGBA_frag:kp,equirect_vert:Vp,equirect_frag:Hp,linedashed_vert:Wp,linedashed_frag:Gp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:Zp,meshmatcap_vert:Jp,meshmatcap_frag:$p,meshnormal_vert:Kp,meshnormal_frag:jp,meshphong_vert:Qp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:am,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},Ot={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},jn={basic:{uniforms:_n([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:_n([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ie(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:_n([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:_n([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:_n([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ie(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:_n([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:_n([Ot.points,Ot.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:_n([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:_n([Ot.common,Ot.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:_n([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:_n([Ot.sprite,Ot.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:_n([Ot.common,Ot.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:_n([Ot.lights,Ot.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};jn.physical={uniforms:_n([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Wr={r:0,b:0,g:0},Xi=new bn,um=new we;function dm(i,t,e,n,s,r,a){let o=new ie(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(w){let A=w.isScene===!0?w.background:null;return A&&A.isTexture&&(A=(w.backgroundBlurriness>0?e:t).get(A)),A}function v(w){let A=!1,S=x(w);S===null?p(o,l):S&&S.isColor&&(p(S,1),A=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,a):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,A){let S=x(A);S&&(S.isCubeTexture||S.mapping===Ba)?(h===void 0&&(h=new Ze(new Qi(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Fs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(H,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xi.copy(A.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(Xi)),h.material.toneMapped=Ce.getTransfer(S.colorSpace)!==De,(u!==S||d!==S.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ze(new zs(2,2),new Un({name:"BackgroundMaterial",uniforms:Fs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(S.colorSpace)!==De,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,A){w.getRGB(Wr,Qh(i)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,A,a)}return{getClearColor:function(){return o},setClearColor:function(w,A=1){o.set(w),l=A,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:v,addToRenderList:m}}function fm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(y,D,Z,g,k){let q=!1,j=u(g,Z,D);r!==j&&(r=j,c(r.object)),q=f(y,g,Z,k),q&&x(y,g,Z,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(y,D,Z,g),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,D,Z){let g=Z.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let q=k[D.id];q===void 0&&(q={},k[D.id]=q);let j=q[g];return j===void 0&&(j=d(l()),q[g]=j),j}function d(y){let D=[],Z=[],g=[];for(let k=0;k<e;k++)D[k]=0,Z[k]=0,g[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Z,attributeDivisors:g,object:y,attributes:{},index:null}}function f(y,D,Z,g){let k=r.attributes,q=D.attributes,j=0,yt=Z.getAttributes();for(let tt in yt)if(yt[tt].location>=0){let Dt=k[tt],Yt=q[tt];if(Yt===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(Yt=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(Yt=y.instanceColor)),Dt===void 0||Dt.attribute!==Yt||Yt&&Dt.data!==Yt.data)return!0;j++}return r.attributesNum!==j||r.index!==g}function x(y,D,Z,g){let k={},q=D.attributes,j=0,yt=Z.getAttributes();for(let tt in yt)if(yt[tt].location>=0){let Dt=q[tt];Dt===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(Dt=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(Dt=y.instanceColor));let Yt={};Yt.attribute=Dt,Dt&&Dt.data&&(Yt.data=Dt.data),k[tt]=Yt,j++}r.attributes=k,r.attributesNum=j,r.index=g}function v(){let y=r.newAttributes;for(let D=0,Z=y.length;D<Z;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){let Z=r.newAttributes,g=r.enabledAttributes,k=r.attributeDivisors;Z[y]=1,g[y]===0&&(i.enableVertexAttribArray(y),g[y]=1),k[y]!==D&&(i.vertexAttribDivisor(y,D),k[y]=D)}function w(){let y=r.newAttributes,D=r.enabledAttributes;for(let Z=0,g=D.length;Z<g;Z++)D[Z]!==y[Z]&&(i.disableVertexAttribArray(Z),D[Z]=0)}function A(y,D,Z,g,k,q,j){j===!0?i.vertexAttribIPointer(y,D,Z,k,q):i.vertexAttribPointer(y,D,Z,g,k,q)}function S(y,D,Z,g){v();let k=g.attributes,q=Z.getAttributes(),j=D.defaultAttributeValues;for(let yt in q){let tt=q[yt];if(tt.location>=0){let Pt=k[yt];if(Pt===void 0&&(yt==="instanceMatrix"&&y.instanceMatrix&&(Pt=y.instanceMatrix),yt==="instanceColor"&&y.instanceColor&&(Pt=y.instanceColor)),Pt!==void 0){let Dt=Pt.normalized,Yt=Pt.itemSize,Zt=t.get(Pt);if(Zt===void 0)continue;let ge=Zt.buffer,lt=Zt.type,vt=Zt.bytesPerElement,Wt=lt===i.INT||lt===i.UNSIGNED_INT||Pt.gpuType===ac;if(Pt.isInterleavedBufferAttribute){let Tt=Pt.data,qt=Tt.stride,O=Pt.offset;if(Tt.isInstancedInterleavedBuffer){for(let Y=0;Y<tt.locationSize;Y++)p(tt.location+Y,Tt.meshPerAttribute);y.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Y=0;Y<tt.locationSize;Y++)m(tt.location+Y);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let Y=0;Y<tt.locationSize;Y++)A(tt.location+Y,Yt/tt.locationSize,lt,Dt,qt*vt,(O+Yt/tt.locationSize*Y)*vt,Wt)}else{if(Pt.isInstancedBufferAttribute){for(let Tt=0;Tt<tt.locationSize;Tt++)p(tt.location+Tt,Pt.meshPerAttribute);y.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Tt=0;Tt<tt.locationSize;Tt++)m(tt.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let Tt=0;Tt<tt.locationSize;Tt++)A(tt.location+Tt,Yt/tt.locationSize,lt,Dt,Yt*vt,Yt/tt.locationSize*Tt*vt,Wt)}}else if(j!==void 0){let Dt=j[yt];if(Dt!==void 0)switch(Dt.length){case 2:i.vertexAttrib2fv(tt.location,Dt);break;case 3:i.vertexAttrib3fv(tt.location,Dt);break;case 4:i.vertexAttrib4fv(tt.location,Dt);break;default:i.vertexAttrib1fv(tt.location,Dt)}}}}w()}function H(){I();for(let y in n){let D=n[y];for(let Z in D){let g=D[Z];for(let k in g)h(g[k].object),delete g[k];delete D[Z]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let Z in D){let g=D[Z];for(let k in g)h(g[k].object),delete g[k];delete D[Z]}delete n[y.id]}function N(y){for(let D in n){let Z=n[D];if(Z[y.id]===void 0)continue;let g=Z[y.id];for(let k in g)h(g[k].object),delete g[k];delete Z[y.id]}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:H,releaseStatesOfGeometry:P,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function pm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*d[v];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Yn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let I=N===vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==ui&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==ei&&!I)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=x>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:S,vertexTextures:H,maxSamples:P}}function gm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new li,o=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,A=w*4,S=p.clippingState||null;l.value=S,S=h(x,d,A,f);for(let H=0;H!==A;++H)S[H]=e[H];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let p=f+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,S=f;A!==v;++A,S+=4)a.copy(u[A]).applyMatrix4(w,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function xm(i){let t=new WeakMap;function e(a,o){return o===ko?a.mapping=Ls:o===Vo&&(a.mapping=Ds),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ko||o===Vo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xa=class extends ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Es=4,sh=[.125,.215,.35,.446,.526,.582],Ji=20,yo=new xa,rh=new ie,bo=null,Mo=0,wo=0,So=!1,Yi=(1+Math.sqrt(5))/2,ys=1/Yi,ah=[new B(-Yi,ys,0),new B(Yi,ys,0),new B(-ys,0,Yi),new B(ys,0,Yi),new B(0,Yi,-ys),new B(0,Yi,ys),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],_a=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){bo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bo,Mo,wo),this._renderer.xr.enabled=So,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:vr,format:Yn,colorSpace:Hs,depthBuffer:!1},s=oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(r)),this._blurMaterial=vm(r,t,e)}return s}_compileMaterial(t){let e=new Ze(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,n,s){let o=new vn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(rh),h.toneMapping=Pi,h.autoClear=!1;let f=new mi({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),x=new Ze(new Qi,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(rh),v=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let A=this._cubeSize;Gr(s,w*A,p>2?A:0,A,A),h.setRenderTarget(s),v&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ls||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,yo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ah[(s-r-1)%ah.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ji-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);let p=[],w=0;for(let N=0;N<Ji;++N){let I=N/v,M=Math.exp(-I*I/2);p.push(M),N===0?w+=M:N<m&&(w+=2*M)}for(let N=0;N<p.length;N++)p[N]=p[N]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:A}=this;d.dTheta.value=x,d.mipInt.value=A-n;let S=this._sizeLods[s],H=3*S*(s>A-Es?s-A+Es:0),P=4*(this._cubeSize-S);Gr(e,H,P,3*S,2*S),l.setRenderTarget(e),l.render(u,yo)}};function _m(i){let t=[],e=[],n=[],s=i,r=i-Es+1+sh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Es?l=sh[a-i+Es-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,v=3,m=2,p=1,w=new Float32Array(v*x*f),A=new Float32Array(m*x*f),S=new Float32Array(p*x*f);for(let P=0;P<f;P++){let N=P%3*2/3-1,I=P>2?0:-1,M=[N,I,0,N+2/3,I,0,N+2/3,I+1,0,N,I,0,N+2/3,I+1,0,N,I+1,0];w.set(M,v*x*P),A.set(d,m*x*P);let y=[P,P,P,P,P,P];S.set(y,p*x*P)}let H=new We;H.setAttribute("position",new He(w,v)),H.setAttribute("uv",new He(A,m)),H.setAttribute("faceIndex",new He(S,p)),t.push(H),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function oh(i,t,e){let n=new di(i,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vm(i,t,e){let n=new Float32Array(Ji),s=new B(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function lh(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ch(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}function ym(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ko||l===Vo,h=l===Ls||l===Ds;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new _a(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new _a(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function bm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let v=f[x];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,x=u.attributes.position,v=0;if(f!==null){let w=f.array;v=f.version;for(let A=0,S=w.length;A<S;A+=3){let H=w[A+0],P=w[A+1],N=w[A+2];d.push(H,P,P,N,N,H)}}else if(x!==void 0){let w=x.array;v=x.version;for(let A=0,S=w.length/3-1;A<S;A+=3){let H=A+0,P=A+1,N=A+2;d.push(H,P,P,N,N,H)}}else return;let m=new(Kh(d)?pa:fa)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function wm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,d*a,x),e.update(f,n,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,n,1)}function u(d,f,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,x);let p=0;for(let w=0;w<x;w++)p+=f[w]*v[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tm(i,t,e){let n=new WeakMap,s=new Ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],A=0;f===!0&&(A=1),x===!0&&(A=2),v===!0&&(A=3);let S=o.attributes.position.count*A,H=1;S>t.maxTextureSize&&(H=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let P=new Float32Array(S*H*4*u),N=new ha(P,S,H,u);N.type=ei,N.needsUpdate=!0;let I=A*4;for(let y=0;y<u;y++){let D=m[y],Z=p[y],g=w[y],k=S*H*4*y;for(let q=0;q<D.count;q++){let j=q*I;f===!0&&(s.fromBufferAttribute(D,q),P[k+j+0]=s.x,P[k+j+1]=s.y,P[k+j+2]=s.z,P[k+j+3]=0),x===!0&&(s.fromBufferAttribute(Z,q),P[k+j+4]=s.x,P[k+j+5]=s.y,P[k+j+6]=s.z,P[k+j+7]=0),v===!0&&(s.fromBufferAttribute(g,q),P[k+j+8]=s.x,P[k+j+9]=s.y,P[k+j+10]=s.z,P[k+j+11]=g.itemSize===4?s.w:1)}}d={count:u,texture:N,size:new Ht(S,H)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Em(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var va=class extends Sn{constructor(t,e,n,s,r,a,o,l,c,h=Cs){if(h!==Cs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Cs&&(n=ji),n===void 0&&h===Ns&&(n=Us),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},eu=new Sn,hh=new va(1,1),nu=new ha,iu=new bl,su=new ga,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uh[s];if(r===void 0&&(r=new Float32Array(s),uh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Va(i,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),Qe(e,n)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;ph.set(n),i.uniformMatrix3fv(this.addr,!1,ph),Qe(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;fh.set(n),i.uniformMatrix4fv(this.addr,!1,fh),Qe(e,n)}}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function Om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hh.compareFunction=$h,r=hh):r=eu,e.setTexture2D(t||r,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||iu,s)}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||su,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nu,s)}function qm(i){switch(i){case 5126:return Am;case 35664:return Cm;case 35665:return Rm;case 35666:return Im;case 35674:return Pm;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Fm;case 35669:case 35673:return zm;case 5125:return Om;case 36294:return Bm;case 36295:return km;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Xm}}function Ym(i,t){i.uniform1fv(this.addr,t)}function Zm(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Jm(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function $m(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function Km(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jm(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qm(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function t0(i,t){i.uniform1iv(this.addr,t)}function e0(i,t){i.uniform2iv(this.addr,t)}function n0(i,t){i.uniform3iv(this.addr,t)}function i0(i,t){i.uniform4iv(this.addr,t)}function s0(i,t){i.uniform1uiv(this.addr,t)}function r0(i,t){i.uniform2uiv(this.addr,t)}function a0(i,t){i.uniform3uiv(this.addr,t)}function o0(i,t){i.uniform4uiv(this.addr,t)}function l0(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||eu,r[a])}function c0(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||iu,r[a])}function h0(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||su,r[a])}function u0(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nu,r[a])}function d0(i){switch(i){case 5126:return Ym;case 35664:return Zm;case 35665:return Jm;case 35666:return $m;case 35674:return Km;case 35675:return jm;case 35676:return Qm;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}var Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qm(e.type)}},Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d0(e.type)}},El=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},To=/(\w+)(\])?(\[|\.)?/g;function gh(i,t){i.seq.push(t),i.map[t.id]=t}function f0(i,t,e){let n=i.name,s=n.length;for(To.lastIndex=0;;){let r=To.exec(n),a=To.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gh(e,c===void 0?new Sl(o,i,t):new Tl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new El(o),gh(e,u)),e=u}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);f0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var p0=37297,m0=0;function g0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _h=new me;function x0(i){Ce._getMatrix(_h,Ce.workingColorSpace,i);let t=`mat3( ${_h.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+g0(i.getShaderSource(t),a)}else return s}function _0(i,t){let e=x0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v0(i,t){let e;switch(t){case Wu:e="Linear";break;case Gu:e="Reinhard";break;case Xu:e="Cineon";break;case qu:e="ACESFilmic";break;case Zu:e="AgX";break;case Ju:e="Neutral";break;case Yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xr=new B;function y0(){Ce.getLuminanceCoefficients(Xr);let i=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function M0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function or(i){return i!==""}function yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(S0,E0)}var T0=new Map;function E0(i,t){let e=xe[t];if(e===void 0){let n=T0.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}var A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(i){return i.replace(A0,C0)}function C0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function R0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function I0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:t="ENVMAP_MODE_REFRACTION";break}return t}function L0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rc:t="ENVMAP_BLENDING_MULTIPLY";break;case Vu:t="ENVMAP_BLENDING_MIX";break;case Hu:t="ENVMAP_BLENDING_ADD";break}return t}function D0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function U0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=R0(e),c=I0(e),h=P0(e),u=L0(e),d=D0(e),f=b0(e),x=M0(r),v=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(or).join(`
`),p.length>0&&(p+=`
`)):(m=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Pi?v0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),a=Al(a),a=yh(a,e),a=bh(a,e),o=Al(o),o=yh(o,e),o=bh(o,e),a=Mh(a),o=Mh(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=w+m+a,S=w+p+o,H=xh(s,s.VERTEX_SHADER,A),P=xh(s,s.FRAGMENT_SHADER,S);s.attachShader(v,H),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function N(D){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(v).trim(),g=s.getShaderInfoLog(H).trim(),k=s.getShaderInfoLog(P).trim(),q=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,H,P);else{let yt=vh(s,H,"vertex"),tt=vh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+yt+`
`+tt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(g===""||k==="")&&(j=!1);j&&(D.diagnostics={runnable:q,programLog:Z,vertexShader:{log:g,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(H),s.deleteShader(P),I=new Is(s,v),M=w0(s,v)}let I;this.getUniforms=function(){return I===void 0&&N(this),I};let M;this.getAttributes=function(){return M===void 0&&N(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,p0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=H,this.fragmentShader=P,this}var N0=0,Cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rl(t),e.set(t,n)),n}},Rl=class{constructor(t){this.id=N0++,this.code=t,this.usedTimes=0}};function F0(i,t,e,n,s,r,a){let o=new da,l=new Cl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,D,Z,g){let k=Z.fog,q=g.geometry,j=M.isMeshStandardMaterial?Z.environment:null,yt=(M.isMeshStandardMaterial?e:t).get(M.envMap||j),tt=yt&&yt.mapping===Ba?yt.image.height:null,Pt=x[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let Dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Yt=Dt!==void 0?Dt.length:0,Zt=0;q.morphAttributes.position!==void 0&&(Zt=1),q.morphAttributes.normal!==void 0&&(Zt=2),q.morphAttributes.color!==void 0&&(Zt=3);let ge,lt,vt,Wt;if(Pt){let J=jn[Pt];ge=J.vertexShader,lt=J.fragmentShader}else ge=M.vertexShader,lt=M.fragmentShader,l.update(M),vt=l.getVertexShaderID(M),Wt=l.getFragmentShaderID(M);let Tt=i.getRenderTarget(),qt=i.state.buffers.depth.getReversed(),O=g.isInstancedMesh===!0,Y=g.isBatchedMesh===!0,et=!!M.map,it=!!M.matcap,ht=!!yt,E=!!M.aoMap,It=!!M.lightMap,gt=!!M.bumpMap,ft=!!M.normalMap,dt=!!M.displacementMap,ee=!!M.emissiveMap,Rt=!!M.metalnessMap,C=!!M.roughnessMap,b=M.anisotropy>0,V=M.clearcoat>0,st=M.dispersion>0,mt=M.iridescence>0,ct=M.sheen>0,$t=M.transmission>0,Ut=b&&!!M.anisotropyMap,Nt=V&&!!M.clearcoatMap,_e=V&&!!M.clearcoatNormalMap,wt=V&&!!M.clearcoatRoughnessMap,Gt=mt&&!!M.iridescenceMap,Vt=mt&&!!M.iridescenceThicknessMap,ut=ct&&!!M.sheenColorMap,Xt=ct&&!!M.sheenRoughnessMap,re=!!M.specularMap,he=!!M.specularColorMap,ce=!!M.specularIntensityMap,F=$t&&!!M.transmissionMap,Ft=$t&&!!M.thicknessMap,rt=!!M.gradientMap,pt=!!M.alphaMap,kt=M.alphaTest>0,zt=!!M.alphaHash,se=!!M.extensions,z=Pi;M.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(z=i.toneMapping);let at={shaderID:Pt,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:lt,defines:M.defines,customVertexShaderID:vt,customFragmentShaderID:Wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Y,batchingColor:Y&&g._colorsTexture!==null,instancing:O,instancingColor:O&&g.instanceColor!==null,instancingMorph:O&&g.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Hs,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:it,envMap:ht,envMapMode:ht&&yt.mapping,envMapCubeUVHeight:tt,aoMap:E,lightMap:It,bumpMap:gt,normalMap:ft,displacementMap:d&&dt,emissiveMap:ee,normalMapObjectSpace:ft&&M.normalMapType===Qu,normalMapTangentSpace:ft&&M.normalMapType===Jh,metalnessMap:Rt,roughnessMap:C,anisotropy:b,anisotropyMap:Ut,clearcoat:V,clearcoatMap:Nt,clearcoatNormalMap:_e,clearcoatRoughnessMap:wt,dispersion:st,iridescence:mt,iridescenceMap:Gt,iridescenceThicknessMap:Vt,sheen:ct,sheenColorMap:ut,sheenRoughnessMap:Xt,specularMap:re,specularColorMap:he,specularIntensityMap:ce,transmission:$t,transmissionMap:F,thicknessMap:Ft,gradientMap:rt,opaque:M.transparent===!1&&M.blending===As&&M.alphaToCoverage===!1,alphaMap:pt,alphaTest:kt,alphaHash:zt,combine:M.combine,mapUv:et&&v(M.map.channel),aoMapUv:E&&v(M.aoMap.channel),lightMapUv:It&&v(M.lightMap.channel),bumpMapUv:gt&&v(M.bumpMap.channel),normalMapUv:ft&&v(M.normalMap.channel),displacementMapUv:dt&&v(M.displacementMap.channel),emissiveMapUv:ee&&v(M.emissiveMap.channel),metalnessMapUv:Rt&&v(M.metalnessMap.channel),roughnessMapUv:C&&v(M.roughnessMap.channel),anisotropyMapUv:Ut&&v(M.anisotropyMap.channel),clearcoatMapUv:Nt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&v(M.sheenRoughnessMap.channel),specularMapUv:re&&v(M.specularMap.channel),specularColorMapUv:he&&v(M.specularColorMap.channel),specularIntensityMapUv:ce&&v(M.specularIntensityMap.channel),transmissionMapUv:F&&v(M.transmissionMap.channel),thicknessMapUv:Ft&&v(M.thicknessMap.channel),alphaMapUv:pt&&v(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ft||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!q.attributes.uv&&(et||pt),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:qt,skinning:g.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Yt,morphTextureStride:Zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:z,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&Ce.getTransfer(M.map.colorSpace)===De,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(M.emissiveMap.colorSpace)===De,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yn,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)y.push(D),y.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(w(y,M),A(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function A(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){let y=x[M.type],D;if(y){let Z=jn[y];D=Td.clone(Z.uniforms)}else D=M.uniforms;return D}function H(M,y){let D;for(let Z=0,g=h.length;Z<g;Z++){let k=h[Z];if(k.cacheKey===y){D=k,++D.usedTimes;break}}return D===void 0&&(D=new U0(i,y,M,r),h.push(D)),D}function P(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function N(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:H,releaseProgram:P,releaseShaderCache:N,programs:h,dispose:I}}function z0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Th(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,x,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,x,v,m){let p=a(u,d,f,x,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,x,v,m){let p=a(u,d,f,x,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||O0),n.length>1&&n.sort(d||Sh),s.length>1&&s.sort(d||Sh)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function B0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Th,i.set(n,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function k0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ie};break;case"SpotLight":e={position:new B,direction:new B,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function V0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var H0=0;function W0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G0(i){let t=new k0,e=V0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new we,a=new we;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,x=0,v=0,m=0,p=0,w=0,A=0,S=0,H=0,P=0,N=0;c.sort(W0);for(let M=0,y=c.length;M<y;M++){let D=c[M],Z=D.color,g=D.intensity,k=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=Z.r*g,u+=Z.g*g,d+=Z.b*g;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],g);N++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let yt=D.shadow,tt=e.get(D);tt.shadowIntensity=yt.intensity,tt.shadowBias=yt.bias,tt.shadowNormalBias=yt.normalBias,tt.shadowRadius=yt.radius,tt.shadowMapSize=yt.mapSize,n.directionalShadow[f]=tt,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=D.shadow.matrix,w++}n.directional[f]=j,f++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(Z).multiplyScalar(g),j.distance=k,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[v]=j;let yt=D.shadow;if(D.map&&(n.spotLightMap[H]=D.map,H++,yt.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=yt.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=yt.intensity,tt.shadowBias=yt.bias,tt.shadowNormalBias=yt.normalBias,tt.shadowRadius=yt.radius,tt.shadowMapSize=yt.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=q,S++}v++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(Z).multiplyScalar(g),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=j,m++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let yt=D.shadow,tt=e.get(D);tt.shadowIntensity=yt.intensity,tt.shadowBias=yt.bias,tt.shadowNormalBias=yt.normalBias,tt.shadowRadius=yt.radius,tt.shadowMapSize=yt.mapSize,tt.shadowCameraNear=yt.camera.near,tt.shadowCameraFar=yt.camera.far,n.pointShadow[x]=tt,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=D.shadow.matrix,A++}n.point[x]=j,x++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(g),j.groundColor.copy(D.groundColor).multiplyScalar(g),n.hemi[p]=j,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==A||I.numSpotShadows!==S||I.numSpotMaps!==H||I.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=S+H-P,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=N,I.directionalLength=f,I.pointLength=x,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=A,I.numSpotShadows=S,I.numSpotMaps=H,I.numLightProbes=N,n.version=H0++)}function l(c,h){let u=0,d=0,f=0,x=0,v=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let A=c[p];if(A.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(A.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(A.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Eh(i){let t=new G0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function X0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Eh(i),t.set(s,[o])):r>=a.length?(o=new Eh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Il=class extends pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y0=`uniform sampler2D shadow_pass;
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
}`;function Z0(i,t,e){let n=new dr,s=new Ht,r=new Ht,a=new Ye,o=new Il({depthPacking:ju}),l=new Pl,c={},h=e.maxTextureSize,u={[Di]:fn,[fn]:Di,[yn]:yn},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:q0,fragmentShader:Y0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new We;x.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let p=this.type;this.render=function(P,N,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Ii),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let g=p!==oi&&this.type===oi,k=p===oi&&this.type!==oi;for(let q=0,j=P.length;q<j;q++){let yt=P[q],tt=yt.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",yt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let Pt=tt.getFrameExtents();if(s.multiply(Pt),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Pt.x),s.x=r.x*Pt.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Pt.y),s.y=r.y*Pt.y,tt.mapSize.y=r.y)),tt.map===null||g===!0||k===!0){let Yt=this.type!==oi?{minFilter:Ln,magFilter:Ln}:{};tt.map!==null&&tt.map.dispose(),tt.map=new di(s.x,s.y,Yt),tt.map.texture.name=yt.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();let Dt=tt.getViewportCount();for(let Yt=0;Yt<Dt;Yt++){let Zt=tt.getViewport(Yt);a.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),Z.viewport(a),tt.updateMatrices(yt,Yt),n=tt.getFrustum(),S(N,I,tt.camera,yt,this.type)}tt.isPointLightShadow!==!0&&this.type===oi&&w(tt,I),tt.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,D)};function w(P,N){let I=t.update(v);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(N,null,I,d,v,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(N,null,I,f,v,null)}function A(P,N,I,M){let y=null,D=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(D!==void 0)y=D;else if(y=I.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let Z=y.uuid,g=N.uuid,k=c[Z];k===void 0&&(k={},c[Z]=k);let q=k[g];q===void 0&&(q=y.clone(),k[g]=q,N.addEventListener("dispose",H)),y=q}if(y.visible=N.visible,y.wireframe=N.wireframe,M===oi?y.side=N.shadowSide!==null?N.shadowSide:N.side:y.side=N.shadowSide!==null?N.shadowSide:u[N.side],y.alphaMap=N.alphaMap,y.alphaTest=N.alphaTest,y.map=N.map,y.clipShadows=N.clipShadows,y.clippingPlanes=N.clippingPlanes,y.clipIntersection=N.clipIntersection,y.displacementMap=N.displacementMap,y.displacementScale=N.displacementScale,y.displacementBias=N.displacementBias,y.wireframeLinewidth=N.wireframeLinewidth,y.linewidth=N.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Z=i.properties.get(y);Z.light=I}return y}function S(P,N,I,M,y){if(P.visible===!1)return;if(P.layers.test(N.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===oi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);let g=t.update(P),k=P.material;if(Array.isArray(k)){let q=g.groups;for(let j=0,yt=q.length;j<yt;j++){let tt=q[j],Pt=k[tt.materialIndex];if(Pt&&Pt.visible){let Dt=A(P,Pt,M,y);P.onBeforeShadow(i,P,N,I,g,Dt,tt),i.renderBufferDirect(I,null,g,Dt,P,tt),P.onAfterShadow(i,P,N,I,g,Dt,tt)}}}else if(k.visible){let q=A(P,k,M,y);P.onBeforeShadow(i,P,N,I,g,q,null),i.renderBufferDirect(I,null,g,q,P,null),P.onAfterShadow(i,P,N,I,g,q,null)}}let Z=P.children;for(let g=0,k=Z.length;g<k;g++)S(Z[g],N,I,M,y)}function H(P){P.target.removeEventListener("dispose",H);for(let I in c){let M=c[I],y=P.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var J0={[Do]:Uo,[No]:Oo,[Fo]:Bo,[Ps]:zo,[Uo]:Do,[Oo]:No,[Bo]:Fo,[zo]:Ps};function $0(i,t){function e(){let F=!1,Ft=new Ye,rt=null,pt=new Ye(0,0,0,0);return{setMask:function(kt){rt!==kt&&!F&&(i.colorMask(kt,kt,kt,kt),rt=kt)},setLocked:function(kt){F=kt},setClear:function(kt,zt,se,z,at){at===!0&&(kt*=z,zt*=z,se*=z),Ft.set(kt,zt,se,z),pt.equals(Ft)===!1&&(i.clearColor(kt,zt,se,z),pt.copy(Ft))},reset:function(){F=!1,rt=null,pt.set(-1,0,0,0)}}}function n(){let F=!1,Ft=!1,rt=null,pt=null,kt=null;return{setReversed:function(zt){if(Ft!==zt){let se=t.get("EXT_clip_control");Ft?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let z=kt;kt=null,this.setClear(z)}Ft=zt},getReversed:function(){return Ft},setTest:function(zt){zt?Tt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(zt){rt!==zt&&!F&&(i.depthMask(zt),rt=zt)},setFunc:function(zt){if(Ft&&(zt=J0[zt]),pt!==zt){switch(zt){case Do:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=zt}},setLocked:function(zt){F=zt},setClear:function(zt){kt!==zt&&(Ft&&(zt=1-zt),i.clearDepth(zt),kt=zt)},reset:function(){F=!1,rt=null,pt=null,kt=null,Ft=!1}}}function s(){let F=!1,Ft=null,rt=null,pt=null,kt=null,zt=null,se=null,z=null,at=null;return{setTest:function(J){F||(J?Tt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(J){Ft!==J&&!F&&(i.stencilMask(J),Ft=J)},setFunc:function(J,nt,ot){(rt!==J||pt!==nt||kt!==ot)&&(i.stencilFunc(J,nt,ot),rt=J,pt=nt,kt=ot)},setOp:function(J,nt,ot){(zt!==J||se!==nt||z!==ot)&&(i.stencilOp(J,nt,ot),zt=J,se=nt,z=ot)},setLocked:function(J){F=J},setClear:function(J){at!==J&&(i.clearStencil(J),at=J)},reset:function(){F=!1,Ft=null,rt=null,pt=null,kt=null,zt=null,se=null,z=null,at=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,v=!1,m=null,p=null,w=null,A=null,S=null,H=null,P=null,N=new ie(0,0,0),I=0,M=!1,y=null,D=null,Z=null,g=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,yt=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(yt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),j=yt>=1):tt.indexOf("OpenGL ES")!==-1&&(yt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),j=yt>=2);let Pt=null,Dt={},Yt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),ge=new Ye().fromArray(Yt),lt=new Ye().fromArray(Zt);function vt(F,Ft,rt,pt){let kt=new Uint8Array(4),zt=i.createTexture();i.bindTexture(F,zt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<rt;se++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(Ft+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return zt}let Wt={};Wt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(i.DEPTH_TEST),a.setFunc(Ps),gt(!1),ft(Ic),Tt(i.CULL_FACE),E(Ii);function Tt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function qt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function O(F,Ft){return u[F]!==Ft?(i.bindFramebuffer(F,Ft),u[F]=Ft,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ft),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ft),!0):!1}function Y(F,Ft){let rt=f,pt=!1;if(F){rt=d.get(Ft),rt===void 0&&(rt=[],d.set(Ft,rt));let kt=F.textures;if(rt.length!==kt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,se=kt.length;zt<se;zt++)rt[zt]=i.COLOR_ATTACHMENT0+zt;rt.length=kt.length,pt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,pt=!0);pt&&i.drawBuffers(rt)}function et(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let it={[Zi]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};it[Eu]=i.MIN,it[Au]=i.MAX;let ht={[Cu]:i.ZERO,[Ru]:i.ONE,[Iu]:i.SRC_COLOR,[Po]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Lu]:i.DST_ALPHA,[Pu]:i.ONE_MINUS_SRC_COLOR,[Lo]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function E(F,Ft,rt,pt,kt,zt,se,z,at,J){if(F===Ii){v===!0&&(qt(i.BLEND),v=!1);return}if(v===!1&&(Tt(i.BLEND),v=!0),F!==wu){if(F!==m||J!==M){if((p!==Zi||S!==Zi)&&(i.blendEquation(i.FUNC_ADD),p=Zi,S=Zi),J)switch(F){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,A=null,H=null,P=null,N.set(0,0,0),I=0,m=F,M=J}return}kt=kt||Ft,zt=zt||rt,se=se||pt,(Ft!==p||kt!==S)&&(i.blendEquationSeparate(it[Ft],it[kt]),p=Ft,S=kt),(rt!==w||pt!==A||zt!==H||se!==P)&&(i.blendFuncSeparate(ht[rt],ht[pt],ht[zt],ht[se]),w=rt,A=pt,H=zt,P=se),(z.equals(N)===!1||at!==I)&&(i.blendColor(z.r,z.g,z.b,at),N.copy(z),I=at),m=F,M=!1}function It(F,Ft){F.side===yn?qt(i.CULL_FACE):Tt(i.CULL_FACE);let rt=F.side===fn;Ft&&(rt=!rt),gt(rt),F.blending===As&&F.transparent===!1?E(Ii):E(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let pt=F.stencilWrite;o.setTest(pt),pt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function ft(F){F!==bu?(Tt(i.CULL_FACE),F!==D&&(F===Ic?i.cullFace(i.BACK):F===Mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),D=F}function dt(F){F!==Z&&(j&&i.lineWidth(F),Z=F)}function ee(F,Ft,rt){F?(Tt(i.POLYGON_OFFSET_FILL),(g!==Ft||k!==rt)&&(i.polygonOffset(Ft,rt),g=Ft,k=rt)):qt(i.POLYGON_OFFSET_FILL)}function Rt(F){F?Tt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function C(F){F===void 0&&(F=i.TEXTURE0+q-1),Pt!==F&&(i.activeTexture(F),Pt=F)}function b(F,Ft,rt){rt===void 0&&(Pt===null?rt=i.TEXTURE0+q-1:rt=Pt);let pt=Dt[rt];pt===void 0&&(pt={type:void 0,texture:void 0},Dt[rt]=pt),(pt.type!==F||pt.texture!==Ft)&&(Pt!==rt&&(i.activeTexture(rt),Pt=rt),i.bindTexture(F,Ft||Wt[F]),pt.type=F,pt.texture=Ft)}function V(){let F=Dt[Pt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(F){ge.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ge.copy(F))}function Xt(F){lt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),lt.copy(F))}function re(F,Ft){let rt=c.get(Ft);rt===void 0&&(rt=new WeakMap,c.set(Ft,rt));let pt=rt.get(F);pt===void 0&&(pt=i.getUniformBlockIndex(Ft,F.name),rt.set(F,pt))}function he(F,Ft){let pt=c.get(Ft).get(F);l.get(Ft)!==pt&&(i.uniformBlockBinding(Ft,pt,F.__bindingPointIndex),l.set(Ft,pt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Pt=null,Dt={},u={},d=new WeakMap,f=[],x=null,v=!1,m=null,p=null,w=null,A=null,S=null,H=null,P=null,N=new ie(0,0,0),I=0,M=!1,y=null,D=null,Z=null,g=null,k=null,ge.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:qt,bindFramebuffer:O,drawBuffers:Y,useProgram:et,setBlending:E,setMaterial:It,setFlipSided:gt,setCullFace:ft,setLineWidth:dt,setPolygonOffset:ee,setScissorTest:Rt,activeTexture:C,bindTexture:b,unbindTexture:V,compressedTexImage2D:st,compressedTexImage3D:mt,texImage2D:Gt,texImage3D:Vt,updateUBOMapping:re,uniformBlockBinding:he,texStorage2D:_e,texStorage3D:wt,texSubImage2D:ct,texSubImage3D:$t,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Nt,scissor:ut,viewport:Xt,reset:ce}}function Ah(i,t,e,n){let s=K0(n);switch(e){case Wh:return i*t;case Xh:return i*t;case qh:return i*t*2;case cc:return i*t/s.components*s.byteLength;case hc:return i*t/s.components*s.byteLength;case Yh:return i*t*2/s.components*s.byteLength;case uc:return i*t*2/s.components*s.byteLength;case Gh:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case dc:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case Go:case qo:return Math.max(i,8)*Math.max(t,8)/2;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sa:case ul:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zh:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case ui:case kh:return{byteLength:1,components:1};case ur:case Vh:case vr:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case ji:case ac:case ei:return{byteLength:4,components:1};case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function j0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return f?new OffscreenCanvas(C,b):la("canvas")}function v(C,b,V){let st=1,mt=Rt(C);if((mt.width>V||mt.height>V)&&(st=V/Math.max(mt.width,mt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(st*mt.width),$t=Math.floor(st*mt.height);u===void 0&&(u=x(ct,$t));let Ut=b?x(ct,$t):u;return Ut.width=ct,Ut.height=$t,Ut.getContext("2d").drawImage(C,0,0,ct,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ct+"x"+$t+")."),Ut}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,b,V,st,mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ct=b;if(b===i.RED&&(V===i.FLOAT&&(ct=i.R32F),V===i.HALF_FLOAT&&(ct=i.R16F),V===i.UNSIGNED_BYTE&&(ct=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ct=i.R8UI),V===i.UNSIGNED_SHORT&&(ct=i.R16UI),V===i.UNSIGNED_INT&&(ct=i.R32UI),V===i.BYTE&&(ct=i.R8I),V===i.SHORT&&(ct=i.R16I),V===i.INT&&(ct=i.R32I)),b===i.RG&&(V===i.FLOAT&&(ct=i.RG32F),V===i.HALF_FLOAT&&(ct=i.RG16F),V===i.UNSIGNED_BYTE&&(ct=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ct=i.RG8UI),V===i.UNSIGNED_SHORT&&(ct=i.RG16UI),V===i.UNSIGNED_INT&&(ct=i.RG32UI),V===i.BYTE&&(ct=i.RG8I),V===i.SHORT&&(ct=i.RG16I),V===i.INT&&(ct=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),V===i.UNSIGNED_INT&&(ct=i.RGB32UI),V===i.BYTE&&(ct=i.RGB8I),V===i.SHORT&&(ct=i.RGB16I),V===i.INT&&(ct=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),V===i.UNSIGNED_INT&&(ct=i.RGBA32UI),V===i.BYTE&&(ct=i.RGBA8I),V===i.SHORT&&(ct=i.RGBA16I),V===i.INT&&(ct=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),b===i.RGBA){let $t=mt?ka:Ce.getTransfer(st);V===i.FLOAT&&(ct=i.RGBA32F),V===i.HALF_FLOAT&&(ct=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ct=$t===De?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function S(C,b){let V;return C?b===null||b===ji||b===Us?V=i.DEPTH24_STENCIL8:b===ei?V=i.DEPTH32F_STENCIL8:b===ur&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ji||b===Us?V=i.DEPTH_COMPONENT24:b===ei?V=i.DEPTH_COMPONENT32F:b===ur&&(V=i.DEPTH_COMPONENT16),V}function H(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ln&&C.minFilter!==ti?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function P(C){let b=C.target;b.removeEventListener("dispose",P),I(b),b.isVideoTexture&&h.delete(b)}function N(C){let b=C.target;b.removeEventListener("dispose",N),y(b)}function I(C){let b=n.get(C);if(b.__webglInit===void 0)return;let V=C.source,st=d.get(V);if(st){let mt=st[b.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&M(C),Object.keys(st).length===0&&d.delete(V)}n.remove(C)}function M(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let V=C.source,st=d.get(V);delete st[b.__cacheKey],a.memory.textures--}function y(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let mt=0;mt<b.__webglFramebuffer[st].length;mt++)i.deleteFramebuffer(b.__webglFramebuffer[st][mt]);else i.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)i.deleteFramebuffer(b.__webglFramebuffer[st]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=C.textures;for(let st=0,mt=V.length;st<mt;st++){let ct=n.get(V[st]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(V[st])}n.remove(C)}let D=0;function Z(){D=0}function g(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function k(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function q(C,b){let V=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){let st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(V,C,b);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function j(C,b){let V=n.get(C);if(C.version>0&&V.__version!==C.version){lt(V,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function yt(C,b){let V=n.get(C);if(C.version>0&&V.__version!==C.version){lt(V,C,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function tt(C,b){let V=n.get(C);if(C.version>0&&V.__version!==C.version){vt(V,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let Pt={[Ho]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},Dt={[Ln]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},Yt={[td]:i.NEVER,[ad]:i.ALWAYS,[ed]:i.LESS,[$h]:i.LEQUAL,[nd]:i.EQUAL,[rd]:i.GEQUAL,[id]:i.GREATER,[sd]:i.NOTEQUAL};function Zt(C,b){if(b.type===ei&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ti||b.magFilter===Ja||b.magFilter===Tr||b.magFilter===Ki||b.minFilter===ti||b.minFilter===Ja||b.minFilter===Tr||b.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Pt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Pt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Pt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Dt[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Dt[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Yt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ln||b.minFilter!==Tr&&b.minFilter!==Ki||b.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ge(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",P));let st=b.source,mt=d.get(st);mt===void 0&&(mt={},d.set(st,mt));let ct=k(b);if(ct!==C.__cacheKey){mt[ct]===void 0&&(mt[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),mt[ct].usedTimes++;let $t=mt[C.__cacheKey];$t!==void 0&&(mt[C.__cacheKey].usedTimes--,$t.usedTimes===0&&M(b)),C.__cacheKey=ct,C.__webglTexture=mt[ct].texture}return V}function lt(C,b,V){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let mt=ge(C,b),ct=b.source;e.bindTexture(st,C.__webglTexture,i.TEXTURE0+V);let $t=n.get(ct);if(ct.version!==$t.__version||mt===!0){e.activeTexture(i.TEXTURE0+V);let Ut=Ce.getPrimaries(Ce.workingColorSpace),Nt=b.colorSpace===Ci?null:Ce.getPrimaries(b.colorSpace),_e=b.colorSpace===Ci||Ut===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let wt=v(b.image,!1,s.maxTextureSize);wt=ee(b,wt);let Gt=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),ut=A(b.internalFormat,Gt,Vt,b.colorSpace,b.isVideoTexture);Zt(st,b);let Xt,re=b.mipmaps,he=b.isVideoTexture!==!0,ce=$t.__version===void 0||mt===!0,F=ct.dataReady,Ft=H(b,wt);if(b.isDepthTexture)ut=S(b.format===Ns,b.type),ce&&(he?e.texStorage2D(i.TEXTURE_2D,1,ut,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,ut,wt.width,wt.height,0,Gt,Vt,null));else if(b.isDataTexture)if(re.length>0){he&&ce&&e.texStorage2D(i.TEXTURE_2D,Ft,ut,re[0].width,re[0].height);for(let rt=0,pt=re.length;rt<pt;rt++)Xt=re[rt],he?F&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Xt.width,Xt.height,Gt,Vt,Xt.data):e.texImage2D(i.TEXTURE_2D,rt,ut,Xt.width,Xt.height,0,Gt,Vt,Xt.data);b.generateMipmaps=!1}else he?(ce&&e.texStorage2D(i.TEXTURE_2D,Ft,ut,wt.width,wt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,Gt,Vt,wt.data)):e.texImage2D(i.TEXTURE_2D,0,ut,wt.width,wt.height,0,Gt,Vt,wt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,ut,re[0].width,re[0].height,wt.depth);for(let rt=0,pt=re.length;rt<pt;rt++)if(Xt=re[rt],b.format!==Yn)if(Gt!==null)if(he){if(F)if(b.layerUpdates.size>0){let kt=Ah(Xt.width,Xt.height,b.format,b.type);for(let zt of b.layerUpdates){let se=Xt.data.subarray(zt*kt/Xt.data.BYTES_PER_ELEMENT,(zt+1)*kt/Xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,zt,Xt.width,Xt.height,1,Gt,se)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Xt.width,Xt.height,wt.depth,Gt,Xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,ut,Xt.width,Xt.height,wt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Xt.width,Xt.height,wt.depth,Gt,Vt,Xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,ut,Xt.width,Xt.height,wt.depth,0,Gt,Vt,Xt.data)}else{he&&ce&&e.texStorage2D(i.TEXTURE_2D,Ft,ut,re[0].width,re[0].height);for(let rt=0,pt=re.length;rt<pt;rt++)Xt=re[rt],b.format!==Yn?Gt!==null?he?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Xt.width,Xt.height,Gt,Xt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,ut,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?F&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Xt.width,Xt.height,Gt,Vt,Xt.data):e.texImage2D(i.TEXTURE_2D,rt,ut,Xt.width,Xt.height,0,Gt,Vt,Xt.data)}else if(b.isDataArrayTexture)if(he){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,ut,wt.width,wt.height,wt.depth),F)if(b.layerUpdates.size>0){let rt=Ah(wt.width,wt.height,b.format,b.type);for(let pt of b.layerUpdates){let kt=wt.data.subarray(pt*rt/wt.data.BYTES_PER_ELEMENT,(pt+1)*rt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,wt.width,wt.height,1,Gt,Vt,kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Gt,Vt,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,wt.width,wt.height,wt.depth,0,Gt,Vt,wt.data);else if(b.isData3DTexture)he?(ce&&e.texStorage3D(i.TEXTURE_3D,Ft,ut,wt.width,wt.height,wt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Gt,Vt,wt.data)):e.texImage3D(i.TEXTURE_3D,0,ut,wt.width,wt.height,wt.depth,0,Gt,Vt,wt.data);else if(b.isFramebufferTexture){if(ce)if(he)e.texStorage2D(i.TEXTURE_2D,Ft,ut,wt.width,wt.height);else{let rt=wt.width,pt=wt.height;for(let kt=0;kt<Ft;kt++)e.texImage2D(i.TEXTURE_2D,kt,ut,rt,pt,0,Gt,Vt,null),rt>>=1,pt>>=1}}else if(re.length>0){if(he&&ce){let rt=Rt(re[0]);e.texStorage2D(i.TEXTURE_2D,Ft,ut,rt.width,rt.height)}for(let rt=0,pt=re.length;rt<pt;rt++)Xt=re[rt],he?F&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Gt,Vt,Xt):e.texImage2D(i.TEXTURE_2D,rt,ut,Gt,Vt,Xt);b.generateMipmaps=!1}else if(he){if(ce){let rt=Rt(wt);e.texStorage2D(i.TEXTURE_2D,Ft,ut,rt.width,rt.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,Vt,wt)}else e.texImage2D(i.TEXTURE_2D,0,ut,Gt,Vt,wt);m(b)&&p(st),$t.__version=ct.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function vt(C,b,V){if(b.image.length!==6)return;let st=ge(C,b),mt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let ct=n.get(mt);if(mt.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+V);let $t=Ce.getPrimaries(Ce.workingColorSpace),Ut=b.colorSpace===Ci?null:Ce.getPrimaries(b.colorSpace),Nt=b.colorSpace===Ci||$t===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,wt=b.image[0]&&b.image[0].isDataTexture,Gt=[];for(let pt=0;pt<6;pt++)!_e&&!wt?Gt[pt]=v(b.image[pt],!0,s.maxCubemapSize):Gt[pt]=wt?b.image[pt].image:b.image[pt],Gt[pt]=ee(b,Gt[pt]);let Vt=Gt[0],ut=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type),re=A(b.internalFormat,ut,Xt,b.colorSpace),he=b.isVideoTexture!==!0,ce=ct.__version===void 0||st===!0,F=mt.dataReady,Ft=H(b,Vt);Zt(i.TEXTURE_CUBE_MAP,b);let rt;if(_e){he&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,re,Vt.width,Vt.height);for(let pt=0;pt<6;pt++){rt=Gt[pt].mipmaps;for(let kt=0;kt<rt.length;kt++){let zt=rt[kt];b.format!==Yn?ut!==null?he?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt,0,0,zt.width,zt.height,ut,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt,re,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt,0,0,zt.width,zt.height,ut,Xt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt,re,zt.width,zt.height,0,ut,Xt,zt.data)}}}else{if(rt=b.mipmaps,he&&ce){rt.length>0&&Ft++;let pt=Rt(Gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,re,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(wt){he?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Gt[pt].width,Gt[pt].height,ut,Xt,Gt[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,re,Gt[pt].width,Gt[pt].height,0,ut,Xt,Gt[pt].data);for(let kt=0;kt<rt.length;kt++){let se=rt[kt].image[pt].image;he?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt+1,0,0,se.width,se.height,ut,Xt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt+1,re,se.width,se.height,0,ut,Xt,se.data)}}else{he?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ut,Xt,Gt[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,re,ut,Xt,Gt[pt]);for(let kt=0;kt<rt.length;kt++){let zt=rt[kt];he?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt+1,0,0,ut,Xt,zt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt+1,re,ut,Xt,zt.image[pt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),ct.__version=mt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Wt(C,b,V,st,mt,ct){let $t=r.convert(V.format,V.colorSpace),Ut=r.convert(V.type),Nt=A(V.internalFormat,$t,Ut,V.colorSpace),_e=n.get(b),wt=n.get(V);if(wt.__renderTarget=b,!_e.__hasExternalTextures){let Gt=Math.max(1,b.width>>ct),Vt=Math.max(1,b.height>>ct);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,ct,Nt,Gt,Vt,b.depth,0,$t,Ut,null):e.texImage2D(mt,ct,Nt,Gt,Vt,0,$t,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,mt,wt.__webglTexture,0,gt(b)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,mt,wt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let st=b.depthTexture,mt=st&&st.isDepthTexture?st.type:null,ct=S(b.stencilBuffer,mt),$t=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=gt(b);ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,ct,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ct,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$t,i.RENDERBUFFER,C)}else{let st=b.textures;for(let mt=0;mt<st.length;mt++){let ct=st[mt],$t=r.convert(ct.format,ct.colorSpace),Ut=r.convert(ct.type),Nt=A(ct.internalFormat,$t,Ut,ct.colorSpace),_e=gt(b);V&&ft(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Nt,b.width,b.height):ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,Nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(b.depthTexture);st.__renderTarget=b,(!st.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);let mt=st.__webglTexture,ct=gt(b);if(b.depthTexture.format===Cs)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(b.depthTexture.format===Ns)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function O(C){let b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",mt)};st.addEventListener("dispose",mt),b.__depthDisposeCallback=mt}b.__boundDepthTexture=st}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");qt(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),Tt(b.__webglDepthbuffer[st],C,!1);else{let mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Tt(b.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(C,b,V){let st=n.get(C);b!==void 0&&Wt(st.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&O(C)}function et(C){let b=C.texture,V=n.get(C),st=n.get(b);C.addEventListener("dispose",N);let mt=C.textures,ct=C.isWebGLCubeRenderTarget===!0,$t=mt.length>1;if($t||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[Ut]=[];for(let Nt=0;Nt<b.mipmaps.length;Nt++)V.__webglFramebuffer[Ut][Nt]=i.createFramebuffer()}else V.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Ut=0;Ut<b.mipmaps.length;Ut++)V.__webglFramebuffer[Ut]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if($t)for(let Ut=0,Nt=mt.length;Ut<Nt;Ut++){let _e=n.get(mt[Ut]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ft(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ut=0;Ut<mt.length;Ut++){let Nt=mt[Ut];V.__webglColorRenderbuffer[Ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Ut]);let _e=r.convert(Nt.format,Nt.colorSpace),wt=r.convert(Nt.type),Gt=A(Nt.internalFormat,_e,wt,Nt.colorSpace,C.isXRRenderTarget===!0),Vt=gt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Gt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[Ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,b);for(let Ut=0;Ut<6;Ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let Nt=0;Nt<b.mipmaps.length;Nt++)Wt(V.__webglFramebuffer[Ut][Nt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Nt);else Wt(V.__webglFramebuffer[Ut],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let Ut=0,Nt=mt.length;Ut<Nt;Ut++){let _e=mt[Ut],wt=n.get(_e);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),Zt(i.TEXTURE_2D,_e),Wt(V.__webglFramebuffer,C,_e,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,0),m(_e)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ut=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,st.__webglTexture),Zt(Ut,b),b.mipmaps&&b.mipmaps.length>0)for(let Nt=0;Nt<b.mipmaps.length;Nt++)Wt(V.__webglFramebuffer[Nt],C,b,i.COLOR_ATTACHMENT0,Ut,Nt);else Wt(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Ut,0);m(b)&&p(Ut),e.unbindTexture()}C.depthBuffer&&O(C)}function it(C){let b=C.textures;for(let V=0,st=b.length;V<st;V++){let mt=b[V];if(m(mt)){let ct=w(C),$t=n.get(mt).__webglTexture;e.bindTexture(ct,$t),p(ct),e.unbindTexture()}}}let ht=[],E=[];function It(C){if(C.samples>0){if(ft(C)===!1){let b=C.textures,V=C.width,st=C.height,mt=i.COLOR_BUFFER_BIT,ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=n.get(C),Ut=b.length>1;if(Ut)for(let Nt=0;Nt<b.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Nt=0;Nt<b.length;Nt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Nt]);let _e=n.get(b[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,V,st,0,0,V,st,mt,i.NEAREST),l===!0&&(ht.length=0,E.length=0,ht.push(i.COLOR_ATTACHMENT0+Nt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ht.push(ct),E.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ut)for(let Nt=0;Nt<b.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Nt]);let _e=n.get(b[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,_e,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function gt(C){return Math.min(s.maxSamples,C.samples)}function ft(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dt(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function ee(C,b){let V=C.colorSpace,st=C.format,mt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Hs&&V!==Ci&&(Ce.getTransfer(V)===De?(st!==Yn||mt!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=g,this.resetTextureUnits=Z,this.setTexture2D=q,this.setTexture2DArray=j,this.setTexture3D=yt,this.setTextureCube=tt,this.rebindTextures=Y,this.setupRenderTarget=et,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=ft}function Q0(i,t){function e(n,s=Ci){let r,a=Ce.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.BYTE;if(n===Vh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===vr)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===Yn)return i.RGBA;if(n===Xh)return i.LUMINANCE;if(n===qh)return i.LUMINANCE_ALPHA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Jo||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Jo)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ko||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===ul||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sa)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===fl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ll=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},an=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},tg={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:eg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,v=new Dl,m=e.getContextAttributes(),p=null,w=null,A=[],S=[],H=new Ht,P=null,N=new vn;N.viewport=new Ye;let I=new vn;I.viewport=new Ye;let M=[N,I],y=new Ll,D=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let vt=A[lt];return vt===void 0&&(vt=new lr,A[lt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(lt){let vt=A[lt];return vt===void 0&&(vt=new lr,A[lt]=vt),vt.getGripSpace()},this.getHand=function(lt){let vt=A[lt];return vt===void 0&&(vt=new lr,A[lt]=vt),vt.getHandSpace()};function g(lt){let vt=S.indexOf(lt.inputSource);if(vt===-1)return;let Wt=A[vt];Wt!==void 0&&(Wt.update(lt.inputSource,lt.frame,c||a),Wt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function k(){s.removeEventListener("select",g),s.removeEventListener("selectstart",g),s.removeEventListener("selectend",g),s.removeEventListener("squeeze",g),s.removeEventListener("squeezestart",g),s.removeEventListener("squeezeend",g),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let lt=0;lt<A.length;lt++){let vt=S[lt];vt!==null&&(S[lt]=null,A[lt].disconnect(vt))}D=null,Z=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,w=null,ge.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",g),s.addEventListener("selectstart",g),s.addEventListener("selectend",g),s.addEventListener("squeeze",g),s.addEventListener("squeezestart",g),s.addEventListener("squeezeend",g),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(H),s.renderState.layers===void 0){let vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new di(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let vt=null,Wt=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?Ns:Cs,Wt=m.stencil?Us:ji);let qt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new di(d.textureWidth,d.textureHeight,{format:Yn,type:ui,depthTexture:new va(d.textureWidth,d.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(lt){for(let vt=0;vt<lt.removed.length;vt++){let Wt=lt.removed[vt],Tt=S.indexOf(Wt);Tt>=0&&(S[Tt]=null,A[Tt].disconnect(Wt))}for(let vt=0;vt<lt.added.length;vt++){let Wt=lt.added[vt],Tt=S.indexOf(Wt);if(Tt===-1){for(let O=0;O<A.length;O++)if(O>=S.length){S.push(Wt),Tt=O;break}else if(S[O]===null){S[O]=Wt,Tt=O;break}if(Tt===-1)break}let qt=A[Tt];qt&&qt.connect(Wt)}}let j=new B,yt=new B;function tt(lt,vt,Wt){j.setFromMatrixPosition(vt.matrixWorld),yt.setFromMatrixPosition(Wt.matrixWorld);let Tt=j.distanceTo(yt),qt=vt.projectionMatrix.elements,O=Wt.projectionMatrix.elements,Y=qt[14]/(qt[10]-1),et=qt[14]/(qt[10]+1),it=(qt[9]+1)/qt[5],ht=(qt[9]-1)/qt[5],E=(qt[8]-1)/qt[0],It=(O[8]+1)/O[0],gt=Y*E,ft=Y*It,dt=Tt/(-E+It),ee=dt*-E;if(vt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(ee),lt.translateZ(dt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),qt[10]===-1)lt.projectionMatrix.copy(vt.projectionMatrix),lt.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{let Rt=Y+dt,C=et+dt,b=gt-ee,V=ft+(Tt-ee),st=it*et/C*Rt,mt=ht*et/C*Rt;lt.projectionMatrix.makePerspective(b,V,st,mt,Rt,C),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function Pt(lt,vt){vt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(vt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let vt=lt.near,Wt=lt.far;v.texture!==null&&(v.depthNear>0&&(vt=v.depthNear),v.depthFar>0&&(Wt=v.depthFar)),y.near=I.near=N.near=vt,y.far=I.far=N.far=Wt,(D!==y.near||Z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,Z=y.far),N.layers.mask=lt.layers.mask|2,I.layers.mask=lt.layers.mask|4,y.layers.mask=N.layers.mask|I.layers.mask;let Tt=lt.parent,qt=y.cameras;Pt(y,Tt);for(let O=0;O<qt.length;O++)Pt(qt[O],Tt);qt.length===2?tt(y,N,I):y.projectionMatrix.copy(N.projectionMatrix),Dt(lt,y,Tt)};function Dt(lt,vt,Wt){Wt===null?lt.matrix.copy(vt.matrixWorld):(lt.matrix.copy(Wt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(vt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(vt.projectionMatrix),lt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=_l*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(lt){l=lt,d!==null&&(d.fixedFoveation=lt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Yt=null;function Zt(lt,vt){if(h=vt.getViewerPose(c||a),x=vt,h!==null){let Wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Tt=!1;Wt.length!==y.cameras.length&&(y.cameras.length=0,Tt=!0);for(let O=0;O<Wt.length;O++){let Y=Wt[O],et=null;if(f!==null)et=f.getViewport(Y);else{let ht=u.getViewSubImage(d,Y);et=ht.viewport,O===0&&(t.setRenderTargetTextures(w,ht.colorTexture,d.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(w))}let it=M[O];it===void 0&&(it=new vn,it.layers.enable(O),it.viewport=new Ye,M[O]=it),it.matrix.fromArray(Y.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Y.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(et.x,et.y,et.width,et.height),O===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Tt===!0&&y.cameras.push(it)}let qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")){let O=u.getDepthInformation(Wt[0]);O&&O.isValid&&O.texture&&v.init(t,O,s.renderState)}}for(let Wt=0;Wt<A.length;Wt++){let Tt=S[Wt],qt=A[Wt];Tt!==null&&qt!==void 0&&qt.update(Tt,vt,c||a)}Yt&&Yt(lt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),x=null}let ge=new tu;ge.setAnimationLoop(Zt),this.setAnimationLoop=function(lt){Yt=lt},this.dispose=function(){}}},qi=new bn,ig=new we;function sg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Qh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,A,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),A=w.envMap,S=w.envMapRotation;A&&(m.envMap.value=A,qi.copy(S),qi.x*=-1,qi.y*=-1,qi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(qi)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,A){let S=A.program;n.uniformBlockBinding(w,S)}function c(w,A){let S=s[w.id];S===void 0&&(x(w),S=h(w),s[w.id]=S,w.addEventListener("dispose",m));let H=A.program;n.updateUBOMapping(w,H);let P=t.render.frame;r[w.id]!==P&&(d(w),r[w.id]=P)}function h(w){let A=u();w.__bindingPointIndex=A;let S=i.createBuffer(),H=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,H,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let A=s[w.id],S=w.uniforms,H=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let P=0,N=S.length;P<N;P++){let I=Array.isArray(S[P])?S[P]:[S[P]];for(let M=0,y=I.length;M<y;M++){let D=I[M];if(f(D,P,M,H)===!0){let Z=D.__offset,g=Array.isArray(D.value)?D.value:[D.value],k=0;for(let q=0;q<g.length;q++){let j=g[q],yt=v(j);typeof j=="number"||typeof j=="boolean"?(D.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,Z+k,D.__data)):j.isMatrix3?(D.__data[0]=j.elements[0],D.__data[1]=j.elements[1],D.__data[2]=j.elements[2],D.__data[3]=0,D.__data[4]=j.elements[3],D.__data[5]=j.elements[4],D.__data[6]=j.elements[5],D.__data[7]=0,D.__data[8]=j.elements[6],D.__data[9]=j.elements[7],D.__data[10]=j.elements[8],D.__data[11]=0):(j.toArray(D.__data,k),k+=yt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,A,S,H){let P=w.value,N=A+"_"+S;if(H[N]===void 0)return typeof P=="number"||typeof P=="boolean"?H[N]=P:H[N]=P.clone(),!0;{let I=H[N];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return H[N]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function x(w){let A=w.uniforms,S=0,H=16;for(let N=0,I=A.length;N<I;N++){let M=Array.isArray(A[N])?A[N]:[A[N]];for(let y=0,D=M.length;y<D;y++){let Z=M[y],g=Array.isArray(Z.value)?Z.value:[Z.value];for(let k=0,q=g.length;k<q;k++){let j=g[k],yt=v(j),tt=S%H,Pt=tt%yt.boundary,Dt=tt+Pt;S+=Pt,Dt!==0&&H-Dt<yt.storage&&(S+=H-Dt),Z.__data=new Float32Array(yt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=S,S+=yt.storage}}}let P=S%H;return P>0&&(S+=H-P),w.__size=S,w.__cache={},this}function v(w){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function m(w){let A=w.target;A.removeEventListener("dispose",m);let S=a.indexOf(A.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ya=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,w=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Pi,this.toneMappingExposure=1;let S=this,H=!1,P=0,N=0,I=null,M=-1,y=null,D=new Ye,Z=new Ye,g=null,k=new ie(0),q=0,j=e.width,yt=e.height,tt=1,Pt=null,Dt=null,Yt=new Ye(0,0,j,yt),Zt=new Ye(0,0,j,yt),ge=!1,lt=new dr,vt=!1,Wt=!1,Tt=new we,qt=new we,O=new B,Y=new Ye,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ht(){return I===null?tt:1}let E=n;function It(T,W){return e.getContext(T,W)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ic}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),E===null){let W="webgl2";if(E=It(W,T),E===null)throw It(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let gt,ft,dt,ee,Rt,C,b,V,st,mt,ct,$t,Ut,Nt,_e,wt,Gt,Vt,ut,Xt,re,he,ce,F;function Ft(){gt=new bm(E),gt.init(),he=new Q0(E,gt),ft=new mm(E,gt,t,he),dt=new $0(E,gt),ft.reverseDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),ee=new Sm(E),Rt=new z0,C=new j0(E,gt,dt,Rt,ft,he,ee),b=new xm(S),V=new ym(S),st=new Id(E),ce=new fm(E,st),mt=new Mm(E,st,ee,ce),ct=new Em(E,mt,st,ee),ut=new Tm(E,ft,C),wt=new gm(Rt),$t=new F0(S,b,V,gt,ft,ce,wt),Ut=new sg(S,Rt),Nt=new B0,_e=new X0(gt),Vt=new dm(S,b,V,dt,ct,f,l),Gt=new Z0(S,ct,ft),F=new rg(E,ee,ft,dt),Xt=new pm(E,gt,ee),re=new wm(E,gt,ee),ee.programs=$t.programs,S.capabilities=ft,S.extensions=gt,S.properties=Rt,S.renderLists=Nt,S.shadowMap=Gt,S.state=dt,S.info=ee}Ft();let rt=new Ul(S,E);this.xr=rt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(T){T!==void 0&&(tt=T,this.setSize(j,yt,!1))},this.getSize=function(T){return T.set(j,yt)},this.setSize=function(T,W,K=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,yt=W,e.width=Math.floor(T*tt),e.height=Math.floor(W*tt),K===!0&&(e.style.width=T+"px",e.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(j*tt,yt*tt).floor()},this.setDrawingBufferSize=function(T,W,K){j=T,yt=W,tt=K,e.width=Math.floor(T*K),e.height=Math.floor(W*K),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Yt)},this.setViewport=function(T,W,K,Q){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,W,K,Q),dt.viewport(D.copy(Yt).multiplyScalar(tt).round())},this.getScissor=function(T){return T.copy(Zt)},this.setScissor=function(T,W,K,Q){T.isVector4?Zt.set(T.x,T.y,T.z,T.w):Zt.set(T,W,K,Q),dt.scissor(Z.copy(Zt).multiplyScalar(tt).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(T){dt.setScissorTest(ge=T)},this.setOpaqueSort=function(T){Pt=T},this.setTransparentSort=function(T){Dt=T},this.getClearColor=function(T){return T.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(T=!0,W=!0,K=!0){let Q=0;if(T){let G=!1;if(I!==null){let Et=I.texture.format;G=Et===dc||Et===uc||Et===hc}if(G){let Et=I.texture.type,Mt=Et===ui||Et===ji||Et===ur||Et===Us||Et===oc||Et===lc,Jt=Vt.getClearColor(),jt=Vt.getClearAlpha(),ue=Jt.r,fe=Jt.g,Qt=Jt.b;Mt?(x[0]=ue,x[1]=fe,x[2]=Qt,x[3]=jt,E.clearBufferuiv(E.COLOR,0,x)):(v[0]=ue,v[1]=fe,v[2]=Qt,v[3]=jt,E.clearBufferiv(E.COLOR,0,v))}else Q|=E.COLOR_BUFFER_BIT}W&&(Q|=E.DEPTH_BUFFER_BIT),K&&(Q|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Nt.dispose(),_e.dispose(),Rt.dispose(),b.dispose(),V.dispose(),ct.dispose(),ce.dispose(),F.dispose(),$t.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",xt),rt.removeEventListener("sessionend",Lt),Ct.stop()};function pt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let T=ee.autoReset,W=Gt.enabled,K=Gt.autoUpdate,Q=Gt.needsUpdate,G=Gt.type;Ft(),ee.autoReset=T,Gt.enabled=W,Gt.autoUpdate=K,Gt.needsUpdate=Q,Gt.type=G}function zt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let W=T.target;W.removeEventListener("dispose",se),z(W)}function z(T){at(T),Rt.remove(T)}function at(T){let W=Rt.get(T).programs;W!==void 0&&(W.forEach(function(K){$t.releaseProgram(K)}),T.isShaderMaterial&&$t.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,K,Q,G,Et){W===null&&(W=et);let Mt=G.isMesh&&G.matrixWorld.determinant()<0,Jt=Xa(T,W,K,Q,G);dt.setMaterial(Q,Mt);let jt=K.index,ue=1;if(Q.wireframe===!0){if(jt=mt.getWireframeAttribute(K),jt===void 0)return;ue=2}let fe=K.drawRange,Qt=K.attributes.position,ve=fe.start*ue,le=(fe.start+fe.count)*ue;Et!==null&&(ve=Math.max(ve,Et.start*ue),le=Math.min(le,(Et.start+Et.count)*ue)),jt!==null?(ve=Math.max(ve,0),le=Math.min(le,jt.count)):Qt!=null&&(ve=Math.max(ve,0),le=Math.min(le,Qt.count));let Pe=le-ve;if(Pe<0||Pe===1/0)return;ce.setup(G,Q,Jt,K,jt);let Ke,be=Xt;if(jt!==null&&(Ke=st.get(jt),be=re,be.setIndex(Ke)),G.isMesh)Q.wireframe===!0?(dt.setLineWidth(Q.wireframeLinewidth*ht()),be.setMode(E.LINES)):be.setMode(E.TRIANGLES);else if(G.isLine){let te=Q.linewidth;te===void 0&&(te=1),dt.setLineWidth(te*ht()),G.isLineSegments?be.setMode(E.LINES):G.isLineLoop?be.setMode(E.LINE_LOOP):be.setMode(E.LINE_STRIP)}else G.isPoints?be.setMode(E.POINTS):G.isSprite&&be.setMode(E.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)be.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let te=G._multiDrawStarts,On=G._multiDrawCounts,Ae=G._multiDrawCount,gn=jt?st.get(jt).bytesPerElement:1,$n=Rt.get(Q).currentProgram.getUniforms();for(let Ge=0;Ge<Ae;Ge++)$n.setValue(E,"_gl_DrawID",Ge),be.render(te[Ge]/gn,On[Ge])}else if(G.isInstancedMesh)be.renderInstances(ve,Pe,G.count);else if(K.isInstancedBufferGeometry){let te=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,On=Math.min(K.instanceCount,te);be.renderInstances(ve,Pe,On)}else be.render(ve,Pe)};function J(T,W,K){T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,Ee(T,W,K),T.side=Di,T.needsUpdate=!0,Ee(T,W,K),T.side=yn):Ee(T,W,K)}this.compile=function(T,W,K=null){K===null&&(K=T),p=_e.get(K),p.init(W),A.push(p),K.traverseVisible(function(G){G.isLight&&G.layers.test(W.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),T!==K&&T.traverseVisible(function(G){G.isLight&&G.layers.test(W.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Q=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Et=G.material;if(Et)if(Array.isArray(Et))for(let Mt=0;Mt<Et.length;Mt++){let Jt=Et[Mt];J(Jt,K,G),Q.add(Jt)}else J(Et,K,G),Q.add(Et)}),A.pop(),p=null,Q},this.compileAsync=function(T,W,K=null){let Q=this.compile(T,W,K);return new Promise(G=>{function Et(){if(Q.forEach(function(Mt){Rt.get(Mt).currentProgram.isReady()&&Q.delete(Mt)}),Q.size===0){G(T);return}setTimeout(Et,10)}gt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let nt=null;function ot(T){nt&&nt(T)}function xt(){Ct.stop()}function Lt(){Ct.start()}let Ct=new tu;Ct.setAnimationLoop(ot),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(T){nt=T,rt.setAnimationLoop(T),T===null?Ct.stop():Ct.start()},rt.addEventListener("sessionstart",xt),rt.addEventListener("sessionend",Lt),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(W),W=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,W,I),p=_e.get(T,A.length),p.init(W),A.push(p),qt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),lt.setFromProjectionMatrix(qt),Wt=this.localClippingEnabled,vt=wt.init(this.clippingPlanes,Wt),m=Nt.get(T,w.length),m.init(),w.push(m),rt.enabled===!0&&rt.isPresenting===!0){let Et=S.xr.getDepthSensingMesh();Et!==null&&ae(Et,W,-1/0,S.sortObjects)}ae(T,W,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(Pt,Dt),it=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,it&&Vt.addToRenderList(m,T),this.info.render.frame++,vt===!0&&wt.beginShadows();let K=p.state.shadowsArray;Gt.render(K,T,W),vt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,G=m.transmissive;if(p.setupLights(),W.isArrayCamera){let Et=W.cameras;if(G.length>0)for(let Mt=0,Jt=Et.length;Mt<Jt;Mt++){let jt=Et[Mt];ke(Q,G,T,jt)}it&&Vt.render(T);for(let Mt=0,Jt=Et.length;Mt<Jt;Mt++){let jt=Et[Mt];Re(m,T,jt,jt.viewport)}}else G.length>0&&ke(Q,G,T,W),it&&Vt.render(T),Re(m,T,W);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(S,T,W),ce.resetDefaultState(),M=-1,y=null,A.pop(),A.length>0?(p=A[A.length-1],vt===!0&&wt.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ae(T,W,K,Q){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||lt.intersectsSprite(T)){Q&&Y.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qt);let Mt=ct.update(T),Jt=T.material;Jt.visible&&m.push(T,Mt,Jt,K,Y.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||lt.intersectsObject(T))){let Mt=ct.update(T),Jt=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Y.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Y.copy(Mt.boundingSphere.center)),Y.applyMatrix4(T.matrixWorld).applyMatrix4(qt)),Array.isArray(Jt)){let jt=Mt.groups;for(let ue=0,fe=jt.length;ue<fe;ue++){let Qt=jt[ue],ve=Jt[Qt.materialIndex];ve&&ve.visible&&m.push(T,Mt,ve,K,Y.z,Qt)}}else Jt.visible&&m.push(T,Mt,Jt,K,Y.z,null)}}let Et=T.children;for(let Mt=0,Jt=Et.length;Mt<Jt;Mt++)ae(Et[Mt],W,K,Q)}function Re(T,W,K,Q){let G=T.opaque,Et=T.transmissive,Mt=T.transparent;p.setupLightsView(K),vt===!0&&wt.setGlobalState(S.clippingPlanes,K),Q&&dt.viewport(D.copy(Q)),G.length>0&&Cn(G,W,K),Et.length>0&&Cn(Et,W,K),Mt.length>0&&Cn(Mt,W,K),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ke(T,W,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new di(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?vr:ui,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let Et=p.state.transmissionRenderTarget[Q.id],Mt=Q.viewport||D;Et.setSize(Mt.z,Mt.w);let Jt=S.getRenderTarget();S.setRenderTarget(Et),S.getClearColor(k),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),it&&Vt.render(K);let jt=S.toneMapping;S.toneMapping=Pi;let ue=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),vt===!0&&wt.setGlobalState(S.clippingPlanes,Q),Cn(T,K,Q),C.updateMultisampleRenderTarget(Et),C.updateRenderTargetMipmap(Et),gt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Qt=0,ve=W.length;Qt<ve;Qt++){let le=W[Qt],Pe=le.object,Ke=le.geometry,be=le.material,te=le.group;if(be.side===yn&&Pe.layers.test(Q.layers)){let On=be.side;be.side=fn,be.needsUpdate=!0,zn(Pe,K,Q,Ke,be,te),be.side=On,be.needsUpdate=!0,fe=!0}}fe===!0&&(C.updateMultisampleRenderTarget(Et),C.updateRenderTargetMipmap(Et))}S.setRenderTarget(Jt),S.setClearColor(k,q),ue!==void 0&&(Q.viewport=ue),S.toneMapping=jt}function Cn(T,W,K){let Q=W.isScene===!0?W.overrideMaterial:null;for(let G=0,Et=T.length;G<Et;G++){let Mt=T[G],Jt=Mt.object,jt=Mt.geometry,ue=Q===null?Mt.material:Q,fe=Mt.group;Jt.layers.test(K.layers)&&zn(Jt,W,K,jt,ue,fe)}}function zn(T,W,K,Q,G,Et){T.onBeforeRender(S,W,K,Q,G,Et),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(S,W,K,Q,T,Et),G.transparent===!0&&G.side===yn&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,S.renderBufferDirect(K,W,Q,G,T,Et),G.side=Di,G.needsUpdate=!0,S.renderBufferDirect(K,W,Q,G,T,Et),G.side=yn):S.renderBufferDirect(K,W,Q,G,T,Et),T.onAfterRender(S,W,K,Q,G,Et)}function Ee(T,W,K){W.isScene!==!0&&(W=et);let Q=Rt.get(T),G=p.state.lights,Et=p.state.shadowsArray,Mt=G.state.version,Jt=$t.getParameters(T,G.state,Et,W,K),jt=$t.getProgramCacheKey(Jt),ue=Q.programs;Q.environment=T.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(T.isMeshStandardMaterial?V:b).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,ue===void 0&&(T.addEventListener("dispose",se),ue=new Map,Q.programs=ue);let fe=ue.get(jt);if(fe!==void 0){if(Q.currentProgram===fe&&Q.lightsStateVersion===Mt)return Mn(T,Jt),fe}else Jt.uniforms=$t.getUniforms(T),T.onBeforeCompile(Jt,S),fe=$t.acquireProgram(Jt,jt),ue.set(jt,fe),Q.uniforms=Jt.uniforms;let Qt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Qt.clippingPlanes=wt.uniform),Mn(T,Jt),Q.needsLights=Sr(T),Q.lightsStateVersion=Mt,Q.needsLights&&(Qt.ambientLightColor.value=G.state.ambient,Qt.lightProbe.value=G.state.probe,Qt.directionalLights.value=G.state.directional,Qt.directionalLightShadows.value=G.state.directionalShadow,Qt.spotLights.value=G.state.spot,Qt.spotLightShadows.value=G.state.spotShadow,Qt.rectAreaLights.value=G.state.rectArea,Qt.ltc_1.value=G.state.rectAreaLTC1,Qt.ltc_2.value=G.state.rectAreaLTC2,Qt.pointLights.value=G.state.point,Qt.pointLightShadows.value=G.state.pointShadow,Qt.hemisphereLights.value=G.state.hemi,Qt.directionalShadowMap.value=G.state.directionalShadowMap,Qt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Qt.spotShadowMap.value=G.state.spotShadowMap,Qt.spotLightMatrix.value=G.state.spotLightMatrix,Qt.spotLightMap.value=G.state.spotLightMap,Qt.pointShadowMap.value=G.state.pointShadowMap,Qt.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=fe,Q.uniformsList=null,fe}function Xs(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=Is.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Mn(T,W){let K=Rt.get(T);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Xa(T,W,K,Q,G){W.isScene!==!0&&(W=et),C.resetTextureUnits();let Et=W.fog,Mt=Q.isMeshStandardMaterial?W.environment:null,Jt=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Hs,jt=(Q.isMeshStandardMaterial?V:b).get(Q.envMap||Mt),ue=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,fe=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Qt=!!K.morphAttributes.position,ve=!!K.morphAttributes.normal,le=!!K.morphAttributes.color,Pe=Pi;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Pe=S.toneMapping);let Ke=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,be=Ke!==void 0?Ke.length:0,te=Rt.get(Q),On=p.state.lights;if(vt===!0&&(Wt===!0||T!==y)){let hn=T===y&&Q.id===M;wt.setState(Q,T,hn)}let Ae=!1;Q.version===te.__version?(te.needsLights&&te.lightsStateVersion!==On.state.version||te.outputColorSpace!==Jt||G.isBatchedMesh&&te.batching===!1||!G.isBatchedMesh&&te.batching===!0||G.isBatchedMesh&&te.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&te.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&te.instancing===!1||!G.isInstancedMesh&&te.instancing===!0||G.isSkinnedMesh&&te.skinning===!1||!G.isSkinnedMesh&&te.skinning===!0||G.isInstancedMesh&&te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&te.instancingMorph===!1&&G.morphTexture!==null||te.envMap!==jt||Q.fog===!0&&te.fog!==Et||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==wt.numPlanes||te.numIntersection!==wt.numIntersection)||te.vertexAlphas!==ue||te.vertexTangents!==fe||te.morphTargets!==Qt||te.morphNormals!==ve||te.morphColors!==le||te.toneMapping!==Pe||te.morphTargetsCount!==be)&&(Ae=!0):(Ae=!0,te.__version=Q.version);let gn=te.currentProgram;Ae===!0&&(gn=Ee(Q,W,G));let $n=!1,Ge=!1,Kn=!1,Le=gn.getUniforms(),nn=te.uniforms;if(dt.useProgram(gn.program)&&($n=!0,Ge=!0,Kn=!0),Q.id!==M&&(M=Q.id,Ge=!0),$n||y!==T){dt.buffers.depth.getReversed()?(Tt.copy(T.projectionMatrix),hd(Tt),ud(Tt),Le.setValue(E,"projectionMatrix",Tt)):Le.setValue(E,"projectionMatrix",T.projectionMatrix),Le.setValue(E,"viewMatrix",T.matrixWorldInverse);let Hn=Le.map.cameraPosition;Hn!==void 0&&Hn.setValue(E,O.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&Le.setValue(E,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Le.setValue(E,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Ge=!0,Kn=!0)}if(G.isSkinnedMesh){Le.setOptional(E,G,"bindMatrix"),Le.setOptional(E,G,"bindMatrixInverse");let hn=G.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Le.setValue(E,"boneTexture",hn.boneTexture,C))}G.isBatchedMesh&&(Le.setOptional(E,G,"batchingTexture"),Le.setValue(E,"batchingTexture",G._matricesTexture,C),Le.setOptional(E,G,"batchingIdTexture"),Le.setValue(E,"batchingIdTexture",G._indirectTexture,C),Le.setOptional(E,G,"batchingColorTexture"),G._colorsTexture!==null&&Le.setValue(E,"batchingColorTexture",G._colorsTexture,C));let zi=K.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&ut.update(G,K,gn),(Ge||te.receiveShadow!==G.receiveShadow)&&(te.receiveShadow=G.receiveShadow,Le.setValue(E,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(nn.envMap.value=jt,nn.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(nn.envMapIntensity.value=W.environmentIntensity),Ge&&(Le.setValue(E,"toneMappingExposure",S.toneMappingExposure),te.needsLights&&Fi(nn,Kn),Et&&Q.fog===!0&&Ut.refreshFogUniforms(nn,Et),Ut.refreshMaterialUniforms(nn,Q,tt,yt,p.state.transmissionRenderTarget[T.id]),Is.upload(E,Xs(te),nn,C)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Is.upload(E,Xs(te),nn,C),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Le.setValue(E,"center",G.center),Le.setValue(E,"modelViewMatrix",G.modelViewMatrix),Le.setValue(E,"normalMatrix",G.normalMatrix),Le.setValue(E,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let hn=Q.uniformsGroups;for(let Hn=0,Wn=hn.length;Hn<Wn;Hn++){let qs=hn[Hn];F.update(qs,gn),F.bind(qs,gn)}}return gn}function Fi(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function Sr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,W,K){Rt.get(T.texture).__webglTexture=W,Rt.get(T.depthTexture).__webglTexture=K;let Q=Rt.get(T);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,W){let K=Rt.get(T);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,K=0){I=T,P=W,N=K;let Q=!0,G=null,Et=!1,Mt=!1;if(T){let jt=Rt.get(T);if(jt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(E.FRAMEBUFFER,null),Q=!1;else if(jt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(jt.__hasExternalTextures)C.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(jt.__boundDepthTexture!==Qt){if(Qt!==null&&Rt.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let ue=T.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(Mt=!0);let fe=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(fe[W])?G=fe[W][K]:G=fe[W],Et=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?G=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(fe)?G=fe[K]:G=fe,D.copy(T.viewport),Z.copy(T.scissor),g=T.scissorTest}else D.copy(Yt).multiplyScalar(tt).floor(),Z.copy(Zt).multiplyScalar(tt).floor(),g=ge;if(dt.bindFramebuffer(E.FRAMEBUFFER,G)&&Q&&dt.drawBuffers(T,G),dt.viewport(D),dt.scissor(Z),dt.setScissorTest(g),Et){let jt=Rt.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+W,jt.__webglTexture,K)}else if(Mt){let jt=Rt.get(T.texture),ue=W||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,jt.__webglTexture,K||0,ue)}M=-1},this.readRenderTargetPixels=function(T,W,K,Q,G,Et,Mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Jt=Jt[Mt]),Jt){dt.bindFramebuffer(E.FRAMEBUFFER,Jt);try{let jt=T.texture,ue=jt.format,fe=jt.type;if(!ft.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-Q&&K>=0&&K<=T.height-G&&E.readPixels(W,K,Q,G,he.convert(ue),he.convert(fe),Et)}finally{let jt=I!==null?Rt.get(I).__webglFramebuffer:null;dt.bindFramebuffer(E.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(T,W,K,Q,G,Et,Mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Jt=Jt[Mt]),Jt){let jt=T.texture,ue=jt.format,fe=jt.type;if(!ft.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=T.width-Q&&K>=0&&K<=T.height-G){dt.bindFramebuffer(E.FRAMEBUFFER,Jt);let Qt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Qt),E.bufferData(E.PIXEL_PACK_BUFFER,Et.byteLength,E.STREAM_READ),E.readPixels(W,K,Q,G,he.convert(ue),he.convert(fe),0);let ve=I!==null?Rt.get(I).__webglFramebuffer:null;dt.bindFramebuffer(E.FRAMEBUFFER,ve);let le=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await cd(E,le,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Qt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Et),E.deleteBuffer(Qt),E.deleteSync(le),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,W=null,K=0){T.isTexture!==!0&&(ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1]);let Q=Math.pow(2,-K),G=Math.floor(T.image.width*Q),Et=Math.floor(T.image.height*Q),Mt=W!==null?W.x:0,Jt=W!==null?W.y:0;C.setTexture2D(T,0),E.copyTexSubImage2D(E.TEXTURE_2D,K,0,0,Mt,Jt,G,Et),dt.unbindTexture()},this.copyTextureToTexture=function(T,W,K=null,Q=null,G=0){T.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,T=arguments[1],W=arguments[2],G=arguments[3]||0,K=null);let Et,Mt,Jt,jt,ue,fe,Qt,ve,le,Pe=T.isCompressedTexture?T.mipmaps[G]:T.image;K!==null?(Et=K.max.x-K.min.x,Mt=K.max.y-K.min.y,Jt=K.isBox3?K.max.z-K.min.z:1,jt=K.min.x,ue=K.min.y,fe=K.isBox3?K.min.z:0):(Et=Pe.width,Mt=Pe.height,Jt=Pe.depth||1,jt=0,ue=0,fe=0),Q!==null?(Qt=Q.x,ve=Q.y,le=Q.z):(Qt=0,ve=0,le=0);let Ke=he.convert(W.format),be=he.convert(W.type),te;W.isData3DTexture?(C.setTexture3D(W,0),te=E.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(C.setTexture2DArray(W,0),te=E.TEXTURE_2D_ARRAY):(C.setTexture2D(W,0),te=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,W.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,W.unpackAlignment);let On=E.getParameter(E.UNPACK_ROW_LENGTH),Ae=E.getParameter(E.UNPACK_IMAGE_HEIGHT),gn=E.getParameter(E.UNPACK_SKIP_PIXELS),$n=E.getParameter(E.UNPACK_SKIP_ROWS),Ge=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Pe.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Pe.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,jt),E.pixelStorei(E.UNPACK_SKIP_ROWS,ue),E.pixelStorei(E.UNPACK_SKIP_IMAGES,fe);let Kn=T.isDataArrayTexture||T.isData3DTexture,Le=W.isDataArrayTexture||W.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let nn=Rt.get(T),zi=Rt.get(W),hn=Rt.get(nn.__renderTarget),Hn=Rt.get(zi.__renderTarget);dt.bindFramebuffer(E.READ_FRAMEBUFFER,hn.__webglFramebuffer),dt.bindFramebuffer(E.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Wn=0;Wn<Jt;Wn++)Kn&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,G,fe+Wn),T.isDepthTexture?(Le&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Rt.get(W).__webglTexture,G,le+Wn),E.blitFramebuffer(jt,ue,Et,Mt,Qt,ve,Et,Mt,E.DEPTH_BUFFER_BIT,E.NEAREST)):Le?E.copyTexSubImage3D(te,G,Qt,ve,le+Wn,jt,ue,Et,Mt):E.copyTexSubImage2D(te,G,Qt,ve,le+Wn,jt,ue,Et,Mt);dt.bindFramebuffer(E.READ_FRAMEBUFFER,null),dt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Le?T.isDataTexture||T.isData3DTexture?E.texSubImage3D(te,G,Qt,ve,le,Et,Mt,Jt,Ke,be,Pe.data):W.isCompressedArrayTexture?E.compressedTexSubImage3D(te,G,Qt,ve,le,Et,Mt,Jt,Ke,Pe.data):E.texSubImage3D(te,G,Qt,ve,le,Et,Mt,Jt,Ke,be,Pe):T.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,G,Qt,ve,Et,Mt,Ke,be,Pe.data):T.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,G,Qt,ve,Pe.width,Pe.height,Ke,Pe.data):E.texSubImage2D(E.TEXTURE_2D,G,Qt,ve,Et,Mt,Ke,be,Pe);E.pixelStorei(E.UNPACK_ROW_LENGTH,On),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ae),E.pixelStorei(E.UNPACK_SKIP_PIXELS,gn),E.pixelStorei(E.UNPACK_SKIP_ROWS,$n),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ge),G===0&&W.generateMipmaps&&E.generateMipmap(te),dt.unbindTexture()},this.copyTextureToTexture3D=function(T,W,K=null,Q=null,G=0){return T.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Q=arguments[1]||null,T=arguments[2],W=arguments[3],G=arguments[4]||0),ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,W,K,Q,G)},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){P=0,N=0,I=null,dt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var ba=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ma=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},wa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xl,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new B,fr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pr=class extends pi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bs,er=new B,Ms=new B,ws=new B,Ss=new Ht,nr=new Ht,ru=new we,qr=new B,ir=new B,Yr=new B,Ch=new Ht,Eo=new Ht,Rh=new Ht,Sa=class extends on{constructor(t=new pr){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wa(e,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new fr(n,3,0,!1)),bs.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=bs,this.material=t,this.center=new Ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),ru.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Zr(qr.set(-.5,-.5,0),ws,a,Ms,s,r),Zr(ir.set(.5,-.5,0),ws,a,Ms,s,r),Zr(Yr.set(.5,.5,0),ws,a,Ms,s,r),Ch.set(0,0),Eo.set(1,0),Rh.set(1,1);let o=t.ray.intersectTriangle(qr,ir,Yr,!1,er);if(o===null&&(Zr(ir.set(-.5,.5,0),ws,a,Ms,s,r),Eo.set(0,1),o=t.ray.intersectTriangle(qr,Yr,ir,!1,er),o===null))return;let l=t.ray.origin.distanceTo(er);l<t.near||l>t.far||e.push({distance:l,point:er.clone(),uv:Ri.getInterpolation(er,qr,ir,Yr,Ch,Eo,Rh,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Zr(i,t,e,n,s,r){Ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(nr.x=r*Ss.x-s*Ss.y,nr.y=s*Ss.x+r*Ss.y):nr.copy(Ss),i.copy(t),i.x+=nr.x,i.y+=nr.y,i.applyMatrix4(ru)}var Nl=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ln,h=Ln,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new we,Ih=new we,Jr=[],Ph=new fi,ag=new we,sr=new Ze,rr=new Ni,gr=class extends Ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),Ph.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Ph)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),rr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Ih.multiplyMatrices(n,Ts),sr.matrixWorld=Ih,sr.raycast(t,Jr);for(let a=0,o=Jr.length;a<o;a++){let l=Jr[a];l.instanceId=r,l.object=this,e.push(l)}Jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nl(new Float32Array(s*this.count),s,this.count,cc,ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ts=class extends pi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lh=new we,Fl=new ua,$r=new Ni,Kr=new B,Os=class extends on{constructor(t=new We,e=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(s),$r.radius+=r,t.ray.intersectsSphere($r)===!1)return;Lh.copy(s).invert(),Fl.copy(t.ray).applyMatrix4(Lh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,v=f;x<v;x++){let m=c.getX(x);Kr.fromBufferAttribute(u,m),Dh(Kr,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,v=f;x<v;x++)Kr.fromBufferAttribute(u,x),Dh(Kr,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dh(i,t,e,n,s,r,a){let o=Fl.distanceSqToPoint(i);if(o<e){let l=new B;Fl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Bs=class extends Sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ht:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],a=[],o=new B,l=new we;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(rn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(rn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xr=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends xr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var jr=new B,Ao=new pc,Co=new pc,Ro=new pc,Ol=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(jr.subVectors(s[0],s[1]).add(s[0]),c=jr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Ao.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,v,m),Co.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,v,m),Ro.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Co.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ro.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ao.calc(l),Co.calc(l),Ro.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function og(i,t){let e=1-i;return e*e*t}function lg(i,t){return 2*(1-i)*i*t}function cg(i,t){return i*i*t}function cr(i,t,e,n){return og(i,t)+lg(i,e)+cg(i,n)}function hg(i,t){let e=1-i;return e*e*e*t}function ug(i,t){let e=1-i;return 3*e*e*i*t}function dg(i,t){return 3*(1-i)*i*i*t}function fg(i,t){return i*i*i*t}function hr(i,t,e,n,s){return hg(i,t)+ug(i,e)+dg(i,n)+fg(i,s)}var Ta=class extends kn{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends kn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y),hr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends kn{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends kn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends kn{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends kn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y),cr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Uh(o,l.x,c.x,h.x,u.x),Uh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},Nh=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:Ol,CubicBezierCurve:Ta,CubicBezierCurve3:Bl,EllipseCurve:xr,LineCurve:Ea,LineCurve3:kl,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Vl,SplineCurve:Ca}),Hl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nh[s.type]().fromJSON(s))}return this}},Wl=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ea(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Aa(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ta(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s),new Ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ca(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new xr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gl=class i extends We{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=rn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new B,d=new Ht,f=new B,x=new B,v=new B,m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(x)}for(let w=0;w<=e;w++){let A=n+w*h*s,S=Math.sin(A),H=Math.cos(A);for(let P=0;P<=t.length-1;P++){u.x=t[P].x*S,u.y=t[P].y,u.z=t[P].x*H,a.push(u.x,u.y,u.z),d.x=w/e,d.y=P/(t.length-1),o.push(d.x,d.y);let N=l[3*P+0]*S,I=l[3*P+1],M=l[3*P+0]*H;c.push(N,I,M)}}for(let w=0;w<e;w++)for(let A=0;A<t.length-1;A++){let S=A+w*t.length,H=S,P=S+t.length,N=S+t.length+1,I=S+1;r.push(H,P,I),r.push(N,I,P)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ra=class i extends Gl{constructor(t=1,e=1,n=4,s=8){let r=new Wl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},_r=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new Ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ks=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,v=[],m=n/2,p=0;w(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(f,2));function w(){let S=new B,H=new B,P=0,N=(e-t)/n;for(let I=0;I<=r;I++){let M=[],y=I/r,D=y*(e-t)+t;for(let Z=0;Z<=s;Z++){let g=Z/s,k=g*l+o,q=Math.sin(k),j=Math.cos(k);H.x=D*q,H.y=-y*n+m,H.z=D*j,u.push(H.x,H.y,H.z),S.set(q,N,j).normalize(),d.push(S.x,S.y,S.z),f.push(g,1-y),M.push(x++)}v.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let y=v[M][I],D=v[M+1][I],Z=v[M+1][I+1],g=v[M][I+1];(t>0||M!==0)&&(h.push(y,D,g),P+=3),(e>0||M!==r-1)&&(h.push(D,Z,g),P+=3)}c.addGroup(p,P,0),p+=P}function A(S){let H=x,P=new Ht,N=new B,I=0,M=S===!0?t:e,y=S===!0?1:-1;for(let Z=1;Z<=s;Z++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),x++;let D=x;for(let Z=0;Z<=s;Z++){let k=Z/s*l+o,q=Math.cos(k),j=Math.sin(k);N.x=M*j,N.y=m*y,N.z=M*q,u.push(N.x,N.y,N.z),d.push(0,y,0),P.x=q*.5+.5,P.y=j*.5*y+.5,f.push(P.x,P.y),x++}for(let Z=0;Z<s;Z++){let g=H+Z,k=D+Z;S===!0?h.push(k,k+1,g):h.push(k+1,k,g),I+=3}c.addGroup(p,I,S===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ia=class i extends ks{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pa=class i extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let A=new B,S=new B,H=new B;for(let P=0;P<e.length;P+=3)f(e[P+0],A),f(e[P+1],S),f(e[P+2],H),l(A,S,H,w)}function l(w,A,S,H){let P=H+1,N=[];for(let I=0;I<=P;I++){N[I]=[];let M=w.clone().lerp(S,I/P),y=A.clone().lerp(S,I/P),D=P-I;for(let Z=0;Z<=D;Z++)Z===0&&I===P?N[I][Z]=M:N[I][Z]=M.clone().lerp(y,Z/D)}for(let I=0;I<P;I++)for(let M=0;M<2*(P-I)-1;M++){let y=Math.floor(M/2);M%2===0?(d(N[I][y+1]),d(N[I+1][y]),d(N[I][y])):(d(N[I][y+1]),d(N[I+1][y+1]),d(N[I+1][y]))}}function c(w){let A=new B;for(let S=0;S<r.length;S+=3)A.x=r[S+0],A.y=r[S+1],A.z=r[S+2],A.normalize().multiplyScalar(w),r[S+0]=A.x,r[S+1]=A.y,r[S+2]=A.z}function h(){let w=new B;for(let A=0;A<r.length;A+=3){w.x=r[A+0],w.y=r[A+1],w.z=r[A+2];let S=m(w)/2/Math.PI+.5,H=p(w)/Math.PI+.5;a.push(S,1-H)}x(),u()}function u(){for(let w=0;w<a.length;w+=6){let A=a[w+0],S=a[w+2],H=a[w+4],P=Math.max(A,S,H),N=Math.min(A,S,H);P>.9&&N<.1&&(A<.2&&(a[w+0]+=1),S<.2&&(a[w+2]+=1),H<.2&&(a[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,A){let S=w*3;A.x=t[S+0],A.y=t[S+1],A.z=t[S+2]}function x(){let w=new B,A=new B,S=new B,H=new B,P=new Ht,N=new Ht,I=new Ht;for(let M=0,y=0;M<r.length;M+=9,y+=6){w.set(r[M+0],r[M+1],r[M+2]),A.set(r[M+3],r[M+4],r[M+5]),S.set(r[M+6],r[M+7],r[M+8]),P.set(a[y+0],a[y+1]),N.set(a[y+2],a[y+3]),I.set(a[y+4],a[y+5]),H.copy(w).add(A).add(S).divideScalar(3);let D=m(H);v(P,y+0,w,D),v(N,y+2,A,D),v(I,y+4,S,D)}}function v(w,A,S,H){H<0&&w.x===1&&(a[A]=w.x-1),S.x===0&&S.z===0&&(a[A]=H/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},pn=class i extends Pa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var La=class i extends Pa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Da=class i extends We{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new B,x=new Ht;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let w=p+m,A=w,S=w+n+1,H=w+n+2,P=w+1;o.push(A,S,P),o.push(S,H,P)}}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Tn=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,d=new B,f=[],x=[],v=[],m=[];for(let p=0;p<=n;p++){let w=[],A=p/n,S=0;p===0&&a===0?S=.5/e:p===n&&l===Math.PI&&(S=-.5/e);for(let H=0;H<=e;H++){let P=H/e;u.x=-t*Math.cos(s+P*r)*Math.sin(a+A*o),u.y=t*Math.cos(a+A*o),u.z=t*Math.sin(s+P*r)*Math.sin(a+A*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(P+S,1-A),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let A=h[p][w+1],S=h[p][w],H=h[p+1][w],P=h[p+1][w+1];(p!==0||a>0)&&f.push(A,S,P),(p!==n-1||l<Math.PI)&&f.push(S,H,P)}this.setIndex(f),this.setAttribute("position",new Se(x,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ua=class i extends We{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){let v=x/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){let v=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,w=(s+1)*f+x;a.push(v,m,w),a.push(m,p,w)}this.setIndex(a),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var es=class extends pi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends Vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,o=2*e-n;break;case Nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:a=t,l=2*n-e;break;case Nc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),v=x*x,m=v*x,p=-d*m+2*d*v-d*x,w=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,A=(-1-f)*m+(1.5+f)*v+.5*x,S=f*m-f*v;for(let H=0;H!==o;++H)r[H]=p*a[h+H]+w*a[c+H]+A*a[l+H]+S*a[u+H];return r}},ql=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Yl=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let v=e[u+x];if(v!==e[d+x]||v!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=gl;var ns=class extends Zn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=aa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Zn{};Zl.prototype.ValueTypeName="color";var Jl=class extends Zn{};Jl.prototype.ValueTypeName="number";var $l=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Na=class extends Zn{InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Zn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=aa;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Zn{};Kl.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},mg=new jl,Ql=class{constructor(t){this.manager=t!==void 0?t:mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},za=class extends Fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Io=new we,Fh=new B,zh=new B,tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fh),zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zh),e.updateMatrixWorld(),Io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ec=class extends tc{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new ec}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mc="\\[\\]\\.:\\/",gg=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",xg="[^"+mc.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",gc),vg=/(WCOD+)?/.source.replace("WCOD",xg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),Mg=new RegExp("^"+_g+vg+yg+bg+"$"),wg=["material","materials","bones","map"],nc=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(t){let e=Mg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=nc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ig=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ic}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ic);function ou(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new We,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=au(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let x=au(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function au(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new He(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let v=h.getComponent(d,x);o.setComponent(d+u,x,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Jn=118,mn=-1.25,Be={town:[0,0,"เมืองลูมินาร์"],meadow:[6,62,"ทุ่งลมพลิ้ว"],forest:[-22,-66,"ป่าเรืองแสง"],lake:[-66,14,"ทะเลสาบคราม"],peak:[70,-64,"ยอดเขาเมฆ"],king:[44,82,"ลานราชาปุกปุย"],camp:[-54,66,"ค่ายนักผจญภัย"],ruin:[84,14,"วิหารดาวเก่า"]};function ss(i){return()=>(i=i*1664525+1013904223>>>0,i/4294967296)}var Ha=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function vc(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Ha(e,n)*(1-a)+Ha(e+1,n)*a)*(1-o)+(Ha(e,n+1)*(1-a)+Ha(e+1,n+1)*a)*o}var en=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));function Kt(i,t){let e=Math.hypot(i,t),n=en(22,46,e),s=(vc(i*.035+9,t*.035)*.7+vc(i*.09,t*.09+4)*.3-.38)*8.5;s=Math.max(-.5,s)*n;let r=Math.hypot(i-70,t+64);s+=17*Math.exp(-r*r/620);let a=Math.hypot(i-44,t-82);s=s*en(8,17,a)+.6*(1-en(8,17,a));let o=Math.hypot(i+54,t-66),l=Math.hypot(i-84,t-14);s=s*en(8,16,o)+.7*(1-en(8,16,o)),s=s*en(14,24,l)+1.2*(1-en(14,24,l));let c=Math.hypot(i+66,(t-14)*1.15);return s=s*en(17,33,c)-4.2*(1-en(12,31,c)),s+en(Jn-12,Jn+6,e)*15}var _c=(i,t)=>{let e=Math.abs(i-Math.sin(t*.06)*3*en(18,40,Math.abs(t))),n=t>8&&t<74?e:99,s=t<-8&&t>-72?Math.abs(i+(t+8)*-.33):99,r=i<-8&&i>-46?Math.abs(t-(i+8)*-.3):99,a=i>8&&i<62&&t<4?Math.abs(t+(i-8)*.98):99;return Math.min(n,s,r,a)},Ie={},lu=[];function cu(){return Ie.v=new es({vertexColors:!0}),Ie.f=new es({vertexColors:!0,flatShading:!0}),Ie.glow=new mi({vertexColors:!0}),lu=[Ie.v,Ie.f,Ie.glow],lu}var yr=new ie;function R(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1){i=i.index?i.toNonIndexed():i;for(let d of Object.keys(i.attributes))d!=="position"&&d!=="normal"&&i.deleteAttribute(d);let c=Array.isArray(l)?l:[l,l,l];i.applyMatrix4(new we().compose(new B(e,n,s),new Dn().setFromEuler(new bn(r,a,o)),new B(...c))),yr.set(t);let h=i.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u[d*3]=yr.r,u[d*3+1]=yr.g,u[d*3+2]=yr.b;return i.setAttribute("color",new He(u,3)),i}var gi=i=>{let t=ou(i);return i.forEach(e=>e.dispose()),t},Oe=(i,t=Ie.v,e=!0)=>{let n=new Ze(gi(i),t);return n.castShadow=e,n},Bt=(i,t=14)=>new Tn(i,t,Math.max(6,t*.7|0)),Te=(i,t,e)=>new Qi(i,t,e),ye=(i,t,e,n=10)=>new ks(i,t,e,n),de=(i,t,e=8)=>new Ia(i,t,e),Je=(i,t)=>new Ra(i,t,5,12),ln=(i,t,e=6.2832)=>new Ua(i,t,8,26,e),Me=(i,t=0)=>new La(i,t);function Nn(i,t={}){let e=document.createElement("canvas"),n=e.getContext("2d"),s=(t.w||600)+' 40px system-ui,"Noto Sans Thai",sans-serif';n.font=s;let r=t.img,a=Math.ceil(n.measureText(i).width)+44+(r?58:0);e.width=a,e.height=68,n.font=s,n.fillStyle=t.bg||"rgba(20,22,27,.72)",n.beginPath(),n.roundRect(2,2,a-4,64,32),n.fill(),n.strokeStyle="rgba(255,255,255,.28)",n.lineWidth=2,n.stroke();let o=22;if(r){n.save(),n.beginPath(),n.arc(34,34,27,0,7),n.clip();try{n.drawImage(r,7,7,54,54)}catch{}n.restore(),o=72}n.fillStyle=t.c||"#fff",n.textBaseline="middle",n.fillText(i,o,36);let l=new Bs(e);l.colorSpace=wn;let c=new Sa(new pr({map:l,depthWrite:!1,fog:!1})),h=t.s||.0085;return c.scale.set(a*h,68*h,1),c.center.set(.5,0),c.renderOrder=5,c}function hu(i,t){let e={solid:new Map,up:[],nodes:[],lamps:[],npc:[],U:{t:{value:0}}},n=ss(20261),s=new we,r=new Dn,a=new bn,o=new B,l=new B,c=(O,Y)=>(Math.floor(O/8)+40)*100+Math.floor(Y/8)+40;e.add=(O,Y,et,it=99)=>{for(let ht=-1;ht<2;ht++)for(let E=-1;E<2;E++){let It=c(O+ht*8,Y+E*8);e.solid.has(It)||e.solid.set(It,[]),e.solid.get(It).push([O,Y,et,it])}},e.near=(O,Y)=>e.solid.get(c(O,Y))||[];{let et=new zs(300,300,150,150);et.rotateX(-Math.PI/2);let it=et.attributes.position,ht=new Float32Array(it.count*3),E=new ie,It=new ie;for(let ft=0;ft<it.count;ft++){let dt=it.getX(ft),ee=it.getZ(ft),Rt=Kt(dt,ee),C=Math.hypot(dt,ee),b=vc(dt*.12,ee*.12);it.setY(ft,Rt),E.set("#6fbf5a").lerp(It.set("#93d46a"),b);let V=1-en(20,46,Math.hypot(dt+22,ee+66));if(E.lerp(It.set("#3f8a62"),V*.85),Rt>6&&E.lerp(It.set("#9a94a6"),en(6,10,Rt)),Rt>12&&E.lerp(It.set("#d9e2f4"),en(12,14.5,Rt)),Rt<-.25&&E.lerp(It.set("#ecd9a4"),en(-.25,-.95,- -Rt)||en(.25,.95,-Rt)),C>21){let st=_c(dt,ee);st<3&&E.lerp(It.set("#dcc08d"),1-en(1.3,3,st))}else E.set(Math.floor(dt/2)+Math.floor(ee/2)&1?"#cfc6d9":"#c3b9d1").lerp(It.set("#e9d9b8"),en(16,21,C)*.8);ht[ft*3]=E.r,ht[ft*3+1]=E.g,ht[ft*3+2]=E.b}et.setAttribute("color",new He(ht,3)),et.computeVertexNormals();let gt=new Ze(et,Ie.f);gt.receiveShadow=!0,i.add(gt)}{let O=new _r(36,40);O.rotateX(-Math.PI/2);let Y=new es({color:"#4fb7e8",transparent:!0,opacity:.8,emissive:"#0d4f7a",emissiveIntensity:.35});Y.onBeforeCompile=it=>{it.uniforms.uT=e.U.t,it.vertexShader=`uniform float uT;
`+it.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=sin(position.x*.5+uT*1.4)*.07+cos(position.z*.6+uT)*.06;`)};let et=new Ze(O,Y);et.position.set(-66,mn,14),i.add(et)}let h=(O,Y,et)=>{let it=Math.hypot(O,Y);return!(it<27||it>Jn+2||_c(O,Y)<2.6+et||Kt(O,Y)<-.4||Math.hypot(O-44,Y-82)<17||Math.hypot(O+54,Y-66)<10||Math.hypot(O-84,Y-14)<16)};function u(O,Y,et,it,ht={}){let E=new gr(O,Y,et),It=0;for(let gt=0;It<et&&gt<et*14;gt++){let ft=it();if(!ft||!h(ft[0],ft[1],ht.r||0))continue;let dt=(ht.s0||.8)+n()*(ht.s1||.6),ee=Kt(ft[0],ft[1]);a.set(0,n()*6.28,(n()-.5)*(ht.tilt||.08)),s.compose(o.set(ft[0],ee-(ht.sink||.05),ft[1]),r.setFromEuler(a),l.set(dt,dt*(.9+n()*.25),dt)),E.setMatrixAt(It,s),ht.tint&&E.setColorAt(It,yr.set(ht.tint[n()*ht.tint.length|0])),ht.r&&e.add(ft[0],ft[1],ht.r*dt,ht.top?ht.top*dt:99),It++}return E.count=It,E.castShadow=!!ht.sh,E.instanceMatrix.needsUpdate=!0,E.computeBoundingSphere(),i.add(E),E}let d=()=>{let O=n()*6.283,Y=28+Math.sqrt(n())*(Jn-26);return[Math.cos(O)*Y,Math.sin(O)*Y]},f=(O,Y)=>()=>{let et=n()*6.283,it=Math.sqrt(n())*Y;return[Be[O][0]+Math.cos(et)*it,Be[O][1]+Math.sin(et)*it]},x=gi([R(ye(.16,.26,1.7,7),"#8a5a3c",0,.85),R(Me(1.05,1),"#5fbf62",0,2.5,0,0,0,0,[1,.92,1]),R(Me(.72,1),"#7ad672",.55,3.1,.2),R(Me(.66,1),"#4fae58",-.55,2.9,-.25)]),v=gi([R(ye(.14,.24,1.2,7),"#7a4f38",0,.6),R(de(1.15,1.7),"#2f8f6b",0,1.8),R(de(.92,1.5),"#3aa57a",0,2.7),R(de(.62,1.3),"#4dbb8c",0,3.6)]),m=gi([R(ye(.15,.24,1.6,7),"#7b5360",0,.8),R(Me(1.05,1),"#ffb3d1",0,2.4),R(Me(.7,1),"#ffcfe2",.5,3,.2),R(Me(.62,1),"#ff9cc4",-.5,2.8,-.2)]),p=t.lv,w=()=>{let O=d();return Math.hypot(O[0]+22,O[1]+66)>40&&Kt(O[0],O[1])<7?O:null};u(x,Ie.f,120,w,{r:.45,sh:1}),u(m,Ie.f,46,w,{r:.42,sh:1}),u(v,Ie.f,170,()=>n()<.75?f("forest",40)():f("peak",34)(),{r:.42,sh:1,s0:.9,s1:.9});let A=gi([R(ye(.13,.2,.9,8),"#f5ecd8",0,.45),R(new Tn(.62,14,8,0,6.2832,0,1.6),"#66e6ff",0,.82,0,0,0,0,[1,.8,1]),R(Bt(.09,6),"#eaffff",.3,1.2,.25),R(Bt(.07,6),"#eaffff",-.32,1.14,.2)]);u(A,Ie.glow,46,f("forest",38),{r:.3,s0:.6,s1:1.6}),u(gi([R(new pn(.7,0),"#9f9aad",0,.3,0,.3,.2,0,[1.2,.8,1])]),Ie.f,70,d,{r:.75,s0:.5,s1:1.1,sh:1,top:.95}),u(gi([R(ye(.015,.02,.34,4),"#4d9b4a",0,.17),R(Me(.1,0),"#ffffff",0,.38),R(Me(.045,0),"#ffd84d",0,.44)]),Ie.v,[150,260,420,520][p],w,{tint:["#ffd1dc","#ffe9a8","#cfe3ff","#e4d1ff","#ffffff"],s0:.8,s1:.8});{let O=new We,Y=[];for(let ht=0;ht<5;ht++){let E=ht*1.26,It=Math.cos(E)*.1,gt=Math.sin(E)*.1,ft=.28+ht%3*.09,dt=Math.cos(E+1)*.035,ee=Math.sin(E+1)*.035;Y.push(It-dt,0,gt-ee,It+dt,0,gt+ee,It*1.9,ft,gt*1.9)}O.setAttribute("position",new Se(Y,3));let et=new Float32Array(Y.length);for(let ht=1;ht<et.length;ht+=3)et[ht]=1;O.setAttribute("normal",new He(et,3));let it=new es({color:"#7fce5e",side:yn});it.onBeforeCompile=ht=>{ht.uniforms.uT=e.U.t,ht.vertexShader=`uniform float uT;
`+ht.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float wv=sin(uT*1.8+instanceMatrix[3][0]*.35+instanceMatrix[3][2]*.3)*.16*position.y*3.;transformed.x+=wv;transformed.z+=wv*.5;`)},u(O,it,[0,1600,3600,5200][p],()=>{let ht=d();return Kt(ht[0],ht[1])<6?ht:null},{s0:.9,s1:1,tint:["#ffffff","#e8ffd0","#cfeebb"]})}let S=[],H=[];S.push(R(ye(3.3,3.5,.5,26),"#e9e3f2",0,.25),R(ye(.45,.7,1.6,12),"#e9e3f2",0,1),R(ye(1.35,.5,.3,18),"#d9d0ea",0,1.8),R(Me(.42,0),"#a78bfa",0,2.6)),H.push(R(ye(2.9,2.9,.06,26),"#78d6ff",0,.5),R(ye(1.15,1.15,.05,18),"#a8ecff",0,1.97)),e.add(0,0,3.55,1);function P(O,Y,et,it){let ht=new we().makeRotationY(et).setPosition(O,0,Y),E=[],It=[],gt=it.w||6,ft=it.h||3.6,dt=it.d||5;E.push(R(Te(gt+.5,.35,dt+.5),"#bdb3cc",0,.17),R(Te(gt,ft,dt),it.wall,0,ft/2+.3));for(let V of[-1,1])for(let st of[-1,1])E.push(R(Te(.28,ft+.1,.28),"#8b6a55",V*gt/2,ft/2+.3,st*dt/2));let ee=new ks(.01,1,1,4,1);E.push(R(ee,it.roof,0,ft+.3+(it.rh||2.1)/2,0,0,Math.PI/4,0,[gt*.82,it.rh||2.1,gt*.82].map((V,st)=>st===1?V:V*1.02))),E.push(R(Te(1.25,2.1,.16),"#7c5340",0,1.35,dt/2+.02),R(Te(1.6,.22,.9),it.roof,0,2.65,dt/2+.4)),E.push(R(ye(.18,.22,1,6),"#9a8fa8",gt*.28,ft+1.7,-dt*.2)),It.push(R(Bt(.06,6),"#ffe08a",.42,1.35,dt/2+.14));for(let V of[-1,1])E.push(R(Te(1.15,1.15,.1),"#fff7ea",V*gt*.32,2,dt/2+.02)),It.push(R(Te(.9,.9,.12),"#ffdf8f",V*gt*.32,2,dt/2+.04)),It.push(R(Te(.12,.9,.9),"#ffdf8f",V*gt/2+V*.02,2,0)),E.push(R(Te(1.2,.28,.34),"#8b6a55",V*gt*.32,1.28,dt/2+.2),R(Me(.16,0),"#ff8fb8",V*gt*.32-.3,1.5,dt/2+.24),R(Me(.16,0),"#ffd166",V*gt*.32+.1,1.52,dt/2+.24),R(Me(.15,0),"#8be28b",V*gt*.32+.4,1.48,dt/2+.24));it.tower&&E.push(R(ye(1.25,1.4,ft+3.4,10),it.wall,-gt/2,(ft+3.4)/2,-dt/4),R(de(1.8,2.8,10),it.roof,-gt/2,ft+4.8,-dt/4)),E.forEach(V=>V.applyMatrix4(ht)),It.forEach(V=>V.applyMatrix4(ht)),S.push(...E),H.push(...It);for(let V of[-gt/4,gt/4]){let st=o.set(V,0,0).applyMatrix4(ht);e.add(st.x,st.z,Math.max(dt,gt/2)*.56)}if(it.tower){let V=o.set(-gt/2,0,-dt/4).applyMatrix4(ht);e.add(V.x,V.z,1.5)}let Rt=Nn(it.name,{s:.013,w:700}),C=o.set(0,ft+2.9+(it.tower?.4:0),dt/2).applyMatrix4(ht);Rt.position.copy(C),i.add(Rt);let b=o.set(0,0,dt/2+1.7).applyMatrix4(ht);e.npc.push({id:it.id,x:b.x,z:b.z,ry:et})}let N=(O,Y)=>{let et=O*Math.PI/180;return[Math.sin(et)*Y,-Math.cos(et)*Y,-et+Math.PI*0]};[[-38,{id:"guild",name:"หอนักผจญภัย",wall:"#f3e6d3",roof:"#5b6fd6",w:7.4,h:4.4,rh:2.6,tower:1}],[38,{id:"smith",name:"โรงตีเหล็กลุงค้อน",wall:"#e2d5cd",roof:"#c4574b"}],[-72,{id:"witch",name:"ร้านยาแม่มดน้อย",wall:"#eadcf5",roof:"#8a4fc7"}],[90,{id:"wear",name:"ห้องเสื้อดาวตก",wall:"#ffe3ef",roof:"#e2659c"}],[145,{id:"pet",name:"บ้านสัตว์เลี้ยง",wall:"#e4f5df",roof:"#3fa27a"}]].forEach(([O,Y])=>{let[et,it]=N(O,17.5);P(et,it,Math.atan2(-et,-it),Y)});for(let O=0;O<10;O++){let Y=O/10*6.283+.31,et=Math.cos(Y)*10.6,it=Math.sin(Y)*10.6;S.push(R(ye(.07,.11,2.6,6),"#5c5470",et,1.3,it),R(ye(.24,.06,.16,6),"#5c5470",et,2.62,it),R(de(.3,.28,6),"#5c5470",et,3.12,it)),H.push(R(Bt(.2,8),"#ffe29a",et,2.85,it)),e.add(et,it,.2)}for(let O=0;O<6;O++){let Y=O/6*6.283,et=Math.cos(Y)*6.2,it=Math.sin(Y)*6.2,ht=new we().makeRotationY(-Y).setPosition(et,0,it),E=[R(Te(.55,.1,1.7),"#a8734e",0,.5),R(Te(.1,.5,1.7),"#a8734e",.28,.8),R(Te(.4,.5,.12),"#6d6480",0,.25,.6),R(Te(.4,.5,.12),"#6d6480",0,.25,-.6)];E.forEach(It=>It.applyMatrix4(ht)),S.push(...E),e.add(et,it,.75,.9)}for(let[O,Y,et]of[[0,24,0],[-5.3,-24,0],[-24,4.8,1.57]]){let it=new we().makeRotationY(et).setPosition(O,Kt(O,Y),Y),ht=[R(ye(.5,.6,4.6,8),"#cfc4dd",-3,2.3),R(ye(.5,.6,4.6,8),"#cfc4dd",3,2.3),R(Te(7.4,.7,.8),"#5b6fd6",0,4.8),R(de(.75,1.2,8),"#5b6fd6",-3,5.7),R(de(.75,1.2,8),"#5b6fd6",3,5.7),R(Me(.4,0),"#ffd166",0,5.6)];ht.forEach(E=>E.applyMatrix4(it)),S.push(...ht);for(let E of[-3,3]){let It=o.set(E,0,0).applyMatrix4(it);e.add(It.x,It.z,.7)}}let I=Oe(S,Ie.v);I.receiveShadow=!0,i.add(I),i.add(Oe(H,Ie.glow,!1));{let O=new an,Y=Oe([R(ln(1.75,.2),"#c4b5fd"),R(ln(1.98,.06),"#7dd3fc"),R(Me(.24,0),"#fde68a",0,1.98)],Ie.glow,!1),et=new Ze(new _r(1.62,32),new Un({transparent:!0,side:yn,uniforms:{uT:e.U.t},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float uT;void main(){float r=length(p)/1.62,a=atan(p.y,p.x),s=sin(a*3.+r*9.-uT*3.)*.5+.5;vec3 c=mix(vec3(.45,.3,1.),vec3(.35,.9,1.),s);c=mix(c,vec3(1.),pow(1.-r,3.));gl_FragColor=vec4(c,.55+.35*s);}"}));O.add(Y,et);let[it,ht]=N(-143,15.5);O.position.set(it,2.15,ht),O.rotation.y=Math.atan2(-it,-ht),i.add(O);let E=Oe([R(ye(2.3,2.6,.3,18),"#d9d0ea",it,.15,ht)]);i.add(E);let It=Nn("ประตูมิติ",{s:.012});It.position.set(it,4.5,ht),i.add(It),e.gate={x:it,z:ht},e.up.push(gt=>{Y.rotation.z=gt*.5,O.position.y=2.15+Math.sin(gt*1.3)*.08})}[["meadow",0,27],["forest",-5.5,-27.5],["lake",-27,7.8],["peak",19,-15]].forEach(([O,Y,et])=>{let it=Kt(Y+2.4,et),ht=Oe([R(ye(.07,.09,1.5,6),"#7c5340",Y+2.4,it+.75,et)]);i.add(ht);let E=Nn(Be[O][2],{s:.0075});E.position.set(Y+2.4,it+1.5,et),i.add(E)});{let O=[];for(let Y=0;Y<12;Y++){let et=Y/12*6.283,it=44+Math.cos(et)*13.5,ht=82+Math.sin(et)*13.5;Y%3!==2&&(O.push(R(new pn(.9,0),"#b9adc9",it,Kt(it,ht)+.6,ht,et,et,0,[1,1.9,1])),e.add(it,ht,1,2.6))}i.add(Oe(O,Ie.f))}let M=(O,Y,et,it,ht)=>{let E=new we().makeRotationY(ht).setPosition(Y,et,it);return O.forEach(It=>It.applyMatrix4(E)),O},y=[],D=[];function Z(O,Y,et,it,ht,E){let It=Kt(O,Y),gt=[R(Te(2.7,.9,.8),"#a8734e",0,.45,.1),R(Te(2.9,.1,1),"#8b5e3f",0,.93,.1)];for(let ft of[-1.3,1.3])for(let dt of[-.5,.55])gt.push(R(ye(.05,.06,2.3,6),"#8b5e3f",ft,1.15,dt));for(let ft=0;ft<6;ft++)gt.push(R(Te(.5,.07,1.75),ft%2?it:ht,-1.25+ft*.5,2.36,.08,.22));E.forEach((ft,dt)=>gt.push(R(Me(.15,1),ft,-.95+dt*.38,1.1,.22+dt%2*.12))),y.push(...M(gt,O,It,Y,et)),e.add(O,Y,1.35,2.2)}let g=(O,Y,et,it,ht,E,It)=>{let[gt,ft]=N(O,Y),dt=Math.atan2(-gt,-ft),ee=(Y-1.7)/Y;if(Z(gt,ft,dt,it,ht,E),et&&e.npc.push({id:et,x:gt*ee+Math.cos(dt)*.9,z:ft*ee-Math.sin(dt)*.9,ry:dt}),It){let Rt=Nn(It,{s:.0105,w:700});Rt.position.set(gt,Kt(gt,ft)+2.75,ft),i.add(Rt)}return[gt,ft]};g(64,14.4,"cook","#ff9d6b","#fff1dd",["#e8b06a","#ffd166","#ff7b7b","#e8b06a","#8be28b"],"ครัวอุ่นใจ"),g(117,14.6,"box","#9a87ff","#efe9ff",["#8ff3ff","#c4b5fd","#ffd166","#8ff3ff","#c4b5fd"],"คลังเมจิก"),g(13,15.2,"trade","#4fc8a4","#e9fff5",["#ff8fb8","#8be9ff","#ffd166","#a78bfa","#8be28b"],"พ่อค้าเร่"),e.stalls=[g(163,15.4,"mart","#5ea6ff","#eaf4ff",["#ffd166","#ff8fb8","#8be28b","#8be9ff","#ffd166"],"ตลาดผู้เล่น"),g(-163,15.4,"","#f06fba","#ffeaf5",["#8be9ff","#ffd166","#a78bfa","#ff8fb8","#8be28b"]),g(-120,15.6,"","#f4bb4e","#fff6df",["#ff8fb8","#8be28b","#8be9ff","#ffd166","#a78bfa"])];let k=-36;for(;k>-62&&Kt(k,14)>mn+.12;)k-=.25;let q=mn+.72;e.deck={x0:k-11,x1:k+2.4,z0:12.6,z1:15.4,y:q},e.gy=(O,Y)=>{let et=e.deck,it=Kt(O,Y);return O>et.x0&&O<et.x1&&Y>et.z0&&Y<et.z1?Math.max(it,et.y):it};for(let O=0;O<27;O++)y.push(R(Te(.46,.1,2.7),O%2?"#a8734e":"#b98258",k+2.2-O*.5,q-.05,14));for(let O=0;O<5;O++)for(let Y of[-1.25,1.25])y.push(R(ye(.1,.12,3.4,7),"#7c5340",k+1.6-O*3.05,q-1.1,14+Y));y.push(R(ye(.3,.34,.6,10),"#8b6a55",k-10.2,q+.3,13.2),R(Te(.8,.5,.6),"#a8734e",k-8.6,q+.25,14.9)),e.npc.push({id:"fish",x:k+4.2,z:16.4,ry:-1.9});{let O=Nn("ท่าตกปลา",{s:.0095});O.position.set(k+3,Kt(k+3,12)+2,11.8),i.add(O)}{let[O,Y]=Be.camp,et=Kt(O,Y);for(let[E,It]of[[.4,"#ff9d6b"],[2.2,"#5ea6ff"],[4.3,"#8be28b"]]){let gt=O+Math.cos(E)*6,ft=Y+Math.sin(E)*6;y.push(R(de(2,2.5,4),It,gt,Kt(gt,ft)+1.25,ft,0,E),R(de(.75,1.5,3),"#4a3a52",gt-Math.cos(E)*1.1,Kt(gt,ft)+.72,ft-Math.sin(E)*1.1,0,-E)),e.add(gt,ft,1.6,2.5)}for(let E=0;E<8;E++)y.push(R(new pn(.2,0),"#9f9aad",O+Math.cos(E*.785)*.85,et+.1,Y+Math.sin(E*.785)*.85));for(let E=0;E<4;E++)y.push(R(ye(.09,.1,1,6),"#7c5340",O,et+.2,Y,1.3,E*.785));for(let E of[1.3,3.2,5.2])y.push(R(Je(.22,1.3),"#8b5e3f",O+Math.cos(E)*2.6,et+.24,Y+Math.sin(E)*2.6,0,-E,1.57));y.push(R(new Tn(.42,12,8,0,6.2832,1.4,1.75),"#3a3f55",O,et+1.02,Y),R(ye(.03,.03,1.9,5),"#5c5470",O-.7,et+.95,Y,0,0,-.3),R(ye(.03,.03,1.9,5),"#5c5470",O+.7,et+.95,Y,0,0,.3)),e.add(O,Y,.95,1.4);let it=Oe([R(de(.3,.8,7),"#ffb347",0,.4),R(de(.18,.55,6),"#fff1a8",.05,.32,.06)],Ie.glow,!1);it.position.set(O,et+.12,Y),i.add(it),e.up.push(E=>{it.scale.set(1+Math.sin(E*11)*.12,1+Math.sin(E*8.3)*.2,1),it.rotation.y=E*2}),e.fire={x:O,z:Y};let ht=[O+2.2,Y-2.6];e.npc.push({id:"camp",x:ht[0],z:ht[1],ry:Math.atan2(O-ht[0],Y-ht[1])})}{let[O,Y]=Be.ruin;for(let et=0;et<12;et++){let it=et/12*6.283,ht=O+Math.cos(it)*11.5,E=Y+Math.sin(it)*11.5,It=[4.4,1.6,3.4,4.4,.9,2.6][et%6];et!==6&&(y.push(R(ye(.62,.7,It,8),"#cfc6dc",ht,Kt(ht,E)+It/2,E,0,0,et%5===2?.09:0),R(Te(1.7,.3,1.7),"#bdb3cc",ht,Kt(ht,E)+.15,E)),It>4&&y.push(R(Te(1.6,.35,1.6),"#bdb3cc",ht,Kt(ht,E)+It+.1,E)),e.add(ht,E,.85,It))}y.push(R(ye(4.4,4.7,.35,24),"#d9d0ea",O,Kt(O,Y)+.1,Y)),D.push(R(ln(3.4,.07),"#8ff3ff",O,Kt(O,Y)+.32,Y,1.57),R(ln(2.2,.05),"#c4b5fd",O,Kt(O,Y)+.32,Y,1.57));for(let et=0;et<5;et++)D.push(R(Me(.16,0),"#ffe08a",O+Math.cos(et*1.257+.3)*3.4,Kt(O,Y)+.36,Y+Math.sin(et*1.257+.3)*3.4));e.npc.push({id:"lost",x:O-14,z:Y+3,ry:-1.6})}e.npc.push({id:"sage",x:-13,z:-44,ry:.5},{id:"bee",x:5.5,z:41,ry:2.6});for(let[O,Y]of[[9,43.5],[10.6,42.2],[8.2,45.4]])y.push(R(Te(.8,.7,.8),"#ffd98a",O,Kt(O,Y)+.5,Y),R(Te(.95,.14,.95),"#e2a94a",O,Kt(O,Y)+.92,Y),R(Te(.3,.08,.05),"#5a3d28",O,Kt(O,Y)+.4,Y-.41)),e.add(O,Y,.6,1.1);{let O=Oe(y,Ie.v);O.receiveShadow=!0,i.add(O),i.add(Oe(D,Ie.glow,!1))}for(let[O,Y,et]of[["camp",-30,34],["ruin",40,2]]){let it=Kt(Y,et);i.add(Oe([R(ye(.07,.09,1.5,6),"#7c5340",Y,it+.75,et)]));let ht=Nn(Be[O][2],{s:.0075});ht.position.set(Y,it+1.5,et),i.add(ht)}let j={flower:[22,"meadow",34,[R(ye(.03,.04,.5,5),"#4d9b4a",0,.25),R(Me(.2,0),"#ff7eb6",0,.56),R(Me(.1,0),"#ffe066",0,.7)]],mush:[18,"forest",34,[R(ye(.09,.12,.36,7),"#fff4df",0,.18),R(new Tn(.28,12,7,0,6.2832,0,1.6),"#ff6b6b",0,.32),R(Bt(.05,5),"#fff",.12,.54,.12),R(Bt(.05,5),"#fff",-.12,.52,.08)]],berry:[16,"lake",44,[R(Me(.42,0),"#4fae58",0,.34),R(Bt(.08,6),"#6c7bff",.25,.5,.22),R(Bt(.08,6),"#6c7bff",-.2,.55,.25),R(Bt(.08,6),"#6c7bff",.05,.7,-.1)]],ore:[14,"peak",30,[R(new pn(.42,0),"#8f889e",0,.25),R(de(.14,.6,5),"#7dd3fc",.1,.7,0,0,0,-.2),R(de(.11,.45,5),"#a78bfa",-.18,.58,.1,0,0,.35)]]};for(let O in j){let[Y,et,it,ht]=j[O],E=gi(ht);for(let It=0;It<Y;It++){let gt,ft,dt=0;do[gt,ft]=f(et,it)(),dt++;while(dt<60&&(Math.hypot(gt,ft)<27||Math.hypot(gt,ft)>Jn-12||Kt(gt,ft)<-.7||_c(gt,ft)<1.4||e.near(gt,ft).some(Rt=>Math.hypot(Rt[0]-gt,Rt[1]-ft)<Rt[2]+.5)));let ee=new Ze(E,Ie.v);ee.position.set(gt,Kt(gt,ft),ft),ee.rotation.y=n()*6,ee.castShadow=!0,i.add(ee),e.nodes.push({k:O,x:gt,z:ft,o:ee,at:0,sd:n()*6})}}let yt=new Ze(new Tn(330,20,12),new Un({side:fn,depthWrite:!1,fog:!1,uniforms:{a:{value:new ie},b:{value:new ie},s:{value:new B},sc:{value:new ie}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,s,sc;void main(){vec3 n=normalize(d);float h=clamp(n.y*1.5+.08,0.,1.);vec3 c=mix(b,a,pow(h,.7));float k=max(dot(n,normalize(s)),0.);c+=sc*(pow(k,350.)*1.6+pow(k,14.)*.22);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));yt.frustumCulled=!1,i.add(yt);let tt=new We,Pt=[];for(let O=0;O<420;O++){let Y=n()*6.283,et=.08+n()*.9,it=Math.sqrt(1-et*et);Pt.push(Math.cos(Y)*it*300,et*300,Math.sin(Y)*it*300)}tt.setAttribute("position",new Se(Pt,3));let Dt=new Os(tt,new ts({color:"#fff",size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));i.add(Dt);let Yt=gi([R(Me(4,1),"#fff",0,0,0,0,0,0,[1.4,.7,1]),R(Me(3,1),"#fff",4.6,-.4,.6,0,0,0,[1.2,.7,1]),R(Me(2.6,1),"#fff",-4.6,-.5,-.4,0,0,0,[1.2,.7,1])]),Zt=new gr(Yt,new mi({vertexColors:!0,transparent:!0,opacity:.8,fog:!1}),16),ge=[];for(let O=0;O<16;O++)ge.push([n()*400-200,48+n()*30,n()*400-200,.7+n()*1.1]);Zt.frustumCulled=!1,i.add(Zt);let lt=new za("#fff","#c4b8b0",1),vt=new Oa("#fff",2);if(i.add(lt,vt,vt.target),t.sh){vt.castShadow=!0;let O=vt.shadow.camera;O.left=O.bottom=-26,O.right=O.top=26,O.near=1,O.far=130,vt.shadow.mapSize.set(p>1?2048:1024,p>1?2048:1024),vt.shadow.bias=-8e-4,vt.shadow.normalBias=.04}i.fog=new ba("#cfe8ff",[38,55,70,85][p],[110,150,190,220][p]);let Wt=[[0,"#0d1440","#3a3f86","#a9b8ff",1,1.5],[.2,"#141d54","#54529a","#a9b8ff",1,1.5],[.27,"#6b7fd6","#ffc2a3","#ffc79a",1.5,1.9],[.36,"#3f97ea","#cdeaff","#fff3d8",1.75,2.25],[.64,"#3f97ea","#cdeaff","#fff3d8",1.75,2.25],[.73,"#5a4fb0","#ff9f8a","#ff9d6b",1.6,1.9],[.8,"#141d54","#4a4a92","#a9b8ff",1,1.5],[1,"#0d1440","#3a3f86","#a9b8ff",1,1.5]].map(O=>[O[0],new ie(O[1]),new ie(O[2]),new ie(O[3]),O[4],O[5]]),Tt=new ie,qt=new ie("#fff");return e.sky=(O,Y,et,it,ht)=>{let E=0;for(;E<Wt.length-2&&O>=Wt[E+1][0];)E++;let It=Wt[E],gt=Wt[E+1],ft=(O-It[0])/(gt[0]-It[0]),dt=yt.material.uniforms;dt.a.value.copy(It[1]).lerp(gt[1],ft),dt.b.value.copy(It[2]).lerp(gt[2],ft),Tt.copy(It[3]).lerp(gt[3],ft),dt.sc.value.copy(Tt),i.fog.color.copy(dt.b.value),vt.color.copy(Tt),vt.intensity=It[4]+(gt[4]-It[4])*ft,lt.intensity=It[5]+(gt[5]-It[5])*ft,lt.color.copy(dt.b.value).lerp(Tt,.4).lerp(qt,e.night?.1:.5);let ee=O>.23&&O<.77,Rt=ee?(O-.23)/.54*Math.PI:(O+(O<.5?1:0)-.77)/.46*Math.PI,C=Math.cos(Rt),b=Math.max(.25,Math.sin(Rt));dt.s.value.set(C,b,.35),vt.position.set(et+C*60,b*60+6,it+21),vt.target.position.set(et,0,it),e.night=O<.25||O>.76,Dt.material.opacity+=((e.night?.95:0)-Dt.material.opacity)*Math.min(1,Y*2),yt.position.copy(ht),Dt.position.copy(ht);for(let V=0;V<16;V++){let st=ge[V];st[0]+=Y*.9,st[0]>220&&(st[0]=-220),s.makeScale(st[3],st[3],st[3]).setPosition(st[0],st[1],st[2]),Zt.setMatrixAt(V,s)}Zt.instanceMatrix.needsUpdate=!0,Zt.material.opacity=e.night?.18:.8},e}var Wa="#241f3a",En=(i,t,e,n=.06,s=Wa)=>[R(Bt(n,8),s,-i,t,e,0,0,0,[.8,1.15,.5]),R(Bt(n,8),s,i,t,e,0,0,0,[.8,1.15,.5]),R(Bt(n*.36,6),"#fff",-i+n*.3,t+n*.45,e+n*.42),R(Bt(n*.36,6),"#fff",i+n*.3,t+n*.45,e+n*.42)],xi=(i,t,e,n=.06)=>[R(Bt(n,7),"#ff9fb8",-i,t,e,0,0,0,[1.2,.6,.4]),R(Bt(n,7),"#ff9fb8",i,t,e,0,0,0,[1.2,.6,.4])],uu=(...i)=>{let t=new an;return i.forEach(e=>e&&t.add(e)),t},br=(i,t,e,n)=>{let s=new an;return s.position.set(i,t,e),s.add(n),s};function Ga(i){let t=i.skin||"#ffd9bf",e=Oe([R(Je(.2,.22),i.cloth,0,.62,0,0,0,0,[1.05,1,.85]),R(de(.34,.34,14),i.cloth,0,.44),R(ln(.17,.045),i.cloth2||"#fff",0,.82,0,1.57),R(Me(.06,0),"#ffd166",0,.78,.19)]),n=[R(Bt(.34,18),t,0,1.16),...En(.13,1.13,.305,.062),...xi(.21,1.03,.275,.055),R(ln(.045,.012,3.1),"#b35a66",0,1.035,.325,0,0,3.18),R(new Tn(.375,18,12,0,6.2832,0,1.55),i.hair,0,1.2,-.035,-.22),R(Bt(.13,10),i.hair,-.2,1.34,.22,0,0,0,[1.2,.8,.6]),R(Bt(.13,10),i.hair,.06,1.38,.25,0,0,0,[1.4,.7,.6]),R(Bt(.1,10),i.hair,.25,1.33,.19,0,0,0,[1,.9,.7])];i.long&&n.push(R(Je(.2,.34),i.hair,0,.98,-.24,.12,0,0,[1.3,1,.6])),i.tie&&n.push(R(Bt(.14,10),i.hair,-.38,1.28,-.08),R(Bt(.14,10),i.hair,.38,1.28,-.08),R(Je(.08,.2),i.hair,-.44,1.06,-.08),R(Je(.08,.2),i.hair,.44,1.06,-.08)),i.hat==="witch"&&n.push(R(ye(.56,.58,.05,18),i.cloth,0,1.4),R(de(.33,.62,14),i.cloth,0,1.72,-.03,-.12),R(ln(.31,.035),"#ffd166",0,1.45,0,1.57)),i.hat==="cap"&&n.push(R(new Tn(.39,16,8,0,6.2832,0,1.35),i.cloth,0,1.24,-.02),R(ye(.2,.22,.04,12),i.cloth,0,1.34,.32,.15)),i.beard&&n.push(R(Bt(.2,12),i.hair,0,.99,.2,0,0,0,[1.25,.9,.7])),i.ears&&n.push(R(de(.1,.24,8),i.hair,-.22,1.55,0,0,0,.25),R(de(.1,.24,8),i.hair,.22,1.55,0,0,0,-.25));let s=Oe(n),r=h=>br(h*.24,.8,0,Oe([R(Je(.065,.2),i.cloth,h*.03,-.13,0,0,0,h*.16),R(Bt(.075,9),t,h*.06,-.3,0)])),a=h=>br(h*.1,.36,0,Oe([R(Je(.075,.16),i.pants||"#4a4668",0,-.14),R(Bt(.1,9),i.shoe||"#6b4a3a",0,-.29,.03,0,0,0,[.95,.7,1.25])])),o=[r(-1),r(1),a(-1),a(1)],l=uu(e,s,o[0],o[1]),c=uu(l,o[2],o[3]);if(i.wand){let h=Oe([R(ye(.025,.035,.62,6),"#8a5a3c",0,.1),R(Me(i.wg||.1,0),i.wc||"#8be9ff",0,.48),R(ln(.13,.018),"#ffd166",0,.46)]);h.position.set(.08,-.3,.06),h.rotation.x=.9,o[1].add(h),c.userData.wand=h}return c.userData.pose=(h,u,d,f,x)=>{let v=Math.sin(h*11)*Math.min(1,u/4),m=o;m[2].rotation.x=d?.5:v*.9,m[3].rotation.x=d?-.35:-v*.9,m[0].rotation.x=x?Math.sin(h*6)*1.4-.6:d?-2.2:-v*.8,m[1].rotation.x=f>0?-2.6+(1-f)*3.6:x?-Math.sin(h*6)*1.4-.6:d?-2.2:v*.8,m[0].rotation.z=-.08-(d?.4:0),m[1].rotation.z=.08+(d?.4:0),l.position.y=u>.3?Math.abs(Math.cos(h*11))*.045:Math.sin(h*2.2)*.012,l.rotation.x=x?.55:Math.min(.16,u*.018),s.rotation.z=Math.sin(h*1.3)*.03,s.rotation.x=-l.rotation.x*.6},c.userData.head=s,c}var du={k_:"ghost",slime:"slime",moonbun:"bun",hamster:"ham",owl:"owl",wolf:"dog",fox9:"fox",raccoon:"cat",fennec:"fen",husky:"dog",parrot:"bird",mole:"ham",trex:"dino",tricera:"tri",anky:"turt",ptera:"bird",stego:"steg",raptor:"dino",icedrag:"drag",griffin:"grif",unicorn:"uni",shadowcat:"cat",bear:"bear",panda:"bear",sprout:"spr",phoenix:"bird",octo:"octo",golem:"gol",moth:"moth",turtle:"turt",alpaca:"alp"};function fu(i,t){let e=du[i.replace(/^s_/,"")]||du.k_,n="#fff6ea",s=t||"#c9b8ff",r="#"+new ie(s).multiplyScalar(.62).getHexString(),a="#"+new ie(s).lerp(new ie("#fff"),.55).getHexString(),o=[],l=[],c=[],h=[],u=.42,d=.34,f=0,x=(I=s,M=1,y=1,D=1)=>o.push(R(Bt(d,18),I,0,u,0,0,0,0,[M,y,D])),v=(I=.06,M=.13,y=d*.9,D=.058)=>o.push(...En(M,u+I,y,D),...xi(M+.09,u+I-.09,y-.045,.045)),m=()=>{for(let[I,M]of[[-.16,.14],[.16,.14],[-.16,-.16],[.16,-.16]])h.push(R(Bt(.1,9),r,I,.1,M,0,0,0,[.9,.8,1.1]))},p=(I,M,y,D,Z)=>o.push(R(I(),Z,-M,u+y,0,0,0,D),R(I(),Z,M,u+y,0,0,0,-D)),w=()=>o.push(R(Bt(d*.72,14),n,0,u-.06,d*.42,0,0,0,[1,.9,.7]));if(e==="ghost"){f=.28,u=.5,x(s,1,1.12,1);for(let I=0;I<6;I++)o.push(R(Bt(.12,9),s,Math.cos(I*1.047)*.22,.2,Math.sin(I*1.047)*.22));v(.05),o.push(R(de(.08,.24,8),"#ffb35c",0,u+.5,0),R(Bt(.08,8),"#fff",-.36,u-.05,.1),R(Bt(.08,8),"#fff",.36,u-.05,.1))}else if(e==="slime")u=.3,x(s,1.18,.88,1.18),v(.03,.13,.38),o.push(R(Bt(.07,8),"#fff",-.15,u+.2,.2));else if(e==="spr")u=.32,x(s,1.05,.95,1.05),v(),w(),o.push(R(ye(.025,.03,.2,5),"#4d9b4a",0,u+.4),R(Bt(.13,8),"#5fd35f",-.13,u+.53,0,0,0,.5,[1.3,.35,.8]),R(Bt(.13,8),"#5fd35f",.13,u+.53,0,0,0,-.5,[1.3,.35,.8])),m();else if(e==="gol")u=.46,o.push(R(new pn(.36,0),s,0,u,0),R(new pn(.13,0),r,-.42,u-.05,.05),R(new pn(.13,0),r,.42,u-.05,.05),R(Me(.09,0),"#7ee787",-.1,u+.36,0)),o.push(...En(.12,u+.05,.32,.06,"#8df5ff")),m();else if(e==="octo"){f=.24,u=.52,x(s,1.05,1.05,1),v(.02);for(let I=0;I<8;I++){let M=I*.785;o.push(R(Je(.055,.16),I%2?s:a,Math.cos(M)*.23,.2,Math.sin(M)*.23,Math.sin(M)*.5,0,-Math.cos(M)*.5))}}else if(e==="moth")f=.5,d=.26,x(n,1,1.05,1),v(.03,.1,.22,.05),o.push(R(Je(.015,.16),r,-.08,u+.32,.05,.3,0,.4),R(Je(.015,.16),r,.08,u+.32,.05,.3,0,-.4)),l.push(R(Bt(.3,10),s,.34,.14,0,0,0,.3,[1,1.1,.12]),R(Bt(.2,10),a,.3,-.16,0,0,0,-.3,[1,1,.12]));else if(e==="turt"){u=.34,o.push(R(new Tn(.4,16,9,0,6.2832,0,1.65),s,0,.2,-.05),R(ln(.39,.05),r,0,.2,-.05,1.57),R(Bt(.21,14),a,0,.42,.42));for(let I=0;I<5;I++)o.push(R(de(.07,i==="s_anky"?.22:.09,6),r,Math.cos(I*1.26)*.2,.54,Math.sin(I*1.26)*.2-.05));o.push(...En(.09,.46,.605,.042),...xi(.14,.39,.58,.035)),m()}else if(/^(uni|alp)$/.test(e)){u=.5,o.push(R(Je(.2,.3),s,0,.46,-.08,1.57),R(Je(.12,e==="alp"?.3:.16),s,0,.7,.2,.3),R(Bt(.21,14),s,0,.95,.27),R(Bt(.12,10),a,0,.88,.45)),o.push(...En(.12,.98,.43,.048),...xi(.15,.9,.41,.035)),e==="uni"?(o.push(R(de(.05,.3,8),"#ffd166",0,1.26,.34,.35)),["#ff9ccf","#c4a1ff","#8fd3ff"].forEach((I,M)=>o.push(R(Bt(.11,9),I,0,1.1-M*.16,.08-M*.04))),c.push(R(Je(.07,.24),"#ff9ccf",0,-.12,-.1,.6))):o.push(R(Me(.2,1),s,0,1.12,.22),R(Me(.27,1),s,0,.52,-.12)),o.push(R(de(.05,.16,6),s,-.12,1.16,.2),R(de(.05,.16,6),s,.12,1.16,.2));for(let[I,M]of[[-.12,.16],[.12,.16],[-.12,-.28],[.12,-.28]])h.push(R(Je(.055,.22),s,I,.18,M),R(Bt(.065,7),r,I,.06,M))}else{if(x(s,1,.95,1),/^(tri|steg)$/.test(e)||w(),v(/^(bird|grif|owl)$/.test(e)?.1:.07),m(),e==="bun"&&(p(()=>Je(.07,.3),.13,.48,.12,s),p(()=>Je(.04,.22),.13,.48,.12,"#ffb8cf"),c.push(R(Bt(.11,9),"#fff",0,0,-.04))),/^(ham|bear)$/.test(e)){let I=i==="s_panda"?"#22253a":r;if(i==="s_panda"){o.length=0,o.push(R(Bt(d,18),"#fbfbff",0,u,0),R(Bt(.1,9),"#22253a",-.13,u+.06,.27,0,0,.4,[.8,1.1,.5]),R(Bt(.1,9),"#22253a",.13,u+.06,.27,0,0,-.4,[.8,1.1,.5]),...En(.13,u+.07,.325,.045,"#fff")),h.length=0;for(let[M,y]of[[-.16,.14],[.16,.14],[-.16,-.16],[.16,-.16]])h.push(R(Bt(.1,9),"#22253a",M,.1,y))}if(p(()=>Bt(.1,9),.23,.28,0,I),e==="ham"&&o.push(R(Bt(.12,9),n,-.18,u-.06,.24),R(Bt(.12,9),n,.18,u-.06,.24)),i==="s_mole")for(let M=0;M<6;M++)o.push(R(Bt(.035,6),"#ff8fa8",Math.cos(M*1.05)*.06,u-.02+Math.sin(M*1.05)*.06,.36));i==="s_bear"&&o.push(R(ye(.04,.05,.12,7),"#fff",.02,u+.38),R(new Tn(.12,10,6,0,6.28,0,1.6),"#ff6b6b",.02,u+.42)),c.push(R(Bt(.07,8),I,0,0,0))}if(/^(dog|fox|fen|cat)$/.test(e)){let I=e==="fen"?.42:.24;p(()=>de(e==="fen"?.14:.11,I,7),.19,.3+I*.25,e==="fen"?.45:.22,s),p(()=>de(.06,I*.62,7),.19,.3+I*.23,e==="fen"?.45:.22,"#ffc4d3"),e!=="cat"&&o.push(R(Bt(.13,10),n,0,u-.03,.3)),o.push(R(Bt(.035,7),Wa,0,u+(e==="cat"?-.02:0),e==="cat"?.345:.43)),i==="s_raccoon"&&o.push(R(Te(.44,.11,.05),"#2f3342",0,u+.07,.28));let M=e==="fox"?9:1;for(let y=0;y<M;y++){let D=M>1?(y-4)*.3:0;c.push(R(Je(e==="cat"?.05:.09,.32),s,Math.sin(D)*.26,Math.cos(D)*.26,-.08,-.35,0,-D),R(Bt(.085,8),M>1?"#fff":i==="s_raccoon"?"#2f3342":a,Math.sin(D)*.46,Math.cos(D)*.46,-.16))}}if(/^(bird|owl|grif)$/.test(e)&&(o.push(R(de(.07,.16,6),"#ffb02e",0,u+.02,.4,1.57)),e==="owl"?(p(()=>de(.07,.18,6),.17,.36,.3,r),o.push(R(ln(.1,.018),"#ffe29a",-.13,u+.1,.31),R(ln(.1,.018),"#ffe29a",.13,u+.1,.31))):o.push(R(de(.06,.22,6),i==="s_ptera"?r:"#ffd166",0,u+.42,-.08,-.6),R(de(.05,.18,6),s,.07,u+.4,-.04,-.4,0,-.4)),l.push(R(Bt(.22,10),s,.2,0,0,0,0,-.35,[1.35,.8,.2]),R(Bt(.14,9),a,.36,-.06,-.02,0,0,-.5,[1.2,.7,.2])),c.push(R(Je(.06,.22),i==="s_phoenix"?"#ffd166":r,-.07,0,-.08,-1),R(Je(.06,.22),i==="s_phoenix"?"#ff5b5b":s,.07,0,-.08,-1)),f=e==="owl"?0:.3),/^(dino|tri|steg|drag)$/.test(e)){if(c.push(R(de(.15,.5,9),s,0,-.02,-.16,-1.75)),o.push(R(Bt(.17,11),a,0,u-.06,.27,0,0,0,[1.15,.75,.8])),e==="tri")o.push(R(ye(.36,.3,.07,14),r,0,u+.2,-.08,1.2),R(de(.05,.24,7),"#fff",-.14,u+.36,.2,.5),R(de(.05,.24,7),"#fff",.14,u+.36,.2,.5),R(de(.045,.14,7),"#fff",0,u+.06,.42,1));else for(let I=0;I<4;I++)o.push(R(de(e==="steg"?.12:.06,e==="steg"?.24:.14,4),e==="steg"?"#ffd166":r,0,u+.36-I*.13+(I===0?.02:0),-.05-I*.1,-.5-I*.25));e==="drag"&&(o.push(R(de(.045,.2,7),"#fff",-.14,u+.38,0,0,0,.3),R(de(.045,.2,7),"#fff",.14,u+.38,0,0,0,-.3)),l.push(R(Bt(.22,9),a,.24,.08,0,0,0,.5,[1.3,.75,.12])),f=.3)}}let A=new an,S=new an;A.add(S),S.add(Oe(o));let H=null,P=null,N=null;if(l.length){let I=Oe(l),M=I.clone();H=[br(.2,u,-.1,I),br(-.2,u,-.1,M)],H[1].scale.x=-1,S.add(...H),M.material=Ie.w||(Ie.w=Ie.v.clone()),M.material.side=yn}return c.length&&(P=br(0,u-.02,-d*.9,Oe(c)),/^(uni|alp)$/.test(e)&&P.position.set(0,.55,-.4),S.add(P)),h.length&&(N=Oe(h),A.add(N)),A.userData.fly=f,A.userData.h=u+.75+f,A.userData.pose=(I,M,y,D)=>{let Z=Math.min(1,M/3),g=Math.abs(Math.sin(I*9));S.position.y=f?f+Math.sin(I*2.6)*.07:g*.13*Z+y,N&&(N.position.y=f?f+Math.sin(I*2.6)*.07:y,N.rotation.x=Math.sin(I*9)*.22*Z);let k=1+(f?0:(g-.5)*.1*Z)+Math.sin(I*2.4)*.015;if(S.scale.set(2-k,k,2-k),S.rotation.x=D>0?Math.sin(D*3.14)*.7:0,H){let q=Math.sin(I*(f?13:5))*(f?.7:.2);H[0].rotation.z=q,H[1].rotation.z=-q}P&&(P.rotation.y=Math.sin(I*7)*.35)},A}var Mr={puff:{n:"ปุกปุย",hp:34,dmg:5,sp:2.4,xp:9,d:"fluff",pl:"meadow",r:34,c:9,lv:1},sprite:{n:"เห็ดงอน",hp:60,dmg:8,sp:2.6,xp:16,d:"spore",pl:"forest",r:34,c:8,lv:3,mad:5},thorn:{n:"หนามจ๋า",hp:95,dmg:12,sp:2.1,xp:26,d:"glass",pl:"peak",r:27,c:6,lv:5,mad:6},wisp:{n:"โคมซน",hp:55,dmg:9,sp:3.4,xp:22,d:"light",pl:"lake",r:44,c:6,lv:4,night:1},king:{n:"ราชาปุกปุย",hp:620,dmg:16,sp:2.2,xp:150,d:"crown",pl:"king",r:3,c:1,lv:8,big:2.9,mad:9,wait:480,boss:15},bee:{n:"ผึ้งขนปุย",hp:42,dmg:6,sp:3.6,xp:12,d:"honey",pl:"meadow",r:36,c:7,lv:2},crab:{n:"ปูก้ามโต",hp:70,dmg:9,sp:2.2,xp:18,d:"shell",pl:"lake",r:40,c:7,lv:3},shade:{n:"เงาขี้เล่น",hp:85,dmg:11,sp:3.2,xp:27,d:"dust",pl:"forest",r:36,c:6,lv:6,night:1,mad:6},golem:{n:"โกเลมหิน",hp:170,dmg:16,sp:1.8,xp:42,d:"core",pl:"ruin",r:20,c:6,lv:8,mad:6},warden:{n:"ผู้พิทักษ์วิหาร",hp:1500,dmg:24,sp:2.1,xp:320,d:"relic",pl:"ruin",r:1,c:1,lv:12,big:2.5,mad:9,wait:900,boss:20}};function pu(i){let t=[];if(i==="puff"||i==="king"){let s=i==="king"?"#c9a2ff":"#ffc2dc";t.push(R(Me(.42,2),s,0,.42));for(let r=0;r<16;r++){let a=r*2.4,o=1-r/8,l=Math.sqrt(Math.max(0,1-o*o));t.push(R(Me(.13,1),r%2?s:"#ffe3f0",Math.cos(a)*l*.36,.42+o*.36,Math.sin(a)*l*.36-.05))}if(t.push(...En(.14,.46,.43,.06),...xi(.24,.37,.4,.05),R(Bt(.09,8),"#ff8fb8",-.17,.05,.1),R(Bt(.09,8),"#ff8fb8",.17,.05,.1)),i==="king"){t.push(R(ye(.24,.2,.14,10),"#ffd166",0,.92));for(let r=0;r<5;r++)t.push(R(de(.055,.18,5),"#ffd166",Math.cos(r*1.257)*.2,1.06,Math.sin(r*1.257)*.2),R(Bt(.03,6),"#ff5f8f",Math.cos(r*1.257)*.23,.93,Math.sin(r*1.257)*.23))}}else if(i==="sprite")t.push(R(Je(.2,.16),"#fff1dc",0,.3),R(new Tn(.46,18,9,0,6.2832,0,1.6),"#8f7bff",0,.46,0,0,0,0,[1,.85,1]),R(Bt(.08,7),"#fff",.2,.78,.18),R(Bt(.07,7),"#fff",-.22,.74,.2),R(Bt(.06,7),"#fff",.02,.84,-.05),...En(.09,.33,.19,.05),R(Te(.12,.025,.02),Wa,-.09,.42,.21,0,0,-.4),R(Te(.12,.025,.02),Wa,.09,.42,.21,0,0,.4),R(Bt(.08,8),"#ffdcb8",-.1,.06,.05),R(Bt(.08,8),"#ffdcb8",.1,.06,.05));else if(i==="thorn"){t.push(R(Bt(.4,14),"#57c98f",0,.42));for(let s=0;s<22;s++){let r=s*2.4,a=1-s/11,o=Math.sqrt(Math.max(0,1-a*a)),l=new B(Math.cos(r)*o,a,Math.sin(r)*o);if(l.z>.55&&Math.abs(l.y)<.5)continue;let c=new bn().setFromQuaternion(new Dn().setFromUnitVectors(new B(0,1,0),l));t.push(R(de(.045,.22,5),"#c8fff0",l.x*.46,.42+l.y*.46,l.z*.46,c.x,c.y,c.z))}t.push(...En(.13,.46,.375,.06),...xi(.21,.36,.35,.05),R(Me(.11,0),"#ff8fb8",0,.9))}else if(i==="bee")t.push(R(Bt(.32,14),"#ffd45e",0,.75,0,0,0,0,[1,.95,1.15]),R(ln(.31,.055),"#4a3527",0,.75,-.06),R(ln(.25,.055),"#4a3527",0,.75,-.24),R(Me(.17,1),"#fff6dd",0,.82,.2),R(Bt(.2,9),"#e6f7ff",.28,1.08,-.08,0,0,.5,[1.2,.16,.7]),R(Bt(.2,9),"#e6f7ff",-.28,1.08,-.08,0,0,-.5,[1.2,.16,.7]),R(de(.05,.16,6),"#4a3527",0,.72,-.42,-1.57),...En(.12,.8,.33,.055),...xi(.2,.71,.28,.045));else if(i==="crab"){t.push(R(Bt(.36,14),"#ff8a6b",0,.36,0,0,0,0,[1.25,.72,1]));for(let s of[-1,1]){t.push(R(Bt(.17,10),"#ff6f55",s*.55,.42,.2,0,0,0,[1,1.1,.7]),R(de(.09,.24,6),"#ff6f55",s*.6,.64,.2,0,0,-s*.35),R(ye(.03,.03,.22,5),"#ff8a6b",s*.14,.68,.14));for(let r=0;r<3;r++)t.push(R(Je(.04,.16),"#e85f48",s*.42,.13,.16-r*.18,0,0,s*.7))}t.push(...En(.14,.82,.16,.075),...xi(.24,.36,.31,.05))}else if(i==="golem"||i==="warden"){let s=i==="warden",r=s?"#8d86c9":"#a39db3",a=s?"#8ff3ff":"#a8f0a0";if(t.push(R(new pn(.42,0),r,0,.62,0,.2,.3),R(new pn(.2,0),r,-.52,.5,.06,.4),R(new pn(.2,0),r,.52,.5,.06,.1,.5),R(new pn(.16,0),r,-.2,.14,.04),R(new pn(.16,0),r,.2,.14,.04),R(Me(.1,0),a,0,.5,.4),...En(.15,.74,.36,.06,s?"#2b2168":"#3a3f55")),s){for(let o=0;o<6;o++){let l=o*1.047;t.push(R(Me(.09,0),"#ffe08a",Math.cos(l)*.42,1.2,Math.sin(l)*.42-.05))}t.push(R(ln(.42,.03),"#ffe08a",0,1.2,-.05,1.57),R(de(.12,.42,5),a,-.3,1.02,-.1,0,0,.4),R(de(.12,.42,5),a,.3,1.02,-.1,0,0,-.4))}else t.push(R(Bt(.13,7),"#6fbf5a",-.12,1,.04,0,0,0,[1.3,.5,1]),R(Me(.06,0),"#ff8fb8",.1,1.05,.02))}else if(i==="shade"){t.push(R(Bt(.32,14),"#4b3f86",0,.55,0,0,0,0,[1,1.1,1]));for(let s=0;s<6;s++)t.push(R(de(.11,.34,6),"#3a3070",Math.cos(s*1.047)*.19,.18,Math.sin(s*1.047)*.19,3.14));t.push(R(de(.1,.3,6),"#4b3f86",-.17,.94,0,0,0,.3),R(de(.1,.3,6),"#4b3f86",.17,.94,0,0,0,-.3),...En(.12,.6,.3,.07,"#ffe36b"),R(ln(.07,.014,3.1),"#ffe36b",0,.47,.31,0,0,3.14))}else t.push(R(Bt(.26,14),"#ffe9a3",0,.8),R(de(.16,.4,9),"#ffd166",0,.5,0,3.14),R(ye(.12,.2,.08,10),"#7a5cff",0,1.06),R(ln(.09,.015),"#7a5cff",0,1.16),...En(.1,.82,.235,.05),...xi(.16,.73,.21,.04));let e=Oe(t,i==="wisp"?Ie.glow:Ie.v),n=new an;return n.add(e),n.userData.m=e,n}function yc(i="#ffd166"){let t=new Ze(new Da(.62,.74,30),new mi({color:i,transparent:!0,opacity:.85,depthWrite:!1,side:yn}));return t.rotation.x=-Math.PI/2,t.renderOrder=3,t}var bc=["#b9c2d0","#7fd4ff","#c4a1ff","#ffd166"],Gs=20,ne={w0:{n:"คทาไม้",i:"wand",k:"w",r:0,atk:0,lv:1,c:"#8be9ff",d:"คทาเล่มแรกของนักผจญภัย"},w1:{n:"คทาใบลม",i:"wand",k:"w",r:0,atk:6,lv:2,p:120,c:"#8be28b",d:"เบา เหวี่ยงสบาย"},w2:{n:"คทาเห็ดเรืองแสง",i:"wand",k:"w",r:1,atk:13,lv:5,p:340,c:"#a99bff",d:"ส่องทางในป่าได้ด้วย"},w3:{n:"คทาแก้วหนาม",i:"wand",k:"w",r:2,atk:21,lv:9,p:780,c:"#8ff0d8",d:"คมใสเหมือนน้ำแข็ง"},w4:{n:"คทาดาวตก",i:"wand",k:"w",r:3,atk:32,lv:14,p:1700,c:"#ffd166",d:"หัวคทาทำจากดาวจริง"},a1:{n:"ผ้าคลุมเดินทาง",i:"shirt",k:"a",r:0,hp:25,lv:1,p:90,c:"#ff9d6b",d:"กันลมกันฝน"},a2:{n:"เกราะหนังเห็ด",i:"shield",k:"a",r:1,hp:60,lv:5,p:300,c:"#a99bff",d:"นุ่มแต่ทน"},a3:{n:"เกราะแก้วใส",i:"shield",k:"a",r:2,hp:110,lv:9,p:720,c:"#8ff0d8",d:"แวววาวทุกก้าว"},a4:{n:"เกราะแห่งดวงดาว",i:"shield",k:"a",r:3,hp:180,lv:14,p:1600,c:"#ffd166",d:"ของขวัญจากวิหารเก่า"},r1:{n:"คันเบ็ดไม้",i:"fish-symbol",k:"r",r:0,luck:0,lv:1,p:50,c:"#c79a6b",d:"คันแรกที่ตาไม้เหลาเอง"},r2:{n:"คันเบ็ดเงิน",i:"fish-symbol",k:"r",r:1,luck:1,lv:4,p:380,c:"#cfd9ea",d:"แถบกว้างขึ้น ปลาหายากขึ้นบ่อยขึ้น"},r3:{n:"คันเบ็ดคริสตัล",i:"fish-symbol",k:"r",r:2,luck:2,lv:9,p:1200,c:"#8be9ff",d:"ได้ยินเสียงปลาจากใต้น้ำ"},bread:{n:"ขนมปังป้าแป้ง",i:"croissant",k:"f",r:0,heal:45,p:10,c:"#ffcf8f",d:"ฟื้นพลังชีวิต 45"},soup:{n:"ซุปเห็ด",i:"soup",k:"f",r:0,heal:95,p:26,c:"#ffb089",d:"ฟื้นพลังชีวิต 95"},grill:{n:"ปลาย่างค่าย",i:"flame",k:"f",r:1,heal:140,p:40,no:1,c:"#ff9d6b",d:"ฟื้นพลังชีวิต 140 ทำเองที่ค่าย"},stew:{n:"สตูว์ทะเลสาบ",i:"cooking-pot",k:"f",r:2,heal:220,buff:["atk",1.15,120],p:90,no:1,c:"#7fd4ff",d:"ฟื้น 220 และโจมตีแรงขึ้น 2 นาที"},juice:{n:"น้ำเบอร์รี่",i:"cup-soda",k:"f",r:1,buff:["atk",1.2,90],p:34,c:"#8d9bff",d:"โจมตีแรงขึ้น 20% นาน 90 วินาที"},tea:{n:"ชาดอกลม",i:"coffee",k:"f",r:0,st:1,buff:["spd",1.18,90],p:22,c:"#ff8fbf",d:"หายเหนื่อย เดินเร็วขึ้น 90 วินาที"},bomb:{n:"พลุดอกไม้",i:"bomb",k:"u",r:1,p:28,c:"#ff8fb8",d:"ระเบิดเป็นวงรอบตัว"},warp:{n:"ใบวาร์ปกลับเมือง",i:"scroll",k:"u",r:0,p:14,c:"#c4b5fd",d:"กลับลานน้ำพุทันที"},charm:{n:"เครื่องรางกันล้ม",i:"heart",k:"u",r:2,p:120,auto:1,c:"#ffd166",d:"พลังหมดแล้วลุกเอง 1 ครั้ง ใช้เองอัตโนมัติ"},f1:{n:"ปลาซิวฟ้า",i:"fish",k:"s",r:0,v:7,c:"#8fd0ff",cm:[4,11]},f2:{n:"ปลาคราฟส้ม",i:"fish",k:"s",r:0,v:11,c:"#ffa56b",cm:[18,42]},f3:{n:"ปลาใบไม้",i:"fish",k:"s",r:0,v:9,c:"#8be28b",cm:[8,20]},f4:{n:"ปลาปักเป้าลูกโป่ง",i:"fish",k:"s",r:1,v:20,c:"#ffd98a",cm:[10,26]},f5:{n:"ปลาพระจันทร์",i:"fish",k:"s",r:1,v:32,night:1,c:"#e9ecff",cm:[20,48]},f6:{n:"ปลาแก้วคริสตัล",i:"fish",k:"s",r:2,v:55,c:"#8ff0d8",cm:[24,55]},f7:{n:"ปลาทองราชวงศ์",i:"fish",k:"s",r:2,v:90,c:"#ffc24d",cm:[30,70]},f8:{n:"ปลาดาวตก",i:"fish",k:"s",r:3,v:180,c:"#c4a1ff",cm:[50,120]}},mu=[["grill",{fish:1}],["stew",{fish:1,mush:3}],["soup",{mush:3}],["tea",{flower:3}],["juice",{berry:4}]],Sg=[[{fluff:8},"soup",3],[{spore:6},"bomb",3],[{honey:6},"juice",4],[{shell:5},"tea",5],[{glass:4},"gl",95],[{core:4},"gl",150],[{dust:5},"charm",1],[{ore:6},"gl",80],[{light:4},"warp",6]],Tg={smith:["w1","w2","w3","w4","a1","a2","a3","a4"],cook:["bread","soup","juice","tea"],trade:["bomb","warp","charm"],fish:["r1","r2","r3","bread"]},Mc=[0,200,500,1e3,2e3],wr={bee:[["kill","bee",5,"ผึ้งของฉันตื่นตกใจกันใหญ่ ช่วยไปปลอบให้สงบสัก 5 ตัวได้ไหม","เงียบลงแล้ว ขอบคุณนะ น้ำผึ้งรอบนี้หวานแน่",80,"juice",2],["get","flower",8,"ผึ้งต้องการดอกไม้เพิ่ม เก็บดอกลมพลิ้วมา 8 ดอกนะ","ทุ่งกลับมาคึกคักเลย เอานี่ไปเป็นของขอบคุณ",120,"tea",3]],sage:[["get","mush",6,"ฉันกำลังบันทึกเห็ดทุกชนิด ช่วยหาเห็ดแดงหวาน 6 ดอกที","บันทึกหน้านี้มีชื่อคุณอยู่ด้วยนะ",90,"soup",3],["kill","shade",3,"กลางคืนมีเงาขี้เล่นมาขโมยปากกาฉัน ไล่ไปสัก 3 ตัวนะ","ปากกาครบทุกด้าม ป่าคืนนี้เงียบสงบ",160,"charm",1]],camp:[["fish","any",3,"เย็นนี้จะย่างปลาเลี้ยงทั้งค่าย ขอปลาสัก 3 ตัวจากท่าทะเลสาบ","หอมไปทั้งค่ายเลย มากินด้วยกันสิ",100,"grill",2],["cook","any",2,"ลองทำอาหารที่กองไฟเองสัก 2 จานสิ วัตถุดิบหาได้รอบโลกนี้","ฝีมือใช้ได้เลยนะ เปิดร้านแข่งกับป้าแป้งได้",140,"stew",1]],lost:[["kill","golem",4,"โกเลมขวางทางเข้าวิหาร ช่วยเปิดทางสัก 4 ตัว","ทางโล่งแล้ว แต่ข้างในมีบางอย่างตื่นขึ้นมา",200,"soup",4],["kill","warden",1,"ผู้พิทักษ์วิหารกำลังทดสอบเรา ถ้าชนะได้ ความลับของดวงดาวจะเป็นของคุณ","คุณคือคนแรกที่ผ่านบททดสอบ รับเกราะนี้ไปเถอะ",400,"a3",1]],fish:[["fish","any",1,"ลองหย่อนเบ็ดดูสักครั้งสิ เอาคันเบ็ดนี่ไปเลย ไม่คิดตังค์","มือขึ้นนี่ ตัวแรกจำไปตลอดชีวิตนะ",60,"bread",3],["fish","r2",1,"ในทะเลสาบมีปลาหายากซ่อนอยู่ จับตัวสีม่วงหรือทองมาให้ดูหน่อย","โอ้โห ตาไม้รอดูมาทั้งชีวิต",260,"r2",1]]};function gu(i){let{S:t,A:e,el:n,$:s,p:r,W:a,MATS:o,sfx:l,tip:c,big:h,burst:u,float:d,save:f,hud:x,xp:v,say:m,bye:p,setTalk:w,near:A,hurtAll:S,tele:H,ic:P,Q:N}=i;t.gl=t.gl==null?60:t.gl,t.inv=Array.isArray(t.inv)?t.inv:[{i:"bread",n:3},{i:"warp",n:2}],t.pg=Math.max(1,Math.min(5,t.pg||1)),t.bx=Array.isArray(t.bx)?t.bx:[],t.bp=Math.max(1,Math.min(5,t.bp||1)),t.eq=Object.assign({w:"w0",a:"",r:""},t.eq),t.hb=(Array.isArray(t.hb)?t.hb:["bread","warp","","",""]).slice(0,5),t.fs=t.fs||{},t.sq=t.sq||{};let I={},M=z=>String(z??"").replace(/[&<>"]/g,at=>"&#"+at.charCodeAt(0)+";"),y=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),D=()=>t.pg*Gs,Z=z=>t.inv.reduce((at,J)=>at+(J&&J.i===z?J.n:0),0),g=z=>/[war]/.test(ne[z].k),k=z=>Z(z)>0||t.eq.w===z||t.eq.a===z||t.eq.r===z;function q(z,at,J,nt){let ot=g(J);if(!ot){for(let xt of z)if(xt&&xt.i===J&&xt.n<99){let Lt=Math.min(nt,99-xt.n);if(xt.n+=Lt,nt-=Lt,!nt)return 0}}for(;nt>0;){let xt=0;for(;xt<at&&z[xt];)xt++;if(xt>=at)return nt;let Lt=ot?1:Math.min(99,nt);z[xt]={i:J,n:Lt},nt-=Lt}return 0}function j(z,at=1,J){let nt=q(t.inv,D(),z,at);return nt&&c("กระเป๋าเต็ม ฝากของที่คลังเมจิกหรือขยายช่องก่อน"),nt<at&&!J&&(d("+"+(at-nt)+" "+ne[z].n,r.x,r.y+2,r.z,"it"),l("pick")),qt(),f(),nt}function yt(z,at=1){for(let J=t.inv.length-1;J>=0&&at>0;J--){let nt=t.inv[J];if(!nt||nt.i!==z)continue;let ot=Math.min(at,nt.n);nt.n-=ot,at-=ot,nt.n||(t.inv[J]=null)}return qt(),f(),at===0}let tt=(z,at)=>{t.gl=Math.max(0,t.gl+z),z>0&&!at&&(d("+"+z+" ลูมิ",r.x,r.y+2.3,r.z,"rw"),l("coin")),f()},Pt=()=>(ne[t.eq.w]||ne.w0).atk||0,Dt=()=>t.eq.a&&ne[t.eq.a]?ne[t.eq.a].hp:0,Yt=z=>I[z]&&I[z].t>0?I[z].v:1,Zt=(z,at)=>{let J=ne[z];return'<i class="ii" style="--c:'+J.c+";--r:"+bc[J.r]+'">'+P(J.i)+"</i>"};function ge(z){let at=ne[z];if(!at||!Z(z)||r.ko)return!1;if(at.k==="f")return at.heal&&r.hp>=i.mhp()&&!at.buff&&!at.st?(c("พลังชีวิตเต็มอยู่แล้ว"),!1):(yt(z),at.heal&&(r.hp=Math.min(i.mhp(),r.hp+at.heal),d("+"+at.heal,r.x,r.y+2,r.z,"hl")),at.st&&(r.st=100),at.buff&&(I[at.buff[0]]={v:at.buff[1],t:at.buff[2]},c(at.d)),u(r.x,r.y+1,r.z,at.c,18,3),l("ok"),x(),!0);if(z==="bomb"){yt(z),h("พลุดอกไม้!","");for(let J=0;J<3;J++)u(r.x,r.y+1,r.z,["#ff8fb8","#ffd166","#8be9ff"][J],30,7);return S(r.x,r.z,6.5,45+t.lv*6),l("boom"),!0}return z==="warp"?(yt(z),i.warp(0,7),!0):at.k==="w"||at.k==="a"||at.k==="r"?lt(z):(at.auto?c(at.d):at.k==="s"&&c("ปลาเอาไปย่างที่ค่ายหรือขายได้"),!1)}function lt(z){let at=ne[z];if(t.lv<at.lv)return c("ต้องเลเวล "+at.lv+" ก่อน"),!1;let J=t.eq[at.k];return yt(z),t.eq[at.k]=z,J&&J!=="w0"&&q(t.inv,D(),J,1),at.k==="w"&&i.dress(),r.hp=Math.min(r.hp,i.mhp()),x(),l("up"),c("สวม"+at.n+"แล้ว"),qt(),f(),!0}function vt(z){let at=t.eq[z];if(!(!at||at==="w0")){if(q(t.inv,D(),at,1)){c("กระเป๋าเต็ม ถอดไม่ได้");return}t.eq[z]=z==="w"?"w0":"",z==="w"&&i.dress(),r.hp=Math.min(r.hp,i.mhp()),x(),f()}}let Wt=s(".hb"),Tt="";function qt(){let z=t.hb.map((at,J)=>{let nt=ne[at],ot=nt?Z(at):0;return'<button type="button" data-hb="'+J+'" class="'+(nt?ot?"":"mt":"em")+'" aria-label="'+(nt?M(nt.n):"ช่องว่าง")+'">'+(nt?Zt(at)+"<b>"+ot+"</b>":P("plus"))+"<u>"+(J+1)+"</u></button>"}).join("");z!==Tt&&(Tt=z,Wt.innerHTML=z)}function O(z){let at=t.hb[z];if(!at)return st("all",z);if(!Z(at))return c(ne[at].n+" หมดแล้ว");ge(at)}let Y=s(".pan"),et=null,it=(z,at)=>'<div class="rw">'+z+"<span>"+at+"</span></div>",ht=()=>'<em class="gl">'+P("gem")+t.gl.toLocaleString("th-TH")+"</em>";function E(z){et=z,w({id:"pan"}),b(),Y.classList.add("on"),n.classList.add("tk"),l("tap")}function It(){et=null,Y.classList.remove("on"),p()}let gt=(z,at,J)=>'<button type="button" data-s="'+at+'" class="cl'+(z?"":" em")+(J===at?" on":"")+'"'+(z?' style="--r:'+bc[ne[z.i].r]+'" aria-label="'+M(ne[z.i].n)+'"':' aria-label="ช่องว่าง"')+">"+(z?Zt(z.i)+(z.n>1?"<b>"+z.n+"</b>":""):"")+"</button>",ft=(z,at,J)=>'<div class="pg">'+Array.from({length:5},(nt,ot)=>'<button type="button" data-'+J+'="'+ot+'" class="'+(ot===at?"on":ot>=z?"lk":"")+'" aria-label="หน้า '+(ot+1)+'">'+(ot>=z?P("lock"):ot+1)+"</button>").join("")+"</div>",dt=()=>Object.keys(o).filter(z=>t.m[z]),ee=(z,at)=>{let J=t.eq[z],nt=ne[J];return'<div class="eq">'+(nt?Zt(J):'<i class="ii em">'+P({w:"wand",a:"shirt",r:"fish-symbol"}[z])+"</i>")+"<div><small>"+at+"</small><b>"+(nt?M(nt.n)+(z==="w"&&t.wp?" +"+t.wp:""):"ยังไม่ได้สวม")+"</b></div>"+(nt&&J!=="w0"?'<button type="button" data-off="'+z+'">ถอด</button>':"")+"</div>"};function Rt(z,at){if(!z)return'<div class="dt em">แตะของเพื่อดูรายละเอียด</div>';let J=ne[z.i],nt=J.atk!=null&&J.k==="w"?"โจมตี +"+J.atk:J.hp?"พลังชีวิต +"+J.hp:J.luck!=null?"โชคตกปลา "+(J.luck?"+"+J.luck:"ปกติ"):J.v?"ขายได้ "+J.v+" ลูมิ"+(t.fs[z.i]?" • ตัวใหญ่สุด "+t.fs[z.i]+" ซม.":""):"";return'<div class="dt">'+Zt(z.i)+"<div><b>"+M(J.n)+"</b><small>"+M([nt,J.d,J.lv>1?"เลเวล "+J.lv+" ขึ้นไป":""].filter(Boolean).join(" • "))+'</small></div><div class="bs2">'+at+"</div></div>"}let C=z=>Math.max(1,ne[z].v||Math.floor((ne[z].p||4)*.4));function b(){if(!et)return;let z=et,at=Y.querySelector(".sc"),J=at&&z.t===Y.dataset.t?at.scrollTop:0,nt="",ot="";if(z.t==="bag")if(nt="กระเป๋า",ot='<div class="tb">'+[["all","ของ"],["mat","วัตถุดิบ"],["eq","สวมใส่"],["log","สมุดปลา"]].map(Lt=>'<button type="button" data-t="'+Lt[0]+'" aria-selected="'+(z.b===Lt[0])+'">'+Lt[1]+"</button>").join("")+"</div>",z.b==="all"){let Lt=z.pg*Gs,Ct=t.inv[z.s];ot+='<div class="gd">'+Array.from({length:Gs},(ae,Re)=>gt(t.inv[Lt+Re],Lt+Re,z.s)).join("")+"</div>"+ft(t.pg,z.pg,"pg")+Rt(Ct,Ct?(/[fuwar]/.test(ne[Ct.i].k)&&!ne[Ct.i].auto?'<button type="button" class="p" data-use>'+(/[war]/.test(ne[Ct.i].k)?"สวม":"ใช้")+"</button>":"")+(/[fu]/.test(ne[Ct.i].k)?'<button type="button" data-pin>ใส่แถบ</button>':""):"")+(z.pin!=null?'<p class="ht">เลือกของใส่แถบช่องที่ '+(z.pin+1)+"</p>":"")}else if(z.b==="mat"){let Lt=dt();ot+=Lt.length?'<div class="ls">'+Lt.map(Ct=>it('<i class="dtc" style="background:'+o[Ct][2]+'"></i><b>'+o[Ct][0]+"</b>","×"+t.m[Ct])).join("")+"</div>":'<p class="ht">ยังไม่มีวัตถุดิบ เก็บได้จากดอกไม้ เห็ด แร่ และมอนสเตอร์</p>'}else if(z.b==="eq")ot+='<div class="ls">'+ee("w","อาวุธ")+ee("a","ชุดเกราะ")+ee("r","คันเบ็ด")+'</div><div class="sts"><span>พลังชีวิต<b>'+i.mhp()+"</b></span><span>โจมตี<b>"+Math.round(i.dmg())+"</b></span><span>เลเวล<b>"+t.lv+"</b></span></div>";else{let Lt=Object.keys(ne).filter(Ct=>ne[Ct].k==="s");ot+='<div class="gd fsh2">'+Lt.map(Ct=>'<div class="cl'+(t.fs[Ct]?"":" un")+'" style="--r:'+bc[ne[Ct].r]+'">'+Zt(Ct)+"<small>"+(t.fs[Ct]?M(ne[Ct].n)+"<br>"+t.fs[Ct]+" ซม.":"???")+"</small></div>").join("")+'</div><p class="ht">จับได้แล้ว '+Lt.filter(Ct=>t.fs[Ct]).length+"/"+Lt.length+" ชนิด</p>"}if(z.t==="shop")if(nt=z.n,ot='<div class="tb"><button type="button" data-t="buy" aria-selected="'+(z.b==="buy")+'">ซื้อ</button><button type="button" data-t="sell" aria-selected="'+(z.b==="sell")+'">ขาย</button></div>',z.b==="buy")ot+='<div class="ls">'+Tg[z.k].map(xt=>{let Lt=ne[xt],Ct=g(xt)&&k(xt),ae=t.lv<Lt.lv,Re=t.gl<Lt.p;return'<div class="it">'+Zt(xt)+"<div><b>"+M(Lt.n)+"</b><small>"+M([Lt.atk?"โจมตี +"+Lt.atk:Lt.hp?"พลังชีวิต +"+Lt.hp:"",Lt.d].filter(Boolean).join(" • "))+'</small></div><button type="button" data-buy="'+xt+'"'+(Ct||ae||Re?" disabled":"")+">"+(Ct?"มีแล้ว":ae?"เลเวล "+Lt.lv:P("gem")+Lt.p)+"</button></div>"}).join("")+"</div>";else{let xt={};t.inv.forEach(ae=>{ae&&(xt[ae.i]=(xt[ae.i]||0)+ae.n)});let Lt=Object.keys(xt),Ct=dt();ot+=Lt.length+Ct.length?'<div class="ls">'+Lt.map(ae=>'<div class="it">'+Zt(ae)+"<div><b>"+M(ne[ae].n)+"</b><small>มี "+xt[ae]+'</small></div><button type="button" data-sell="'+ae+'">'+P("gem")+C(ae)+"</button>"+(xt[ae]>1&&!g(ae)?'<button type="button" class="q" data-sell="'+ae+'" data-all>หมด</button>':"")+"</div>").join("")+Ct.map(ae=>'<div class="it"><i class="dtc" style="background:'+o[ae][2]+'"></i><div><b>'+o[ae][0]+"</b><small>มี "+t.m[ae]+'</small></div><button type="button" data-sm="'+ae+'">'+P("gem")+o[ae][1]*2+'</button><button type="button" class="q" data-sm="'+ae+'" data-all>หมด</button></div>').join("")+"</div>":'<p class="ht">ยังไม่มีของขาย</p>'}if(z.t==="box"){nt="คลังเมจิก";let xt=z.b==="in",Lt=xt?t.inv:t.bx,Ct=xt?t.pg:t.bp,ae=z.pg*Gs,Re=Lt[z.s];ot='<div class="tb"><button type="button" data-t="in" aria-selected="'+xt+'">กระเป๋า</button><button type="button" data-t="out" aria-selected="'+!xt+'">กล่องเมจิก</button></div><div class="gd">'+Array.from({length:Gs},(ke,Cn)=>gt(Lt[ae+Cn],ae+Cn,z.s)).join("")+"</div>"+ft(Ct,z.pg,"pg")+Rt(Re,Re?'<button type="button" class="p" data-mv>'+(xt?"ฝากในกล่อง":"หยิบเข้ากระเป๋า")+"</button>":"")+(Ct<5?'<button type="button" class="big" data-exp'+(t.gl<Mc[Ct]?" disabled":"")+">"+P("plus")+"เพิ่มหน้า "+(xt?"กระเป๋า":"กล่อง")+" (+20 ช่อง) "+P("gem")+Mc[Ct]+"</button>":'<p class="ht">ขยายครบ 5 หน้าแล้ว</p>')}if(z.t==="cook"){nt="ครัวกองไฟ";let xt=Object.keys(ne).filter(Lt=>ne[Lt].k==="s"&&Z(Lt)).sort((Lt,Ct)=>ne[Lt].v-ne[Ct].v);ot='<div class="ls">'+mu.map(([Lt,Ct],ae)=>{let Re=Object.keys(Ct).every(ke=>ke==="fish"?xt.length:(t.m[ke]||0)>=Ct[ke]);return'<div class="it">'+Zt(Lt)+"<div><b>"+ne[Lt].n+"</b><small>"+Object.keys(Ct).map(ke=>ke==="fish"?"ปลา "+(xt.length?ne[xt[0]].n:"ยังไม่มี"):o[ke][0]+" "+(t.m[ke]||0)+"/"+Ct[ke]).join(" • ")+'</small></div><button type="button" data-ck="'+ae+'"'+(Re?"":" disabled")+">ทำ</button></div>"}).join("")+'</div><p class="ht">ปลาจะใช้ตัวที่ถูกที่สุดก่อน</p>'}z.t==="trade"&&(nt="แลกของวันนี้",ot='<div class="ls">'+V().map(([xt,Lt,Ct],ae)=>{let Re=Object.keys(xt)[0],ke=(t.m[Re]||0)>=xt[Re],Cn=t.td&&t.td.d===y()&&t.td.o.includes(ae);return'<div class="it"><i class="dtc" style="background:'+o[Re][2]+'"></i><div><b>'+o[Re][0]+" "+(t.m[Re]||0)+"/"+xt[Re]+"</b><small>แลก "+(Lt==="gl"?Ct+" ลูมิ":ne[Lt].n+" ×"+Ct)+'</small></div><button type="button" data-td="'+ae+'"'+(ke&&!Cn?"":" disabled")+">"+(Cn?"แลกแล้ว":"แลก")+"</button></div>"}).join("")+'</div><p class="ht">เปลี่ยนรายการทุกวัน</p>'),z.t==="quest"&&(nt="ภารกิจ",ot=z.html),Y.dataset.t=z.t,Y.innerHTML='<div class="px"><header><b>'+M(nt)+"</b>"+ht()+'<button type="button" data-x aria-label="ปิด">'+P("x")+'</button></header><div class="sc">'+ot+"</div></div>",Y.querySelector(".sc").scrollTop=J}Y.addEventListener("click",z=>{if(z.target===Y)return It();let at=z.target.closest("button");if(!at||!et)return;let J=at.dataset,nt=et;if("x"in J)return It();if(l("tap"),J.t)nt.b=J.t,nt.pg=0,nt.s=-1;else if(J.pg){let ot=nt.t==="box"&&nt.b==="out"?t.bp:t.pg;if(+J.pg>=ot){c(nt.t==="box"?"กดเพิ่มหน้าด้านล่างก่อน":"ขยายได้ที่คลังเมจิกของลูน่า");return}nt.pg=+J.pg,nt.s=-1}else if(J.s){if(nt.s=+J.s,nt.pin!=null){let ot=t.inv[nt.s];if(ot&&/[fu]/.test(ne[ot.i].k))return t.hb[nt.pin]=ot.i,qt(),f(),It()}}else if("use"in J){let ot=t.inv[nt.s];if(ot&&ge(ot.i),ot&&ot.i==="warp")return It()}else if("pin"in J){let ot=t.inv[nt.s].i,xt=t.hb.indexOf(ot),Lt=xt>=0?xt:t.hb.findIndex(Ct=>!Ct||!Z(Ct));Lt<0&&(Lt=4),t.hb[Lt]=ot,qt(),f(),c("ใส่ช่อง "+(Lt+1)+" แล้ว")}else if(J.off)vt(J.off);else if(J.buy){let ot=ne[J.buy];t.gl<ot.p||q(t.inv,D(),J.buy,1)?c(t.gl<ot.p?"ลูมิไม่พอ":"กระเป๋าเต็ม"):(tt(-ot.p,1),l("coin"),qt(),g(J.buy)&&t.lv>=ot.lv&&(!t.eq[ot.k]||t.eq[ot.k]==="w0"||ne[t.eq[ot.k]].r<ot.r)&&lt(J.buy))}else if(J.sell){let ot="all"in J?Z(J.sell):1;yt(J.sell,ot)&&tt(C(J.sell)*ot)}else if(J.sm){let ot="all"in J?t.m[J.sm]:1;t.m[J.sm]-=ot,tt(o[J.sm][1]*2*ot)}else if("mv"in J){let ot=nt.b==="in",xt=ot?t.inv:t.bx,Lt=ot?t.bx:t.inv,Ct=xt[nt.s];if(Ct){let ae=q(Lt,(ot?t.bp:t.pg)*Gs,Ct.i,Ct.n);ae?(Ct.n=ae,c("ปลายทางเต็ม ย้ายได้บางส่วน")):(xt[nt.s]=null,nt.s=-1),qt(),f()}}else if("exp"in J){let ot=nt.b==="in"?"pg":"bp",xt=Mc[t[ot]];t[ot]<5&&t.gl>=xt&&(tt(-xt,1),t[ot]++,nt.pg=t[ot]-1,l("up"),c("เพิ่มช่องแล้ว"))}else if(J.ck){let[ot,xt]=mu[+J.ck],Lt=Object.keys(ne).filter(Ct=>ne[Ct].k==="s"&&Z(Ct)).sort((Ct,ae)=>ne[Ct].v-ne[ae].v)[0];if(q(t.inv.slice(),D(),ot,1))return c("กระเป๋าเต็ม");for(let Ct in xt)Ct==="fish"?yt(Lt):t.m[Ct]-=xt[Ct];j(ot),i.ev("cook","any"),v(8),u(a.fire.x,Kt(a.fire.x,a.fire.z)+1.2,a.fire.z,"#ffb347",20,3)}else if(J.td){let[ot,xt,Lt]=V()[+J.td],Ct=Object.keys(ot)[0];t.m[Ct]>=ot[Ct]&&(t.m[Ct]-=ot[Ct],(!t.td||t.td.d!==y())&&(t.td={d:y(),o:[]}),t.td.o.push(+J.td),xt==="gl"?tt(Lt):j(xt,Lt))}b()});let V=()=>{let z=ss([...y()].reduce((nt,ot)=>nt*31+ot.charCodeAt(0)|0,5)),at=Sg.slice(),J=[];for(;J.length<4;)J.push(at.splice(z()*at.length|0,1)[0]);return J},st=(z,at)=>E({t:"bag",b:z||"all",pg:0,s:-1,pin:at}),mt=(z,at)=>E({t:"shop",k:z,n:at,b:"buy",s:-1}),ct=[];function $t(z){let at=ss([...y()].reduce((nt,ot)=>nt*31+ot.charCodeAt(0)|0,11)),J=["meadow","forest","lake","peak","camp","ruin"];(!t.ch||t.ch.d!==y())&&(t.ch={d:y(),o:[]}),J.forEach((nt,ot)=>{let xt,Lt,Ct=0;do{let Re=at()*6.283,ke=6+at()*20;xt=Be[nt][0]+Math.cos(Re)*ke,Lt=Be[nt][1]+Math.sin(Re)*ke}while(++Ct<60&&(Kt(xt,Lt)<-.6||Math.hypot(xt,Lt)>104||Math.hypot(xt,Lt)<28||a.near(xt,Lt).some(Re=>Math.hypot(Re[0]-xt,Re[1]-Lt)<Re[2]+.9)));let ae=z(t.ch.o.includes(ot));ae.position.set(xt,Kt(xt,Lt),Lt),ae.rotation.y=at()*6,ct.push({i:ot,x:xt,z:Lt,g:ae,op:t.ch.o.includes(ot)})})}function Ut(z){if(z.op)return;z.op=1,t.ch.o.push(z.i),z.g.userData.open(),u(z.x,Kt(z.x,z.z)+.8,z.z,"#ffd166",40,5),l("up"),tt(25+t.lv*4+(Math.random()*25|0)),j(["soup","bomb","juice","tea","charm"][Math.random()*(t.ch.o.length>4?5:4)|0],1),t.ch.o.length===6&&(h("เปิดหีบครบทุกใบ","พรุ่งนี้มีหีบใหม่"),tt(120)),f()}let Nt=z=>{let at=t.sq[z]||{s:0,n:0,on:0},J=wr[z];return J&&at.s<J.length?{q:at,d:J[at.s]}:null};function _e(z,at){let J=Nt(z.id);if(!J)return null;let{q:nt,d:ot}=J;return t.sq[z.id]=nt,nt.on?nt.n>=ot[2]?[ot[4],["รับรางวัล "+ot[5]+" ลูมิ",()=>{p(),nt.s++,nt.n=0,nt.on=0,tt(ot[5]),j(ot[6],ot[7]),v(60),u(r.x,r.y+1.5,r.z,"#ffd166",30,5),i.quests(),f(1)},"p"]]:["ยังเหลืออีก "+(ot[2]-nt.n)+" นะ ค่อยๆ ทำก็ได้ ฉันรออยู่ตรงนี้",["นำทางให้หน่อย",()=>{p(),c("ตามลูกศรไปได้เลย")},"p"]]:[at+ot[3],["รับภารกิจ",()=>{nt.on=1,nt.n=0,p(),z.id==="fish"&&!k("r1")&&!k("r2")&&!k("r3")?(t.eq.r="r1",c("ได้คันเบ็ดไม้แล้ว ไปยืนที่ท่าน้ำแล้วกดตกปลา")):c("ตามลูกศรไปได้เลย"),i.quests(),f()},"p"]]}function wt(z,at){let J=0;for(let nt in wr){let ot=Nt(nt);!ot||!ot.q.on||ot.q.n>=ot.d[2]||ot.d[0]!==z||ot.d[1]!==at&&ot.d[1]!=="any"&&!(ot.d[1]==="r2"&&ne[at]&&ne[at].r>=2)||(ot.q.n++,J=1,ot.q.n>=ot.d[2]&&(c("ทำครบแล้ว กลับไปหา"+i.name(nt),3600),l("ok")))}J&&i.quests()}let Gt=()=>Object.keys(wr).map(z=>({id:z,c:Nt(z)})).filter(z=>z.c&&z.c.q.on),Vt=s(".fsh"),ut={st:"",t:0,y:.3,v:0,z:.5,zv:0,pr:.35,hold:0,id:""},Xt=(z,at)=>{for(let J=0;J<6.3;J+=.785)if(Kt(z+Math.cos(J)*3.4,at+Math.sin(J)*3.4)<mn-.7)return J;return-1},re=()=>!r.swim&&!r.air&&!r.ko&&Math.hypot(r.x+66,r.z-14)<42&&Xt(r.x,r.z)>=0;function he(){if(!t.eq.r){c("ต้องมีคันเบ็ดก่อน คุยกับตาไม้ที่ท่าน้ำ");return}let z=Xt(r.x,r.z);r.ry=Math.PI/2-z,ut.bx=r.x+Math.cos(z)*3.6,ut.bz=r.z+Math.sin(z)*3.6,ut.st="wait",ut.t=1.6+Math.random()*3.6,w({id:"fish"}),n.classList.add("tk"),Vt.className="fsh on wait",Vt.querySelector("p").textContent="รอปลากินเบ็ด…",u(ut.bx,mn+.1,ut.bz,"#d8f4ff",10,2),r.atk=1,l("swing")}function ce(z){ut.st="",ut.hold=0,Vt.className="fsh",p(),z&&c(z)}function F(){let z=ne[t.eq.r].luck,at=Object.keys(ne).filter(nt=>ne[nt].k==="s"&&!(ne[nt].night&&!a.night)).map(nt=>[nt,[30,11+z*4,3.2+z*2,.8+z*.8][ne[nt].r]]),J=at.reduce((nt,ot)=>nt+ot[1],0)*Math.random();for(let nt of at)if((J-=nt[1])<=0)return nt[0];return at[0][0]}let Ft=z=>{if(z&&(z.preventDefault(),z.stopPropagation()),ut.st==="wait")return ce("ดึงเร็วไป ปลาตกใจหนีแล้ว");ut.st==="bite"&&(ut.st="reel",ut.id=F(),ut.y=.35,ut.v=0,ut.pr=.35,ut.z=.5,ut.zt=0,Vt.className="fsh on reel",Vt.querySelector("p").textContent="กดค้างให้แถบอยู่ตรงปลา"),ut.hold=1},rt=()=>{ut.hold=0};Vt.addEventListener("pointerdown",z=>{if(z.target.closest("[data-fx]"))return z.stopPropagation(),ce();Ft(z);try{Vt.setPointerCapture(z.pointerId)}catch{}}),Vt.addEventListener("pointerup",rt),Vt.addEventListener("pointercancel",rt);let pt=Vt.querySelector(".zn"),kt=Vt.querySelector(".mk2"),zt=Vt.querySelector(".pr i");function se(z,at){if(!ut.st)return;let J=ut.st==="bite"?-.25:0;if(Math.random()<z*(ut.st==="wait"?1.5:9)&&u(ut.bx,mn+.08+J,ut.bz,"#d8f4ff",1,ut.st==="wait"?.6:1.8),ut.st==="wait"){if((ut.t-=z)<=0){ut.st="bite",ut.t=1.35,Vt.className="fsh on bite",Vt.querySelector("p").textContent="กินเบ็ดแล้ว แตะเลย!",l("ok");try{navigator.vibrate&&navigator.vibrate([30,40,30])}catch{}}return}if(ut.st==="bite"){(ut.t-=z)<=0&&ce("ช้าไปนิดเดียว ปลาหลุดไปแล้ว");return}let nt=ne[ut.id],ot=1+nt.r*.42,xt=Math.max(.17,.33-nt.r*.035+ne[t.eq.r].luck*.035);(ut.zt-=z)<=0&&(ut.zt=.5+Math.random()*1.1/ot,ut.zv=(Math.random()-.5)*.95*ot),ut.z+=ut.zv*z,(ut.z<.06||ut.z>.94)&&(ut.zv*=-1,ut.z=Math.max(.06,Math.min(.94,ut.z))),ut.v+=(ut.hold?2.5:-2.1)*z,ut.v*=1-Math.min(1,z*1.6),ut.y+=ut.v*z,ut.y<xt/2&&(ut.y=xt/2,ut.v=Math.max(0,ut.v*-.3)),ut.y>1-xt/2&&(ut.y=1-xt/2,ut.v=Math.min(0,ut.v*-.3));let Lt=Math.abs(ut.y-ut.z)<xt/2;if(ut.pr+=(Lt?.3:-.2*(1+nt.r*.12))*z,pt.style.cssText="height:"+xt*100+"%;bottom:"+(ut.y-xt/2)*100+"%",pt.classList.toggle("ok",Lt),kt.style.bottom=ut.z*100+"%",zt.style.height=Math.max(0,Math.min(1,ut.pr))*100+"%",ut.pr>=1){let Ct=Math.round(nt.cm[0]+Math.random()*(nt.cm[1]-nt.cm[0])),ae=!t.fs[ut.id],Re=Ct>(t.fs[ut.id]||0);Re&&(t.fs[ut.id]=Ct);let ke=ut.id;ce(),j(ke,1),v(8+nt.r*12),u(r.x,r.y+1.6,r.z,nt.c,34,5),h(nt.n,Ct+" ซม."+(ae?" • ชนิดใหม่!":Re?" • สถิติใหม่!":"")),l("up"),i.ev("fish",ke),f()}else ut.pr<=0&&ce("ปลาหลุดไปแล้ว ลองใหม่นะ")}return qt(),{IT:ne,cnt:Z,add:j,take:yt,gold:tt,atk:Pt,hp:Dt,mul:Yt,use:ge,slot:O,bar:qt,bag:st,shop:mt,show:E,shut:It,draw:b,isPan:()=>!!et,chests:$t,CH:ct,openCh:Ut,story:_e,sev:wt,active:Gt,sNow:Nt,can:re,cast:he,F:ut,stepF:se,press:Ft,rel:rt,stopF:ce,cook:()=>E({t:"cook"}),box:()=>E({t:"box",b:"in",pg:0,s:-1}),trade:()=>E({t:"trade"}),step(z){for(let at in I)I[at].t>0&&(I[at].t-=z)},buf:I,revive(){return Z("charm")?(yt("charm"),!0):!1}}}var Fn={fluff:["ปุยนุ่ม",2,"#ffc2dc"],spore:["สปอร์เรืองแสง",3,"#a99bff"],glass:["หนามแก้ว",5,"#8ff0d8"],light:["แสงโคม",4,"#ffe08a"],crown:["มงกุฎราชา",25,"#ffd166"],flower:["ดอกลมพลิ้ว",1,"#ff8fbf"],mush:["เห็ดแดงหวาน",2,"#ff7b7b"],berry:["เบอร์รี่ทะเลสาบ",1,"#8d9bff"],ore:["แร่คริสตัล",3,"#86dcff"],honey:["น้ำผึ้งลมพลิ้ว",3,"#ffcf5e"],shell:["เปลือกปูเงา",3,"#ff9a80"],dust:["ผงเงา",4,"#8a7be0"],core:["แก่นหินโบราณ",6,"#a8f0a0"],relic:["เศษดวงดาว",30,"#ffe08a"]},An=[["kill","puff",5,"ชวนปุกปุยกลับบ้าน"],["kill","sprite",4,"ปลอบเห็ดงอนให้หายงอน"],["kill","thorn",3,"ปราบหนามจ๋าบนเขา"],["get","flower",5,"เก็บดอกลมพลิ้วให้เมือง"],["get","mush",4,"หาเห็ดแดงหวานในป่า"],["get","berry",4,"เก็บเบอร์รี่ริมทะเลสาบ"],["get","ore",3,"ขุดแร่คริสตัลบนเขา"],["go","peak",1,"ปีนขึ้นยอดเขาเมฆ"],["go","lake",1,"ไปสูดอากาศที่ทะเลสาบคราม"],["go","forest",1,"สำรวจป่าเรืองแสง"],["kill","bee",4,"ปลอบผึ้งขนปุยให้ใจเย็น"],["kill","crab",4,"ไล่ปูก้ามโตริมทะเลสาบ"],["kill","golem",3,"ปลุกโกเลมหินที่วิหารเก่า"],["fish","any",2,"ตกปลาที่ทะเลสาบคราม"],["cook","any",1,"ทำอาหารที่กองไฟค่าย"],["go","ruin",1,"สำรวจวิหารดาวเก่า"],["go","camp",1,"แวะค่ายนักผจญภัย"]],xu={puff:"meadow",sprite:"forest",thorn:"peak",king:"king",flower:"meadow",mush:"forest",berry:"lake",ore:"peak",bee:"meadow",crab:"lake",golem:"ruin",warden:"ruin",shade:"forest"},wc=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),_u=i=>40+i*i*14,_i=(i,t,e)=>Math.max(t,Math.min(e,i)),Vn=null;function Yg(i){if(Vn)return Vn;let e=Object.assign({lv:1,xp:0,m:{},wp:0,q:[],qd:"",seen:{},tut:0,k:0},i.load()||{});if(e.m=Object.assign({},e.m),e.seen=Object.assign({},e.seen),e.qd!==wc()){e.qd=wc();let _=ss([...e.qd].reduce((X,$)=>X*31+$.charCodeAt(0)|0,7)),L=An.map((X,$)=>$).filter(X=>!(An[X][1]==="thorn"&&e.lv<4)&&!(An[X][1]==="golem"&&e.lv<7));for(e.q=[];e.q.length<3;){let X=L.splice(_()*L.length|0,1)[0];e.q.some($=>An[$.i][1]===An[X][1]&&An[X][1]!=="any")||e.q.push({i:X,n:0,d:0})}}let n=matchMedia("(pointer:coarse)").matches,s=i.tier==="low",r=i.gfx||{},a={lv:r.lv!=null?r.lv:s?0:n?1:2},o=r.shadow!=null?r.shadow:a.lv>0,l=document.createElement("div");l.id="rwWld",l.dataset.rwBusy="กำลังเล่นแดนพเนจร",l.innerHTML='<canvas></canvas><div class="fx"></div><div class="top"><button class="ib" data-a="exit" aria-label="ออก">'+cn("x")+'</button><div class="me"><i class="lv"></i><div><b class="nm"></b><div class="br hp"><i></i><em></em></div><div class="br st"><i></i></div></div></div><div class="rt"><canvas class="map" width="200" height="200"></canvas></div></div><div class="qs"></div><div class="arw">'+cn("navigation")+'<span></span></div><div class="boss"><b></b><div class="br"><i></i></div></div><div class="zone"></div><div class="cmb"></div><div class="joy"><i></i></div><div class="btns"><button class="ab sk" data-a="skill" aria-label="ท่าไม้ตายน้อง">'+cn("paw-print")+'<s></s></button><button class="ab dg" data-a="dash" aria-label="หลบ">'+cn("wind")+'<s></s></button><button class="ab jp" data-a="jump" aria-label="กระโดด">'+cn("chevrons-up")+'</button><button class="ab at" data-a="act" aria-label="โจมตี">'+cn("wand-sparkles")+'<span></span></button></div><div class="side"><button class="ib" data-a="bag" aria-label="กระเป๋า">'+cn("backpack")+'</button><button class="ib" data-a="quest" aria-label="ภารกิจ">'+cn("scroll-text")+'</button><button class="ib" data-a="photo" aria-label="ถ่ายรูป">'+cn("camera")+'</button><button class="ib" data-a="snd" aria-label="เพลง">'+cn("music")+'</button></div><div class="hb"></div><div class="dlg"></div><div class="pan"></div><div class="fsh"><button type="button" data-fx aria-label="เลิกตก">'+cn("x")+'</button><p></p><div class="gg"><div class="zn"></div><div class="mk2">'+cn("fish")+'</div><div class="pr"><i></i></div></div></div><div class="tips"></div><div class="fade on"><div class="ld"><u></u><b>แดนพเนจร</b><span>กำลังปลุกเมืองลูมินาร์…</span></div></div>';let c=document.createElement("style");c.textContent=Cg,l.prepend(c),document.body.appendChild(l);let h=_=>l.querySelector(_),u=h("canvas");l.classList.toggle("pc",!n);let d;try{d=new ya({canvas:u,antialias:a.lv>0&&devicePixelRatio<3,powerPreference:"high-performance"})}catch(_){throw l.remove(),_}let f=0;d.shadowMap.enabled=o,d.shadowMap.autoUpdate=!1,d.shadowMap.needsUpdate=!0,d.shadowMap.type=sc;let x=Math.min(devicePixelRatio||1,[.8,1.5,1.75,2][a.lv]),v=x,m=new Ma,p=new vn(58,1,.1,420);cu(),a.sh=o;let w=hu(m,a),A=0,S=0,H=()=>{let _=l.clientWidth||innerWidth,L=l.clientHeight||innerHeight;A=_,S=L,l.classList.toggle("ls",_>L),d.setPixelRatio(x),d.setSize(_,L,!1),p.aspect=_/L,p.fov=_<L?66:55,p.updateProjectionMatrix()};H(),addEventListener("resize",H);let P=()=>{l.clientWidth&&(Math.abs(l.clientWidth-A)>1||Math.abs(l.clientHeight-S)>1)&&H()},N=window.ResizeObserver?new ResizeObserver(P):null;N&&N.observe(l);let I=Ga({hair:i.me.hair||"#5b4a8a",cloth:i.me.cloth||"#5f8bff",cloth2:"#fff",wand:1,wc:(ne[(e.eq||{}).w]||ne.w0).c}),M=fu(i.pet.id,i.pet.col);m.add(I,M);let y=(_,L)=>(_.userData.b=[_.scale.x,_.scale.y],_),D=y(Nn(i.me.name,{s:.0048}));D.position.y=1.82,I.add(D);let Z=y(Nn(i.pet.name,{s:.0044,c:"#ffe9a8"}));if(Z.position.y=M.userData.h,M.add(Z),i.me.avatar){let _=new Image;_.crossOrigin="anonymous",_.onload=()=>{if(Vn)try{let L=y(Nn(i.me.name,{s:.0048,img:_})),X=D.parent||I;L.position.y=1.82,X.remove(D),X.add(L),D.material.map.dispose(),D.material.dispose(),D=L}catch{}},_.src=i.me.avatar}let g={x:0,z:7,y:0,vy:0,ry:Math.PI,sp:0,hp:1,st:100,atk:0,inv:0,dash:0,dx:0,dz:0,cdS:0,cdD:0,tr:0,air:0,swim:0},k={x:1.4,z:8,y:0,ry:0,sp:0,atk:0,cd:0},q=null,j=()=>80+e.lv*20+(q?q.hp():0),yt=()=>(9+e.lv*2+e.wp*3+(q?q.atk():0))*(q?q.mul("atk"):1);g.hp=j();let tt=i.cast||{},Pt={guild:["เอลิน","หัวหน้าศูนย์บัญชาการกิลด์",{hair:"#f2c879",cloth:"#4f6bd8",long:1}],smith:["ลุงค้อน","ช่างตีเหล็ก",{hair:"#d9d4d0",cloth:"#a1523f",skin:"#f0bd97",beard:1}],witch:["มินต์","แม่มดน้อยปรุงยา",{hair:"#6fd6bd",cloth:"#6b3fa8",hat:"witch",tie:1}],wear:["ดาว","ช่างเสื้อ",{hair:"#ff9ac8",cloth:"#ffd166",long:1}],pet:["โมโม","พี่เลี้ยงสัตว์",{hair:"#8a5a3c",cloth:"#57b98a",ears:1}],cook:["ป้าแป้ง","ครัวอุ่นใจ",{hair:"#c98b5a",cloth:"#ff9d6b",tie:1}],box:["ลูน่า","ผู้ดูแลคลังเมจิก",{hair:"#b9a6ff",cloth:"#5b4a9e",hat:"witch",long:1}],trade:["รันรัน","พ่อค้าเร่",{hair:"#3d3348",cloth:"#4fc8a4",skin:"#eab58c"}],mart:["โอโซน","ผู้ดูแลตลาดผู้เล่น",{hair:"#4b6fb0",cloth:"#f4bb4e"}],fish:["ตาไม้","นักตกปลาแห่งทะเลสาบ",{hair:"#e9e6e0",cloth:"#4b7fa8",skin:"#e8b48f",beard:1}],camp:["พลอย","หัวหน้าค่ายนักผจญภัย",{hair:"#7a3f2e",cloth:"#57985a",long:1}],sage:["โอ๊ค","นักบันทึกแห่งป่า",{hair:"#5d7a4a",cloth:"#7a5a43",beard:1}],bee:["เมย","คนเลี้ยงผึ้ง",{hair:"#ffd98a",cloth:"#ffcf5e",tie:1}],lost:["ไลลา","นักสำรวจวิหารเก่า",{hair:"#ff8f6b",cloth:"#8a7be0",long:1}]},Dt=w.npc.map(_=>{let L=Pt[_.id],X=Ga(L[2]);X.position.set(_.x,w.gy(_.x,_.z),_.z),X.rotation.y=_.ry,X.traverse(bt=>{bt.isMesh&&(bt.castShadow=a.lv>1)}),m.add(X);let $=Nn(L[0],{s:.0066,c:"#bff5dd"});return $.position.y=L[2].hat==="witch"?2.2:1.75,X.add($),w.add(_.x,_.z,.4,1.6),{id:_.id,g:X,x:_.x,z:_.z,ry:_.ry,n:L[0],r:L[1],t:Math.random()*9}}),Yt=(()=>{let _=Nn("!",{s:.013,c:"#1c1303",bg:"#ffd166",w:900});return m.add(_),_})(),Zt=[];{let _=ss(wc().length+Date.now()/6e4|0);for(let L in Mr)for(let X=0;X<Mr[L].c;X++){let $=Mr[L],bt=pu(L),_t={k:L,d:$,g:bt,x:0,z:0,hx:0,hz:0,hp:$.hp,t:_()*5,st:"idle",ry:_()*6,w:0,hit:0,dead:0,sc:$.big||.85+_()*.3,vx:0,vz:0,r:_};for(let St=0;St<40;St++){let pe=_()*6.283,Ve=Math.sqrt(_())*$.r;if(_t.hx=Be[$.pl][0]+Math.cos(pe)*Ve,_t.hz=Be[$.pl][1]+Math.sin(pe)*Ve,Math.hypot(_t.hx,_t.hz)>34&&Math.hypot(_t.hx,_t.hz)<Jn-14&&Kt(_t.hx,_t.hz)>-.9)break}_t.x=_t.hx,_t.z=_t.hz,bt.position.set(_t.x,Kt(_t.x,_t.z),_t.z),bt.scale.setScalar(_t.sc),bt.castShadow=!0,m.add(bt),Zt.push(_t)}}let ge=yc();m.add(ge),ge.visible=!1;let lt=[0,1,2].map(()=>{let _=yc("#ff5f7f");return _.visible=!1,m.add(_),_}),vt=220,Wt=new We,Tt=new Float32Array(vt*3).fill(-99),qt=new Float32Array(vt*3),O=Array.from({length:vt},()=>({l:0,x:0,y:0,z:0}));Wt.setAttribute("position",new He(Tt,3)),Wt.setAttribute("color",new He(qt,3));let Y=(()=>{let _=document.createElement("canvas");_.width=_.height=32;let L=_.getContext("2d"),X=L.createRadialGradient(16,16,0,16,16,16);return X.addColorStop(0,"#fff"),X.addColorStop(.4,"rgba(255,255,255,.8)"),X.addColorStop(1,"rgba(255,255,255,0)"),L.fillStyle=X,L.fillRect(0,0,32,32),new Bs(_)})(),et=new Os(Wt,new ts({size:.22,map:Y,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ra}));et.frustumCulled=!1,m.add(et);let it=0,ht=new ie,E=(_,L,X,$,bt=12,_t=3)=>{ht.set($);for(let St=0;St<bt;St++){let pe=it++%vt,Ve=Math.random()*6.283,sn=Math.random();Tt[pe*3]=_,Tt[pe*3+1]=L,Tt[pe*3+2]=X,qt[pe*3]=ht.r,qt[pe*3+1]=ht.g,qt[pe*3+2]=ht.b,O[pe]={l:.5+Math.random()*.5,x:Math.cos(Ve)*_t*sn,y:_t*(.4+Math.random()),z:Math.sin(Ve)*_t*sn}}},It=h(".fx"),gt=new B,ft=[],dt=(_,L,X,$,bt="")=>{let _t=document.createElement("span");_t.textContent=_,_t.className=bt,It.appendChild(_t),ft.push({s:_t,x:L,y:X,z:$,t:0}),ft.length>14&&ft.shift().s.remove()},ee=0,Rt=(_,L=2600)=>{let X=h(".tips");X.textContent=_,X.classList.add("on"),clearTimeout(ee),ee=setTimeout(()=>X.classList.remove("on"),L)},C=Ag(),b=i.music!==!1,V=_=>{try{i.sfx(_)}catch{}C.fx(_)},st=0,mt=_=>{clearTimeout(st),_?i.save(JSON.parse(JSON.stringify(e))):st=setTimeout(()=>mt(1),1500)},ct=_=>{e.xp+=_,dt("+"+_+" EXP",g.x,g.y+2,g.z,"xp");let L=0;for(;e.xp>=_u(e.lv)&&e.lv<60;)e.xp-=_u(e.lv),e.lv++,L=1;L&&(g.hp=j(),E(g.x,g.y+1,g.z,"#ffd166",40,6),Nt("เลเวล "+e.lv,"พลังชีวิตและพลังโจมตีเพิ่มขึ้น"),V("up")),Vt(),mt()},$t=(_,L,X,$,bt)=>{e.m[_]=Math.min(999,(e.m[_]||0)+L),dt("+"+L+" "+Fn[_][0],X,$,bt,"it"),V("pick"),Ut("get",_);try{i.quest("wd")}catch{}mt()},Ut=(_,L)=>{q&&q.sev(_,L);let X=0;e.q.forEach($=>{let bt=An[$.i];$.d||bt[0]!==_||bt[1]!==L&&bt[1]!=="any"||$.n>=bt[2]||($.n++,X=1,$.n>=bt[2]&&(Rt("ทำครบแล้ว กลับไปหาเอลินที่ศูนย์บัญชาการกิลด์",3600),V("ok")))}),X&&(wt(),mt())},Nt=(_,L)=>{let X=h(".zone");X.innerHTML="";let $=document.createElement("b"),bt=document.createElement("span");$.textContent=_,bt.textContent=L||"",X.append($,bt),X.classList.remove("on"),X.offsetWidth,X.classList.add("on")},_e=_=>{let L=i.rw(_)||0;return dt(L?"+"+L+" RW":"วันนี้รับ RW ครบแล้ว",g.x,g.y+2.3,g.z,"rw"),V("coin"),L};function wt(){let _=h(".qs");_.innerHTML="",q&&q.active().slice(0,2).forEach(({id:L,c:X})=>{let $=document.createElement("div"),bt=X.q.n>=X.d[2];$.className=bt?"ok":"st2",$.innerHTML=cn(bt?"circle-check":"star");let _t=document.createElement("span");_t.textContent=Pt[L][0]+(bt?": กลับไปรับรางวัล":": "+Gt(X.d)+"  "+X.q.n+"/"+X.d[2]),$.appendChild(_t),_.appendChild($)}),e.q.forEach(L=>{if(L.d)return;let X=An[L.i],$=document.createElement("div");$.className=L.n>=X[2]?"ok":"",$.innerHTML=cn(L.n>=X[2]?"circle-check":X[0]==="kill"?"swords":X[0]==="go"?"map-pin":"flower-2");let bt=document.createElement("span");bt.textContent=X[3]+(X[2]>1?"  "+L.n+"/"+X[2]:""),$.appendChild(bt),_.appendChild($)})}let Gt=_=>_[0]==="kill"?"ปราบ"+Mr[_[1]].n:_[0]==="get"?"เก็บ"+Fn[_[1]][0]:_[0]==="fish"?_[1]==="r2"?"ตกปลาหายาก":"ตกปลา":"ทำอาหาร";function Vt(){h(".lv").textContent=e.lv,h(".nm").textContent=i.me.name,h(".hp i").style.width=_i(g.hp/j()*100,0,100)+"%",h(".hp em").textContent=Math.max(0,Math.ceil(g.hp))+"/"+j()}let ut={fish:()=>[w.deck.x0+3,14,"ท่าตกปลา"],cook:()=>[w.fire.x,w.fire.z,"ค่ายนักผจญภัย"]},Xt=()=>{if(q)for(let{id:_,c:L}of q.active()){if(L.q.n>=L.d[2]){let St=Dt.find(pe=>pe.id===_);return[St.x,St.z,St.n]}if(ut[L.d[0]])return ut[L.d[0]]();let X=L.d[0]==="kill"?Zt.filter(St=>St.k===L.d[1]&&!St.dead&&(!St.d.night||w.night)):w.nodes.filter(St=>St.k===L.d[1]&&!St.at),$=null,bt=1e9;X.forEach(St=>{let pe=Math.hypot(St.x-g.x,St.z-g.z);pe<bt&&(bt=pe,$=St)});let _t=xu[L.d[1]];return $?[$.x,$.z,Be[_t][2]]:[Be[_t][0],Be[_t][1],Be[_t][2]]}for(let _ of e.q){if(_.d)continue;let L=An[_.i];if(_.n>=L[2]){let X=Dt[0];return[X.x,X.z,"เอลิน"]}}for(let _ of e.q){if(_.d)continue;let L=An[_.i];if(ut[L[0]])return ut[L[0]]();let X=L[0]==="go"?L[1]:xu[L[1]],$=null,bt=1e9;return L[0]==="kill"&&Zt.forEach(_t=>{if(_t.k===L[1]&&!_t.dead){let St=Math.hypot(_t.x-g.x,_t.z-g.z);St<bt&&(bt=St,$=_t)}}),L[0]==="get"&&w.nodes.forEach(_t=>{if(_t.k===L[1]&&!_t.at){let St=Math.hypot(_t.x-g.x,_t.z-g.z);St<bt&&(bt=St,$=_t)}}),$?[$.x,$.z,Be[X][2]]:[Be[X][0],Be[X][1],Be[X][2]]}return null},re=null,he=h(".dlg");function ce(_,L,X){re=_,_.hi&&(L=_.hi+`
`+L,_.hi=""),_.g&&i.actor&&i.actor()&&(X=X.concat([["พากย์เสียงตัวนี้",()=>{F(),Oi(vi=>i.studio("npc_"+_.id,vi))}]])),he.innerHTML="";let $=document.createElement("div");$.className="bx";let bt=document.createElement("div");bt.className="wh";let _t=document.createElement("b"),St=document.createElement("small"),pe=document.createElement("p"),Ve=document.createElement("div");Ve.className="op",_t.textContent=_.n,St.textContent=_.r,bt.append(_t,St),$.append(bt,pe,Ve),he.appendChild($),he.classList.add("on"),l.classList.add("tk");let sn=0,Xe=()=>{pe.isConnected&&(sn+=2,pe.textContent=L.slice(0,sn),sn<L.length&&setTimeout(Xe,18))};Xe(),$.addEventListener("click",vi=>{vi.target.closest("button")||(sn=L.length,pe.textContent=L)}),X.forEach(([vi,Zs,Js])=>{let Bi=document.createElement("button");Bi.type="button",Bi.textContent=vi,Js&&(Bi.className=Js),Bi.addEventListener("click",()=>{V("tap"),Zs()}),Ve.appendChild(Bi)}),V("talk")}let F=()=>{if(re=null,q&&q.isPan()){q.shut();return}he.classList.remove("on"),l.classList.remove("tk")},Ft=_=>_[Math.random()*_.length|0],rt={guild(_){let L=e.q.filter($=>!$.d&&$.n>=An[$.i][2]),X=e.q.filter($=>!$.d&&$.n<An[$.i][2]);if(L.length)return ce(_,"เก่งมากเลย! นี่ค่าตอบแทนของคุณ พักดื่มน้ำก่อนไหม",[["รับรางวัล "+L.length+" ภารกิจ",()=>{L.forEach($=>{$.d=1}),wt(),F(),_e(L.length*6),q.gold(L.length*40),ct(L.length*30),E(g.x,g.y+1.5,g.z,"#ffd166",30,5),mt(1)},"p"],["เดี๋ยวมา",F]]);if(X.length)return ce(_,Ft(["วันนี้มีงานให้ช่วย ","เมืองกำลังต้องการคุณ "])+X.length+" อย่าง: "+X.map($=>An[$.i][3]).join(" • "),[["นำทางให้หน่อย",()=>{F(),Rt("ตามลูกศรไปได้เลย")},"p"],["รวมปาร์ตี้",kt],["ไปละ",F]]);ce(_,"วันนี้ครบทุกงานแล้ว พรุ่งนี้มีงานใหม่นะ ถ้ายังมีแรง ลองไปทักราชาปุกปุย หรือผู้พิทักษ์วิหารดูสิ",[["รวมปาร์ตี้",kt,"p"],["รับทราบ",F]])},witch(_){let L=Object.keys(e.m).filter($=>e.m[$]>0&&Fn[$]),X=L.reduce(($,bt)=>$+e.m[bt]*Fn[bt][1],0);ce(_,X?"โอ้ วัตถุดิบดีๆ ทั้งนั้น ฉันรับซื้อหมดเลย รวม "+X+" RW (รับได้วันละจำกัดนะ ที่เหลือเก็บไว้ก่อนได้)":"ยังไม่มีของมาขายเหรอ ลองเก็บดอกไม้ในทุ่งหรือเห็ดในป่ามาสิ",[X?["ขายเท่าที่รับได้",()=>{F();let $=0,bt=i.room(),_t=L.sort((St,pe)=>Fn[St][1]-Fn[pe][1]);for(let St of _t)for(;e.m[St]>0&&$+Fn[St][1]<=bt;)e.m[St]--,$+=Fn[St][1];$?_e($):Rt("วันนี้รับซื้อครบแล้ว พรุ่งนี้มาใหม่นะ"),mt(1)},"p"]:0,g.hp<j()?["ขอยาฟื้นพลัง (ฟรี)",()=>{F(),g.hp=j(),Vt(),E(g.x,g.y+1,g.z,"#8bffb0",26,4),V("ok")}]:0,["ไว้คราวหน้า",F]].filter(Boolean))},smith(_){let L=e.wp+1,X={ore:2+e.wp*2,fluff:e.wp>1?e.wp*2:0,glass:e.wp>3?e.wp-2:0},$=Object.keys(X).filter(St=>X[St]),bt=$.every(St=>(e.m[St]||0)>=X[St]),_t=["ร้านอาวุธและเกราะ",()=>{F(),q.shop("smith","ร้านลุงค้อน")},"p"];if(e.wp>=10)return ce(_,"คทาเล่มนี้ตีบวกสุดฝีมือลุงแล้ว ภูมิใจกับมันเถอะ",[_t,["ขอบคุณครับลุง",F]]);ce(_,"ตีบวกคทาเป็น +"+L+" ไหม สำเร็จแน่นอน ไม่มีของแตก ใช้ "+$.map(St=>Fn[St][0]+" "+(e.m[St]||0)+"/"+X[St]).join(" • "),[bt?["ตีบวก +"+L,()=>{F(),$.forEach(St=>{e.m[St]-=X[St]}),e.wp=L,E(g.x,g.y+1.2,g.z,"#8be9ff",36,5),Nt("คทา +"+L,"พลังโจมตี +"+e.wp*3),V("up"),mt(1)},"p"]:0,_t,["ไว้ก่อน",F]].filter(Boolean))},wear(_){ce(_,"อยากแต่งตัวน้องใหม่ไหม ชุดในกระเป๋าหยิบมาใส่ได้เลยนะ",[["เปิดกระเป๋าน้อง",()=>{F(),Oi(i.bag)},"p"],["เปลี่ยนสีชุดของฉัน",()=>{F(),e.cl=((e.cl||0)+1)%zt.length,z(),mt()}],["แค่แวะมาดู",F]])},pet(_){ce(_,"น้อง"+i.pet.name+"น่ารักจัง! มีของกินของเล่นเพียบเลย ไปดูไหม",[["ไปตลาดสัตว์เลี้ยง",()=>{F(),Oi(i.market)},"p"],["ลูบหัวน้อง",()=>{F(),k.love=2,E(k.x,k.y+1,k.z,"#ff8fb8",18,2.5),V("ok");try{i.pat()}catch{}}],["ไว้คราวหน้า",F]])},cook(_){ce(_,"ของกินพกไปเยอะๆ นะลูก กดที่แถบด้านล่างก็กินได้เลย",[["ดูเมนู",()=>{F(),q.shop("cook","ครัวอุ่นใจ")},"p"],["ไว้คราวหน้า",F]])},box(_){ce(_,"ฝากของกับกล่องเมจิก หรือเพิ่มช่องเก็บของได้ถึง 5 หน้าเลยนะ",[["เปิดคลังเมจิก",()=>{F(),q.box()},"p"],["ไว้คราวหน้า",F]])},trade(_){ce(_,"วันนี้มีของแลกสี่อย่าง พรุ่งนี้เปลี่ยนใหม่หมดนะ",[["แลกของ",()=>{F(),q.trade()},"p"],["ซื้อขาย",()=>{F(),q.shop("trade","ร้านรันรัน")}],["ไว้คราวหน้า",F]])},mart(_){ce(_,"ตั้งแผงขายของหรือการ์ดน้องของคุณเองได้ ขายเป็นเหรียญ RW ให้ผู้เล่นคนอื่นซื้อได้จริง",[["ตั้งแผงขาย",()=>{F(),Oi(L=>i.mart("sell",L))},"p"],["เดินดูแผง",()=>{F(),Oi(L=>i.mart("buy",L))}],["ไว้คราวหน้า",F]])},fish(_){pt(_,"อากาศดีแบบนี้ต้องตกปลา คันเบ็ดดีขึ้น ปลาหายากก็มาบ่อยขึ้น",[["ร้านคันเบ็ด",()=>{F(),q.shop("fish","ร้านตาไม้")}],["สมุดปลา",()=>{F(),q.bag("log")}]])},camp(_){pt(_,"กองไฟว่างอยู่ เอาวัตถุดิบมาทำอาหารได้เลย",[["ทำอาหาร",()=>{F(),q.cook()}]])},sage(_){pt(_,"ทุกอย่างในป่ามีเรื่องเล่า ค่อยๆ เดิน ค่อยๆ ฟังนะ",[])},bee(_){pt(_,"แวะมาดมดอกไม้ได้ทุกวันเลยนะ",[])},lost(_){pt(_,"วิหารนี้ยังมีอะไรให้ค้นหาอีกเยอะ ระวังผู้พิทักษ์ตัวใหญ่ด้วย",[])}};function pt(_,L,X){let $=q.story(_,"");ce(_,$?$[0]:L,[].concat($?[$[1]]:[],X,[["ไว้คราวหน้า",F,$||X.length?"":"p"]]))}function kt(){F(),i.party&&Oi(i.party)}let zt=["#5f8bff","#ff7fae","#4fc79a","#f2a94a","#9b7bff","#3a3f55","#f4f1ea"],se=I;function z(){let _=Ga({hair:i.me.hair||"#5b4a8a",cloth:e.cl?zt[e.cl]:i.me.cloth||zt[0],cloth2:"#fff",wand:1,wc:ne[e.eq.w].c,wg:.1+ne[e.eq.w].r*.02});_.position.copy(se.position),_.rotation.copy(se.rotation),se.children.filter(L=>L.isSprite).forEach(L=>_.add(L)),m.remove(se),se.traverse(L=>L.geometry&&!L.isSprite&&L.geometry.dispose()),m.add(_),se=_,E(g.x,g.y+1,g.z,zt[e.cl||0],20,3)}function at(_){if(_==="bag")return q.bag();let L=_t=>String(_t).replace(/[&<>"]/g,St=>"&#"+St.charCodeAt(0)+";"),X=(_t,St,pe,Ve,sn)=>'<div class="rw'+(sn?" dn":"")+'"><i class="ii" style="--c:'+St+";--r:"+St+'">'+cn(_t)+"</i><b>"+L(pe)+"</b><span>"+L(Ve)+"</span></div>",$=q.active(),bt=Object.keys(wr).filter(_t=>{let St=q.sNow(_t);return St&&!St.q.on});q.show({t:"quest",html:'<h4>งานกิลด์วันนี้</h4><div class="ls">'+e.q.map(_t=>{let St=An[_t.i];return X(_t.d?"circle-check":St[0]==="kill"?"swords":St[0]==="go"?"map-pin":St[0]==="fish"?"fish":St[0]==="cook"?"cooking-pot":"flower-2",_t.d?"#5fd6b3":"#f7c765",St[3],_t.d?"รับแล้ว":_t.n+"/"+St[2],_t.d)}).join("")+'</div><h4>เรื่องราว</h4><div class="ls">'+($.length?$.map(({id:_t,c:St})=>X("star","#c4a1ff",Pt[_t][0]+": "+Gt(St.d),St.q.n+"/"+St.d[2])).join(""):"")+bt.map(_t=>X("message-circle","#7fd4ff",Pt[_t][0]+" "+Pt[_t][1],"มีเรื่องให้ช่วย")).join("")+($.length+bt.length?"":'<p class="ht">ช่วยครบทุกคนแล้ว</p>')+'</div><p class="ht">หีบสมบัติวันนี้ '+e.ch.o.length+"/6 ใบ</p>"})}let J={},nt={id:-1,x:0,y:0,ox:0,oy:0},ot={id:-1,x:0,y:0,t:0},xt={yaw:0,pit:.32,pp:.32,d:n?6.6:7.2,dd:7,man:0},Lt=new Map,Ct=h(".joy"),ae=_=>{if(/INPUT|TEXTAREA/.test(_.target.tagName))return;let L=_.key.toLowerCase();if(L==="escape"){_.preventDefault(),_.stopPropagation(),q.F.st?q.stopF():re?F():Ys();return}if(q.F.st){_.preventDefault(),_.stopPropagation(),_.repeat||q.press();return}Ke||(_.stopPropagation(),[" ","arrowup","arrowdown","arrowleft","arrowright","tab"].includes(L)&&_.preventDefault(),_.repeat||(L===" "&&Mn("jump"),(L==="e"||L==="enter")&&Mn(zn?"act":"atk"),L==="j"&&Mn("atk"),L==="q"&&Mn("skill"),L==="c"&&Mn("dash"),L==="b"&&Mn("bag"),L==="m"&&Mn("quest"),/^[1-5]$/.test(L)&&!re&&q.slot(L-1)),J[L]=1)},Re=_=>{q.rel(),delete J[_.key.toLowerCase()]};addEventListener("keydown",ae,!0),addEventListener("keyup",Re,!0);let ke=()=>{for(let _ in J)delete J[_]};addEventListener("blur",ke),l.addEventListener("contextmenu",_=>_.preventDefault()),l.addEventListener("pointerdown",_=>{C.wake();let L=_.target.closest("button,.bx,.pan.on");if(L){L.dataset.a&&/act|jump|dash|skill/.test(L.dataset.a)&&(_.preventDefault(),Mn(L.dataset.a),L.classList.add("dn"),setTimeout(()=>L.classList.remove("dn"),130));return}if(re)return;let X=l.getBoundingClientRect();try{l.setPointerCapture(_.pointerId)}catch{}_.pointerType!=="mouse"&&nt.id<0&&_.clientX-X.left<X.width*.46?(nt.id=_.pointerId,nt.ox=_.clientX,nt.oy=_.clientY,nt.x=nt.y=0,Ct.style.cssText="left:"+(_.clientX-X.left)+"px;top:"+(_.clientY-X.top)+"px;bottom:auto",Ct.classList.add("on")):(Lt.set(_.pointerId,[_.clientX,_.clientY]),ot.id=_.pointerId,ot.t=performance.now(),ot.m=0)}),l.addEventListener("pointermove",_=>{if(_.pointerId===nt.id){let bt=_.clientX-nt.ox,_t=_.clientY-nt.oy,St=Math.hypot(bt,_t),pe=52;St>pe&&(bt*=pe/St,_t*=pe/St),nt.x=bt/pe,nt.y=_t/pe,Ct.firstChild.style.transform="translate("+bt+"px,"+_t+"px)";return}let L=Lt.get(_.pointerId);if(!L)return;let X=_.clientX-L[0],$=_.clientY-L[1];if(Lt.size>1){let bt=[...Lt].find(pe=>pe[0]!==_.pointerId)[1],_t=Math.hypot(L[0]-bt[0],L[1]-bt[1]),St=Math.hypot(_.clientX-bt[0],_.clientY-bt[1]);xt.d=_i(xt.d*_t/Math.max(20,St),3.2,13)}else xt.yaw-=X*.0062,xt.pit=_i(xt.pit+$*.0045,-.12,1.25),xt.man=2.2,ot.m=(ot.m||0)+Math.abs(X)+Math.abs($);Lt.set(_.pointerId,[_.clientX,_.clientY])});let Cn=_=>{_.pointerId===nt.id&&(nt.id=-1,nt.x=nt.y=0,Ct.classList.remove("on"),Ct.style.cssText="",Ct.firstChild.style.transform=""),Lt.delete(_.pointerId)&&_.pointerType==="mouse"&&(ot.m||0)<6&&!re&&Mn(zn?"act":"atk")};l.addEventListener("pointerup",Cn),l.addEventListener("pointercancel",Cn),l.addEventListener("wheel",_=>{_.preventDefault(),xt.d=_i(xt.d*(1+_.deltaY*.001),3.2,13)},{passive:!1}),l.addEventListener("click",_=>{let L=_.target.closest("[data-hb]");if(L){re||q.slot(+L.dataset.hb);return}let X=_.target.closest("[data-a]");!X||/act|jump|dash|skill/.test(X.dataset.a)||Mn(X.dataset.a)});let zn=null,Ee=null,Xs=null;function Mn(_){if(_==="exit")return Ys();if(_==="snd"){b=!b,C.on(b),h("[data-a=snd]").classList.toggle("off",!b);return}if(_==="photo")return G();if(re&&(_==="act"||(F(),_==="bag"||_==="quest")))return;if(_==="bag"||_==="quest")return V("tap"),at(_);if(g.ko)return;if(_==="jump"){if(g.swim){g.vy=3.2;return}g.air<2&&g.st>6&&(g.vy=g.air?6.6:7.4,g.air&&E(g.x,g.y,g.z,"#cfe8ff",8,2),g.air++,g.st-=6,V("jump"));return}if(_==="dash"){if(g.cdD>0||g.st<15)return;g.dash=.24,g.inv=.4,g.cdD=1,g.st-=15,E(g.x,g.y+.6,g.z,"#bfe3ff",10,2),V("dash");return}if(_==="skill"){if(g.cdS>0)return;let X=Ee&&!Ee.dead?Ee:Fi(9);if(!X){Rt("ยังไม่มีใครอยู่ใกล้พอให้น้องโชว์ท่า");return}g.cdS=12,k.x=X.x+1,k.z=X.z+1,k.atk=1,Nt("ท่าไม้ตาย!",i.pet.name+" จัดเต็ม"),E(X.x,Kt(X.x,X.z)+1,X.z,i.pet.col||"#c9b8ff",60,8),Zt.forEach($=>{!$.dead&&Math.hypot($.x-X.x,$.z-X.z)<5&&K($,yt()*2.4+(i.pet.atk||0)*2,1)}),W=.3,V("boom");return}if(_==="act"&&zn)return zn.f();if(g.atk>0||g.swim)return;g.atk=1,V("swing");let L=Fi(3.1+(Ee&&Ee.d.boss?1.6:0));L&&(g.ry=Math.atan2(L.x-g.x,L.z-g.z),setTimeout(()=>{Vn&&!L.dead&&Math.hypot(L.x-g.x,L.z-g.z)<4.6+(L.d.big||0)&&K(L,yt()*(.85+Math.random()*.3)*(Math.random()<.12?1.8:1))},150))}let Xa=(_,L,X,$)=>Zt.forEach(bt=>{!bt.dead&&bt.g.visible&&Math.hypot(bt.x-_,bt.z-L)<X&&K(bt,$,1)}),Fi=_=>{let L=null,X=_;return Zt.forEach($=>{if($.dead||!$.g.visible)return;let bt=Math.hypot($.x-g.x,$.z-g.z)-($.sc-1)*.5;bt<X&&(X=bt,L=$)}),L},Sr=0,T=(_,L)=>{if(!i.voice||le<Sr)return;let X=i.voice("mon_"+_.k,L);Sr=le+5,X&&dt(X,_.x,Kt(_.x,_.z)+1.9*_.sc,_.z,"cry")},W=0;function K(_,L,X){if(L=Math.round(L),_.hp-=L,_.hit=.22,_.st="chase",_.t=0,!_.d.big){let bt=Math.atan2(_.x-g.x,_.z-g.z);_.vx=Math.sin(bt)*5,_.vz=Math.cos(bt)*5}let $=Kt(_.x,_.z)+1.1*_.sc;if(dt(L,_.x,$+.4,_.z,X?"pet":""),E(_.x,$-.4,_.z,"#fff3c4",7,2.6),V("hit"),Ee=_,_.hp<=0){if(_.dead=(_.d.wait||22)+Math.random()*8,_.pop=.35,E(_.x,$-.3,_.z,Fn[_.d.d][2],26,4),e.k++,Ut("kill",_.k),ct(_.d.xp),$t(_.d.d,1+(Math.random()<.25?1:0),_.x,$,_.z),T(_,"ko"),q.gold(_.d.boss?180:2+_.d.lv+(Math.random()*3|0),!_.d.boss),Math.random()<.12||_.d.boss){let bt=i.item();bt&&dt((bt.ic||"")+" "+bt.n,_.x,$+.7,_.z,"rw")}_.d.boss&&(_e(_.d.boss),Nt(_.d.n+"ยอมแพ้!","ได้"+Fn[_.d.d][0]+"เป็นที่ระลึก")),Ee=null}}function Q(_,L){if(g.inv>0||g.ko||re)return;if(g.hp-=_,g.hp<=0&&q.revive()){g.hp=j()*.6,g.inv=2,E(g.x,g.y+1,g.z,"#ffd166",40,5),Rt("เครื่องรางช่วยไว้ ลุกขึ้นสู้ต่อ"),Vt();return}g.inv=.7,W=.18,dt("-"+_,g.x,g.y+1.9,g.z,"bad"),V("ouch"),l.classList.add("ow"),setTimeout(()=>l.classList.remove("ow"),160);let X=Math.atan2(g.x-L.x,g.z-L.z);g.dx=Math.sin(X)*6,g.dz=Math.cos(X)*6,g.hp<=0&&(g.ko=1,h(".fade").classList.add("on"),h(".ld").innerHTML="<b>พักก่อนนะ</b><span></span>",h(".ld span").textContent=i.pet.name+" พากลับมาที่ลานน้ำพุ ของไม่หายสักชิ้น",setTimeout(()=>{Vn&&(g.ko=0,g.x=0,g.z=7,g.y=0,g.hp=j(),k.x=1,k.z=8,Ee=null,Zt.forEach($=>{$.st="idle"}),Vt(),h(".fade").classList.remove("on"))},2100)),Vt()}function G(){l.classList.add("ph"),d.render(m,p),u.toBlob(async _=>{if(l.classList.remove("ph"),!_)return;V("ok");let L=new File([_],"realworld-photo.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[L]})&&n){await navigator.share({files:[L]});return}}catch($){if($&&$.name==="AbortError")return}let X=document.createElement("a");X.href=URL.createObjectURL(_),X.download=L.name,X.click(),setTimeout(()=>URL.revokeObjectURL(X.href),5e3),Rt("บันทึกรูปแล้ว")},"image/jpeg",.92)}let Et=h(".map"),Mt=Et.getContext("2d"),Jt=document.createElement("canvas");{Jt.width=Jt.height=260;let _=Jt.getContext("2d"),L=_.createImageData(260,260);for(let X=0;X<67600;X++){let $=X%260-130,bt=(X/260|0)-130,_t=Kt($,bt),St=Math.hypot($,bt),pe=St<21?[214,203,226]:_t<-.9?[86,178,226]:_t<-.3?[236,217,164]:_t>12?[240,243,255]:_t>6.5?[150,146,164]:Math.hypot($+22,bt+66)<34?[58,128,92]:[112,184,88];L.data.set([...pe,St>Jn?90:255],X*4)}_.putImageData(L,0,0)}function jt(){Mt.clearRect(0,0,200,200),Mt.save(),Mt.beginPath(),Mt.arc(100,100,98,0,7),Mt.clip(),Mt.fillStyle="#1b2430",Mt.fillRect(0,0,200,200),Mt.translate(100,100),Mt.scale(1.9,1.9),Mt.rotate(xt.yaw),Mt.drawImage(Jt,-g.x-130,-g.z-130);let _=(L,X,$,bt)=>{Mt.fillStyle=$,Mt.beginPath(),Mt.arc(L-g.x,X-g.z,bt,0,7),Mt.fill()};Dt.forEach(L=>_(L.x,L.z,"#bff5dd",2.2)),_(w.gate.x,w.gate.z,"#c4b5fd",2.6),Zt.forEach(L=>{!L.dead&&L.g.visible&&Math.hypot(L.x-g.x,L.z-g.z)<55&&_(L.x,L.z,L.d.boss?"#ffd166":"#ff7f99",L.d.boss?3:1.7)}),q.CH.forEach(L=>{!L.op&&Math.hypot(L.x-g.x,L.z-g.z)<55&&_(L.x,L.z,"#ffd166",2.2)}),Mt.rotate(-xt.yaw),Mt.rotate(-(g.ry-xt.yaw)+Math.PI),Mt.fillStyle="#fff",Mt.beginPath(),Mt.moveTo(0,-6),Mt.lineTo(4,5),Mt.lineTo(0,2.6),Mt.lineTo(-4,5),Mt.fill(),Mt.restore()}let ue=!1,fe=[46,72,92,120][a.lv];function Qt(){Dt.forEach(_t=>{_t.g.visible=Math.hypot(_t.x-g.x,_t.z-g.z)<fe}),w.nodes.forEach(_t=>{_t.at||(_t.o.visible=Math.hypot(_t.x-g.x,_t.z-g.z)<fe)}),q.CH.forEach(_t=>{_t.g.visible=Math.hypot(_t.x-g.x,_t.z-g.z)<fe});let _=_i(xt.dd/7,.62,1.25);for(let _t of[D,Z])_t.scale.set(_t.userData.b[0]*_,_t.userData.b[1]*_,1);let L=l.clientWidth,X=l.clientHeight,$=gt.set(g.x,g.y+1.82,g.z).project(p).clone(),bt=gt.set(k.x,k.y+Z.position.y,k.z).project(p);Z.visible=!(Math.abs($.x-bt.x)*L/2<96&&Math.abs($.y-bt.y)*X/2<30)}let ve=performance.now(),le=0,Pe=0,Ke=0,be=0,te=0,On=0,Ae="",gn=h(".arw"),$n=h(".boss"),Ge=0,Kn=60,Le=new B(0,4,14),nn=new B,zi=()=>i.tod&&i.tod()!==void 0?i.tod():Date.now()/24e5%1,hn=(_,L,X,$)=>{for(let _t=0;_t<2;_t++)for(let St of w.near(_,L)){let pe=_-St[0],Ve=L-St[1],sn=Math.hypot(pe,Ve),Xe=St[2]+X;sn<Xe&&sn>1e-4&&$<St[3]&&(_=St[0]+pe/sn*Xe,L=St[1]+Ve/sn*Xe)}let bt=Math.hypot(_,L);return bt>Jn-5&&(_*=(Jn-5)/bt,L*=(Jn-5)/bt),[_,L]};function Hn(_){le+=_,q.step(_),q.stepF(_,le),w.U.t.value=le,w.up.forEach(U=>U(le));let L=nt.x,X=nt.y;!re&&!g.ko?((J.a||J.arrowleft)&&(L-=1),(J.d||J.arrowright)&&(L+=1),(J.w||J.arrowup)&&(X-=1),(J.s||J.arrowdown)&&(X+=1)):L=X=0;let $=Math.min(1,Math.hypot(L,X)),bt=$>.92&&(nt.id>=0||J.shift)&&g.st>1&&!g.tr,_t=(g.swim?2.6:bt?7:4.3)*$*q.mul("spd");if(bt?g.st-=_*7:g.st=Math.min(100,g.st+_*($?12:22)),g.st<1&&(g.tr=1),g.st>25&&(g.tr=0),$>.05){let U=Math.atan2(L,X)+xt.yaw,At=U-g.ry;if(At=Math.atan2(Math.sin(At),Math.cos(At)),g.ry+=At*Math.min(1,_*13),g.x+=Math.sin(U)*_t*_,g.z+=Math.cos(U)*_t*_,xt.man<=0&&nt.id>=0&&X<.3){let oe=U+Math.PI-xt.yaw;oe=Math.atan2(Math.sin(oe),Math.cos(oe)),xt.yaw+=oe*_*.55}}xt.man-=_,g.sp+=(_t-g.sp)*Math.min(1,_*10),g.dash>0&&(g.dash-=_,g.x+=Math.sin(g.ry)*17*_,g.z+=Math.cos(g.ry)*17*_),g.x+=g.dx*_,g.z+=g.dz*_,g.dx*=1-Math.min(1,_*7),g.dz*=1-Math.min(1,_*7),[g.x,g.z]=hn(g.x,g.z,.32,g.y);let St=w.gy(g.x,g.z);St>Kt(g.x,g.z)+.3&&g.y<St-1.1&&(St=Kt(g.x,g.z));let pe=St<mn-.75;if(g.swim=pe&&g.y<mn-.3,g.swim){g.air=0;let U=mn-.82;g.vy+=((U-g.y)*14-g.vy*5)*_,g.y+=g.vy*_,Math.random()<_*5*$&&E(g.x,mn+.1,g.z,"#d8f4ff",3,1.4)}else g.vy-=20*_,g.y+=g.vy*_,g.y<=St&&!pe?(g.air&&g.vy<-5&&E(g.x,St+.1,g.z,"#e8e0c8",6,1.6),g.y=St,g.vy=0,g.air=0):g.y>St+.35&&!g.air&&!pe&&(g.air=1);for(let U of["inv","cdS","cdD"])g[U]>0&&(g[U]-=_);g.atk>0&&(g.atk=Math.max(0,g.atk-_*3.2)),se.position.set(g.x,g.y,g.z),se.rotation.y=g.ry,se.userData.pose(le*(bt?1.15:.95),g.sp,g.air&&!g.swim,g.atk,g.swim),se.visible=!(g.inv>0&&g.dash<=0&&(le*14|0)&1);{let U=Ee&&!Ee.dead&&Math.hypot(Ee.x-g.x,Ee.z-g.z)<11?Ee:null,At=U?U.x+Math.sin(le)*1.1:g.x-Math.sin(g.ry+.75)*1.7,oe=U?U.z+Math.cos(le)*1.1:g.z-Math.cos(g.ry+.75)*1.7,Ne=Math.hypot(At-k.x,oe-k.z);Ne>22&&(k.x=At,k.z=oe,E(At,Kt(At,oe)+.6,oe,"#ffe9a8",10,2));let qe=Ne>.25?Math.min(Ne*3.2,9.5):0;k.sp+=(qe-k.sp)*Math.min(1,_*9),Ne>.25&&(k.x+=(At-k.x)/Ne*k.sp*_,k.z+=(oe-k.z)/Ne*k.sp*_,[k.x,k.z]=hn(k.x,k.z,.3,0));let Fe=U||(k.sp<.4?g:{x:At,z:oe}),bi=Math.atan2(Fe.x-k.x,Fe.z-k.z)-k.ry;bi=Math.atan2(Math.sin(bi),Math.cos(bi)),k.ry+=bi*Math.min(1,_*8),U&&(k.cd-=_)<=0&&Math.hypot(U.x-k.x,U.z-k.z)<2.2+U.sc&&(k.cd=1.7,k.atk=1,K(U,yt()*.45+(i.pet.atk||0),1)),k.atk>0&&(k.atk=Math.max(0,k.atk-_*3)),k.y=Math.max(w.gy(k.x,k.z),mn-.25),k.love>0&&(k.love-=_,Math.random()<_*8&&E(k.x,k.y+1,k.z,"#ff8fb8",1,1.2)),M.position.set(k.x,k.y,k.z),M.rotation.y=k.ry,M.userData.pose(le,k.sp,k.love>0?Math.abs(Math.sin(le*7))*.35:0,k.atk)}let Ve=null,sn=2.7;Dt.forEach(U=>{let At=Math.hypot(U.x-g.x,U.z-g.z);if(At<40){let oe=At<6?Math.atan2(g.x-U.x,g.z-U.z)-U.ry:0;oe=_i(Math.atan2(Math.sin(oe),Math.cos(oe)),-1,1)+U.ry,U.g.rotation.y+=Math.atan2(Math.sin(oe-U.g.rotation.y),Math.cos(oe-U.g.rotation.y))*Math.min(1,_*5),U.g.userData.pose(le+U.t,0,0,0)}At<sn&&(sn=At,Ve=U)});{let U=Dt[0],At=e.q.some(oe=>!oe.d);if(Yt.visible=At,!At||le%6>3){let oe=Dt.find(Ne=>{let qe=q.sNow(Ne.id);return qe&&(!qe.q.on||qe.q.n>=qe.d[2])&&Math.hypot(Ne.x-g.x,Ne.z-g.z)<45});oe&&(Yt.visible=!0,Yt.position.set(oe.x,w.gy(oe.x,oe.z)+2.4+Math.sin(le*3)*.1,oe.z))}Yt.visible&&At&&le%6<=3&&Yt.position.set(U.x,Kt(U.x,U.z)+2.4+Math.sin(le*3)*.1,U.z)}let Xe=null,vi=1.7;w.nodes.forEach(U=>{if(U.at){U.at-=_,U.at<=0&&(U.at=0,U.o.visible=!0,U.o.scale.setScalar(.01));return}let At=Math.hypot(U.x-g.x,U.z-g.z);U.o.scale.x<1&&U.o.scale.setScalar(Math.min(1,U.o.scale.x+_*2)),At<26&&(U.o.rotation.z=Math.sin(le*1.8+U.sd)*.06),At<vi&&(vi=At,Xe=U)});let Zs=null;q.CH.forEach(U=>{!U.op&&Math.hypot(U.x-g.x,U.z-g.z)<2.1&&(Zs=U)});let Js=!(Xs=Fi(6))||Xs.st==="idle",Bi=Math.hypot(w.gate.x-g.x,w.gate.z-g.z),Sc=Fi(4),Rn=null;Ve?Rn={i:"message-circle",t:"คุย",f:()=>{g.ry=Math.atan2(Ve.x-g.x,Ve.z-g.z),Ve.hi=i.voice&&i.voice("npc_"+Ve.id,"hi")||"",rt[Ve.id](Ve)}}:Zs?Rn={i:"gift",t:"เปิดหีบ",f:()=>q.openCh(Zs)}:Xe&&!(Sc&&Sc.st==="chase")?Rn={i:"hand",t:"เก็บ",f:()=>{Xe.at||(Xe.at=50+Math.random()*40,Xe.o.visible=!1,g.atk=.6,E(Xe.x,Kt(Xe.x,Xe.z)+.5,Xe.z,Fn[Xe.k][2],12,2.4),$t(Xe.k,1,Xe.x,Kt(Xe.x,Xe.z)+1,Xe.z),ct(3))}}:Bi<2.8?Rn={i:"log-out",t:"กลับ",f:Ys}:Js&&Math.hypot(w.fire.x-g.x,w.fire.z-g.z)<2.6?Rn={i:"cooking-pot",t:"ทำอาหาร",f:()=>q.cook()}:w.stalls.some(U=>Math.hypot(U[0]-g.x,U[1]-g.z)<2.9)?Rn={i:"store",t:"ดูแผง",f:()=>Oi(U=>i.mart("buy",U))}:Js&&ue&&(Rn={i:"fish",t:"ตกปลา",f:()=>q.cast()});let Tc=Rn?Rn.t:"";if((zn?zn.t:"")!==Tc){let U=h(".at");U.innerHTML=cn(Rn?Rn.i:"wand-sparkles")+"<span>"+Tc+"</span>",U.classList.toggle("cx",!!Rn)}zn=Rn;let $s=0,Ec=null;for(Zt.forEach(U=>{let At=U.d;if(U.dead){U.dead-=_,U.pop>0?(U.pop-=_,U.g.scale.setScalar(U.sc*Math.max(.01,U.pop/.35))):U.g.visible=!1,U.dead<=0&&(U.dead=0,U.hp=At.hp,U.x=U.hx,U.z=U.hz,U.st="idle",U.g.visible=!0,U.g.scale.setScalar(U.sc));return}if(At.night){let ki=!!w.night;if(U.g.visible!==ki&&(U.g.visible=ki),!ki)return}let oe=Math.hypot(U.x-g.x,U.z-g.z);if(oe>60){U.g.visible=!At.night&&oe<110;return}U.g.visible=!0,U.t+=_,U.hit>0&&(U.hit-=_),U.x+=U.vx*_,U.z+=U.vz*_,U.vx*=1-Math.min(1,_*6),U.vz*=1-Math.min(1,_*6);let Ne=Math.hypot(U.x-U.hx,U.z-U.hz),qe=1.15+U.sc*.45,Fe=0;if(U.st==="idle")At.mad&&oe<At.mad+(U.sc-1)*2&&!g.ko&&e.lv+6>At.lv&&(U.st="chase",dt("!",U.x,Kt(U.x,U.z)+1.4*U.sc,U.z,"bad"),T(U,"mad")),U.t>2.4&&(U.t=0,U.ry=Ne>7?Math.atan2(U.hx-U.x,U.hz-U.z):Math.random()*6.28,U.w=Math.random()<.65?1:0),Fe=U.w*.7;else if(U.st==="chase")U.ry=Math.atan2(g.x-U.x,g.z-U.z),Ne>24||g.ko||Math.hypot(g.x,g.z)<23?U.st="back":oe<qe?(U.st="wind",U.t=0):Fe=At.sp;else if(U.st==="back")U.ry=Math.atan2(U.hx-U.x,U.hz-U.z),Fe=At.sp*1.4,U.hp=Math.min(At.hp,U.hp+At.hp*_*.3),Ne<1.5&&(U.st="idle",U.t=0);else if(U.st==="wind"){if($s<3){let ki=lt[$s++];ki.visible=!0,ki.position.set(U.x,Kt(U.x,U.z)+.08,U.z),ki.scale.setScalar((qe+.5)*Math.min(1,.4+U.t))}U.t>.7&&(U.st="rest",U.t=0,E(U.x,Kt(U.x,U.z)+.3,U.z,"#ffb3c4",10,3),oe<qe+.55&&Math.abs(g.y-Kt(g.x,g.z))<1&&Q(At.dmg,U))}else U.t>.9&&(U.st="chase");Fe&&(U.x+=Math.sin(U.ry)*Fe*_,U.z+=Math.cos(U.ry)*Fe*_,[U.x,U.z]=hn(U.x,U.z,.35*U.sc,0));let Za=/wisp|shade|bee/.test(U.k)?Math.sin(le*(U.k==="bee"?5:2)+U.hx)*.15:Fe?Math.abs(Math.sin(le*6+U.hx))*.28:0,bi=U.st==="wind"?1-Math.sin(Math.min(1,U.t/.7)*3.14)*.3:U.hit>0?.78:1+Math.sin(le*3+U.hx)*.03+Za*.25;U.g.position.set(U.x,Math.max(Kt(U.x,U.z),U.k==="wisp"?mn:-99)+Za*U.sc,U.z),U.g.rotation.y+=Math.atan2(Math.sin(U.ry-U.g.rotation.y),Math.cos(U.ry-U.g.rotation.y))*Math.min(1,_*7),U.g.scale.set(U.sc*(2-bi),U.sc*bi,U.sc*(2-bi)),At.boss&&oe<24&&(Ec=U)});$s<3;$s++)lt[$s].visible=!1;Ee&&(Ee.dead||Math.hypot(Ee.x-g.x,Ee.z-g.z)>14)&&(Ee=null),ge.visible=!!Ee,Ee&&(ge.position.set(Ee.x,Kt(Ee.x,Ee.z)+.06,Ee.z),ge.scale.setScalar(Ee.sc*1.05+Math.sin(le*6)*.05));let rs=Ec||Ee;if($n.classList.toggle("on",!!rs),rs&&($n.firstChild.textContent=rs.d.n+"  Lv "+rs.d.lv,$n.querySelector("i").style.width=_i(rs.hp/rs.d.hp*100,0,100)+"%"),w.night&&Math.random()<_*9&&a.lv){let U=Math.random()*6.28,At=3+Math.random()*10;E(g.x+Math.cos(U)*At,Kt(g.x+Math.cos(U)*At,g.z+Math.sin(U)*At)+.4,g.z+Math.sin(U)*At,"#d8ff8f",1,.7)}Math.hypot(g.x,g.z)<26&&Math.random()<_*34&&E(0,2.9,0,"#a8ecff",1,2.2);for(let U=0;U<vt;U++){let At=O[U];At.l<=0||(At.l-=_,At.y-=6*_,Tt[U*3]+=At.x*_,Tt[U*3+1]+=At.y*_,Tt[U*3+2]+=At.z*_,At.l<=0&&(Tt[U*3+1]=-99))}Wt.attributes.position.needsUpdate=!0,Wt.attributes.color.needsUpdate=!0,xt.dd+=((re&&re.g?4.4:xt.d)-xt.dd)*Math.min(1,_*6);let as=xt.dd,yi=xt.pit,qa=g.y+1.35,Ya=xt.dd*Math.cos(yi);for(let U=1;U<=10;U++){let At=Ya*U/10,oe=g.x+Math.sin(xt.yaw)*At,Ne=g.z+Math.cos(xt.yaw)*At,qe=Math.max(Kt(oe,Ne),g.swim?mn:-99);At>2&&w.near(oe,Ne).some(Fe=>Fe[2]<.6&&Fe[3]>5&&Math.hypot(oe-Fe[0],Ne-Fe[1])<.75)&&(as=Math.min(as,Math.max(2.4,At-1)));for(let Fe of w.near(oe,Ne))At>1.8&&Fe[2]>.6&&Fe[3]<4&&Math.hypot(oe-Fe[0],Ne-Fe[1])<Fe[2]+.3&&(qe=Math.max(qe,Kt(Fe[0],Fe[1])+Fe[3]));yi=Math.max(yi,Math.min(.85,Math.atan2((qe-g.y-.3)*Ya/At-.85,Ya)))}xt.pp+=(Math.min(1.3,yi)-xt.pp)*Math.min(1,_*9),yi=xt.pp;let Ac=Math.cos(yi),Cc=Math.sin(xt.yaw)*Ac,Rc=Math.cos(xt.yaw)*Ac;for(let U=1;U<=8;U++){let At=xt.dd*U/8,oe=g.x+Cc*At,Ne=g.z+Rc*At;if(w.near(oe,Ne).some(qe=>qe[2]>1.4&&qe[3]>5&&Math.hypot(oe-qe[0],Ne-qe[1])<qe[2]+.15&&qa+Math.sin(yi)*At<6.5)){as=Math.max(2.4,At-xt.dd/8);break}}nn.set(g.x+Cc*as,qa+Math.sin(yi)*as,g.z+Rc*as),nn.y=Math.max(nn.y,Kt(nn.x,nn.z)+.45,mn+.4),Le.lerp(nn,Math.min(1,_*11)),p.position.copy(Le),W>0&&(W-=_,p.position.x+=(Math.random()-.5)*W*.7,p.position.y+=(Math.random()-.5)*W*.7),p.lookAt(g.x,qa,g.z),w.sky(zi(),_,g.x,g.z,p.position),h(".st i").style.width=g.st+"%",h(".sk s").style.transform="scaleY("+_i(g.cdS/12,0,1)+")",h(".dg s").style.transform="scaleY("+_i(g.cdD,0,1)+")",g.hp<j()&&!Ee&&!g.ko&&(g.hp=Math.min(j(),g.hp+_*(Math.hypot(g.x,g.z)<23?14:2.5)),Vt());let vu=l.clientWidth,yu=l.clientHeight;for(let U=ft.length-1;U>=0;U--){let At=ft[U];if(At.t+=_,At.t>1.25){At.s.remove(),ft.splice(U,1);continue}gt.set(At.x,At.y+At.t*1.1,At.z).project(p),At.s.style.cssText="transform:translate(-50%,-50%) translate("+((gt.x*.5+.5)*vu).toFixed(1)+"px,"+((-gt.y*.5+.5)*yu).toFixed(1)+"px) scale("+Math.min(1,.5+At.t*4)+");opacity:"+(gt.z>1?0:At.t>.9?(1.25-At.t)/.35:1)}if((On-=_)<0){On=.1,jt(),ue=q.can(),Qt();let U=Xt();if(gn.classList.toggle("on",!!U&&!re),U){let oe=U[0]-g.x,Ne=U[1]-g.z,qe=Math.hypot(oe,Ne),Fe=Math.atan2(oe,Ne)-xt.yaw;gn.firstChild.style.transform="rotate("+(Math.PI-Fe-Math.PI/4)+"rad)",gn.lastChild.textContent=U[2]+" "+Math.round(qe)+" ม."}let At="";for(let oe in Be)if(Math.hypot(g.x-Be[oe][0],g.z-Be[oe][1])<{town:22,king:14,peak:17,lake:34,forest:30,meadow:24,camp:12,ruin:15}[oe]&&(At=oe,oe==="king"))break;At&&At!==Ae&&(Nt(Be[At][2],At==="town"?"เขตปลอดภัย":At==="king"?"ระวัง ราชาหลับไม่ลึก":At==="ruin"?"ผู้พิทักษ์เฝ้าอยู่ตรงกลาง":At==="camp"?"พักกองไฟ ทำอาหารได้":""),Ut("go",At),e.seen[At]=1),At&&(Ae=At)}}function Wn(_){if(!Vn)return;if(Pe=requestAnimationFrame(Wn),Ke||document.hidden){ve=_;return}if(r.fps&&_-ve<1e3/r.fps-3)return;let L=(_-ve)/1e3;ve=_;let X=Math.min(.1,L);for(;X>0;){let $=Math.min(.034,X);Hn($),X-=$}d.shadowMap.enabled&&(f++,(a.lv>1||f%2===0)&&(d.shadowMap.needsUpdate=!0)),f%30===0&&P(),d.render(m,p),be+=L,te++,be>2.5&&(Kn=te/be,be=te=0,Kn<(r.fps===30?24:27)?Ge++:Kn>(r.fps===30?28:52)&&(Ge=Math.max(-3,Ge-1)),Ge>=2&&x>.7?(x=Math.max(.65,x*.82),Ge=0,x<.9&&d.shadowMap.enabled&&(d.shadowMap.enabled=!1,m.traverse($=>{$.material&&[].concat($.material).forEach(bt=>{bt.needsUpdate=!0})})),H()):Ge<=-3&&x<v&&(x=Math.min(v,x*1.12),Ge=0,H()))}let qs=()=>{ve=performance.now(),document.hidden?(mt(1),C.on(!1)):C.on(b)};document.addEventListener("visibilitychange",qs),u.addEventListener("webglcontextlost",_=>{_.preventDefault();try{i.toast("หน่วยความจำกราฟิกเต็ม พักโลกไว้ก่อน เข้าใหม่ได้เลย")}catch{}Ys(1)});function Oi(_){mt(1),Ke=1,l.classList.add("hid"),C.on(!1),_(()=>{Vn&&(Ke=0,ve=performance.now(),l.classList.remove("hid"),C.on(b))})}function Ys(_){Vn&&(Vn=null,mt(1),cancelAnimationFrame(Pe),C.stop(),removeEventListener("resize",H),N&&N.disconnect(),i.hush&&i.hush(),removeEventListener("keydown",ae,!0),removeEventListener("keyup",Re,!0),removeEventListener("blur",ke),document.removeEventListener("visibilitychange",qs),l.classList.add("out"),setTimeout(()=>{m.traverse(L=>{L.geometry&&L.geometry.dispose(),L.material&&[].concat(L.material).forEach(X=>{X.map&&X.map.dispose(),X.dispose()})});for(let L in Ie)Ie[L].dispose(),delete Ie[L];d.dispose();try{d.forceContextLoss()}catch{}l.remove();try{i.onExit()}catch{}},_===1?0:380))}return Vn={exit:Ys,st:()=>({x:g.x,z:g.z,y:g.y,hp:g.hp,lv:e.lv,xp:e.xp,fps:Kn,pr:x,tri:d.info.render.triangles,call:d.info.render.calls,talk:re&&re.id,ctx:zn&&zn.t,asp:[p.aspect,l.clientWidth/l.clientHeight,u.width/u.height],q:e.q,m:e.m,wp:e.wp,mon:Zt.map(_=>({k:_.k,x:_.x,z:_.z,hp:_.hp,dead:_.dead,st:_.st})),npc:Dt.map(_=>({id:_.id,x:_.x,z:_.z})),nodes:w.nodes.map(_=>({k:_.k,x:_.x,z:_.z,at:_.at}))}),go:(_,L)=>{g.x=_,g.z=L,g.y=Kt(_,L)+.1,k.x=_+1,k.z=L+1,Le.set(_,g.y+4,L+7)},act:Mn,L:q,night:()=>w.night,cam:(_,L,X)=>{xt.yaw=_,L!==void 0&&(xt.pit=L),X&&(xt.d=X),xt.man=99},S:e,step:Hn},q=gu({S:e,A:i,el:l,$:h,p:g,W:w,MATS:Fn,sfx:V,tip:Rt,big:Nt,burst:E,float:dt,save:mt,hud:Vt,xp:ct,say:ce,bye:F,setTalk:_=>{re=_},near:Fi,hurtAll:Xa,warp:(_,L)=>{g.x=_,g.z=L,g.y=Kt(_,L),g.vy=0,k.x=_+1,k.z=L+1,Ee=null,E(_,g.y+1,L,"#c4b5fd",40,5),V("up")},mhp:j,dmg:yt,ic:cn,Q:a,ev:Ut,quests:wt,name:_=>Pt[_][0],dress:()=>z()}),q.chests(_=>{let L=new an,X=Oe([R(Te(.9,.5,.6),"#a8734e",0,.27),R(Te(.96,.1,.66),"#ffd166",0,.5),R(Te(.16,.2,.06),"#ffd166",0,.42,.32)]),$=Oe([R(Te(.92,.22,.62),"#b98258",0,.11,.31),R(Te(.98,.07,.66),"#ffd166",0,.23,.31)]),bt=new an;return bt.position.set(0,.54,-.31),bt.add($),L.add(X,bt),L.userData.open=()=>{bt.rotation.x=-1.25},_&&L.userData.open(),m.add(L),L}),(e.eq.w!=="w0"||e.cl)&&z(),g.hp=j(),i.listings&&i.listings().then(_=>{Vn&&(_||[]).slice(0,w.stalls.length).forEach((L,X)=>{let $=Nn(L,{s:.0078,c:"#ffe9a8"});$.position.set(w.stalls[X][0],Kt(w.stalls[X][0],w.stalls[X][1])+(X?2.7:3.4),w.stalls[X][1]),m.add($)})}).catch(()=>{}),Vt(),wt(),C.on(b),Pe=requestAnimationFrame(Wn),setTimeout(()=>{h(".fade").classList.remove("on"),Nt("เมืองลูมินาร์","แดนพเนจร"),e.tut||(e.tut=1,mt(),setTimeout(()=>Rt(n?"ลากฝั่งซ้ายเพื่อเดิน ลากฝั่งขวาเพื่อหมุนกล้อง":"WASD เดิน • Shift วิ่ง • Space กระโดด • ลากเมาส์หมุนกล้อง • E คุย/เก็บ",6e3),1500),setTimeout(()=>Rt("ไปคุยกับเอลินที่มีเครื่องหมาย ! เพื่อรับงานวันนี้",5e3),8200))},700),Vn}function cn(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(Eg[i]||"")+"</svg>"}var Eg={backpack:"<path d='M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z'/> <path d='M8 10h8'/> <path d='M8 18h8'/> <path d='M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6'/> <path d='M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2'/>",bomb:"<circle cx='11' cy='13' r='9'/> <path d='M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95'/> <path d='m22 2-1.5 1.5'/>",camera:"<path d='M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z'/> <circle cx='12' cy='13' r='3'/>","chevrons-up":"<path d='m17 11-5-5-5 5'/> <path d='m17 18-5-5-5 5'/>","circle-check":"<circle cx='12' cy='12' r='10'/> <path d='m9 12 2 2 4-4'/>",coffee:"<path d='M10 2v2'/> <path d='M14 2v2'/> <path d='M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1'/> <path d='M6 2v2'/>","cooking-pot":"<path d='M2 12h20'/> <path d='M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8'/> <path d='m4 8 16-4'/> <path d='m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8'/>",croissant:"<path d='m4.6 13.11 5.79-3.21c1.89-1.05 4.79 1.78 3.71 3.71l-3.22 5.81C8.8 23.16.79 15.23 4.6 13.11Z'/> <path d='m10.5 9.5-1-2.29C9.2 6.48 8.8 6 8 6H4.5C2.79 6 2 6.5 2 8.5a7.71 7.71 0 0 0 2 4.83'/> <path d='M8 6c0-1.55.24-4-2-4-2 0-2.5 2.17-2.5 4'/> <path d='m14.5 13.5 2.29 1c.73.3 1.21.7 1.21 1.5v3.5c0 1.71-.5 2.5-2.5 2.5a7.71 7.71 0 0 1-4.83-2'/> <path d='M18 16c1.55 0 4-.24 4 2 0 2-2.17 2.5-4 2.5'/>","cup-soda":"<path d='m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8'/> <path d='M5 8h14'/> <path d='M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0'/> <path d='m12 8 1-6h2'/>",fish:"<path d='M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z'/> <path d='M18 12v.5'/> <path d='M16 17.93a9.77 9.77 0 0 1 0-11.86'/> <path d='M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33'/> <path d='M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4'/> <path d='m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98'/>","fish-symbol":"<path d='M2 16s9-15 20-4C11 23 2 8 2 8'/>",flame:"<path d='M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z'/>","flower-2":"<path d='M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1'/> <circle cx='12' cy='8' r='2'/> <path d='M12 10v12'/> <path d='M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z'/> <path d='M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z'/>",gem:"<path d='M6 3h12l4 6-10 13L2 9Z'/> <path d='M11 3 8 9l4 13 4-13-3-6'/> <path d='M2 9h20'/>",gift:"<rect x='3' y='8' width='18' height='4' rx='1'/> <path d='M12 8v13'/> <path d='M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7'/> <path d='M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5'/>",hand:"<path d='M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2'/> <path d='M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2'/> <path d='M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8'/> <path d='M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'/>",heart:"<path d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'/>",lock:"<rect width='18' height='11' x='3' y='11' rx='2' ry='2'/> <path d='M7 11V7a5 5 0 0 1 10 0v4'/>","log-out":"<path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'/> <polyline points='16 17 21 12 16 7'/> <line x1='21' x2='9' y1='12' y2='12'/>","map-pin":"<path d='M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0'/> <circle cx='12' cy='10' r='3'/>","message-circle":"<path d='M7.9 20A9 9 0 1 0 4 16.1L2 22Z'/>",music:"<path d='M9 18V5l12-2v13'/> <circle cx='6' cy='18' r='3'/> <circle cx='18' cy='16' r='3'/>",navigation:"<polygon points='3 11 22 2 13 21 11 13 3 11'/>","paw-print":"<circle cx='11' cy='4' r='2'/> <circle cx='18' cy='8' r='2'/> <circle cx='20' cy='16' r='2'/> <path d='M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z'/>",plus:"<path d='M5 12h14'/> <path d='M12 5v14'/>",scroll:"<path d='M19 17V5a2 2 0 0 0-2-2H4'/> <path d='M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3'/>","scroll-text":"<path d='M15 12h-5'/> <path d='M15 8h-5'/> <path d='M19 17V5a2 2 0 0 0-2-2H4'/> <path d='M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3'/>",shield:"<path d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'/>",shirt:"<path d='M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z'/>",soup:"<path d='M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z'/> <path d='M7 21h10'/> <path d='M19.5 12 22 6'/> <path d='M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62'/> <path d='M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62'/> <path d='M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62'/>",star:"<path d='M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z'/>",store:"<path d='m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7'/> <path d='M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8'/> <path d='M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4'/> <path d='M2 7h20'/> <path d='M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7'/>",swords:"<polyline points='14.5 17.5 3 6 3 3 6 3 17.5 14.5'/> <line x1='13' x2='19' y1='19' y2='13'/> <line x1='16' x2='20' y1='16' y2='20'/> <line x1='19' x2='21' y1='21' y2='19'/> <polyline points='14.5 6.5 18 3 21 3 21 6 17.5 9.5'/> <line x1='5' x2='9' y1='14' y2='18'/> <line x1='7' x2='4' y1='17' y2='20'/> <line x1='3' x2='5' y1='19' y2='21'/>",wand:"<path d='M15 4V2'/> <path d='M15 16v-2'/> <path d='M8 9h2'/> <path d='M20 9h2'/> <path d='M17.8 11.8 19 13'/> <path d='M15 9h.01'/> <path d='M17.8 6.2 19 5'/> <path d='m3 21 9-9'/> <path d='M12.2 6.2 11 5'/>","wand-sparkles":"<path d='m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72'/> <path d='m14 7 3 3'/> <path d='M5 6v4'/> <path d='M19 14v4'/> <path d='M10 2v2'/> <path d='M7 8H3'/> <path d='M21 16h-4'/> <path d='M11 3H9'/>",wind:"<path d='M12.8 19.6A2 2 0 1 0 14 16H2'/> <path d='M17.5 8a2.5 2.5 0 1 1 2 4H2'/> <path d='M9.8 4.4A2 2 0 1 1 11 8H2'/>",x:"<path d='M18 6 6 18'/> <path d='m6 6 12 12'/>"};function Ag(){let i=null,t=null,e=0,n=!0,s=0,r=[0,2,4,7,9,12,14,16],a=[0,-3,5,7],o=()=>{if(i)return i;try{i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=0,t.connect(i.destination)}catch{}return i},l=(h,u,d,f,x="sine",v=t)=>{let m=i.createOscillator(),p=i.createGain();return m.type=x,m.frequency.value=h,p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(f,u+.012),p.gain.exponentialRampToValueAtTime(1e-4,u+d),m.connect(p),p.connect(v),m.start(u),m.stop(u+d+.05),m},c=()=>{if(!i||!n||i.state!=="running")return;let h=i.currentTime+.05,u=a[(s/8|0)%4],d=f=>261.6*Math.pow(2,f/12);if(s%8===0&&(l(d(u-12),h,3.4,.1),l(d(u-5),h,3.4,.05)),s%2===0||Math.random()<.35){let f=u+r[Math.random()*r.length|0];l(d(f+12),h,1.3,.075,"triangle"),l(d(f+24),h,.7,.018)}s++};return{wake(){o()&&i.state!=="running"&&i.resume().catch(()=>{}),e||(e=setInterval(c,430)),t&&t.gain.setTargetAtTime(n?.5:0,i.currentTime,.4)},on(h){n=h,t&&t.gain.setTargetAtTime(h?.5:0,i.currentTime,.2),i&&!h?setTimeout(()=>{!n&&i&&i.suspend().catch(()=>{})},700):i&&h&&i.resume().catch(()=>{})},stop(){clearInterval(e),n=!1,i&&i.close().catch(()=>{}),i=null},fx(h){if(!i||i.state!=="running")return;let u=i.currentTime,d=i.destination,f=(x,v,m,p,w)=>{l(x,u,m,p,w,d).frequency.exponentialRampToValueAtTime(v,u+m)};h==="jump"?f(300,620,.16,.05,"sine"):h==="swing"?f(900,260,.12,.035,"triangle"):h==="hit"?f(420,130,.12,.08,"square"):h==="dash"?f(700,1500,.14,.035,"sine"):h==="ouch"?f(260,110,.25,.09,"sawtooth"):h==="boom"?(f(160,50,.5,.16,"sine"),f(1200,300,.35,.05,"triangle")):h==="pick"?[0,4,7].forEach((x,v)=>l(784*Math.pow(2,x/12),u+v*.05,.2,.045,"triangle",d)):h==="coin"?[0,5].forEach((x,v)=>l(988*Math.pow(2,x/12),u+v*.07,.3,.05,"triangle",d)):h==="ok"?[0,4,7,12].forEach((x,v)=>l(523*Math.pow(2,x/12),u+v*.07,.35,.05,"triangle",d)):h==="up"?[0,4,7,12,16,19].forEach((x,v)=>l(523*Math.pow(2,x/12),u+v*.08,.6,.06,"triangle",d)):h==="talk"?[0,3,1].forEach((x,v)=>l(520+x*60,u+v*.07,.08,.03,"sine",d)):h==="tap"&&l(660,u,.07,.035,"sine",d)}}}var Cg=`body:has(#rwWld:not(.hid)) :is(main,#rwPet,#rwPetBub,#rwWcOrb,#rwQOrb,#rwEvBub,#rwFanD,.fb-floating-nav,#mobileHeader){visibility:hidden!important}#rwWld{position:fixed;inset:0;z-index:9900;background:#0e0f12;color:#fff;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:inherit;--gl:rgba(24,26,31,.62);--ed:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.2);transition:opacity .35s;--t:env(safe-area-inset-top);--b:env(safe-area-inset-bottom);--l:env(safe-area-inset-left);--r:env(safe-area-inset-right)}
#rwWld.out,#rwWld.hid{opacity:0;pointer-events:none}#rwWld.hid{visibility:hidden}#rwWld>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}#rwWld button{font:inherit;color:#fff;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}#rwWld svg{width:22px;height:22px;display:block;pointer-events:none}
#rwWld .top{position:absolute;left:calc(10px + var(--l));right:calc(10px + var(--r));top:calc(10px + var(--t));display:flex;gap:9px;align-items:flex-start;pointer-events:none}#rwWld .ib{pointer-events:auto;flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--gl);box-shadow:var(--ed);transition:transform .15s}#rwWld .ib:active{transform:scale(.88)}#rwWld .ib.off{opacity:.45}
#rwWld .me{display:flex;gap:9px;align-items:center;padding:6px 16px 7px 6px;border-radius:99px;background:var(--gl);box-shadow:var(--ed);min-width:0}#rwWld .lv{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:15px;color:#1c1303;background:linear-gradient(160deg,#ffe7a6,#f3b43d)}#rwWld .nm{display:block;font-size:13px;line-height:1.2;max-width:128px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwWld .br{position:relative;width:128px;height:12px;margin-top:3px;border-radius:9px;background:rgba(0,0,0,.45);overflow:hidden}#rwWld .br i{position:absolute;inset:0 auto 0 0;border-radius:9px;background:linear-gradient(180deg,#8bf0b4,#36b978);transition:width .2s}#rwWld .br em{position:relative;display:block;text-align:center;font:700 10px/12px system-ui;text-shadow:0 1px 2px #000}#rwWld .st{height:5px}#rwWld .st i{background:#ffd166;transition:none}
#rwWld .rt{margin-left:auto}#rwWld .map{width:96px;height:96px;border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.35),0 6px 18px rgba(0,0,0,.35)}#rwWld .side{position:absolute;right:calc(10px + var(--r));top:calc(116px + var(--t));display:flex;flex-direction:column;gap:9px}
#rwWld .qs{position:absolute;left:calc(10px + var(--l));top:calc(68px + var(--t));display:flex;flex-direction:column;gap:5px;max-width:min(62vw,290px);pointer-events:none}#rwWld .qs div{display:flex;gap:7px;align-items:center;align-self:flex-start;padding:5px 12px 5px 8px;border-radius:99px;font-size:13px;line-height:1.25;background:rgba(24,26,31,.55)}#rwWld .qs svg{width:17px;height:17px;flex:none;color:#ffd166}#rwWld .qs .ok{background:rgba(29,110,78,.75)}#rwWld .qs .ok svg{color:#a8ffd6}
#rwWld .arw{position:absolute;left:50%;top:calc(172px + var(--t));translate:-50% 0;display:flex;align-items:center;gap:7px;padding:5px 13px 5px 8px;border-radius:99px;font-size:13px;background:rgba(24,26,31,.55);opacity:0;transition:opacity .3s;pointer-events:none;white-space:nowrap}#rwWld .arw.on{opacity:1}#rwWld .arw svg{color:#8be9ff;fill:#8be9ff55}
#rwWld .boss{position:absolute;left:50%;top:calc(214px + var(--t));translate:-50% 0;text-align:center;font-size:14px;opacity:0;transition:opacity .25s;pointer-events:none;text-shadow:0 1px 4px #000}#rwWld .boss.on{opacity:1}#rwWld .boss .br{width:210px;height:10px;margin:4px auto 0}#rwWld .boss .br i{background:linear-gradient(180deg,#ff9bb0,#e8456e)}
#rwWld .zone{position:absolute;left:0;right:0;top:34%;text-align:center;opacity:0;pointer-events:none;text-shadow:0 2px 12px rgba(0,0,0,.6)}#rwWld .zone b{display:block;font-size:30px;font-weight:700}#rwWld .zone span{font-size:15px}#rwWld .zone.on{animation:rwWz 2.8s both}@keyframes rwWz{0%{opacity:0;transform:translateY(14px) scale(.94)}14%,72%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-10px)}}
#rwWld .joy{position:absolute;left:calc(34px + var(--l));bottom:calc(40px + var(--b));width:112px;height:112px;margin:0;border-radius:50%;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 2px rgba(255,255,255,.3);pointer-events:none;opacity:.55}#rwWld .joy.on{opacity:1;translate:-50% -50%}#rwWld .joy i{position:absolute;left:31px;top:31px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.55);box-shadow:0 4px 12px rgba(0,0,0,.3)}#rwWld.pc .joy{display:none}
#rwWld .btns{position:absolute;right:calc(14px + var(--r));bottom:calc(26px + var(--b));width:190px;height:180px;pointer-events:none}#rwWld .ab{pointer-events:auto;position:absolute;display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:var(--gl);box-shadow:var(--ed),0 6px 16px rgba(0,0,0,.28);overflow:hidden;transition:transform .12s;touch-action:none}#rwWld .ab.dn{transform:scale(.86)}#rwWld .ab s{position:absolute;inset:0;background:rgba(0,0,0,.6);transform:scaleY(0);transform-origin:50% 100%}#rwWld .ab svg{width:26px;height:26px;z-index:1}#rwWld .at{right:0;bottom:0;width:88px;height:88px;background:linear-gradient(180deg,rgba(74,134,245,.92),rgba(29,86,205,.92))}#rwWld .at svg{width:34px;height:34px}#rwWld .at span{font-size:13px;font-weight:700;line-height:1;margin-top:-18px}#rwWld .at span:empty{display:none}#rwWld .at.cx{background:linear-gradient(180deg,rgba(58,178,128,.95),rgba(22,118,82,.95));align-content:center;gap:22px}#rwWld .jp{right:100px;bottom:4px}#rwWld .dg{right:84px;bottom:76px}#rwWld .dg svg{color:#8be9ff}#rwWld .sk{right:10px;bottom:102px}#rwWld .sk svg{color:#ffd166}
#rwWld .dlg{position:absolute;inset:auto 0 0;padding:0 calc(12px + var(--r)) calc(16px + var(--b)) calc(12px + var(--l));display:flex;justify-content:center;pointer-events:none;opacity:0;transform:translateY(30px) scale(.96);transform-origin:50% 100%;transition:opacity .22s,transform .32s cubic-bezier(.2,1.3,.4,1)}#rwWld .dlg.on{opacity:1;transform:none}#rwWld .dlg.on .bx{pointer-events:auto}#rwWld .bx{width:min(560px,100%);max-height:70dvh;overflow:auto;padding:16px 18px 15px;border-radius:32px;background:rgba(30,32,38,.93);box-shadow:var(--ed),0 20px 50px rgba(0,0,0,.45)}#rwWld .wh b{font-size:18px}#rwWld .wh small{margin-left:8px;font-size:13px;color:#c9ced8}#rwWld .bx p{margin:7px 0 13px;font-size:16px;line-height:1.5;min-height:1.5em}#rwWld .bx p:empty{min-height:0;margin:4px 0}#rwWld .op{display:flex;flex-wrap:wrap;gap:8px}#rwWld .op button{min-height:46px;padding:0 19px;border-radius:99px;font-size:15px;font-weight:600;background:rgba(255,255,255,.12);box-shadow:var(--ed)}#rwWld .op .p{background:linear-gradient(180deg,#2f7bf0,#1a5fdb)}#rwWld .op button:active{transform:scale(.95)}#rwWld.tk :is(.btns,.joy,.side,.arw,.qs){opacity:0!important;pointer-events:none!important}#rwWld.tk .btns *,#rwWld.tk .side *{pointer-events:none!important}
#rwWld .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:7px;margin:4px 0 14px}#rwWld .gr div{display:flex;align-items:center;gap:10px;padding:10px 15px 10px 11px;border-radius:99px;font-size:14.5px;background:rgba(255,255,255,.075)}#rwWld .gr i{width:20px;height:20px;border-radius:50%;flex:none;box-shadow:inset -3px -3px 6px rgba(0,0,0,.25)}#rwWld .gr b{margin-left:auto;white-space:nowrap}#rwWld .gr .dn{opacity:.6}
#rwWld .bx p{white-space:pre-line}#rwWld .hb{position:absolute;left:calc(12px + var(--l));bottom:calc(174px + var(--b));display:flex;gap:6px}#rwWld .hb button{position:relative;width:46px;height:46px;padding:0;border-radius:17px;display:grid;place-items:center;background:var(--gl);box-shadow:var(--ed);transition:transform .12s}#rwWld .hb button:active{transform:scale(.88)}#rwWld .hb .ii{width:32px;height:32px;background:none;box-shadow:none}#rwWld .hb .ii svg{width:25px;height:25px}#rwWld .hb b{position:absolute;right:4px;bottom:2px;font:700 13px/1 system-ui;text-shadow:0 1px 3px #000}#rwWld .hb u{display:none}#rwWld .hb .em svg{width:17px;height:17px;opacity:.5}#rwWld .hb .mt{opacity:.5}#rwWld.pc .hb,#rwWld.ls .hb{left:50%;bottom:calc(14px + var(--b));translate:-50% 0}#rwWld.pc .hb u{display:block;position:absolute;left:5px;top:3px;font:600 13px/1 system-ui;text-decoration:none;opacity:.7}#rwWld.tk .hb{opacity:0;pointer-events:none}#rwWld.tk .hb *{pointer-events:none}
#rwWld .ii{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:var(--c);background:color-mix(in srgb,var(--c) 17%,rgba(0,0,0,.3));box-shadow:inset 0 0 0 2px var(--r)}#rwWld .ii.em{color:#8b93a3;background:rgba(0,0,0,.25);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.14)}#rwWld .ii svg{width:24px;height:24px}#rwWld .dtc{flex:none;width:30px;height:30px;margin:0 7px;border-radius:50%;box-shadow:inset -4px -4px 8px rgba(0,0,0,.28)}
#rwWld .pan{position:absolute;inset:0;z-index:5;display:grid;place-items:end center;padding:calc(12px + var(--t)) calc(8px + var(--r)) 0 calc(8px + var(--l));background:rgba(8,9,16,.45);opacity:0;visibility:hidden;transition:opacity .2s,visibility 0s .2s}#rwWld .pan.on{opacity:1;visibility:visible;transition:opacity .2s}#rwWld .px{display:flex;flex-direction:column;width:min(560px,100%);max-height:100%;height:min(720px,86dvh);border-radius:34px 34px 0 0;background:radial-gradient(90% 200px at 50% 0,rgba(122,110,255,.34),transparent),linear-gradient(180deg,#2a2b3d,#16171d 300px);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 -10px 50px rgba(0,0,0,.4);transform:translateY(40px);transition:transform .32s cubic-bezier(.2,1.2,.4,1)}#rwWld .pan.on .px{transform:none}@media(min-width:760px) and (min-height:560px){#rwWld .pan{place-items:center;padding-bottom:12px}#rwWld .px{border-radius:36px}}#rwWld .px header{display:flex;align-items:center;gap:10px;padding:15px 14px 9px 21px}#rwWld .px header>b{flex:1;font-size:20px}#rwWld .gl{display:inline-flex;align-items:center;gap:6px;padding:7px 15px 7px 11px;border-radius:99px;font-style:normal;font-weight:700;font-size:15.5px;color:#ffe9a8;background:rgba(255,209,102,.17);font-variant-numeric:tabular-nums}#rwWld .gl svg{width:18px;height:18px}#rwWld .px header button{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.13)}#rwWld .sc{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;padding:2px 15px calc(18px + var(--b))}
#rwWld .tb{position:sticky;top:0;z-index:2;display:flex;gap:3px;margin-bottom:12px;padding:4px;border-radius:99px;background:#0f1016}#rwWld .tb button{flex:1;min-width:0;min-height:44px;padding:0 4px;border-radius:99px;font-size:15px;white-space:nowrap;background:none}#rwWld .tb [aria-selected=true]{font-weight:700;background:linear-gradient(180deg,#5a63e0,#3f46b8)}#rwWld .gd{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}#rwWld .cl{position:relative;display:grid;place-items:center;aspect-ratio:1;padding:0;border-radius:20px;background:rgba(255,255,255,.075);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--r,#fff) 42%,transparent)}#rwWld .cl.em{box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);background:rgba(0,0,0,.2)}#rwWld .cl.on{background:rgba(120,130,255,.36);box-shadow:inset 0 0 0 2.5px #aab2ff}#rwWld .cl .ii{width:80%;height:80%;max-width:52px;max-height:52px;background:none;box-shadow:none}#rwWld .cl .ii svg{width:30px;height:30px}#rwWld .cl>b{position:absolute;right:8px;bottom:5px;font:700 14px/1 system-ui;text-shadow:0 1px 3px #000}#rwWld .pg{display:flex;justify-content:center;gap:8px;margin:12px 0}#rwWld .pg button{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;font-size:15px;font-weight:600;background:rgba(255,255,255,.1)}#rwWld .pg .on{background:#5059d6}#rwWld .pg .lk{opacity:.55}#rwWld .pg svg{width:17px;height:17px}
#rwWld .dt{display:flex;flex-wrap:wrap;align-items:center;gap:12px;min-height:76px;padding:12px 14px;border-radius:28px;background:rgba(255,255,255,.08)}#rwWld .dt.em{justify-content:center;font-size:14.5px;color:#c5ccd8}#rwWld .dt>div:not(.bs2){flex:1;min-width:150px}#rwWld .dt b,#rwWld .it b,#rwWld .eq b{display:block;font-size:15.5px;line-height:1.4}#rwWld .dt small,#rwWld .it small,#rwWld .eq small{display:block;font-size:13.5px;line-height:1.45;color:#c9d0dc}#rwWld .bs2{display:flex;gap:7px}#rwWld .bs2 button,#rwWld .it button,#rwWld .eq button,#rwWld .big{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:0 17px;border-radius:99px;font-size:15px;font-weight:600;background:rgba(255,255,255,.14)}#rwWld .bs2 .p,#rwWld .it button:not(.q),#rwWld .big{background:linear-gradient(180deg,#5a63e0,#3f46b8)}#rwWld .px button:disabled{opacity:.45}#rwWld .it button svg,#rwWld .big svg{width:17px;height:17px}#rwWld .big{width:100%;min-height:52px;margin-top:11px}#rwWld .ls{display:grid;gap:8px}#rwWld .it,#rwWld .eq,#rwWld .rw{display:flex;align-items:center;gap:12px;min-height:64px;padding:8px 12px 8px 10px;border-radius:34px;background:rgba(255,255,255,.075)}#rwWld .it>div,#rwWld .eq>div{flex:1;min-width:0}#rwWld .rw b{flex:1;min-width:0;font-size:15px;line-height:1.4}#rwWld .rw span{flex:none;padding-right:6px;font-size:15px;font-weight:600}#rwWld .rw.dn{opacity:.6}#rwWld .ht{margin:12px 6px;font-size:14.5px;line-height:1.55;text-align:center;color:#cdd4e0}#rwWld .px h4{margin:14px 6px 8px;font-size:16px}#rwWld .sts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}#rwWld .sts span{padding:12px 6px;border-radius:26px;text-align:center;font-size:14px;color:#cdd4e0;background:rgba(122,130,255,.18)}#rwWld .sts b{display:block;font-size:22px;color:#fff}#rwWld .fsh2{grid-template-columns:repeat(auto-fill,minmax(98px,1fr))}#rwWld .fsh2 .cl{aspect-ratio:auto;padding:11px 5px;text-align:center;align-content:center}#rwWld .fsh2 small{font-size:13.5px;line-height:1.4}#rwWld .un .ii{filter:brightness(0) invert(.35)}
#rwWld .fsh{position:absolute;inset:0;z-index:4;display:none;touch-action:none}#rwWld .fsh.on{display:block}#rwWld .fsh [data-fx]{position:absolute;right:calc(12px + var(--r));top:calc(12px + var(--t));display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--gl);box-shadow:var(--ed)}#rwWld .fsh p{position:absolute;left:50%;bottom:calc(60px + var(--b));translate:-50% 0;margin:0;padding:12px 24px;border-radius:99px;font-size:17px;font-weight:600;white-space:nowrap;background:rgba(24,26,40,.86);box-shadow:var(--ed)}#rwWld .fsh.bite p{background:#d9483f;animation:rwFsB .25s ease-in-out infinite alternate}@keyframes rwFsB{to{transform:scale(1.09)}}#rwWld .gg{display:none;position:absolute;right:calc(26px + var(--r));top:50%;translate:0 -50%;width:62px;height:min(330px,56dvh);border-radius:36px;background:linear-gradient(180deg,rgba(30,70,130,.86),rgba(12,26,60,.92));box-shadow:var(--ed),0 14px 40px rgba(0,0,0,.4)}#rwWld .reel .gg{display:block}#rwWld .zn{position:absolute;left:6px;right:6px;border-radius:26px;background:rgba(255,255,255,.28)}#rwWld .zn.ok{background:linear-gradient(180deg,#8bf0b4,#36b978)}#rwWld .mk2{position:absolute;left:50%;translate:-50% 50%;color:#fff;filter:drop-shadow(0 2px 4px #000)}#rwWld .mk2 svg{width:36px;height:36px;fill:#ffb35c}#rwWld .pr{position:absolute;left:-24px;top:12px;bottom:12px;width:13px;border-radius:9px;background:rgba(0,0,0,.45);overflow:hidden}#rwWld .pr i{position:absolute;left:0;right:0;bottom:0;border-radius:9px;background:linear-gradient(180deg,#ffe08a,#ff9d5c)}#rwWld .fx .cry{padding:6px 15px;border-radius:18px;font-size:15px;font-weight:600;color:#241f3a;background:#fff;white-space:nowrap}#rwWld .fx .hl{color:#8bffb0}#rwWld .qs .st2 svg{color:#d3b8ff}#rwWld.ls .side{flex-direction:row;top:calc(10px + var(--t));right:calc(116px + var(--r))}
#rwWld .tips{position:absolute;left:50%;bottom:calc(228px + var(--b));translate:-50% 0;width:max-content;max-width:86vw;padding:9px 18px;border-radius:24px;font-size:15px;line-height:1.4;text-align:center;background:rgba(24,26,31,.84);box-shadow:var(--ed);opacity:0;transform:translateY(8px);transition:.25s;pointer-events:none}#rwWld .tips.on{opacity:1;transform:none}#rwWld.pc .tips{bottom:60px}
#rwWld .fx{position:absolute;inset:0;pointer-events:none;overflow:hidden}#rwWld .fx span{position:absolute;left:0;top:0;font-weight:800;font-size:19px;white-space:nowrap;text-shadow:0 0 4px #000,0 2px 3px rgba(0,0,0,.8)}#rwWld .fx .pet{color:#ffe08a}#rwWld .fx .bad{color:#ff8b9f}#rwWld .fx .xp{color:#a9d2ff;font-size:14px}#rwWld .fx .it{color:#b9ffd9;font-size:15px}#rwWld .fx .rw{color:#ffd166;font-size:17px}
#rwWld .fade{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(circle at 50% 42%,#2a2e3b,#0e0f12 72%);opacity:0;pointer-events:none;transition:opacity .6s}#rwWld .fade.on{opacity:1;pointer-events:auto}#rwWld .ld{text-align:center;padding:0 24px}#rwWld .ld u{display:block;width:74px;height:74px;margin:0 auto 18px;border-radius:50%;background:conic-gradient(#c4b5fd,#7dd3fc,#ffd166,#c4b5fd);-webkit-mask:radial-gradient(circle,transparent 54%,#000 56%);mask:radial-gradient(circle,transparent 54%,#000 56%);animation:rwWs 1.1s linear infinite}@keyframes rwWs{to{rotate:360deg}}#rwWld .ld b{display:block;font-size:26px}#rwWld .ld span{font-size:15px;color:#d5dae4}#rwWld.ow::after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 90px rgba(255,60,90,.65)}#rwWld.ph>*:not(canvas){visibility:hidden}
@media(max-height:480px){#rwWld .map{width:78px;height:78px}#rwWld .side{top:calc(10px + var(--t));right:calc(100px + var(--r));flex-direction:row}#rwWld .arw{top:calc(66px + var(--t))}#rwWld .boss{top:calc(100px + var(--t))}#rwWld .tips{bottom:24px}#rwWld .zone{top:20%}}
@media(min-width:760px) and (min-height:481px){#rwWld .map{width:140px;height:140px}#rwWld .side{top:calc(164px + var(--t))}#rwWld .arw{top:calc(20px + var(--t))}#rwWld .boss{top:calc(66px + var(--t))}#rwWld .br{width:170px}#rwWld .nm{max-width:170px}}
@media(prefers-reduced-motion:reduce){#rwWld .zone.on{animation-duration:2.8s}#rwWld .dlg{transition:opacity .2s}}`;export{Yg as start};
