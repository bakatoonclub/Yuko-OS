/* RealWorld แดนพเนจร • three.js r170 (MIT, threejs.org) • Lucide (ISC) • ต้นฉบับอยู่ที่ tools/world3d */
var Ec="170";var Qd=0,ih=1,tu=2;var to=1,Ac=2,ui=3,Vi=0,Sn=1,fn=2,ki=0,Hs=1,Ys=2,sh=3,rh=4,eu=5,ss=100,nu=101,iu=102,su=103,ru=104,au=200,ou=201,lu=202,cu=203,tl=204,el=205,hu=206,du=207,uu=208,fu=209,pu=210,mu=211,gu=212,xu=213,vu=214,nl=0,il=1,sl=2,Zs=3,rl=4,al=5,ol=6,ll=7,Cc=0,yu=1,_u=2,Oi=0,bu=1,Mu=2,wu=3,Su=4,Tu=5,Eu=6,Au=7;var dd=300,Js=301,$s=302,cl=303,hl=304,eo=306,dl=1e3,as=1001,ul=1002,Gn=1003,Cu=1004;var Gr=1005;var ri=1006,yo=1007;var os=1008;var gi=1009,ud=1010,fd=1011,Er=1012,Rc=1013,ls=1014,ai=1015,Ur=1016,Ic=1017,Pc=1018,Ks=1020,pd=35902,md=1021,gd=1022,Qn=1023,xd=1024,vd=1025,Gs=1026,js=1027,Lc=1028,Dc=1029,yd=1030,Uc=1031;var Nc=1033,ya=33776,_a=33777,ba=33778,Ma=33779,fl=35840,pl=35841,ml=35842,gl=35843,xl=36196,vl=37492,yl=37496,_l=37808,bl=37809,Ml=37810,wl=37811,Sl=37812,Tl=37813,El=37814,Al=37815,Cl=37816,Rl=37817,Il=37818,Pl=37819,Ll=37820,Dl=37821,wa=36492,Ul=36494,Nl=36495,_d=36283,zl=36284,Fl=36285,kl=36286;var Sa=2300,Ol=2301,_o=2302,ah=2400,oh=2401,lh=2402;var Ru=3200,Iu=3201;var bd=0,Pu=1,zi="",Fn="srgb",sr="srgb-linear",no="linear",We="srgb";var ws=7680;var ch=519,Lu=512,Du=513,Uu=514,Md=515,Nu=516,zu=517,Fu=518,ku=519,Bl=35044;var hh="300 es",pi=2e3,Ta=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bo=Math.PI/180,Vl=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function xn(i,t,e){return Math.max(t,Math.min(e,i))}function Ou(i,t){return(i%t+t)%t}function Mo(i,t,e){return(1-e)*i+e*t}function si(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],f=n[2],u=n[5],x=n[8],b=s[0],m=s[3],p=s[6],E=s[1],T=s[4],S=s[7],$=s[2],D=s[5],W=s[8];return r[0]=a*b+o*E+l*$,r[3]=a*m+o*T+l*D,r[6]=a*p+o*S+l*W,r[1]=c*b+d*E+h*$,r[4]=c*m+d*T+h*D,r[7]=c*p+d*S+h*W,r[2]=f*b+u*E+x*$,r[5]=f*m+u*T+x*D,r[8]=f*p+u*S+x*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*a-o*c,f=o*l-d*r,u=c*r-a*l,x=e*h+n*f+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=h*b,t[1]=(s*c-d*n)*b,t[2]=(o*n-s*a)*b,t[3]=f*b,t[4]=(d*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=u*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wo.makeScale(t,e)),this}rotate(t){return this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wo=new Ee;function wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=Ea("canvas");return i.style.display="block",i}var dh={};function br(i){i in dh||(dh[i]=!0,console.warn(i))}function Vu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Wu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Fe={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===We&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===We&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?no:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var uh=[.64,.33,.3,.6,.15,.06],fh=[.2126,.7152,.0722],ph=[.3127,.329],mh=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Fe.define({[sr]:{primaries:uh,whitePoint:ph,transfer:no,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:fh,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:uh,whitePoint:ph,transfer:We,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:fh,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}});var Ss,Wl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ss===void 0&&(Ss=Ea("canvas")),Ss.width=t.width,Ss.height=t.height;let n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gu=0,Aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xu=0,kn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=as,s=as,r=ri,a=os,o=Qn,l=gi,c=i.DEFAULT_ANISOTROPY,d=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Bi(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dl:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dl:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=dd;kn.DEFAULT_ANISOTROPY=1;var en=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],h=l[8],f=l[1],u=l[5],x=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-b)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+b)<.1&&Math.abs(x+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(u+1)/2,$=(p+1)/2,D=(d+f)/4,W=(h+b)/4,C=(x+m)/4;return T>S&&T>$?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=D/n,r=W/n):S>$?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=D/s,r=C/s):$<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt($),n=W/r,s=C/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-x)*(m-x)+(h-b)*(h-b)+(f-d)*(f-d));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(h-b)/E,this.z=(f-d)/E,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new kn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ca=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],f=r[a+0],u=r[a+1],x=r[a+2],b=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=x,t[e+3]=b;return}if(h!==b||l!==f||c!==u||d!==x){let m=1-o,p=l*f+c*u+d*x+h*b,E=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let $=Math.sqrt(T),D=Math.atan2($,p*E);m=Math.sin(m*D)/$,o=Math.sin(o*D)/$}let S=o*E;if(l=l*m+f*S,c=c*m+u*S,d=d*m+x*S,h=h*m+b*S,m===1-o){let $=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=$,c*=$,d*=$,h*=$}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[a],f=r[a+1],u=r[a+2],x=r[a+3];return t[e]=o*x+d*h+l*u-c*f,t[e+1]=l*x+d*f+c*h-o*u,t[e+2]=c*x+d*u+o*f-l*h,t[e+3]=d*x-o*h-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(r/2),f=l(n/2),u=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*d*h+c*u*x,this._y=c*u*h-f*d*x,this._z=c*d*x+f*u*h,this._w=c*d*h-f*u*x;break;case"YXZ":this._x=f*d*h+c*u*x,this._y=c*u*h-f*d*x,this._z=c*d*x-f*u*h,this._w=c*d*h+f*u*x;break;case"ZXY":this._x=f*d*h-c*u*x,this._y=c*u*h+f*d*x,this._z=c*d*x+f*u*h,this._w=c*d*h-f*u*x;break;case"ZYX":this._x=f*d*h-c*u*x,this._y=c*u*h+f*d*x,this._z=c*d*x-f*u*h,this._w=c*d*h+f*u*x;break;case"YZX":this._x=f*d*h+c*u*x,this._y=c*u*h+f*d*x,this._z=c*d*x-f*u*h,this._w=c*d*h-f*u*x;break;case"XZY":this._x=f*d*h-c*u*x,this._y=c*u*h-f*d*x,this._z=c*d*x+f*u*h,this._w=c*d*h+f*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],f=n+o+h;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(d-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return To.copy(this).projectOnVector(t),this.sub(To)}reflect(t){return this.sub(To.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new J,xh=new Xn,vi=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),qr.subVectors(this.max,ur),Ts.subVectors(t.a,ur),Es.subVectors(t.b,ur),As.subVectors(t.c,ur),Ii.subVectors(Es,Ts),Pi.subVectors(As,Es),Ki.subVectors(Ts,As);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-Ki.z,Ki.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,Ki.z,0,-Ki.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-Ki.y,Ki.x,0];return!Eo(e,Ts,Es,As,qr)||(e=[1,0,0,0,1,0,0,0,1],!Eo(e,Ts,Es,As,qr))?!1:(Yr.crossVectors(Ii,Pi),e=[Yr.x,Yr.y,Yr.z],Eo(e,Ts,Es,As,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new J,new J,new J,new J,new J,new J,new J,new J],$n=new J,Xr=new vi,Ts=new J,Es=new J,As=new J,Ii=new J,Pi=new J,Ki=new J,ur=new J,qr=new J,Yr=new J,ji=new J;function Eo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),d=n.dot(ji);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var qu=new vi,fr=new J,Ao=new J,Hi=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Ao)),this.expandByPoint(fr.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new J,Co=new J,Zr=new J,Li=new J,Ro=new J,Jr=new J,Io=new J,Ra=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Co.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Co);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zr),o=Li.dot(this.direction),l=-Li.dot(Zr),c=Li.lengthSq(),d=Math.abs(1-a*a),h,f,u,x;if(d>0)if(h=a*l-o,f=a*o-l,x=r*d,h>=0)if(f>=-x)if(f<=x){let b=1/d;h*=b,f*=b,u=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),u=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),u=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),u=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Co).addScaledVector(Zr,f),u}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Ro.subVectors(e,t),Jr.subVectors(n,t),Io.crossVectors(Ro,Jr);let a=this.direction.dot(Io),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,t);let l=o*this.direction.dot(Jr.crossVectors(Li,Jr));if(l<0)return null;let c=o*this.direction.dot(Ro.cross(Li));if(c<0||l+c>a)return null;let d=-o*Li.dot(Io);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class i{constructor(t,e,n,s,r,a,o,l,c,d,h,f,u,x,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,h,f,u,x,b,m)}set(t,e,n,s,r,a,o,l,c,d,h,f,u,x,b,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=f,p[3]=u,p[7]=x,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*d,u=a*h,x=o*d,b=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=u+x*c,e[5]=f-b*c,e[9]=-o*l,e[2]=b-f*c,e[6]=x+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*d,u=l*h,x=c*d,b=c*h;e[0]=f+b*o,e[4]=x*o-u,e[8]=a*c,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=u*o-x,e[6]=b+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*d,u=l*h,x=c*d,b=c*h;e[0]=f-b*o,e[4]=-a*h,e[8]=x+u*o,e[1]=u+x*o,e[5]=a*d,e[9]=b-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*d,u=a*h,x=o*d,b=o*h;e[0]=l*d,e[4]=x*c-u,e[8]=f*c+b,e[1]=l*h,e[5]=b*c+f,e[9]=u*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,x=o*l,b=o*c;e[0]=l*d,e[4]=b-f*h,e[8]=x*h+u,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=u*h+x,e[10]=f-b*h}else if(t.order==="XZY"){let f=a*l,u=a*c,x=o*l,b=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=f*h+b,e[5]=a*d,e[9]=u*h-x,e[2]=x*h-u,e[6]=o*d,e[10]=b*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yu,t,Zu)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Di.crossVectors(n,Wn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Di.crossVectors(n,Wn)),Di.normalize(),$r.crossVectors(Wn,Di),s[0]=Di.x,s[4]=$r.x,s[8]=Wn.x,s[1]=Di.y,s[5]=$r.y,s[9]=Wn.y,s[2]=Di.z,s[6]=$r.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],f=n[9],u=n[13],x=n[2],b=n[6],m=n[10],p=n[14],E=n[3],T=n[7],S=n[11],$=n[15],D=s[0],W=s[4],C=s[8],w=s[12],y=s[1],N=s[5],X=s[9],Q=s[13],v=s[2],K=s[6],H=s[10],ct=s[14],rt=s[3],Ut=s[7],Vt=s[11],se=s[15];return r[0]=a*D+o*y+l*v+c*rt,r[4]=a*W+o*N+l*K+c*Ut,r[8]=a*C+o*X+l*H+c*Vt,r[12]=a*w+o*Q+l*ct+c*se,r[1]=d*D+h*y+f*v+u*rt,r[5]=d*W+h*N+f*K+u*Ut,r[9]=d*C+h*X+f*H+u*Vt,r[13]=d*w+h*Q+f*ct+u*se,r[2]=x*D+b*y+m*v+p*rt,r[6]=x*W+b*N+m*K+p*Ut,r[10]=x*C+b*X+m*H+p*Vt,r[14]=x*w+b*Q+m*ct+p*se,r[3]=E*D+T*y+S*v+$*rt,r[7]=E*W+T*N+S*K+$*Ut,r[11]=E*C+T*X+S*H+$*Vt,r[15]=E*w+T*Q+S*ct+$*se,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],f=t[10],u=t[14],x=t[3],b=t[7],m=t[11],p=t[15];return x*(+r*l*h-s*c*h-r*o*f+n*c*f+s*o*u-n*l*u)+b*(+e*l*u-e*c*f+r*a*f-s*a*u+s*c*d-r*l*d)+m*(+e*c*h-e*o*u-r*a*h+n*a*u+r*o*d-n*c*d)+p*(-s*o*d-e*l*h+e*o*f+s*a*h-n*a*f+n*l*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],f=t[10],u=t[11],x=t[12],b=t[13],m=t[14],p=t[15],E=h*m*c-b*f*c+b*l*u-o*m*u-h*l*p+o*f*p,T=x*f*c-d*m*c-x*l*u+a*m*u+d*l*p-a*f*p,S=d*b*c-x*h*c+x*o*u-a*b*u-d*o*p+a*h*p,$=x*h*l-d*b*l-x*o*f+a*b*f+d*o*m-a*h*m,D=e*E+n*T+s*S+r*$;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return t[0]=E*W,t[1]=(b*f*r-h*m*r-b*s*u+n*m*u+h*s*p-n*f*p)*W,t[2]=(o*m*r-b*l*r+b*s*c-n*m*c-o*s*p+n*l*p)*W,t[3]=(h*l*r-o*f*r-h*s*c+n*f*c+o*s*u-n*l*u)*W,t[4]=T*W,t[5]=(d*m*r-x*f*r+x*s*u-e*m*u-d*s*p+e*f*p)*W,t[6]=(x*l*r-a*m*r-x*s*c+e*m*c+a*s*p-e*l*p)*W,t[7]=(a*f*r-d*l*r+d*s*c-e*f*c-a*s*u+e*l*u)*W,t[8]=S*W,t[9]=(x*h*r-d*b*r-x*n*u+e*b*u+d*n*p-e*h*p)*W,t[10]=(a*b*r-x*o*r+x*n*c-e*b*c-a*n*p+e*o*p)*W,t[11]=(d*o*r-a*h*r-d*n*c+e*h*c+a*n*u-e*o*u)*W,t[12]=$*W,t[13]=(d*b*s-x*h*s+x*n*f-e*b*f-d*n*m+e*h*m)*W,t[14]=(x*o*s-a*b*s-x*n*l+e*b*l+a*n*m-e*o*m)*W,t[15]=(a*h*s-d*o*s+d*n*l-e*h*l-a*n*f+e*o*f)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,h=o+o,f=r*c,u=r*d,x=r*h,b=a*d,m=a*h,p=o*h,E=l*c,T=l*d,S=l*h,$=n.x,D=n.y,W=n.z;return s[0]=(1-(b+p))*$,s[1]=(u+S)*$,s[2]=(x-T)*$,s[3]=0,s[4]=(u-S)*D,s[5]=(1-(f+p))*D,s[6]=(m+E)*D,s[7]=0,s[8]=(x+T)*W,s[9]=(m-E)*W,s[10]=(1-(f+b))*W,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),o=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let c=1/r,d=1/a,h=1/o;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=d,Kn.elements[5]*=d,Kn.elements[6]*=d,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,e.setFromRotationMatrix(Kn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=pi){let l=this.elements,c=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),u,x;if(o===pi)u=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ta)u=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pi){let l=this.elements,c=1/(e-t),d=1/(n-s),h=1/(a-r),f=(e+t)*c,u=(n+s)*d,x,b;if(o===pi)x=(a+r)*h,b=-2*h;else if(o===Ta)x=r*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=b,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new J,Kn=new Ue,Yu=new J(0,0,0),Zu=new J(1,1,1),Di=new J,$r=new J,Wn=new J,vh=new Ue,yh=new Xn,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yh.setFromEuler(this),this.setFromQuaternion(yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ju=0,_h=new J,Rs=new Xn,ci=new Ue,Kr=new J,pr=new J,$u=new J,Ku=new Xn,bh=new J(1,0,0),Mh=new J(0,1,0),wh=new J(0,0,1),Sh={type:"added"},ju={type:"removed"},Is={type:"childadded",child:null},Po={type:"childremoved",child:null},yn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Ln,n=new Xn,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ee}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(Mh,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return _h.copy(t).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(Mh,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(pr,Kr,this.up):ci.lookAt(Kr,pr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(ci),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sh),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ju),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sh),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,$u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),f=a(t.skeletons),u=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new J(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new J,hi=new J,Lo=new J,di=new J,Ps=new J,Ls=new J,Th=new J,Do=new J,Uo=new J,No=new J,zo=new en,Fo=new en,ko=new en,Fi=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),hi.subVectors(n,e),Lo.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(hi),l=jn.dot(Lo),c=hi.dot(hi),d=hi.dot(Lo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,u=(c*l-o*d)*f,x=(a*d-o*l)*f;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return zo.setScalar(0),Fo.setScalar(0),ko.setScalar(0),zo.fromBufferAttribute(t,e),Fo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zo,r.x),a.addScaledVector(Fo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),hi.subVectors(t,e),jn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),jn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,n),Ls.subVectors(r,n),Do.subVectors(t,n);let l=Ps.dot(Do),c=Ls.dot(Do);if(l<=0&&c<=0)return e.copy(n);Uo.subVectors(t,s);let d=Ps.dot(Uo),h=Ls.dot(Uo);if(d>=0&&h<=d)return e.copy(s);let f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Ps,a);No.subVectors(t,r);let u=Ps.dot(No),x=Ls.dot(No);if(x>=0&&u<=x)return e.copy(r);let b=u*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ls,o);let m=d*x-u*h;if(m<=0&&h-d>=0&&u-x>=0)return Th.subVectors(r,s),o=(h-d)/(h-d+(u-x)),e.copy(s).addScaledVector(Th,o);let p=1/(m+b+f);return a=b*p,o=f*p,e.copy(n).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Ou(t,1),e=xn(e,0,1),n=xn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oo(a,r,t+1/3),this.g=Oo(a,r,t),this.b=Oo(a,r,t-1/3)}return Fe.toWorkingColorSpace(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=Sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Fe.fromWorkingColorSpace(wn.copy(this),t),Math.round(xn(wn.r*255,0,255))*65536+Math.round(xn(wn.g*255,0,255))*256+Math.round(xn(wn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.fromWorkingColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Fn){Fe.fromWorkingColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(jr);let n=Mo(Ui.h,jr.h,e),s=Mo(Ui.s,jr.s,e),r=Mo(Ui.l,jr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new fe;fe.NAMES=Sd;var Qu=0,yi=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Bi(),this.name="",this.blending=Hs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=el,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dn=class extends yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new J,Qr=new Qt,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}};var Pa=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var La=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},tf=0,Zn=new Ue,Bo=new yn,Ds=new J,Hn=new vi,mr=new vi,un=new J,tn=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wd(t)?La:Pa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Hn.min,mr.min),Hn.expandByPoint(un),un.addVectors(Hn.max,mr.max),Hn.expandByPoint(un)):(Hn.expandByPoint(mr.min),Hn.expandByPoint(mr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)un.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),un.add(Ds)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new J,l[C]=new J;let c=new J,d=new J,h=new J,f=new Qt,u=new Qt,x=new Qt,b=new J,m=new J;function p(C,w,y){c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),u.fromBufferAttribute(r,w),x.fromBufferAttribute(r,y),d.sub(c),h.sub(c),u.sub(f),x.sub(f);let N=1/(u.x*x.y-x.x*u.y);isFinite(N)&&(b.copy(d).multiplyScalar(x.y).addScaledVector(h,-u.y).multiplyScalar(N),m.copy(h).multiplyScalar(u.x).addScaledVector(d,-x.x).multiplyScalar(N),o[C].add(b),o[w].add(b),o[y].add(b),l[C].add(m),l[w].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,w=E.length;C<w;++C){let y=E[C],N=y.start,X=y.count;for(let Q=N,v=N+X;Q<v;Q+=3)p(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let T=new J,S=new J,$=new J,D=new J;function W(C){$.fromBufferAttribute(s,C),D.copy($);let w=o[C];T.copy(w),T.sub($.multiplyScalar($.dot(w))).normalize(),S.crossVectors(D,w);let N=S.dot(l[C])<0?-1:1;a.setXYZW(C,T.x,T.y,T.z,N)}for(let C=0,w=E.length;C<w;++C){let y=E[C],N=y.start,X=y.count;for(let Q=N,v=N+X;Q<v;Q+=3)W(t.getX(Q+0)),W(t.getX(Q+1)),W(t.getX(Q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,d=new J,h=new J;if(t)for(let f=0,u=t.count;f<u;f+=3){let x=t.getX(f+0),b=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,h=o.normalized,f=new c.constructor(l.length*d),u=0,x=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?u=l[b]*o.data.stride+o.offset:u=l[b]*d;for(let p=0;p<d;p++)f[x++]=c[u++]}return new Qe(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let f=c[d],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){let u=c[h];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],h=r[c];for(let f=0,u=h.length;f<u;f++)d.push(h[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eh=new Ue,Qi=new Ra,ta=new Hi,Ah=new J,ea=new J,na=new J,ia=new J,Vo=new J,sa=new J,Ch=new J,ra=new J,Je=class extends yn{constructor(t=new tn,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],h=r[l];d!==0&&(Vo.fromBufferAttribute(h,t),a?sa.addScaledVector(Vo,d):sa.addScaledVector(Vo.sub(e),d))}e.add(sa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(ta.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(ta,Ah)===null||Qi.origin.distanceToSquared(Ah)>(t.far-t.near)**2))&&(Eh.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Eh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let m=f[x],p=a[m.materialIndex],E=Math.max(m.start,u.start),T=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=E,$=T;S<$;S+=3){let D=o.getX(S),W=o.getX(S+1),C=o.getX(S+2);s=aa(this,p,t,n,c,d,h,D,W,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let m=x,p=b;m<p;m+=3){let E=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=aa(this,a,t,n,c,d,h,E,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let m=f[x],p=a[m.materialIndex],E=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=E,$=T;S<$;S+=3){let D=S,W=S+1,C=S+2;s=aa(this,p,t,n,c,d,h,D,W,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let m=x,p=b;m<p;m+=3){let E=m,T=m+1,S=m+2;s=aa(this,a,t,n,c,d,h,E,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ef(i,t,e,n,s,r,a,o){let l;if(t.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vi,o),l===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:i}}function aa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ea),i.getVertexPosition(l,na),i.getVertexPosition(c,ia);let d=ef(i,t,e,n,ea,na,ia,Ch);if(d){let h=new J;Fi.getBarycoord(Ch,ea,na,ia,h),s&&(d.uv=Fi.getInterpolatedAttribute(s,o,l,c,h,new Qt)),r&&(d.uv1=Fi.getInterpolatedAttribute(r,o,l,c,h,new Qt)),a&&(d.normal=Fi.getInterpolatedAttribute(a,o,l,c,h,new J),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new J,materialIndex:0};Fi.getNormal(ea,na,ia,f.normal),d.face=f,d.barycoord=h}return d}var cs=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],f=0,u=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(h,2));function x(b,m,p,E,T,S,$,D,W,C,w){let y=S/W,N=$/C,X=S/2,Q=$/2,v=D/2,K=W+1,H=C+1,ct=0,rt=0,Ut=new J;for(let Vt=0;Vt<H;Vt++){let se=Vt*N-Q;for(let te=0;te<K;te++){let he=te*y-X;Ut[b]=he*E,Ut[m]=se*T,Ut[p]=v,c.push(Ut.x,Ut.y,Ut.z),Ut[b]=0,Ut[m]=0,Ut[p]=D>0?1:-1,d.push(Ut.x,Ut.y,Ut.z),h.push(te/W),h.push(1-Vt/C),ct+=1}}for(let Vt=0;Vt<C;Vt++)for(let se=0;se<W;se++){let te=f+se+K*Vt,he=f+se+K*(Vt+1),gt=f+(se+1)+K*(Vt+1),Tt=f+(se+1)+K*Vt;l.push(te,he,Tt),l.push(he,gt,Tt),rt+=6}o.addGroup(u,rt,w),u+=rt,f+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function nf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Td(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var sf={clone:Qs,merge:In},rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Da=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new J,Rh=new Qt,Ih=new Qt,Pn=class extends Da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vl*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,Ih),e.subVectors(Ih,Rh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ns=1,Xl=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Us,Ns,t,e);s.layers=this.layers,this.add(s);let r=new Pn(Us,Ns,t,e);r.layers=this.layers,this.add(r);let a=new Pn(Us,Ns,t,e);a.layers=this.layers,this.add(a);let o=new Pn(Us,Ns,t,e);o.layers=this.layers,this.add(o);let l=new Pn(Us,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Pn(Us,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,f,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ua=class extends kn{constructor(t,e,n,s,r,a,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ql=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ri}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ki});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===os&&(e.minFilter=ri),new Xl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wo=new J,of=new J,lf=new Ee,fi=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wo.subVectors(n,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lf.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Hi,oa=new J,Ar=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],h=s[6],f=s[7],u=s[8],x=s[9],b=s[10],m=s[11],p=s[12],E=s[13],T=s[14],S=s[15];if(n[0].setComponents(l-r,f-c,m-u,S-p).normalize(),n[1].setComponents(l+r,f+c,m+u,S+p).normalize(),n[2].setComponents(l+a,f+d,m+x,S+E).normalize(),n[3].setComponents(l-a,f-d,m-x,S-E).normalize(),n[4].setComponents(l-o,f-h,m-b,S-T).normalize(),e===pi)n[5].setComponents(l+o,f+h,m+b,S+T).normalize();else if(e===Ta)n[5].setComponents(o,h,b,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ed(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cf(i){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((u,x)=>u.start-x.start);let f=0;for(let u=1;u<h.length;u++){let x=h[f],b=h[u];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++f,h[f]=b)}h.length=f+1;for(let u=0,x=h.length;u<x;u++){let b=h[u];i.bufferSubData(c,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Gi=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=t/o,f=e/l,u=[],x=[],b=[],m=[];for(let p=0;p<d;p++){let E=p*f-a;for(let T=0;T<c;T++){let S=T*h-r;x.push(S,-E,0),b.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let T=E+c*p,S=E+c*(p+1),$=E+1+c*(p+1),D=E+1+c*p;u.push(T,S,D),u.push(S,$,D)}this.setIndex(u),this.setAttribute("position",new Ne(x,3)),this.setAttribute("normal",new Ne(b,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gf=`#ifdef USE_AOMAP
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
#endif`,xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vf=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Df=`#define PI 3.141592653589793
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
} // validated`,Uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nf=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,lp=`struct PhysicalMaterial {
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
}`,cp=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,vm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,Am=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Pm=`#define PHONG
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Nm=`#define TOON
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
}`,zm=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:hf,alphahash_pars_fragment:df,alphamap_fragment:uf,alphamap_pars_fragment:ff,alphatest_fragment:pf,alphatest_pars_fragment:mf,aomap_fragment:gf,aomap_pars_fragment:xf,batching_pars_vertex:vf,batching_vertex:yf,begin_vertex:_f,beginnormal_vertex:bf,bsdfs:Mf,iridescence_fragment:wf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:Af,clipping_planes_vertex:Cf,color_fragment:Rf,color_pars_fragment:If,color_pars_vertex:Pf,color_vertex:Lf,common:Df,cube_uv_reflection_fragment:Uf,defaultnormal_vertex:Nf,displacementmap_pars_vertex:zf,displacementmap_vertex:Ff,emissivemap_fragment:kf,emissivemap_pars_fragment:Of,colorspace_fragment:Bf,colorspace_pars_fragment:Vf,envmap_fragment:Wf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Gf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:np,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Jf,fog_pars_fragment:$f,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:jf,lights_lambert_fragment:Qf,lights_lambert_pars_fragment:tp,lights_pars_begin:ep,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:dp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:xp,map_particle_fragment:vp,map_particle_pars_fragment:yp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:bp,morphinstance_vertex:Mp,morphcolor_vertex:wp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ep,normal_fragment_begin:Ap,normal_fragment_maps:Cp,normal_pars_fragment:Rp,normal_pars_vertex:Ip,normal_vertex:Pp,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Np,iridescence_pars_fragment:zp,opaque_fragment:Fp,packing:kp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:Vp,dithering_pars_fragment:Wp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:qp,shadowmap_vertex:Yp,shadowmask_pars_fragment:Zp,skinbase_vertex:Jp,skinning_pars_vertex:$p,skinning_vertex:Kp,skinnormal_vertex:jp,specularmap_fragment:Qp,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:lm,background_vert:cm,background_frag:hm,backgroundCube_vert:dm,backgroundCube_frag:um,cube_vert:fm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:xm,distanceRGBA_frag:vm,equirect_vert:ym,equirect_frag:_m,linedashed_vert:bm,linedashed_frag:Mm,meshbasic_vert:wm,meshbasic_frag:Sm,meshlambert_vert:Tm,meshlambert_frag:Em,meshmatcap_vert:Am,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Im,meshphong_vert:Pm,meshphong_frag:Lm,meshphysical_vert:Dm,meshphysical_frag:Um,meshtoon_vert:Nm,meshtoon_frag:zm,points_vert:Fm,points_frag:km,shadow_vert:Om,shadow_frag:Bm,sprite_vert:Vm,sprite_frag:Wm},Jt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},ii={basic:{uniforms:In([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:In([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new fe(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:In([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:In([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:In([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new fe(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:In([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:In([Jt.points,Jt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:In([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:In([Jt.common,Jt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:In([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:In([Jt.sprite,Jt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:In([Jt.common,Jt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:In([Jt.lights,Jt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};ii.physical={uniforms:In([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var la={r:0,b:0,g:0},es=new Ln,Hm=new Ue;function Gm(i,t,e,n,s,r,a){let o=new fe(0),l=r===!0?0:1,c,d,h=null,f=0,u=null;function x(E){let T=E.isScene===!0?E.background:null;return T&&T.isTexture&&(T=(E.backgroundBlurriness>0?e:t).get(T)),T}function b(E){let T=!1,S=x(E);S===null?p(o,l):S&&S.isColor&&(p(S,1),T=!0);let $=i.xr.getEnvironmentBlendMode();$==="additive"?n.buffers.color.setClear(0,0,0,1,a):$==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,T){let S=x(T);S&&(S.isCubeTexture||S.mapping===eo)?(d===void 0&&(d=new Je(new cs(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Qs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function($,D,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),es.copy(T.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(es)),d.material.toneMapped=Fe.getTransfer(S.colorSpace)!==We,(h!==S||f!==S.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Je(new Gi(2,2),new qn({name:"BackgroundMaterial",uniforms:Qs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Fe.getTransfer(S.colorSpace)!==We,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,T){E.getRGB(la,Td(i)),n.buffers.color.setClear(la.r,la.g,la.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:b,addToRenderList:m}}function Xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,N,X,Q,v){let K=!1,H=h(Q,X,N);r!==H&&(r=H,c(r.object)),K=u(y,Q,X,v),K&&x(y,Q,X,v),v!==null&&t.update(v,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(y,N,X,Q),v!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(v).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function h(y,N,X){let Q=X.wireframe===!0,v=n[y.id];v===void 0&&(v={},n[y.id]=v);let K=v[N.id];K===void 0&&(K={},v[N.id]=K);let H=K[Q];return H===void 0&&(H=f(l()),K[Q]=H),H}function f(y){let N=[],X=[],Q=[];for(let v=0;v<e;v++)N[v]=0,X[v]=0,Q[v]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:X,attributeDivisors:Q,object:y,attributes:{},index:null}}function u(y,N,X,Q){let v=r.attributes,K=N.attributes,H=0,ct=X.getAttributes();for(let rt in ct)if(ct[rt].location>=0){let Vt=v[rt],se=K[rt];if(se===void 0&&(rt==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),rt==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),Vt===void 0||Vt.attribute!==se||se&&Vt.data!==se.data)return!0;H++}return r.attributesNum!==H||r.index!==Q}function x(y,N,X,Q){let v={},K=N.attributes,H=0,ct=X.getAttributes();for(let rt in ct)if(ct[rt].location>=0){let Vt=K[rt];Vt===void 0&&(rt==="instanceMatrix"&&y.instanceMatrix&&(Vt=y.instanceMatrix),rt==="instanceColor"&&y.instanceColor&&(Vt=y.instanceColor));let se={};se.attribute=Vt,Vt&&Vt.data&&(se.data=Vt.data),v[rt]=se,H++}r.attributes=v,r.attributesNum=H,r.index=Q}function b(){let y=r.newAttributes;for(let N=0,X=y.length;N<X;N++)y[N]=0}function m(y){p(y,0)}function p(y,N){let X=r.newAttributes,Q=r.enabledAttributes,v=r.attributeDivisors;X[y]=1,Q[y]===0&&(i.enableVertexAttribArray(y),Q[y]=1),v[y]!==N&&(i.vertexAttribDivisor(y,N),v[y]=N)}function E(){let y=r.newAttributes,N=r.enabledAttributes;for(let X=0,Q=N.length;X<Q;X++)N[X]!==y[X]&&(i.disableVertexAttribArray(X),N[X]=0)}function T(y,N,X,Q,v,K,H){H===!0?i.vertexAttribIPointer(y,N,X,v,K):i.vertexAttribPointer(y,N,X,Q,v,K)}function S(y,N,X,Q){b();let v=Q.attributes,K=X.getAttributes(),H=N.defaultAttributeValues;for(let ct in K){let rt=K[ct];if(rt.location>=0){let Ut=v[ct];if(Ut===void 0&&(ct==="instanceMatrix"&&y.instanceMatrix&&(Ut=y.instanceMatrix),ct==="instanceColor"&&y.instanceColor&&(Ut=y.instanceColor)),Ut!==void 0){let Vt=Ut.normalized,se=Ut.itemSize,te=t.get(Ut);if(te===void 0)continue;let he=te.buffer,gt=te.type,Tt=te.bytesPerElement,it=gt===i.INT||gt===i.UNSIGNED_INT||Ut.gpuType===Rc;if(Ut.isInterleavedBufferAttribute){let dt=Ut.data,It=dt.stride,k=Ut.offset;if(dt.isInstancedInterleavedBuffer){for(let z=0;z<rt.locationSize;z++)p(rt.location+z,dt.meshPerAttribute);y.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let z=0;z<rt.locationSize;z++)m(rt.location+z);i.bindBuffer(i.ARRAY_BUFFER,he);for(let z=0;z<rt.locationSize;z++)T(rt.location+z,se/rt.locationSize,gt,Vt,It*Tt,(k+se/rt.locationSize*z)*Tt,it)}else{if(Ut.isInstancedBufferAttribute){for(let dt=0;dt<rt.locationSize;dt++)p(rt.location+dt,Ut.meshPerAttribute);y.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let dt=0;dt<rt.locationSize;dt++)m(rt.location+dt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let dt=0;dt<rt.locationSize;dt++)T(rt.location+dt,se/rt.locationSize,gt,Vt,se*Tt,se/rt.locationSize*dt*Tt,it)}}else if(H!==void 0){let Vt=H[ct];if(Vt!==void 0)switch(Vt.length){case 2:i.vertexAttrib2fv(rt.location,Vt);break;case 3:i.vertexAttrib3fv(rt.location,Vt);break;case 4:i.vertexAttrib4fv(rt.location,Vt);break;default:i.vertexAttrib1fv(rt.location,Vt)}}}}E()}function $(){C();for(let y in n){let N=n[y];for(let X in N){let Q=N[X];for(let v in Q)d(Q[v].object),delete Q[v];delete N[X]}delete n[y]}}function D(y){if(n[y.id]===void 0)return;let N=n[y.id];for(let X in N){let Q=N[X];for(let v in Q)d(Q[v].object),delete Q[v];delete N[X]}delete n[y.id]}function W(y){for(let N in n){let X=n[N];if(X[y.id]===void 0)continue;let Q=X[y.id];for(let v in Q)d(Q[v].object),delete Q[v];delete X[y.id]}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:$,releaseStatesOfGeometry:D,releaseStatesOfProgram:W,initAttributes:b,enableAttribute:m,disableUnusedAttributes:E}}function qm(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function a(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let u=0;for(let x=0;x<h;x++)u+=d[x];e.update(u,n,1)}function l(c,d,h,f){if(h===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<c.length;x++)a(c[x],d[x],f[x]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,h);let x=0;for(let b=0;b<h;b++)x+=d[b]*f[b];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let W=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(W.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(W){return!(W!==Qn&&n.convert(W)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(W){let C=W===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(W!==gi&&n.convert(W)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&W!==ai&&!C)}function l(W){if(W==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";W="mediump"}return W==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),$=x>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:$,maxSamples:D}}function Zm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let u=h.length!==0||f||n!==0||s;return s=f,n=h.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,u){let x=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?d(null):c();else{let E=r?0:n,T=E*4,S=p.clippingState||null;l.value=S,S=d(x,f,T,u);for(let $=0;$!==T;++$)S[$]=e[$];p.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,f,u,x){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=l.value,x!==!0||m===null){let p=u+b*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,S=u;T!==b;++T,S+=4)a.copy(h[T]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}function Jm(i){let t=new WeakMap;function e(a,o){return o===cl?a.mapping=Js:o===hl&&(a.mapping=$s),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===cl||o===hl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ql(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Na=class extends Da{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,Ph=[.125,.215,.35,.446,.526,.582],rs=20,Ho=new Na,Lh=new fe,Go=null,Xo=0,qo=0,Yo=!1,is=(1+Math.sqrt(5))/2,zs=1/is,Dh=[new J(-is,zs,0),new J(is,zs,0),new J(-zs,0,is),new J(zs,0,is),new J(0,is,-zs),new J(0,is,zs),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],za=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Go=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Go,Xo,qo),this._renderer.xr.enabled=Yo,t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Go=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:Ur,format:Qn,colorSpace:sr,depthBuffer:!1},s=Uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(r)),this._blurMaterial=Km(r,t,e)}return s}_compileMaterial(t){let e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,Ho)}_sceneToCubeUV(t,e,n,s){let o=new Pn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Lh),d.toneMapping=Oi,d.autoClear=!1;let u=new Dn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),x=new Je(new cs,u),b=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,b=!0):(u.color.copy(Lh),b=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):E===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let T=this._cubeSize;ca(s,E*T,p>2?T:0,T,T),d.setRenderTarget(s),b&&d.render(x,o),d.render(t,o)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=f,d.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Js||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ca(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ho)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dh[(s-r-1)%Dh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new Je(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*rs-1),b=r/x,m=isFinite(r)?1+Math.floor(d*b):rs;m>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let p=[],E=0;for(let W=0;W<rs;++W){let C=W/b,w=Math.exp(-C*C/2);p.push(w),W===0?E+=w:W<m&&(E+=2*w)}for(let W=0;W<p.length;W++)p[W]=p[W]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:T}=this;f.dTheta.value=x,f.mipInt.value=T-n;let S=this._sizeLods[s],$=3*S*(s>T-Ws?s-T+Ws:0),D=4*(this._cubeSize-S);ca(e,$,D,3*S,2*S),l.setRenderTarget(e),l.render(h,Ho)}};function $m(i){let t=[],e=[],n=[],s=i,r=i-Ws+1+Ph.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ws?l=Ph[a-i+Ws-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],u=6,x=6,b=3,m=2,p=1,E=new Float32Array(b*x*u),T=new Float32Array(m*x*u),S=new Float32Array(p*x*u);for(let D=0;D<u;D++){let W=D%3*2/3-1,C=D>2?0:-1,w=[W,C,0,W+2/3,C,0,W+2/3,C+1,0,W,C,0,W+2/3,C+1,0,W,C+1,0];E.set(w,b*x*D),T.set(f,m*x*D);let y=[D,D,D,D,D,D];S.set(y,p*x*D)}let $=new tn;$.setAttribute("position",new Qe(E,b)),$.setAttribute("uv",new Qe(T,m)),$.setAttribute("faceIndex",new Qe(S,p)),t.push($),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uh(i,t,e){let n=new xi(i,t,e);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ca(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Km(i,t,e){let n=new Float32Array(rs),s=new J(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Nh(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function zh(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function jm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===cl||l===hl,d=l===Js||l===$s;if(c||d){let h=t.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new za(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let u=o.image;return c&&u&&u.height>0||d&&u&&s(u)?(e===null&&(e=new za(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Qm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function t0(i,t,e,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let b=f.morphAttributes[x];for(let m=0,p=b.length;m<p;m++)t.remove(b[m])}f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let u=h.morphAttributes;for(let x in u){let b=u[x];for(let m=0,p=b.length;m<p;m++)t.update(b[m],i.ARRAY_BUFFER)}}function c(h){let f=[],u=h.index,x=h.attributes.position,b=0;if(u!==null){let E=u.array;b=u.version;for(let T=0,S=E.length;T<S;T+=3){let $=E[T+0],D=E[T+1],W=E[T+2];f.push($,D,D,W,W,$)}}else if(x!==void 0){let E=x.array;b=x.version;for(let T=0,S=E.length/3-1;T<S;T+=3){let $=T+0,D=T+1,W=T+2;f.push($,D,D,W,W,$)}}else return;let m=new(wd(f)?La:Pa)(f,1);m.version=b;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function d(h){let f=r.get(h);if(f){let u=h.index;u!==null&&f.version<u.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function e0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,f*a,x),e.update(u,n,x))}function d(f,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=u[p];e.update(m,n,1)}function h(f,u,x,b){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,u[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,b,0,x);let p=0;for(let E=0;E<x;E++)p+=u[E]*b[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function n0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i0(i,t,e){let n=new WeakMap,s=new en;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){W.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],T=0;u===!0&&(T=1),x===!0&&(T=2),b===!0&&(T=3);let S=o.attributes.position.count*T,$=1;S>t.maxTextureSize&&($=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let D=new Float32Array(S*$*4*h),W=new Ca(D,S,$,h);W.type=ai,W.needsUpdate=!0;let C=T*4;for(let y=0;y<h;y++){let N=m[y],X=p[y],Q=E[y],v=S*$*4*y;for(let K=0;K<N.count;K++){let H=K*C;u===!0&&(s.fromBufferAttribute(N,K),D[v+H+0]=s.x,D[v+H+1]=s.y,D[v+H+2]=s.z,D[v+H+3]=0),x===!0&&(s.fromBufferAttribute(X,K),D[v+H+4]=s.x,D[v+H+5]=s.y,D[v+H+6]=s.z,D[v+H+7]=0),b===!0&&(s.fromBufferAttribute(Q,K),D[v+H+8]=s.x,D[v+H+9]=s.y,D[v+H+10]=s.z,D[v+H+11]=Q.itemSize===4?s.w:1)}}f={count:h,texture:W,size:new Qt(S,$)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let b=0;b<c.length;b++)u+=c[b];let x=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fa=class extends kn{constructor(t,e,n,s,r,a,o,l,c,d=Gs){if(d!==Gs&&d!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Gs&&(n=ls),n===void 0&&d===js&&(n=Ks),super(null,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Gn,this.minFilter=l!==void 0?l:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ad=new kn,Fh=new Fa(1,1),Cd=new Ca,Rd=new Gl,Id=new Ua,kh=[],Oh=[],Bh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function c0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),hn(e,n)}}function h0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),hn(e,n)}}function d0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),hn(e,n)}}function u0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function g0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function _0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fh.compareFunction=Md,r=Fh):r=Ad,e.setTexture2D(t||r,s)}function b0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rd,s)}function M0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Id,s)}function w0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cd,s)}function S0(i){switch(i){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return d0;case 5124:case 35670:return u0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return v0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return w0}}function T0(i,t){i.uniform1fv(this.addr,t)}function E0(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function A0(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function C0(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function R0(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I0(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P0(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L0(i,t){i.uniform1iv(this.addr,t)}function D0(i,t){i.uniform2iv(this.addr,t)}function U0(i,t){i.uniform3iv(this.addr,t)}function N0(i,t){i.uniform4iv(this.addr,t)}function z0(i,t){i.uniform1uiv(this.addr,t)}function F0(i,t){i.uniform2uiv(this.addr,t)}function k0(i,t){i.uniform3uiv(this.addr,t)}function O0(i,t){i.uniform4uiv(this.addr,t)}function B0(i,t,e){let n=this.cache,s=t.length,r=io(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ad,r[a])}function V0(i,t,e){let n=this.cache,s=t.length,r=io(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rd,r[a])}function W0(i,t,e){let n=this.cache,s=t.length,r=io(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Id,r[a])}function H0(i,t,e){let n=this.cache,s=t.length,r=io(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cd,r[a])}function G0(i){switch(i){case 5126:return T0;case 35664:return E0;case 35665:return A0;case 35666:return C0;case 35674:return R0;case 35675:return I0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return U0;case 35669:case 35673:return N0;case 5125:return z0;case 36294:return F0;case 36295:return k0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return H0}}var Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S0(e.type)}},Zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G0(e.type)}},Jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Zo=/(\w+)(\])?(\[|\.)?/g;function Hh(i,t){i.seq.push(t),i.map[t.id]=t}function X0(i,t,e){let n=i.name,s=n.length;for(Zo.lastIndex=0;;){let r=Zo.exec(n),a=Zo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hh(e,c===void 0?new Yl(o,i,t):new Zl(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Jl(o),Hh(e,h)),e=h}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);X0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Gh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q0=37297,Y0=0;function Z0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xh=new Ee;function J0(i){Fe._getMatrix(Xh,Fe.workingColorSpace,i);let t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case no:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Z0(i.getShaderSource(t),a)}else return s}function $0(i,t){let e=J0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K0(i,t){let e;switch(t){case bu:e="Linear";break;case Mu:e="Reinhard";break;case wu:e="Cineon";break;case Su:e="ACESFilmic";break;case Eu:e="AgX";break;case Au:e="Neutral";break;case Tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ha=new J;function j0(){Fe.getLuminanceCoefficients(ha);let i=ha.x.toFixed(4),t=ha.y.toFixed(4),e=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function tg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Mr(i){return i!==""}function Yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(ng,sg)}var ig=new Map;function sg(i,t){let e=Re[t];if(e===void 0){let n=ig.get(t);if(n!==void 0)e=Re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $l(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(i){return i.replace(rg,ag)}function ag(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function og(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===to?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function lg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case $s:t="ENVMAP_TYPE_CUBE";break;case eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $s:t="ENVMAP_MODE_REFRACTION";break}return t}function hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case yu:t="ENVMAP_BLENDING_MIX";break;case _u:t="ENVMAP_BLENDING_ADD";break}return t}function dg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ug(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=og(e),c=lg(e),d=cg(e),h=hg(e),f=dg(e),u=Q0(e),x=tg(r),b=s.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Mr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Mr).join(`
`),p.length>0&&(p+=`
`)):(m=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),p=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Re.tonemapping_pars_fragment:"",e.toneMapping!==Oi?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,$0("linearToOutputTexel",e.outputColorSpace),j0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),a=$l(a),a=Yh(a,e),a=Zh(a,e),o=$l(o),o=Yh(o,e),o=Zh(o,e),a=Jh(a),o=Jh(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=E+m+a,S=E+p+o,$=Gh(s,s.VERTEX_SHADER,T),D=Gh(s,s.FRAGMENT_SHADER,S);s.attachShader(b,$),s.attachShader(b,D),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function W(N){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(b).trim(),Q=s.getShaderInfoLog($).trim(),v=s.getShaderInfoLog(D).trim(),K=!0,H=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,$,D);else{let ct=qh(s,$,"vertex"),rt=qh(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+X+`
`+ct+`
`+rt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(Q===""||v==="")&&(H=!1);H&&(N.diagnostics={runnable:K,programLog:X,vertexShader:{log:Q,prefix:m},fragmentShader:{log:v,prefix:p}})}s.deleteShader($),s.deleteShader(D),C=new qs(s,b),w=eg(s,b)}let C;this.getUniforms=function(){return C===void 0&&W(this),C};let w;this.getAttributes=function(){return w===void 0&&W(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,q0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y0++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=$,this.fragmentShader=D,this}var fg=0,Kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jl(t),e.set(t,n)),n}},jl=class{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}};function pg(i,t,e,n,s,r,a){let o=new Ia,l=new Kl,c=new Set,d=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,N,X,Q){let v=X.fog,K=Q.geometry,H=w.isMeshStandardMaterial?X.environment:null,ct=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),rt=ct&&ct.mapping===eo?ct.image.height:null,Ut=x[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let Vt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,se=Vt!==void 0?Vt.length:0,te=0;K.morphAttributes.position!==void 0&&(te=1),K.morphAttributes.normal!==void 0&&(te=2),K.morphAttributes.color!==void 0&&(te=3);let he,gt,Tt,it;if(Ut){let ye=ii[Ut];he=ye.vertexShader,gt=ye.fragmentShader}else he=w.vertexShader,gt=w.fragmentShader,l.update(w),Tt=l.getVertexShaderID(w),it=l.getFragmentShaderID(w);let dt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),k=Q.isInstancedMesh===!0,z=Q.isBatchedMesh===!0,lt=!!w.map,ft=!!w.matcap,yt=!!ct,P=!!w.aoMap,kt=!!w.lightMap,Et=!!w.bumpMap,xt=!!w.normalMap,bt=!!w.displacementMap,ie=!!w.emissiveMap,Lt=!!w.metalnessMap,I=!!w.roughnessMap,M=w.anisotropy>0,V=w.clearcoat>0,ht=w.dispersion>0,At=w.iridescence>0,ut=w.sheen>0,re=w.transmission>0,zt=M&&!!w.anisotropyMap,Yt=V&&!!w.clearcoatMap,Ae=V&&!!w.clearcoatNormalMap,Dt=V&&!!w.clearcoatRoughnessMap,Kt=At&&!!w.iridescenceMap,oe=At&&!!w.iridescenceThicknessMap,le=ut&&!!w.sheenColorMap,jt=ut&&!!w.sheenRoughnessMap,ve=!!w.specularMap,ge=!!w.specularColorMap,we=!!w.specularIntensityMap,U=re&&!!w.transmissionMap,Wt=re&&!!w.thicknessMap,ot=!!w.gradientMap,at=!!w.alphaMap,Bt=w.alphaTest>0,Zt=!!w.alphaHash,de=!!w.extensions,Oe=Oi;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let qe={shaderID:Ut,shaderType:w.type,shaderName:w.name,vertexShader:he,fragmentShader:gt,defines:w.defines,customVertexShaderID:Tt,customFragmentShaderID:it,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:z,batchingColor:z&&Q._colorsTexture!==null,instancing:k,instancingColor:k&&Q.instanceColor!==null,instancingMorph:k&&Q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:sr,alphaToCoverage:!!w.alphaToCoverage,map:lt,matcap:ft,envMap:yt,envMapMode:yt&&ct.mapping,envMapCubeUVHeight:rt,aoMap:P,lightMap:kt,bumpMap:Et,normalMap:xt,displacementMap:f&&bt,emissiveMap:ie,normalMapObjectSpace:xt&&w.normalMapType===Pu,normalMapTangentSpace:xt&&w.normalMapType===bd,metalnessMap:Lt,roughnessMap:I,anisotropy:M,anisotropyMap:zt,clearcoat:V,clearcoatMap:Yt,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Dt,dispersion:ht,iridescence:At,iridescenceMap:Kt,iridescenceThicknessMap:oe,sheen:ut,sheenColorMap:le,sheenRoughnessMap:jt,specularMap:ve,specularColorMap:ge,specularIntensityMap:we,transmission:re,transmissionMap:U,thicknessMap:Wt,gradientMap:ot,opaque:w.transparent===!1&&w.blending===Hs&&w.alphaToCoverage===!1,alphaMap:at,alphaTest:Bt,alphaHash:Zt,combine:w.combine,mapUv:lt&&b(w.map.channel),aoMapUv:P&&b(w.aoMap.channel),lightMapUv:kt&&b(w.lightMap.channel),bumpMapUv:Et&&b(w.bumpMap.channel),normalMapUv:xt&&b(w.normalMap.channel),displacementMapUv:bt&&b(w.displacementMap.channel),emissiveMapUv:ie&&b(w.emissiveMap.channel),metalnessMapUv:Lt&&b(w.metalnessMap.channel),roughnessMapUv:I&&b(w.roughnessMap.channel),anisotropyMapUv:zt&&b(w.anisotropyMap.channel),clearcoatMapUv:Yt&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:le&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:jt&&b(w.sheenRoughnessMap.channel),specularMapUv:ve&&b(w.specularMap.channel),specularColorMapUv:ge&&b(w.specularColorMap.channel),specularIntensityMapUv:we&&b(w.specularIntensityMap.channel),transmissionMapUv:U&&b(w.transmissionMap.channel),thicknessMapUv:Wt&&b(w.thicknessMap.channel),alphaMapUv:at&&b(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(xt||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!K.attributes.uv&&(lt||at),fog:!!v,useFog:w.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:It,skinning:Q.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:te,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:lt&&w.map.isVideoTexture===!0&&Fe.getTransfer(w.map.colorSpace)===We,decodeVideoTextureEmissive:ie&&w.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(w.emissiveMap.colorSpace)===We,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===fn,flipSided:w.side===Sn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:de&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&w.extensions.multiDraw===!0||z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let N in w.defines)y.push(N),y.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(E(y,w),T(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function E(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function T(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function S(w){let y=x[w.type],N;if(y){let X=ii[y];N=sf.clone(X.uniforms)}else N=w.uniforms;return N}function $(w,y){let N;for(let X=0,Q=d.length;X<Q;X++){let v=d[X];if(v.cacheKey===y){N=v,++N.usedTimes;break}}return N===void 0&&(N=new ug(i,y,w,r),d.push(N)),N}function D(w){if(--w.usedTimes===0){let y=d.indexOf(w);d[y]=d[d.length-1],d.pop(),w.destroy()}}function W(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:$,releaseProgram:D,releaseShaderCache:W,programs:d,dispose:C}}function mg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,f,u,x,b,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:u,groupOrder:x,renderOrder:h.renderOrder,z:b,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=u,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=b,p.group=m),t++,p}function o(h,f,u,x,b,m){let p=a(h,f,u,x,b,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(h,f,u,x,b,m){let p=a(h,f,u,x,b,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||gg),n.length>1&&n.sort(f||Kh),s.length>1&&s.sort(f||Kh)}function d(){for(let h=t,f=i.length;h<f;h++){let u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function xg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jh,i.set(n,[a])):s>=r.length?(a=new jh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new fe};break;case"SpotLight":e={position:new J,direction:new J,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _g=0;function bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mg(i){let t=new vg,e=yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new J);let s=new J,r=new Ue,a=new Ue;function o(c){let d=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,x=0,b=0,m=0,p=0,E=0,T=0,S=0,$=0,D=0,W=0;c.sort(bg);for(let w=0,y=c.length;w<y;w++){let N=c[w],X=N.color,Q=N.intensity,v=N.distance,K=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=X.r*Q,h+=X.g*Q,f+=X.b*Q;else if(N.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(N.sh.coefficients[H],Q);W++}else if(N.isDirectionalLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ct=N.shadow,rt=e.get(N);rt.shadowIntensity=ct.intensity,rt.shadowBias=ct.bias,rt.shadowNormalBias=ct.normalBias,rt.shadowRadius=ct.radius,rt.shadowMapSize=ct.mapSize,n.directionalShadow[u]=rt,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=N.shadow.matrix,E++}n.directional[u]=H,u++}else if(N.isSpotLight){let H=t.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(X).multiplyScalar(Q),H.distance=v,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[b]=H;let ct=N.shadow;if(N.map&&(n.spotLightMap[$]=N.map,$++,ct.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[b]=ct.matrix,N.castShadow){let rt=e.get(N);rt.shadowIntensity=ct.intensity,rt.shadowBias=ct.bias,rt.shadowNormalBias=ct.normalBias,rt.shadowRadius=ct.radius,rt.shadowMapSize=ct.mapSize,n.spotShadow[b]=rt,n.spotShadowMap[b]=K,S++}b++}else if(N.isRectAreaLight){let H=t.get(N);H.color.copy(X).multiplyScalar(Q),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=H,m++}else if(N.isPointLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let ct=N.shadow,rt=e.get(N);rt.shadowIntensity=ct.intensity,rt.shadowBias=ct.bias,rt.shadowNormalBias=ct.normalBias,rt.shadowRadius=ct.radius,rt.shadowMapSize=ct.mapSize,rt.shadowCameraNear=ct.camera.near,rt.shadowCameraFar=ct.camera.far,n.pointShadow[x]=rt,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=N.shadow.matrix,T++}n.point[x]=H,x++}else if(N.isHemisphereLight){let H=t.get(N);H.skyColor.copy(N.color).multiplyScalar(Q),H.groundColor.copy(N.groundColor).multiplyScalar(Q),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==u||C.pointLength!==x||C.spotLength!==b||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==E||C.numPointShadows!==T||C.numSpotShadows!==S||C.numSpotMaps!==$||C.numLightProbes!==W)&&(n.directional.length=u,n.spot.length=b,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=S+$-D,n.spotLightMap.length=$,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=W,C.directionalLength=u,C.pointLength=x,C.spotLength=b,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=E,C.numPointShadows=T,C.numSpotShadows=S,C.numSpotMaps=$,C.numLightProbes=W,n.version=_g++)}function l(c,d){let h=0,f=0,u=0,x=0,b=0,m=d.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let T=c[p];if(T.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(T.isSpotLight){let S=n.spot[u];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(T.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let S=n.hemi[b];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:n}}function Qh(i){let t=new Mg(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function a(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function wg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qh(i),t.set(s,[o])):r>=a.length?(o=new Qh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ql=class extends yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function Eg(i,t,e){let n=new Ar,s=new Qt,r=new Qt,a=new en,o=new Ql({depthPacking:Iu}),l=new tc,c={},d=e.maxTextureSize,h={[Vi]:Sn,[Sn]:Vi,[fn]:fn},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Sg,fragmentShader:Tg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let x=new tn;x.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Je(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let p=this.type;this.render=function(D,W,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ki),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let Q=p!==ui&&this.type===ui,v=p===ui&&this.type!==ui;for(let K=0,H=D.length;K<H;K++){let ct=D[K],rt=ct.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let Ut=rt.getFrameExtents();if(s.multiply(Ut),r.copy(rt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Ut.x),s.x=r.x*Ut.x,rt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Ut.y),s.y=r.y*Ut.y,rt.mapSize.y=r.y)),rt.map===null||Q===!0||v===!0){let se=this.type!==ui?{minFilter:Gn,magFilter:Gn}:{};rt.map!==null&&rt.map.dispose(),rt.map=new xi(s.x,s.y,se),rt.map.texture.name=ct.name+".shadowMap",rt.camera.updateProjectionMatrix()}i.setRenderTarget(rt.map),i.clear();let Vt=rt.getViewportCount();for(let se=0;se<Vt;se++){let te=rt.getViewport(se);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),X.viewport(a),rt.updateMatrices(ct,se),n=rt.getFrustum(),S(W,C,rt.camera,ct,this.type)}rt.isPointLightShadow!==!0&&this.type===ui&&E(rt,C),rt.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,N)};function E(D,W){let C=t.update(b);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,u.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new xi(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(W,null,C,f,b,null),u.uniforms.shadow_pass.value=D.mapPass.texture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(W,null,C,u,b,null)}function T(D,W,C,w){let y=null,N=C.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(N!==void 0)y=N;else if(y=C.isPointLight===!0?l:o,i.localClippingEnabled&&W.clipShadows===!0&&Array.isArray(W.clippingPlanes)&&W.clippingPlanes.length!==0||W.displacementMap&&W.displacementScale!==0||W.alphaMap&&W.alphaTest>0||W.map&&W.alphaTest>0){let X=y.uuid,Q=W.uuid,v=c[X];v===void 0&&(v={},c[X]=v);let K=v[Q];K===void 0&&(K=y.clone(),v[Q]=K,W.addEventListener("dispose",$)),y=K}if(y.visible=W.visible,y.wireframe=W.wireframe,w===ui?y.side=W.shadowSide!==null?W.shadowSide:W.side:y.side=W.shadowSide!==null?W.shadowSide:h[W.side],y.alphaMap=W.alphaMap,y.alphaTest=W.alphaTest,y.map=W.map,y.clipShadows=W.clipShadows,y.clippingPlanes=W.clippingPlanes,y.clipIntersection=W.clipIntersection,y.displacementMap=W.displacementMap,y.displacementScale=W.displacementScale,y.displacementBias=W.displacementBias,y.wireframeLinewidth=W.wireframeLinewidth,y.linewidth=W.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let X=i.properties.get(y);X.light=C}return y}function S(D,W,C,w,y){if(D.visible===!1)return;if(D.layers.test(W.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&y===ui)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,D.matrixWorld);let Q=t.update(D),v=D.material;if(Array.isArray(v)){let K=Q.groups;for(let H=0,ct=K.length;H<ct;H++){let rt=K[H],Ut=v[rt.materialIndex];if(Ut&&Ut.visible){let Vt=T(D,Ut,w,y);D.onBeforeShadow(i,D,W,C,Q,Vt,rt),i.renderBufferDirect(C,null,Q,Vt,D,rt),D.onAfterShadow(i,D,W,C,Q,Vt,rt)}}}else if(v.visible){let K=T(D,v,w,y);D.onBeforeShadow(i,D,W,C,Q,K,null),i.renderBufferDirect(C,null,Q,K,D,null),D.onAfterShadow(i,D,W,C,Q,K,null)}}let X=D.children;for(let Q=0,v=X.length;Q<v;Q++)S(X[Q],W,C,w,y)}function $(D){D.target.removeEventListener("dispose",$);for(let C in c){let w=c[C],y=D.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var Ag={[nl]:il,[sl]:ol,[rl]:ll,[Zs]:al,[il]:nl,[ol]:sl,[ll]:rl,[al]:Zs};function Cg(i,t){function e(){let U=!1,Wt=new en,ot=null,at=new en(0,0,0,0);return{setMask:function(Bt){ot!==Bt&&!U&&(i.colorMask(Bt,Bt,Bt,Bt),ot=Bt)},setLocked:function(Bt){U=Bt},setClear:function(Bt,Zt,de,Oe,qe){qe===!0&&(Bt*=Oe,Zt*=Oe,de*=Oe),Wt.set(Bt,Zt,de,Oe),at.equals(Wt)===!1&&(i.clearColor(Bt,Zt,de,Oe),at.copy(Wt))},reset:function(){U=!1,ot=null,at.set(-1,0,0,0)}}}function n(){let U=!1,Wt=!1,ot=null,at=null,Bt=null;return{setReversed:function(Zt){if(Wt!==Zt){let de=t.get("EXT_clip_control");Wt?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT);let Oe=Bt;Bt=null,this.setClear(Oe)}Wt=Zt},getReversed:function(){return Wt},setTest:function(Zt){Zt?dt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(Zt){ot!==Zt&&!U&&(i.depthMask(Zt),ot=Zt)},setFunc:function(Zt){if(Wt&&(Zt=Ag[Zt]),at!==Zt){switch(Zt){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ol:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=Zt}},setLocked:function(Zt){U=Zt},setClear:function(Zt){Bt!==Zt&&(Wt&&(Zt=1-Zt),i.clearDepth(Zt),Bt=Zt)},reset:function(){U=!1,ot=null,at=null,Bt=null,Wt=!1}}}function s(){let U=!1,Wt=null,ot=null,at=null,Bt=null,Zt=null,de=null,Oe=null,qe=null;return{setTest:function(ye){U||(ye?dt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(ye){Wt!==ye&&!U&&(i.stencilMask(ye),Wt=ye)},setFunc:function(ye,an,_n){(ot!==ye||at!==an||Bt!==_n)&&(i.stencilFunc(ye,an,_n),ot=ye,at=an,Bt=_n)},setOp:function(ye,an,_n){(Zt!==ye||de!==an||Oe!==_n)&&(i.stencilOp(ye,an,_n),Zt=ye,de=an,Oe=_n)},setLocked:function(ye){U=ye},setClear:function(ye){qe!==ye&&(i.clearStencil(ye),qe=ye)},reset:function(){U=!1,Wt=null,ot=null,at=null,Bt=null,Zt=null,de=null,Oe=null,qe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,d={},h={},f=new WeakMap,u=[],x=null,b=!1,m=null,p=null,E=null,T=null,S=null,$=null,D=null,W=new fe(0,0,0),C=0,w=!1,y=null,N=null,X=null,Q=null,v=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ct=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(rt)[1]),H=ct>=1):rt.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),H=ct>=2);let Ut=null,Vt={},se=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),he=new en().fromArray(se),gt=new en().fromArray(te);function Tt(U,Wt,ot,at){let Bt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(U,Zt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<ot;de++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Wt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Wt+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Zt}let it={};it[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Zs),Et(!1),xt(ih),dt(i.CULL_FACE),P(ki);function dt(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function It(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function k(U,Wt){return h[U]!==Wt?(i.bindFramebuffer(U,Wt),h[U]=Wt,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Wt),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Wt),!0):!1}function z(U,Wt){let ot=u,at=!1;if(U){ot=f.get(Wt),ot===void 0&&(ot=[],f.set(Wt,ot));let Bt=U.textures;if(ot.length!==Bt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,de=Bt.length;Zt<de;Zt++)ot[Zt]=i.COLOR_ATTACHMENT0+Zt;ot.length=Bt.length,at=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,at=!0);at&&i.drawBuffers(ot)}function lt(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let ft={[ss]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};ft[su]=i.MIN,ft[ru]=i.MAX;let yt={[au]:i.ZERO,[ou]:i.ONE,[lu]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[du]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(U,Wt,ot,at,Bt,Zt,de,Oe,qe,ye){if(U===ki){b===!0&&(It(i.BLEND),b=!1);return}if(b===!1&&(dt(i.BLEND),b=!0),U!==eu){if(U!==m||ye!==w){if((p!==ss||S!==ss)&&(i.blendEquation(i.FUNC_ADD),p=ss,S=ss),ye)switch(U){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,T=null,$=null,D=null,W.set(0,0,0),C=0,m=U,w=ye}return}Bt=Bt||Wt,Zt=Zt||ot,de=de||at,(Wt!==p||Bt!==S)&&(i.blendEquationSeparate(ft[Wt],ft[Bt]),p=Wt,S=Bt),(ot!==E||at!==T||Zt!==$||de!==D)&&(i.blendFuncSeparate(yt[ot],yt[at],yt[Zt],yt[de]),E=ot,T=at,$=Zt,D=de),(Oe.equals(W)===!1||qe!==C)&&(i.blendColor(Oe.r,Oe.g,Oe.b,qe),W.copy(Oe),C=qe),m=U,w=!1}function kt(U,Wt){U.side===fn?It(i.CULL_FACE):dt(i.CULL_FACE);let ot=U.side===Sn;Wt&&(ot=!ot),Et(ot),U.blending===Hs&&U.transparent===!1?P(ki):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let at=U.stencilWrite;o.setTest(at),at&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function xt(U){U!==Qd?(dt(i.CULL_FACE),U!==N&&(U===ih?i.cullFace(i.BACK):U===tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),N=U}function bt(U){U!==X&&(H&&i.lineWidth(U),X=U)}function ie(U,Wt,ot){U?(dt(i.POLYGON_OFFSET_FILL),(Q!==Wt||v!==ot)&&(i.polygonOffset(Wt,ot),Q=Wt,v=ot)):It(i.POLYGON_OFFSET_FILL)}function Lt(U){U?dt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function I(U){U===void 0&&(U=i.TEXTURE0+K-1),Ut!==U&&(i.activeTexture(U),Ut=U)}function M(U,Wt,ot){ot===void 0&&(Ut===null?ot=i.TEXTURE0+K-1:ot=Ut);let at=Vt[ot];at===void 0&&(at={type:void 0,texture:void 0},Vt[ot]=at),(at.type!==U||at.texture!==Wt)&&(Ut!==ot&&(i.activeTexture(ot),Ut=ot),i.bindTexture(U,Wt||it[U]),at.type=U,at.texture=Wt)}function V(){let U=Vt[Ut];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(U){he.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),he.copy(U))}function jt(U){gt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),gt.copy(U))}function ve(U,Wt){let ot=c.get(Wt);ot===void 0&&(ot=new WeakMap,c.set(Wt,ot));let at=ot.get(U);at===void 0&&(at=i.getUniformBlockIndex(Wt,U.name),ot.set(U,at))}function ge(U,Wt){let at=c.get(Wt).get(U);l.get(Wt)!==at&&(i.uniformBlockBinding(Wt,at,U.__bindingPointIndex),l.set(Wt,at))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Ut=null,Vt={},h={},f=new WeakMap,u=[],x=null,b=!1,m=null,p=null,E=null,T=null,S=null,$=null,D=null,W=new fe(0,0,0),C=0,w=!1,y=null,N=null,X=null,Q=null,v=null,he.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:It,bindFramebuffer:k,drawBuffers:z,useProgram:lt,setBlending:P,setMaterial:kt,setFlipSided:Et,setCullFace:xt,setLineWidth:bt,setPolygonOffset:ie,setScissorTest:Lt,activeTexture:I,bindTexture:M,unbindTexture:V,compressedTexImage2D:ht,compressedTexImage3D:At,texImage2D:Kt,texImage3D:oe,updateUBOMapping:ve,uniformBlockBinding:ge,texStorage2D:Ae,texStorage3D:Dt,texSubImage2D:ut,texSubImage3D:re,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:le,viewport:jt,reset:we}}function td(i,t,e,n){let s=Rg(n);switch(e){case md:return i*t;case xd:return i*t;case vd:return i*t*2;case Lc:return i*t/s.components*s.byteLength;case Dc:return i*t/s.components*s.byteLength;case yd:return i*t*2/s.components*s.byteLength;case Uc:return i*t*2/s.components*s.byteLength;case gd:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case ya:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case xl:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _d:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rg(i){switch(i){case gi:case ud:return{byteLength:1,components:1};case Er:case fd:case Ur:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case ls:case Rc:case ai:return{byteLength:4,components:1};case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ig(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,d=new WeakMap,h,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,M){return u?new OffscreenCanvas(I,M):Ea("canvas")}function b(I,M,V){let ht=1,At=Lt(I);if((At.width>V||At.height>V)&&(ht=V/Math.max(At.width,At.height)),ht<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ut=Math.floor(ht*At.width),re=Math.floor(ht*At.height);h===void 0&&(h=x(ut,re));let zt=M?x(ut,re):h;return zt.width=ut,zt.height=re,zt.getContext("2d").drawImage(I,0,0,ut,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+ut+"x"+re+")."),zt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,M,V,ht,At=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ut=M;if(M===i.RED&&(V===i.FLOAT&&(ut=i.R32F),V===i.HALF_FLOAT&&(ut=i.R16F),V===i.UNSIGNED_BYTE&&(ut=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.R8UI),V===i.UNSIGNED_SHORT&&(ut=i.R16UI),V===i.UNSIGNED_INT&&(ut=i.R32UI),V===i.BYTE&&(ut=i.R8I),V===i.SHORT&&(ut=i.R16I),V===i.INT&&(ut=i.R32I)),M===i.RG&&(V===i.FLOAT&&(ut=i.RG32F),V===i.HALF_FLOAT&&(ut=i.RG16F),V===i.UNSIGNED_BYTE&&(ut=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.RG8UI),V===i.UNSIGNED_SHORT&&(ut=i.RG16UI),V===i.UNSIGNED_INT&&(ut=i.RG32UI),V===i.BYTE&&(ut=i.RG8I),V===i.SHORT&&(ut=i.RG16I),V===i.INT&&(ut=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),V===i.UNSIGNED_INT&&(ut=i.RGB32UI),V===i.BYTE&&(ut=i.RGB8I),V===i.SHORT&&(ut=i.RGB16I),V===i.INT&&(ut=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),V===i.UNSIGNED_INT&&(ut=i.RGBA32UI),V===i.BYTE&&(ut=i.RGBA8I),V===i.SHORT&&(ut=i.RGBA16I),V===i.INT&&(ut=i.RGBA32I)),M===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),M===i.RGBA){let re=At?no:Fe.getTransfer(ht);V===i.FLOAT&&(ut=i.RGBA32F),V===i.HALF_FLOAT&&(ut=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ut=re===We?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function S(I,M){let V;return I?M===null||M===ls||M===Ks?V=i.DEPTH24_STENCIL8:M===ai?V=i.DEPTH32F_STENCIL8:M===Er&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ls||M===Ks?V=i.DEPTH_COMPONENT24:M===ai?V=i.DEPTH_COMPONENT32F:M===Er&&(V=i.DEPTH_COMPONENT16),V}function $(I,M){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gn&&I.minFilter!==ri?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function D(I){let M=I.target;M.removeEventListener("dispose",D),C(M),M.isVideoTexture&&d.delete(M)}function W(I){let M=I.target;M.removeEventListener("dispose",W),y(M)}function C(I){let M=n.get(I);if(M.__webglInit===void 0)return;let V=I.source,ht=f.get(V);if(ht){let At=ht[M.__cacheKey];At.usedTimes--,At.usedTimes===0&&w(I),Object.keys(ht).length===0&&f.delete(V)}n.remove(I)}function w(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let V=I.source,ht=f.get(V);delete ht[M.__cacheKey],a.memory.textures--}function y(I){let M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(M.__webglFramebuffer[ht]))for(let At=0;At<M.__webglFramebuffer[ht].length;At++)i.deleteFramebuffer(M.__webglFramebuffer[ht][At]);else i.deleteFramebuffer(M.__webglFramebuffer[ht]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ht])}else{if(Array.isArray(M.__webglFramebuffer))for(let ht=0;ht<M.__webglFramebuffer.length;ht++)i.deleteFramebuffer(M.__webglFramebuffer[ht]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ht=0;ht<M.__webglColorRenderbuffer.length;ht++)M.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ht]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=I.textures;for(let ht=0,At=V.length;ht<At;ht++){let ut=n.get(V[ht]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(V[ht])}n.remove(I)}let N=0;function X(){N=0}function Q(){let I=N;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function v(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function K(I,M){let V=n.get(I);if(I.isVideoTexture&&bt(I),I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){let ht=I.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gt(V,I,M);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function H(I,M){let V=n.get(I);if(I.version>0&&V.__version!==I.version){gt(V,I,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function ct(I,M){let V=n.get(I);if(I.version>0&&V.__version!==I.version){gt(V,I,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function rt(I,M){let V=n.get(I);if(I.version>0&&V.__version!==I.version){Tt(V,I,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let Ut={[dl]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[ul]:i.MIRRORED_REPEAT},Vt={[Gn]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},se={[Lu]:i.NEVER,[ku]:i.ALWAYS,[Du]:i.LESS,[Md]:i.LEQUAL,[Uu]:i.EQUAL,[Fu]:i.GEQUAL,[Nu]:i.GREATER,[zu]:i.NOTEQUAL};function te(I,M){if(M.type===ai&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ri||M.magFilter===yo||M.magFilter===Gr||M.magFilter===os||M.minFilter===ri||M.minFilter===yo||M.minFilter===Gr||M.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Ut[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ut[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ut[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Vt[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Vt[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,se[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gn||M.minFilter!==Gr&&M.minFilter!==os||M.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function he(I,M){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",D));let ht=M.source,At=f.get(ht);At===void 0&&(At={},f.set(ht,At));let ut=v(M);if(ut!==I.__cacheKey){At[ut]===void 0&&(At[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),At[ut].usedTimes++;let re=At[I.__cacheKey];re!==void 0&&(At[I.__cacheKey].usedTimes--,re.usedTimes===0&&w(M)),I.__cacheKey=ut,I.__webglTexture=At[ut].texture}return V}function gt(I,M,V){let ht=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ht=i.TEXTURE_3D);let At=he(I,M),ut=M.source;e.bindTexture(ht,I.__webglTexture,i.TEXTURE0+V);let re=n.get(ut);if(ut.version!==re.__version||At===!0){e.activeTexture(i.TEXTURE0+V);let zt=Fe.getPrimaries(Fe.workingColorSpace),Yt=M.colorSpace===zi?null:Fe.getPrimaries(M.colorSpace),Ae=M.colorSpace===zi||zt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Dt=b(M.image,!1,s.maxTextureSize);Dt=ie(M,Dt);let Kt=r.convert(M.format,M.colorSpace),oe=r.convert(M.type),le=T(M.internalFormat,Kt,oe,M.colorSpace,M.isVideoTexture);te(ht,M);let jt,ve=M.mipmaps,ge=M.isVideoTexture!==!0,we=re.__version===void 0||At===!0,U=ut.dataReady,Wt=$(M,Dt);if(M.isDepthTexture)le=S(M.format===js,M.type),we&&(ge?e.texStorage2D(i.TEXTURE_2D,1,le,Dt.width,Dt.height):e.texImage2D(i.TEXTURE_2D,0,le,Dt.width,Dt.height,0,Kt,oe,null));else if(M.isDataTexture)if(ve.length>0){ge&&we&&e.texStorage2D(i.TEXTURE_2D,Wt,le,ve[0].width,ve[0].height);for(let ot=0,at=ve.length;ot<at;ot++)jt=ve[ot],ge?U&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,jt.width,jt.height,Kt,oe,jt.data):e.texImage2D(i.TEXTURE_2D,ot,le,jt.width,jt.height,0,Kt,oe,jt.data);M.generateMipmaps=!1}else ge?(we&&e.texStorage2D(i.TEXTURE_2D,Wt,le,Dt.width,Dt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt.width,Dt.height,Kt,oe,Dt.data)):e.texImage2D(i.TEXTURE_2D,0,le,Dt.width,Dt.height,0,Kt,oe,Dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ge&&we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,le,ve[0].width,ve[0].height,Dt.depth);for(let ot=0,at=ve.length;ot<at;ot++)if(jt=ve[ot],M.format!==Qn)if(Kt!==null)if(ge){if(U)if(M.layerUpdates.size>0){let Bt=td(jt.width,jt.height,M.format,M.type);for(let Zt of M.layerUpdates){let de=jt.data.subarray(Zt*Bt/jt.data.BYTES_PER_ELEMENT,(Zt+1)*Bt/jt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Zt,jt.width,jt.height,1,Kt,de)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,jt.width,jt.height,Dt.depth,Kt,jt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,le,jt.width,jt.height,Dt.depth,0,jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,jt.width,jt.height,Dt.depth,Kt,oe,jt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,le,jt.width,jt.height,Dt.depth,0,Kt,oe,jt.data)}else{ge&&we&&e.texStorage2D(i.TEXTURE_2D,Wt,le,ve[0].width,ve[0].height);for(let ot=0,at=ve.length;ot<at;ot++)jt=ve[ot],M.format!==Qn?Kt!==null?ge?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,jt.width,jt.height,Kt,jt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,le,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?U&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,jt.width,jt.height,Kt,oe,jt.data):e.texImage2D(i.TEXTURE_2D,ot,le,jt.width,jt.height,0,Kt,oe,jt.data)}else if(M.isDataArrayTexture)if(ge){if(we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,le,Dt.width,Dt.height,Dt.depth),U)if(M.layerUpdates.size>0){let ot=td(Dt.width,Dt.height,M.format,M.type);for(let at of M.layerUpdates){let Bt=Dt.data.subarray(at*ot/Dt.data.BYTES_PER_ELEMENT,(at+1)*ot/Dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,Dt.width,Dt.height,1,Kt,oe,Bt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Dt.width,Dt.height,Dt.depth,Kt,oe,Dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,le,Dt.width,Dt.height,Dt.depth,0,Kt,oe,Dt.data);else if(M.isData3DTexture)ge?(we&&e.texStorage3D(i.TEXTURE_3D,Wt,le,Dt.width,Dt.height,Dt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Dt.width,Dt.height,Dt.depth,Kt,oe,Dt.data)):e.texImage3D(i.TEXTURE_3D,0,le,Dt.width,Dt.height,Dt.depth,0,Kt,oe,Dt.data);else if(M.isFramebufferTexture){if(we)if(ge)e.texStorage2D(i.TEXTURE_2D,Wt,le,Dt.width,Dt.height);else{let ot=Dt.width,at=Dt.height;for(let Bt=0;Bt<Wt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,le,ot,at,0,Kt,oe,null),ot>>=1,at>>=1}}else if(ve.length>0){if(ge&&we){let ot=Lt(ve[0]);e.texStorage2D(i.TEXTURE_2D,Wt,le,ot.width,ot.height)}for(let ot=0,at=ve.length;ot<at;ot++)jt=ve[ot],ge?U&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Kt,oe,jt):e.texImage2D(i.TEXTURE_2D,ot,le,Kt,oe,jt);M.generateMipmaps=!1}else if(ge){if(we){let ot=Lt(Dt);e.texStorage2D(i.TEXTURE_2D,Wt,le,ot.width,ot.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,oe,Dt)}else e.texImage2D(i.TEXTURE_2D,0,le,Kt,oe,Dt);m(M)&&p(ht),re.__version=ut.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Tt(I,M,V){if(M.image.length!==6)return;let ht=he(I,M),At=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let ut=n.get(At);if(At.version!==ut.__version||ht===!0){e.activeTexture(i.TEXTURE0+V);let re=Fe.getPrimaries(Fe.workingColorSpace),zt=M.colorSpace===zi?null:Fe.getPrimaries(M.colorSpace),Yt=M.colorSpace===zi||re===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Ae=M.isCompressedTexture||M.image[0].isCompressedTexture,Dt=M.image[0]&&M.image[0].isDataTexture,Kt=[];for(let at=0;at<6;at++)!Ae&&!Dt?Kt[at]=b(M.image[at],!0,s.maxCubemapSize):Kt[at]=Dt?M.image[at].image:M.image[at],Kt[at]=ie(M,Kt[at]);let oe=Kt[0],le=r.convert(M.format,M.colorSpace),jt=r.convert(M.type),ve=T(M.internalFormat,le,jt,M.colorSpace),ge=M.isVideoTexture!==!0,we=ut.__version===void 0||ht===!0,U=At.dataReady,Wt=$(M,oe);te(i.TEXTURE_CUBE_MAP,M);let ot;if(Ae){ge&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ve,oe.width,oe.height);for(let at=0;at<6;at++){ot=Kt[at].mipmaps;for(let Bt=0;Bt<ot.length;Bt++){let Zt=ot[Bt];M.format!==Qn?le!==null?ge?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,Zt.width,Zt.height,le,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,ve,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,Zt.width,Zt.height,le,jt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,ve,Zt.width,Zt.height,0,le,jt,Zt.data)}}}else{if(ot=M.mipmaps,ge&&we){ot.length>0&&Wt++;let at=Lt(Kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ve,at.width,at.height)}for(let at=0;at<6;at++)if(Dt){ge?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Kt[at].width,Kt[at].height,le,jt,Kt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ve,Kt[at].width,Kt[at].height,0,le,jt,Kt[at].data);for(let Bt=0;Bt<ot.length;Bt++){let de=ot[Bt].image[at].image;ge?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,de.width,de.height,le,jt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,ve,de.width,de.height,0,le,jt,de.data)}}else{ge?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,le,jt,Kt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ve,le,jt,Kt[at]);for(let Bt=0;Bt<ot.length;Bt++){let Zt=ot[Bt];ge?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,le,jt,Zt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,ve,le,jt,Zt.image[at])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),ut.__version=At.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function it(I,M,V,ht,At,ut){let re=r.convert(V.format,V.colorSpace),zt=r.convert(V.type),Yt=T(V.internalFormat,re,zt,V.colorSpace),Ae=n.get(M),Dt=n.get(V);if(Dt.__renderTarget=M,!Ae.__hasExternalTextures){let Kt=Math.max(1,M.width>>ut),oe=Math.max(1,M.height>>ut);At===i.TEXTURE_3D||At===i.TEXTURE_2D_ARRAY?e.texImage3D(At,ut,Yt,Kt,oe,M.depth,0,re,zt,null):e.texImage2D(At,ut,Yt,Kt,oe,0,re,zt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),xt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,At,Dt.__webglTexture,0,Et(M)):(At===i.TEXTURE_2D||At>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,At,Dt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(I,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let ht=M.depthTexture,At=ht&&ht.isDepthTexture?ht.type:null,ut=S(M.stencilBuffer,At),re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=Et(M);xt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,ut,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ut,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,I)}else{let ht=M.textures;for(let At=0;At<ht.length;At++){let ut=ht[At],re=r.convert(ut.format,ut.colorSpace),zt=r.convert(ut.type),Yt=T(ut.internalFormat,re,zt,ut.colorSpace),Ae=Et(M);V&&xt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Yt,M.width,M.height):xt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Yt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Yt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(M.depthTexture);ht.__renderTarget=M,(!ht.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);let At=ht.__webglTexture,ut=Et(M);if(M.depthTexture.format===Gs)xt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,At,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,At,0);else if(M.depthTexture.format===js)xt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,At,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,At,0);else throw new Error("Unknown depthTexture format")}function k(I){let M=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ht=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ht){let At=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ht.removeEventListener("dispose",At)};ht.addEventListener("dispose",At),M.__depthDisposeCallback=At}M.__boundDepthTexture=ht}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");It(M.__webglFramebuffer,I)}else if(V){M.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ht]),M.__webglDepthbuffer[ht]===void 0)M.__webglDepthbuffer[ht]=i.createRenderbuffer(),dt(M.__webglDepthbuffer[ht],I,!1);else{let At=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),dt(M.__webglDepthbuffer,I,!1);else{let ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(I,M,V){let ht=n.get(I);M!==void 0&&it(ht.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&k(I)}function lt(I){let M=I.texture,V=n.get(I),ht=n.get(M);I.addEventListener("dispose",W);let At=I.textures,ut=I.isWebGLCubeRenderTarget===!0,re=At.length>1;if(re||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=M.version,a.memory.textures++),ut){V.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[zt]=[];for(let Yt=0;Yt<M.mipmaps.length;Yt++)V.__webglFramebuffer[zt][Yt]=i.createFramebuffer()}else V.__webglFramebuffer[zt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let zt=0;zt<M.mipmaps.length;zt++)V.__webglFramebuffer[zt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(re)for(let zt=0,Yt=At.length;zt<Yt;zt++){let Ae=n.get(At[zt]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&xt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let zt=0;zt<At.length;zt++){let Yt=At[zt];V.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[zt]);let Ae=r.convert(Yt.format,Yt.colorSpace),Dt=r.convert(Yt.type),Kt=T(Yt.internalFormat,Ae,Dt,Yt.colorSpace,I.isXRRenderTarget===!0),oe=Et(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Kt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,V.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),te(i.TEXTURE_CUBE_MAP,M);for(let zt=0;zt<6;zt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Yt=0;Yt<M.mipmaps.length;Yt++)it(V.__webglFramebuffer[zt][Yt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt);else it(V.__webglFramebuffer[zt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(re){for(let zt=0,Yt=At.length;zt<Yt;zt++){let Ae=At[zt],Dt=n.get(Ae);e.bindTexture(i.TEXTURE_2D,Dt.__webglTexture),te(i.TEXTURE_2D,Ae),it(V.__webglFramebuffer,I,Ae,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,0),m(Ae)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let zt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(zt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,ht.__webglTexture),te(zt,M),M.mipmaps&&M.mipmaps.length>0)for(let Yt=0;Yt<M.mipmaps.length;Yt++)it(V.__webglFramebuffer[Yt],I,M,i.COLOR_ATTACHMENT0,zt,Yt);else it(V.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,zt,0);m(M)&&p(zt),e.unbindTexture()}I.depthBuffer&&k(I)}function ft(I){let M=I.textures;for(let V=0,ht=M.length;V<ht;V++){let At=M[V];if(m(At)){let ut=E(I),re=n.get(At).__webglTexture;e.bindTexture(ut,re),p(ut),e.unbindTexture()}}}let yt=[],P=[];function kt(I){if(I.samples>0){if(xt(I)===!1){let M=I.textures,V=I.width,ht=I.height,At=i.COLOR_BUFFER_BIT,ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(I),zt=M.length>1;if(zt)for(let Yt=0;Yt<M.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Yt=0;Yt<M.length;Yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(At|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(At|=i.STENCIL_BUFFER_BIT)),zt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[Yt]);let Ae=n.get(M[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,V,ht,0,0,V,ht,At,i.NEAREST),l===!0&&(yt.length=0,P.length=0,yt.push(i.COLOR_ATTACHMENT0+Yt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(yt.push(ut),P.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let Yt=0;Yt<M.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,re.__webglColorRenderbuffer[Yt]);let Ae=n.get(M[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,Ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Et(I){return Math.min(s.maxSamples,I.samples)}function xt(I){let M=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(I){let M=a.render.frame;d.get(I)!==M&&(d.set(I,M),I.update())}function ie(I,M){let V=I.colorSpace,ht=I.format,At=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==sr&&V!==zi&&(Fe.getTransfer(V)===We?(ht!==Qn||At!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Lt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=H,this.setTexture3D=ct,this.setTextureCube=rt,this.rebindTextures=z,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=it,this.useMultisampledRTT=xt}function Pg(i,t){function e(n,s=zi){let r,a=Fe.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ud)return i.BYTE;if(n===fd)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Ur)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===Qn)return i.RGBA;if(n===xd)return i.LUMINANCE;if(n===vd)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===Dc)return i.RED_INTEGER;if(n===yd)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===ya||n===_a||n===ba||n===Ma)if(a===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===vl)return a===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_l||n===bl||n===Ml||n===wl||n===Sl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Ul||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return a===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_d||n===zl||n===Fl||n===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ec=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},vn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),u=.02,x=.005;c.inputState.pinching&&f>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`,nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new kn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qn({vertexShader:Dg,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ic=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,f=null,u=null,x=null,b=new nc,m=e.getContextAttributes(),p=null,E=null,T=[],S=[],$=new Qt,D=null,W=new Pn;W.viewport=new en;let C=new Pn;C.viewport=new en;let w=[W,C],y=new ec,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(gt){let Tt=T[gt];return Tt===void 0&&(Tt=new wr,T[gt]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(gt){let Tt=T[gt];return Tt===void 0&&(Tt=new wr,T[gt]=Tt),Tt.getGripSpace()},this.getHand=function(gt){let Tt=T[gt];return Tt===void 0&&(Tt=new wr,T[gt]=Tt),Tt.getHandSpace()};function Q(gt){let Tt=S.indexOf(gt.inputSource);if(Tt===-1)return;let it=T[Tt];it!==void 0&&(it.update(gt.inputSource,gt.frame,c||a),it.dispatchEvent({type:gt.type,data:gt.inputSource}))}function v(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",v),s.removeEventListener("inputsourceschange",K);for(let gt=0;gt<T.length;gt++){let Tt=S[gt];Tt!==null&&(S[gt]=null,T[gt].disconnect(Tt))}N=null,X=null,b.reset(),t.setRenderTarget(p),u=null,f=null,h=null,s=null,E=null,he.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize($.width,$.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(gt){r=gt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(gt){o=gt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(gt){c=gt},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(gt){if(s=gt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",v),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize($),s.renderState.layers===void 0){let Tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new xi(u.framebufferWidth,u.framebufferHeight,{format:Qn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Tt=null,it=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=m.stencil?js:Gs,it=m.stencil?Ks:ls);let It={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new xi(f.textureWidth,f.textureHeight,{format:Qn,type:gi,depthTexture:new Fa(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function K(gt){for(let Tt=0;Tt<gt.removed.length;Tt++){let it=gt.removed[Tt],dt=S.indexOf(it);dt>=0&&(S[dt]=null,T[dt].disconnect(it))}for(let Tt=0;Tt<gt.added.length;Tt++){let it=gt.added[Tt],dt=S.indexOf(it);if(dt===-1){for(let k=0;k<T.length;k++)if(k>=S.length){S.push(it),dt=k;break}else if(S[k]===null){S[k]=it,dt=k;break}if(dt===-1)break}let It=T[dt];It&&It.connect(it)}}let H=new J,ct=new J;function rt(gt,Tt,it){H.setFromMatrixPosition(Tt.matrixWorld),ct.setFromMatrixPosition(it.matrixWorld);let dt=H.distanceTo(ct),It=Tt.projectionMatrix.elements,k=it.projectionMatrix.elements,z=It[14]/(It[10]-1),lt=It[14]/(It[10]+1),ft=(It[9]+1)/It[5],yt=(It[9]-1)/It[5],P=(It[8]-1)/It[0],kt=(k[8]+1)/k[0],Et=z*P,xt=z*kt,bt=dt/(-P+kt),ie=bt*-P;if(Tt.matrixWorld.decompose(gt.position,gt.quaternion,gt.scale),gt.translateX(ie),gt.translateZ(bt),gt.matrixWorld.compose(gt.position,gt.quaternion,gt.scale),gt.matrixWorldInverse.copy(gt.matrixWorld).invert(),It[10]===-1)gt.projectionMatrix.copy(Tt.projectionMatrix),gt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse);else{let Lt=z+bt,I=lt+bt,M=Et-ie,V=xt+(dt-ie),ht=ft*lt/I*Lt,At=yt*lt/I*Lt;gt.projectionMatrix.makePerspective(M,V,ht,At,Lt,I),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert()}}function Ut(gt,Tt){Tt===null?gt.matrixWorld.copy(gt.matrix):gt.matrixWorld.multiplyMatrices(Tt.matrixWorld,gt.matrix),gt.matrixWorldInverse.copy(gt.matrixWorld).invert()}this.updateCamera=function(gt){if(s===null)return;let Tt=gt.near,it=gt.far;b.texture!==null&&(b.depthNear>0&&(Tt=b.depthNear),b.depthFar>0&&(it=b.depthFar)),y.near=C.near=W.near=Tt,y.far=C.far=W.far=it,(N!==y.near||X!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),N=y.near,X=y.far),W.layers.mask=gt.layers.mask|2,C.layers.mask=gt.layers.mask|4,y.layers.mask=W.layers.mask|C.layers.mask;let dt=gt.parent,It=y.cameras;Ut(y,dt);for(let k=0;k<It.length;k++)Ut(It[k],dt);It.length===2?rt(y,W,C):y.projectionMatrix.copy(W.projectionMatrix),Vt(gt,y,dt)};function Vt(gt,Tt,it){it===null?gt.matrix.copy(Tt.matrixWorld):(gt.matrix.copy(it.matrixWorld),gt.matrix.invert(),gt.matrix.multiply(Tt.matrixWorld)),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.updateMatrixWorld(!0),gt.projectionMatrix.copy(Tt.projectionMatrix),gt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),gt.isPerspectiveCamera&&(gt.fov=Vl*2*Math.atan(1/gt.projectionMatrix.elements[5]),gt.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(gt){l=gt,f!==null&&(f.fixedFoveation=gt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=gt)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(y)};let se=null;function te(gt,Tt){if(d=Tt.getViewerPose(c||a),x=Tt,d!==null){let it=d.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let dt=!1;it.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let k=0;k<it.length;k++){let z=it[k],lt=null;if(u!==null)lt=u.getViewport(z);else{let yt=h.getViewSubImage(f,z);lt=yt.viewport,k===0&&(t.setRenderTargetTextures(E,yt.colorTexture,f.ignoreDepthValues?void 0:yt.depthStencilTexture),t.setRenderTarget(E))}let ft=w[k];ft===void 0&&(ft=new Pn,ft.layers.enable(k),ft.viewport=new en,w[k]=ft),ft.matrix.fromArray(z.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(z.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(lt.x,lt.y,lt.width,lt.height),k===0&&(y.matrix.copy(ft.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(ft)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let k=h.getDepthInformation(it[0]);k&&k.isValid&&k.texture&&b.init(t,k,s.renderState)}}for(let it=0;it<T.length;it++){let dt=S[it],It=T[it];dt!==null&&It!==void 0&&It.update(dt,Tt,c||a)}se&&se(gt,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),x=null}let he=new Ed;he.setAnimationLoop(te),this.setAnimationLoop=function(gt){se=gt},this.dispose=function(){}}},ns=new Ln,Ng=new Ue;function zg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Td(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,T,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),T=E.envMap,S=E.envMapRotation;T&&(m.envMap.value=T,ns.copy(S),ns.x*=-1,ns.y*=-1,ns.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(ns)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,T){let S=T.program;n.uniformBlockBinding(E,S)}function c(E,T){let S=s[E.id];S===void 0&&(x(E),S=d(E),s[E.id]=S,E.addEventListener("dispose",m));let $=T.program;n.updateUBOMapping(E,$);let D=t.render.frame;r[E.id]!==D&&(f(E),r[E.id]=D)}function d(E){let T=h();E.__bindingPointIndex=T;let S=i.createBuffer(),$=E.__size,D=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,$,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,S),S}function h(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let T=s[E.id],S=E.uniforms,$=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let D=0,W=S.length;D<W;D++){let C=Array.isArray(S[D])?S[D]:[S[D]];for(let w=0,y=C.length;w<y;w++){let N=C[w];if(u(N,D,w,$)===!0){let X=N.__offset,Q=Array.isArray(N.value)?N.value:[N.value],v=0;for(let K=0;K<Q.length;K++){let H=Q[K],ct=b(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,X+v,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,v),v+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,T,S,$){let D=E.value,W=T+"_"+S;if($[W]===void 0)return typeof D=="number"||typeof D=="boolean"?$[W]=D:$[W]=D.clone(),!0;{let C=$[W];if(typeof D=="number"||typeof D=="boolean"){if(C!==D)return $[W]=D,!0}else if(C.equals(D)===!1)return C.copy(D),!0}return!1}function x(E){let T=E.uniforms,S=0,$=16;for(let W=0,C=T.length;W<C;W++){let w=Array.isArray(T[W])?T[W]:[T[W]];for(let y=0,N=w.length;y<N;y++){let X=w[y],Q=Array.isArray(X.value)?X.value:[X.value];for(let v=0,K=Q.length;v<K;v++){let H=Q[v],ct=b(H),rt=S%$,Ut=rt%ct.boundary,Vt=rt+Ut;S+=Ut,Vt!==0&&$-Vt<ct.storage&&(S+=$-Vt),X.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=S,S+=ct.storage}}}let D=S%$;return D>0&&(S+=$-D),E.__size=S,E.__cache={},this}function b(E){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function m(E){let T=E.target;T.removeEventListener("dispose",m);let S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ka=class{constructor(t={}){let{canvas:e=Bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let x=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,E=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this.toneMapping=Oi,this.toneMappingExposure=1;let S=this,$=!1,D=0,W=0,C=null,w=-1,y=null,N=new en,X=new en,Q=null,v=new fe(0),K=0,H=e.width,ct=e.height,rt=1,Ut=null,Vt=null,se=new en(0,0,H,ct),te=new en(0,0,H,ct),he=!1,gt=new Ar,Tt=!1,it=!1,dt=new Ue,It=new Ue,k=new J,z=new en,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function yt(){return C===null?rt:1}let P=n;function kt(_,F){return e.getContext(_,F)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ec}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),P===null){let F="webgl2";if(P=kt(F,_),P===null)throw kt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Et,xt,bt,ie,Lt,I,M,V,ht,At,ut,re,zt,Yt,Ae,Dt,Kt,oe,le,jt,ve,ge,we,U;function Wt(){Et=new Qm(P),Et.init(),ge=new Pg(P,Et),xt=new Ym(P,Et,t,ge),bt=new Cg(P,Et),xt.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),ie=new n0(P),Lt=new mg,I=new Ig(P,Et,bt,Lt,xt,ge,ie),M=new Jm(S),V=new jm(S),ht=new cf(P),we=new Xm(P,ht),At=new t0(P,ht,ie,we),ut=new s0(P,At,ht,ie),le=new i0(P,xt,I),Dt=new Zm(Lt),re=new pg(S,M,V,Et,xt,we,Dt),zt=new zg(S,Lt),Yt=new xg,Ae=new wg(Et),oe=new Gm(S,M,V,bt,ut,u,l),Kt=new Eg(S,ut,xt),U=new Fg(P,ie,xt,bt),jt=new qm(P,Et,ie),ve=new e0(P,Et,ie),ie.programs=re.programs,S.capabilities=xt,S.extensions=Et,S.properties=Lt,S.renderLists=Yt,S.shadowMap=Kt,S.state=bt,S.info=ie}Wt();let ot=new ic(S,P);this.xr=ot,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=Et.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Et.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(_){_!==void 0&&(rt=_,this.setSize(H,ct,!1))},this.getSize=function(_){return _.set(H,ct)},this.setSize=function(_,F,Y=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=_,ct=F,e.width=Math.floor(_*rt),e.height=Math.floor(F*rt),Y===!0&&(e.style.width=_+"px",e.style.height=F+"px"),this.setViewport(0,0,_,F)},this.getDrawingBufferSize=function(_){return _.set(H*rt,ct*rt).floor()},this.setDrawingBufferSize=function(_,F,Y){H=_,ct=F,rt=Y,e.width=Math.floor(_*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,_,F)},this.getCurrentViewport=function(_){return _.copy(N)},this.getViewport=function(_){return _.copy(se)},this.setViewport=function(_,F,Y,et){_.isVector4?se.set(_.x,_.y,_.z,_.w):se.set(_,F,Y,et),bt.viewport(N.copy(se).multiplyScalar(rt).round())},this.getScissor=function(_){return _.copy(te)},this.setScissor=function(_,F,Y,et){_.isVector4?te.set(_.x,_.y,_.z,_.w):te.set(_,F,Y,et),bt.scissor(X.copy(te).multiplyScalar(rt).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(_){bt.setScissorTest(he=_)},this.setOpaqueSort=function(_){Ut=_},this.setTransparentSort=function(_){Vt=_},this.getClearColor=function(_){return _.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(_=!0,F=!0,Y=!0){let et=0;if(_){let q=!1;if(C!==null){let Mt=C.texture.format;q=Mt===Nc||Mt===Uc||Mt===Dc}if(q){let Mt=C.texture.type,Ot=Mt===gi||Mt===ls||Mt===Er||Mt===Ks||Mt===Ic||Mt===Pc,qt=oe.getClearColor(),Ht=oe.getClearAlpha(),ce=qt.r,Gt=qt.g,ee=qt.b;Ot?(x[0]=ce,x[1]=Gt,x[2]=ee,x[3]=Ht,P.clearBufferuiv(P.COLOR,0,x)):(b[0]=ce,b[1]=Gt,b[2]=ee,b[3]=Ht,P.clearBufferiv(P.COLOR,0,b))}else et|=P.COLOR_BUFFER_BIT}F&&(et|=P.DEPTH_BUFFER_BIT),Y&&(et|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),Yt.dispose(),Ae.dispose(),Lt.dispose(),M.dispose(),V.dispose(),ut.dispose(),we.dispose(),U.dispose(),re.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",B),ot.removeEventListener("sessionend",pt),nt.stop()};function at(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),$=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),$=!1;let _=ie.autoReset,F=Kt.enabled,Y=Kt.autoUpdate,et=Kt.needsUpdate,q=Kt.type;Wt(),ie.autoReset=_,Kt.enabled=F,Kt.autoUpdate=Y,Kt.needsUpdate=et,Kt.type=q}function Zt(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function de(_){let F=_.target;F.removeEventListener("dispose",de),Oe(F)}function Oe(_){qe(_),Lt.remove(_)}function qe(_){let F=Lt.get(_).programs;F!==void 0&&(F.forEach(function(Y){re.releaseProgram(Y)}),_.isShaderMaterial&&re.releaseShaderCache(_))}this.renderBufferDirect=function(_,F,Y,et,q,Mt){F===null&&(F=lt);let Ot=q.isMesh&&q.matrixWorld.determinant()<0,qt=G(_,F,Y,et,q);bt.setMaterial(et,Ot);let Ht=Y.index,ce=1;if(et.wireframe===!0){if(Ht=At.getWireframeAttribute(Y),Ht===void 0)return;ce=2}let Gt=Y.drawRange,ee=Y.attributes.position,xe=Gt.start*ce,ue=(Gt.start+Gt.count)*ce;Mt!==null&&(xe=Math.max(xe,Mt.start*ce),ue=Math.min(ue,(Mt.start+Mt.count)*ce)),Ht!==null?(xe=Math.max(xe,0),ue=Math.min(ue,Ht.count)):ee!=null&&(xe=Math.max(xe,0),ue=Math.min(ue,ee.count));let ze=ue-xe;if(ze<0||ze===1/0)return;we.setup(q,et,qt,Y,Ht);let ln,Ie=jt;if(Ht!==null&&(ln=ht.get(Ht),Ie=ve,Ie.setIndex(ln)),q.isMesh)et.wireframe===!0?(bt.setLineWidth(et.wireframeLinewidth*yt()),Ie.setMode(P.LINES)):Ie.setMode(P.TRIANGLES);else if(q.isLine){let ae=et.linewidth;ae===void 0&&(ae=1),bt.setLineWidth(ae*yt()),q.isLineSegments?Ie.setMode(P.LINES):q.isLineLoop?Ie.setMode(P.LINE_LOOP):Ie.setMode(P.LINE_STRIP)}else q.isPoints?Ie.setMode(P.POINTS):q.isSprite&&Ie.setMode(P.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ie.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))Ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ae=q._multiDrawStarts,bn=q._multiDrawCounts,Ce=q._multiDrawCount,Ye=Ht?ht.get(Ht).bytesPerElement:1,ni=Lt.get(et).currentProgram.getUniforms();for(let gn=0;gn<Ce;gn++)ni.setValue(P,"_gl_DrawID",gn),Ie.render(ae[gn]/Ye,bn[gn])}else if(q.isInstancedMesh)Ie.renderInstances(xe,ze,q.count);else if(Y.isInstancedBufferGeometry){let ae=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,bn=Math.min(Y.instanceCount,ae);Ie.renderInstances(xe,ze,bn)}else Ie.render(xe,ze)};function ye(_,F,Y){_.transparent===!0&&_.side===fn&&_.forceSinglePass===!1?(_.side=Sn,_.needsUpdate=!0,Te(_,F,Y),_.side=Vi,_.needsUpdate=!0,Te(_,F,Y),_.side=fn):Te(_,F,Y)}this.compile=function(_,F,Y=null){Y===null&&(Y=_),p=Ae.get(Y),p.init(F),T.push(p),Y.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),_!==Y&&_.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let et=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Ot=0;Ot<Mt.length;Ot++){let qt=Mt[Ot];ye(qt,Y,q),et.add(qt)}else ye(Mt,Y,q),et.add(Mt)}),T.pop(),p=null,et},this.compileAsync=function(_,F,Y=null){let et=this.compile(_,F,Y);return new Promise(q=>{function Mt(){if(et.forEach(function(Ot){Lt.get(Ot).currentProgram.isReady()&&et.delete(Ot)}),et.size===0){q(_);return}setTimeout(Mt,10)}Et.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let an=null;function _n(_){an&&an(_)}function B(){nt.stop()}function pt(){nt.start()}let nt=new Ed;nt.setAnimationLoop(_n),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(_){an=_,ot.setAnimationLoop(_),_===null?nt.stop():nt.start()},ot.addEventListener("sessionstart",B),ot.addEventListener("sessionend",pt),this.render=function(_,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(F),F=ot.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,F,C),p=Ae.get(_,T.length),p.init(F),T.push(p),It.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),gt.setFromProjectionMatrix(It),it=this.localClippingEnabled,Tt=Dt.init(this.clippingPlanes,it),m=Yt.get(_,E.length),m.init(),E.push(m),ot.enabled===!0&&ot.isPresenting===!0){let Mt=S.xr.getDepthSensingMesh();Mt!==null&&tt(Mt,F,-1/0,S.sortObjects)}tt(_,F,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(Ut,Vt),ft=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ft&&oe.addToRenderList(m,_),this.info.render.frame++,Tt===!0&&Dt.beginShadows();let Y=p.state.shadowsArray;Kt.render(Y,_,F),Tt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,q=m.transmissive;if(p.setupLights(),F.isArrayCamera){let Mt=F.cameras;if(q.length>0)for(let Ot=0,qt=Mt.length;Ot<qt;Ot++){let Ht=Mt[Ot];mt(et,q,_,Ht)}ft&&oe.render(_);for(let Ot=0,qt=Mt.length;Ot<qt;Ot++){let Ht=Mt[Ot];_t(m,_,Ht,Ht.viewport)}}else q.length>0&&mt(et,q,_,F),ft&&oe.render(_),_t(m,_,F);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),_.isScene===!0&&_.onAfterRender(S,_,F),we.resetDefaultState(),w=-1,y=null,T.pop(),T.length>0?(p=T[T.length-1],Tt===!0&&Dt.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function tt(_,F,Y,et){if(_.visible===!1)return;if(_.layers.test(F.layers)){if(_.isGroup)Y=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(F);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||gt.intersectsSprite(_)){et&&z.setFromMatrixPosition(_.matrixWorld).applyMatrix4(It);let Ot=ut.update(_),qt=_.material;qt.visible&&m.push(_,Ot,qt,Y,z.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||gt.intersectsObject(_))){let Ot=ut.update(_),qt=_.material;if(et&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),z.copy(_.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),z.copy(Ot.boundingSphere.center)),z.applyMatrix4(_.matrixWorld).applyMatrix4(It)),Array.isArray(qt)){let Ht=Ot.groups;for(let ce=0,Gt=Ht.length;ce<Gt;ce++){let ee=Ht[ce],xe=qt[ee.materialIndex];xe&&xe.visible&&m.push(_,Ot,xe,Y,z.z,ee)}}else qt.visible&&m.push(_,Ot,qt,Y,z.z,null)}}let Mt=_.children;for(let Ot=0,qt=Mt.length;Ot<qt;Ot++)tt(Mt[Ot],F,Y,et)}function _t(_,F,Y,et){let q=_.opaque,Mt=_.transmissive,Ot=_.transparent;p.setupLightsView(Y),Tt===!0&&Dt.setGlobalState(S.clippingPlanes,Y),et&&bt.viewport(N.copy(et)),q.length>0&&Rt(q,F,Y),Mt.length>0&&Rt(Mt,F,Y),Ot.length>0&&Rt(Ot,F,Y),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function mt(_,F,Y,et){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new xi(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?Ur:gi,minFilter:os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[et.id],Ot=et.viewport||N;Mt.setSize(Ot.z,Ot.w);let qt=S.getRenderTarget();S.setRenderTarget(Mt),S.getClearColor(v),K=S.getClearAlpha(),K<1&&S.setClearColor(16777215,.5),S.clear(),ft&&oe.render(Y);let Ht=S.toneMapping;S.toneMapping=Oi;let ce=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),Tt===!0&&Dt.setGlobalState(S.clippingPlanes,et),Rt(_,Y,et),I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ee=0,xe=F.length;ee<xe;ee++){let ue=F[ee],ze=ue.object,ln=ue.geometry,Ie=ue.material,ae=ue.group;if(Ie.side===fn&&ze.layers.test(et.layers)){let bn=Ie.side;Ie.side=Sn,Ie.needsUpdate=!0,Nt(ze,Y,et,ln,Ie,ae),Ie.side=bn,Ie.needsUpdate=!0,Gt=!0}}Gt===!0&&(I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt))}S.setRenderTarget(qt),S.setClearColor(v,K),ce!==void 0&&(et.viewport=ce),S.toneMapping=Ht}function Rt(_,F,Y){let et=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Mt=_.length;q<Mt;q++){let Ot=_[q],qt=Ot.object,Ht=Ot.geometry,ce=et===null?Ot.material:et,Gt=Ot.group;qt.layers.test(Y.layers)&&Nt(qt,F,Y,Ht,ce,Gt)}}function Nt(_,F,Y,et,q,Mt){_.onBeforeRender(S,F,Y,et,q,Mt),_.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(S,F,Y,et,_,Mt),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=Sn,q.needsUpdate=!0,S.renderBufferDirect(Y,F,et,q,_,Mt),q.side=Vi,q.needsUpdate=!0,S.renderBufferDirect(Y,F,et,q,_,Mt),q.side=fn):S.renderBufferDirect(Y,F,et,q,_,Mt),_.onAfterRender(S,F,Y,et,q,Mt)}function Te(_,F,Y){F.isScene!==!0&&(F=lt);let et=Lt.get(_),q=p.state.lights,Mt=p.state.shadowsArray,Ot=q.state.version,qt=re.getParameters(_,q.state,Mt,F,Y),Ht=re.getProgramCacheKey(qt),ce=et.programs;et.environment=_.isMeshStandardMaterial?F.environment:null,et.fog=F.fog,et.envMap=(_.isMeshStandardMaterial?V:M).get(_.envMap||et.environment),et.envMapRotation=et.environment!==null&&_.envMap===null?F.environmentRotation:_.envMapRotation,ce===void 0&&(_.addEventListener("dispose",de),ce=new Map,et.programs=ce);let Gt=ce.get(Ht);if(Gt!==void 0){if(et.currentProgram===Gt&&et.lightsStateVersion===Ot)return j(_,qt),Gt}else qt.uniforms=re.getUniforms(_),_.onBeforeCompile(qt,S),Gt=re.acquireProgram(qt,Ht),ce.set(Ht,Gt),et.uniforms=qt.uniforms;let ee=et.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ee.clippingPlanes=Dt.uniform),j(_,qt),et.needsLights=Ct(_),et.lightsStateVersion=Ot,et.needsLights&&(ee.ambientLightColor.value=q.state.ambient,ee.lightProbe.value=q.state.probe,ee.directionalLights.value=q.state.directional,ee.directionalLightShadows.value=q.state.directionalShadow,ee.spotLights.value=q.state.spot,ee.spotLightShadows.value=q.state.spotShadow,ee.rectAreaLights.value=q.state.rectArea,ee.ltc_1.value=q.state.rectAreaLTC1,ee.ltc_2.value=q.state.rectAreaLTC2,ee.pointLights.value=q.state.point,ee.pointLightShadows.value=q.state.pointShadow,ee.hemisphereLights.value=q.state.hemi,ee.directionalShadowMap.value=q.state.directionalShadowMap,ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ee.spotShadowMap.value=q.state.spotShadowMap,ee.spotLightMatrix.value=q.state.spotLightMatrix,ee.spotLightMap.value=q.state.spotLightMap,ee.pointShadowMap.value=q.state.pointShadowMap,ee.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=Gt,et.uniformsList=null,Gt}function A(_){if(_.uniformsList===null){let F=_.currentProgram.getUniforms();_.uniformsList=qs.seqWithValue(F.seq,_.uniforms)}return _.uniformsList}function j(_,F){let Y=Lt.get(_);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function G(_,F,Y,et,q){F.isScene!==!0&&(F=lt),I.resetTextureUnits();let Mt=F.fog,Ot=et.isMeshStandardMaterial?F.environment:null,qt=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:sr,Ht=(et.isMeshStandardMaterial?V:M).get(et.envMap||Ot),ce=et.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Gt=!!Y.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),ee=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,ue=!!Y.morphAttributes.color,ze=Oi;et.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ze=S.toneMapping);let ln=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ie=ln!==void 0?ln.length:0,ae=Lt.get(et),bn=p.state.lights;if(Tt===!0&&(it===!0||_!==y)){let Nn=_===y&&et.id===w;Dt.setState(et,_,Nn)}let Ce=!1;et.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==bn.state.version||ae.outputColorSpace!==qt||q.isBatchedMesh&&ae.batching===!1||!q.isBatchedMesh&&ae.batching===!0||q.isBatchedMesh&&ae.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ae.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ae.instancing===!1||!q.isInstancedMesh&&ae.instancing===!0||q.isSkinnedMesh&&ae.skinning===!1||!q.isSkinnedMesh&&ae.skinning===!0||q.isInstancedMesh&&ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ae.instancingMorph===!1&&q.morphTexture!==null||ae.envMap!==Ht||et.fog===!0&&ae.fog!==Mt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==Dt.numPlanes||ae.numIntersection!==Dt.numIntersection)||ae.vertexAlphas!==ce||ae.vertexTangents!==Gt||ae.morphTargets!==ee||ae.morphNormals!==xe||ae.morphColors!==ue||ae.toneMapping!==ze||ae.morphTargetsCount!==Ie)&&(Ce=!0):(Ce=!0,ae.__version=et.version);let Ye=ae.currentProgram;Ce===!0&&(Ye=Te(et,F,q));let ni=!1,gn=!1,Yi=!1,Be=Ye.getUniforms(),An=ae.uniforms;if(bt.useProgram(Ye.program)&&(ni=!0,gn=!0,Yi=!0),et.id!==w&&(w=et.id,gn=!0),ni||y!==_){bt.buffers.depth.getReversed()?(dt.copy(_.projectionMatrix),Wu(dt),Hu(dt),Be.setValue(P,"projectionMatrix",dt)):Be.setValue(P,"projectionMatrix",_.projectionMatrix),Be.setValue(P,"viewMatrix",_.matrixWorldInverse);let Cn=Be.map.cameraPosition;Cn!==void 0&&Cn.setValue(P,k.setFromMatrixPosition(_.matrixWorld)),xt.logarithmicDepthBuffer&&Be.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Be.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,gn=!0,Yi=!0)}if(q.isSkinnedMesh){Be.setOptional(P,q,"bindMatrix"),Be.setOptional(P,q,"bindMatrixInverse");let Nn=q.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Be.setValue(P,"boneTexture",Nn.boneTexture,I))}q.isBatchedMesh&&(Be.setOptional(P,q,"batchingTexture"),Be.setValue(P,"batchingTexture",q._matricesTexture,I),Be.setOptional(P,q,"batchingIdTexture"),Be.setValue(P,"batchingIdTexture",q._indirectTexture,I),Be.setOptional(P,q,"batchingColorTexture"),q._colorsTexture!==null&&Be.setValue(P,"batchingColorTexture",q._colorsTexture,I));let Si=Y.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&le.update(q,Y,Ye),(gn||ae.receiveShadow!==q.receiveShadow)&&(ae.receiveShadow=q.receiveShadow,Be.setValue(P,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(An.envMap.value=Ht,An.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&F.environment!==null&&(An.envMapIntensity.value=F.environmentIntensity),gn&&(Be.setValue(P,"toneMappingExposure",S.toneMappingExposure),ae.needsLights&&vt(An,Yi),Mt&&et.fog===!0&&zt.refreshFogUniforms(An,Mt),zt.refreshMaterialUniforms(An,et,rt,ct,p.state.transmissionRenderTarget[_.id]),qs.upload(P,A(ae),An,I)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(qs.upload(P,A(ae),An,I),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Be.setValue(P,"center",q.center),Be.setValue(P,"modelViewMatrix",q.modelViewMatrix),Be.setValue(P,"normalMatrix",q.normalMatrix),Be.setValue(P,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Nn=et.uniformsGroups;for(let Cn=0,ke=Nn.length;Cn<ke;Cn++){let vs=Nn[Cn];U.update(vs,Ye),U.bind(vs,Ye)}}return Ye}function vt(_,F){_.ambientLightColor.needsUpdate=F,_.lightProbe.needsUpdate=F,_.directionalLights.needsUpdate=F,_.directionalLightShadows.needsUpdate=F,_.pointLights.needsUpdate=F,_.pointLightShadows.needsUpdate=F,_.spotLights.needsUpdate=F,_.spotLightShadows.needsUpdate=F,_.rectAreaLights.needsUpdate=F,_.hemisphereLights.needsUpdate=F}function Ct(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(_,F,Y){Lt.get(_.texture).__webglTexture=F,Lt.get(_.depthTexture).__webglTexture=Y;let et=Lt.get(_);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=Y===void 0,et.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,F){let Y=Lt.get(_);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(_,F=0,Y=0){C=_,D=F,W=Y;let et=!0,q=null,Mt=!1,Ot=!1;if(_){let Ht=Lt.get(_);if(Ht.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(P.FRAMEBUFFER,null),et=!1;else if(Ht.__webglFramebuffer===void 0)I.setupRenderTarget(_);else if(Ht.__hasExternalTextures)I.rebindTextures(_,Lt.get(_.texture).__webglTexture,Lt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ee=_.depthTexture;if(Ht.__boundDepthTexture!==ee){if(ee!==null&&Lt.has(ee)&&(_.width!==ee.image.width||_.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(_)}}let ce=_.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(Ot=!0);let Gt=Lt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?q=Gt[F][Y]:q=Gt[F],Mt=!0):_.samples>0&&I.useMultisampledRTT(_)===!1?q=Lt.get(_).__webglMultisampledFramebuffer:Array.isArray(Gt)?q=Gt[Y]:q=Gt,N.copy(_.viewport),X.copy(_.scissor),Q=_.scissorTest}else N.copy(se).multiplyScalar(rt).floor(),X.copy(te).multiplyScalar(rt).floor(),Q=he;if(bt.bindFramebuffer(P.FRAMEBUFFER,q)&&et&&bt.drawBuffers(_,q),bt.viewport(N),bt.scissor(X),bt.setScissorTest(Q),Mt){let Ht=Lt.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ht.__webglTexture,Y)}else if(Ot){let Ht=Lt.get(_.texture),ce=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.__webglTexture,Y||0,ce)}w=-1},this.readRenderTargetPixels=function(_,F,Y,et,q,Mt,Ot){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Lt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ot!==void 0&&(qt=qt[Ot]),qt){bt.bindFramebuffer(P.FRAMEBUFFER,qt);try{let Ht=_.texture,ce=Ht.format,Gt=Ht.type;if(!xt.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=_.width-et&&Y>=0&&Y<=_.height-q&&P.readPixels(F,Y,et,q,ge.convert(ce),ge.convert(Gt),Mt)}finally{let Ht=C!==null?Lt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(P.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(_,F,Y,et,q,Mt,Ot){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Lt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ot!==void 0&&(qt=qt[Ot]),qt){let Ht=_.texture,ce=Ht.format,Gt=Ht.type;if(!xt.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=_.width-et&&Y>=0&&Y<=_.height-q){bt.bindFramebuffer(P.FRAMEBUFFER,qt);let ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.bufferData(P.PIXEL_PACK_BUFFER,Mt.byteLength,P.STREAM_READ),P.readPixels(F,Y,et,q,ge.convert(ce),ge.convert(Gt),0);let xe=C!==null?Lt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(P.FRAMEBUFFER,xe);let ue=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Vu(P,ue,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Mt),P.deleteBuffer(ee),P.deleteSync(ue),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,F=null,Y=0){_.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,_=arguments[1]);let et=Math.pow(2,-Y),q=Math.floor(_.image.width*et),Mt=Math.floor(_.image.height*et),Ot=F!==null?F.x:0,qt=F!==null?F.y:0;I.setTexture2D(_,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,Ot,qt,q,Mt),bt.unbindTexture()},this.copyTextureToTexture=function(_,F,Y=null,et=null,q=0){_.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,_=arguments[1],F=arguments[2],q=arguments[3]||0,Y=null);let Mt,Ot,qt,Ht,ce,Gt,ee,xe,ue,ze=_.isCompressedTexture?_.mipmaps[q]:_.image;Y!==null?(Mt=Y.max.x-Y.min.x,Ot=Y.max.y-Y.min.y,qt=Y.isBox3?Y.max.z-Y.min.z:1,Ht=Y.min.x,ce=Y.min.y,Gt=Y.isBox3?Y.min.z:0):(Mt=ze.width,Ot=ze.height,qt=ze.depth||1,Ht=0,ce=0,Gt=0),et!==null?(ee=et.x,xe=et.y,ue=et.z):(ee=0,xe=0,ue=0);let ln=ge.convert(F.format),Ie=ge.convert(F.type),ae;F.isData3DTexture?(I.setTexture3D(F,0),ae=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),ae=P.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),ae=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let bn=P.getParameter(P.UNPACK_ROW_LENGTH),Ce=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ye=P.getParameter(P.UNPACK_SKIP_PIXELS),ni=P.getParameter(P.UNPACK_SKIP_ROWS),gn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ze.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ze.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ht),P.pixelStorei(P.UNPACK_SKIP_ROWS,ce),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Gt);let Yi=_.isDataArrayTexture||_.isData3DTexture,Be=F.isDataArrayTexture||F.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let An=Lt.get(_),Si=Lt.get(F),Nn=Lt.get(An.__renderTarget),Cn=Lt.get(Si.__renderTarget);bt.bindFramebuffer(P.READ_FRAMEBUFFER,Nn.__webglFramebuffer),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let ke=0;ke<qt;ke++)Yi&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(_).__webglTexture,q,Gt+ke),_.isDepthTexture?(Be&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(F).__webglTexture,q,ue+ke),P.blitFramebuffer(Ht,ce,Mt,Ot,ee,xe,Mt,Ot,P.DEPTH_BUFFER_BIT,P.NEAREST)):Be?P.copyTexSubImage3D(ae,q,ee,xe,ue+ke,Ht,ce,Mt,Ot):P.copyTexSubImage2D(ae,q,ee,xe,ue+ke,Ht,ce,Mt,Ot);bt.bindFramebuffer(P.READ_FRAMEBUFFER,null),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Be?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(ae,q,ee,xe,ue,Mt,Ot,qt,ln,Ie,ze.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(ae,q,ee,xe,ue,Mt,Ot,qt,ln,ze.data):P.texSubImage3D(ae,q,ee,xe,ue,Mt,Ot,qt,ln,Ie,ze):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,q,ee,xe,Mt,Ot,ln,Ie,ze.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,q,ee,xe,ze.width,ze.height,ln,ze.data):P.texSubImage2D(P.TEXTURE_2D,q,ee,xe,Mt,Ot,ln,Ie,ze);P.pixelStorei(P.UNPACK_ROW_LENGTH,bn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ce),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ye),P.pixelStorei(P.UNPACK_SKIP_ROWS,ni),P.pixelStorei(P.UNPACK_SKIP_IMAGES,gn),q===0&&F.generateMipmaps&&P.generateMipmap(ae),bt.unbindTexture()},this.copyTextureToTexture3D=function(_,F,Y=null,et=null,q=0){return _.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,et=arguments[1]||null,_=arguments[2],F=arguments[3],q=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,F,Y,et,q)},this.initRenderTarget=function(_){Lt.get(_).__webglFramebuffer===void 0&&I.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?I.setTextureCube(_,0):_.isData3DTexture?I.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?I.setTexture2DArray(_,0):I.setTexture2D(_,0),bt.unbindTexture()},this.resetState=function(){D=0,W=0,C=null,bt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Oa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ba=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bl,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new J,Cr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rr=class extends yi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,gr=new J,ks=new J,Os=new J,Bs=new Qt,xr=new Qt,Pd=new Ue,da=new J,vr=new J,ua=new J,ed=new Qt,Jo=new Qt,nd=new Qt,Wa=class extends yn{constructor(t=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new tn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Va(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Cr(n,3,0,!1)),Fs.setAttribute("uv",new Cr(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new Qt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Os.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;fa(da.set(-.5,-.5,0),Os,a,ks,s,r),fa(vr.set(.5,-.5,0),Os,a,ks,s,r),fa(ua.set(.5,.5,0),Os,a,ks,s,r),ed.set(0,0),Jo.set(1,0),nd.set(1,1);let o=t.ray.intersectTriangle(da,vr,ua,!1,gr);if(o===null&&(fa(vr.set(-.5,.5,0),Os,a,ks,s,r),Jo.set(0,1),o=t.ray.intersectTriangle(da,ua,vr,!1,gr),o===null))return;let l=t.ray.origin.distanceTo(gr);l<t.near||l>t.far||e.push({distance:l,point:gr.clone(),uv:Fi.getInterpolation(gr,da,vr,ua,ed,Jo,nd,new Qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function fa(i,t,e,n,s,r){Bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Bs.x-s*Bs.y,xr.y=s*Bs.x+r*Bs.y):xr.copy(Bs),i.copy(t),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(Pd)}var sc=class extends kn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Gn,d=Gn,h,f){super(null,a,o,l,c,d,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new Ue,id=new Ue,pa=[],sd=new vi,kg=new Ue,yr=new Je,_r=new Hi,Pr=class extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),sd.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),_r.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),id.multiplyMatrices(n,Vs),yr.matrixWorld=id,yr.raycast(t,pa);for(let a=0,o=pa.length;a<o;a++){let l=pa[a];l.instanceId=r,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sc(new Float32Array(s*this.count),s,this.count,Lc,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var hs=class extends yi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rd=new Ue,rc=new Ra,ma=new Hi,ga=new J,tr=class extends yn{constructor(t=new tn,e=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;rd.copy(s).invert(),rc.copy(t.ray).applyMatrix4(rd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let x=f,b=u;x<b;x++){let m=c.getX(x);ga.fromBufferAttribute(h,m),ad(ga,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let x=f,b=u;x<b;x++)ga.fromBufferAttribute(h,x),ad(ga,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ad(i,t,e,n,s,r,a){let o=rc.distanceSqToPoint(i);if(o<e){let l=new J;rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var er=class extends kn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],f=n[s+1]-d,u=(a-d)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Qt:new J);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new J,s=[],r=[],a=[],o=new J,l=new Ue;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new J)}r[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(xn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,x))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(xn(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],u*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lr=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Qt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*d-u*h+this.aX,c=f*h+u*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ac=class extends Lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,h){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,u=(o-a)/d-(l-a)/(d+h)+(l-o)/h;f*=d,u*=d,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xa=new J,$o=new Fc,Ko=new Fc,jo=new Fc,oc=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(xa.subVectors(s[0],s[1]).add(s[0]),c=xa);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=xa),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),u),b=Math.pow(h.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(d),u);b<1e-4&&(b=1),x<1e-4&&(x=b),m<1e-4&&(m=b),$o.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,x,b,m),Ko.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,x,b,m),jo.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,x,b,m)}else this.curveType==="catmullrom"&&($o.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),Ko.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),jo.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return n.set($o.calc(l),Ko.calc(l),jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function od(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Og(i,t){let e=1-i;return e*e*t}function Bg(i,t){return 2*(1-i)*i*t}function Vg(i,t){return i*i*t}function Sr(i,t,e,n){return Og(i,t)+Bg(i,e)+Vg(i,n)}function Wg(i,t){let e=1-i;return e*e*e*t}function Hg(i,t){let e=1-i;return 3*e*e*i*t}function Gg(i,t){return 3*(1-i)*i*i*t}function Xg(i,t){return i*i*i*t}function Tr(i,t,e,n,s){return Wg(i,t)+Hg(i,e)+Gg(i,n)+Xg(i,s)}var Ha=class extends Jn{constructor(t=new Qt,e=new Qt,n=new Qt,s=new Qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends Jn{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y),Tr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Jn{constructor(t=new Qt,e=new Qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Qt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends Jn{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Jn{constructor(t=new Qt,e=new Qt,n=new Qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends Jn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y),Sr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Qt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(od(o,l.x,c.x,d.x,h.x),od(o,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Qt().fromArray(s))}return this}},ld=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:oc,CubicBezierCurve:Ha,CubicBezierCurve3:lc,EllipseCurve:Lr,LineCurve:Ga,LineCurve3:cc,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:hc,SplineCurve:qa}),dc=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ld[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ld[s.type]().fromJSON(s))}return this}},uc=class extends dc{constructor(t){super(),this.type="Path",this.currentPoint=new Qt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ga(this.currentPoint.clone(),new Qt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xa(this.currentPoint.clone(),new Qt(t,e),new Qt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ha(this.currentPoint.clone(),new Qt(t,e),new Qt(n,s),new Qt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Lr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fc=class i extends tn{constructor(t=[new Qt(0,-.5),new Qt(.5,0),new Qt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=xn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/e,h=new J,f=new Qt,u=new J,x=new J,b=new J,m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,u.x=p*1,u.y=-m,u.z=p*0,b.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(b.x,b.y,b.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.x+=b.x,u.y+=b.y,u.z+=b.z,u.normalize(),l.push(u.x,u.y,u.z),b.copy(x)}for(let E=0;E<=e;E++){let T=n+E*d*s,S=Math.sin(T),$=Math.cos(T);for(let D=0;D<=t.length-1;D++){h.x=t[D].x*S,h.y=t[D].y,h.z=t[D].x*$,a.push(h.x,h.y,h.z),f.x=E/e,f.y=D/(t.length-1),o.push(f.x,f.y);let W=l[3*D+0]*S,C=l[3*D+1],w=l[3*D+0]*$;c.push(W,C,w)}}for(let E=0;E<e;E++)for(let T=0;T<t.length-1;T++){let S=T+E*t.length,$=S,D=S+t.length,W=S+t.length+1,C=S+1;r.push($,D,C),r.push(W,C,D)}this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ya=class i extends fc{constructor(t=1,e=1,n=4,s=8){let r=new uc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Dr=class i extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new J,d=new Qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let u=n+h/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[f]/t+1)/2,d.y=(a[f+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nr=class i extends tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],f=[],u=[],x=0,b=[],m=n/2,p=0;E(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(u,2));function E(){let S=new J,$=new J,D=0,W=(e-t)/n;for(let C=0;C<=r;C++){let w=[],y=C/r,N=y*(e-t)+t;for(let X=0;X<=s;X++){let Q=X/s,v=Q*l+o,K=Math.sin(v),H=Math.cos(v);$.x=N*K,$.y=-y*n+m,$.z=N*H,h.push($.x,$.y,$.z),S.set(K,W,H).normalize(),f.push(S.x,S.y,S.z),u.push(Q,1-y),w.push(x++)}b.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let y=b[w][C],N=b[w+1][C],X=b[w+1][C+1],Q=b[w][C+1];(t>0||w!==0)&&(d.push(y,N,Q),D+=3),(e>0||w!==r-1)&&(d.push(N,X,Q),D+=3)}c.addGroup(p,D,0),p+=D}function T(S){let $=x,D=new Qt,W=new J,C=0,w=S===!0?t:e,y=S===!0?1:-1;for(let X=1;X<=s;X++)h.push(0,m*y,0),f.push(0,y,0),u.push(.5,.5),x++;let N=x;for(let X=0;X<=s;X++){let v=X/s*l+o,K=Math.cos(v),H=Math.sin(v);W.x=w*H,W.y=m*y,W.z=w*K,h.push(W.x,W.y,W.z),f.push(0,y,0),D.x=K*.5+.5,D.y=H*.5*y+.5,u.push(D.x,D.y),x++}for(let X=0;X<s;X++){let Q=$+X,v=N+X;S===!0?d.push(v,v+1,Q):d.push(v+1,v,Q),C+=3}c.addGroup(p,C,S===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ds=class i extends nr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class i extends tn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let T=new J,S=new J,$=new J;for(let D=0;D<e.length;D+=3)u(e[D+0],T),u(e[D+1],S),u(e[D+2],$),l(T,S,$,E)}function l(E,T,S,$){let D=$+1,W=[];for(let C=0;C<=D;C++){W[C]=[];let w=E.clone().lerp(S,C/D),y=T.clone().lerp(S,C/D),N=D-C;for(let X=0;X<=N;X++)X===0&&C===D?W[C][X]=w:W[C][X]=w.clone().lerp(y,X/N)}for(let C=0;C<D;C++)for(let w=0;w<2*(D-C)-1;w++){let y=Math.floor(w/2);w%2===0?(f(W[C][y+1]),f(W[C+1][y]),f(W[C][y])):(f(W[C][y+1]),f(W[C+1][y+1]),f(W[C+1][y]))}}function c(E){let T=new J;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(E),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function d(){let E=new J;for(let T=0;T<r.length;T+=3){E.x=r[T+0],E.y=r[T+1],E.z=r[T+2];let S=m(E)/2/Math.PI+.5,$=p(E)/Math.PI+.5;a.push(S,1-$)}x(),h()}function h(){for(let E=0;E<a.length;E+=6){let T=a[E+0],S=a[E+2],$=a[E+4],D=Math.max(T,S,$),W=Math.min(T,S,$);D>.9&&W<.1&&(T<.2&&(a[E+0]+=1),S<.2&&(a[E+2]+=1),$<.2&&(a[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function u(E,T){let S=E*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function x(){let E=new J,T=new J,S=new J,$=new J,D=new Qt,W=new Qt,C=new Qt;for(let w=0,y=0;w<r.length;w+=9,y+=6){E.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),D.set(a[y+0],a[y+1]),W.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),$.copy(E).add(T).add(S).divideScalar(3);let N=m($);b(D,y+0,E,N),b(W,y+2,T,N),b(C,y+4,S,N)}}function b(E,T,S,$){$<0&&E.x===1&&(a[T]=E.x-1),S.x===0&&S.z===0&&(a[T]=$/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Tn=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var us=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ja=class i extends tn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],d=[],h=t,f=(e-t)/s,u=new J,x=new Qt;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=h*Math.cos(p),u.y=h*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),x.x=(u.x/e+1)/2,x.y=(u.y/e+1)/2,d.push(x.x,x.y)}h+=f}for(let b=0;b<s;b++){let m=b*(n+1);for(let p=0;p<n;p++){let E=p+m,T=E,S=E+n+1,$=E+n+2,D=E+1;o.push(T,S,D),o.push(S,$,D)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var On=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new J,f=new J,u=[],x=[],b=[],m=[];for(let p=0;p<=n;p++){let E=[],T=p/n,S=0;p===0&&a===0?S=.5/e:p===n&&l===Math.PI&&(S=-.5/e);for(let $=0;$<=e;$++){let D=$/e;h.x=-t*Math.cos(s+D*r)*Math.sin(a+T*o),h.y=t*Math.cos(a+T*o),h.z=t*Math.sin(s+D*r)*Math.sin(a+T*o),x.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),m.push(D+S,1-T),E.push(c++)}d.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let T=d[p][E+1],S=d[p][E],$=d[p+1][E],D=d[p+1][E+1];(p!==0||a>0)&&u.push(T,S,D),(p!==n-1||l<Math.PI)&&u.push(S,$,D)}this.setIndex(u),this.setAttribute("position",new Ne(x,3)),this.setAttribute("normal",new Ne(b,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fs=class i extends tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],d=new J,h=new J,f=new J;for(let u=0;u<=n;u++)for(let x=0;x<=s;x++){let b=x/s*r,m=u/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(b),h.y=(t+e*Math.cos(m))*Math.sin(b),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let x=1;x<=s;x++){let b=(s+1)*u+x-1,m=(s+1)*(u-1)+x-1,p=(s+1)*(u-1)+x,E=(s+1)*u+x;a.push(b,m,E),a.push(m,p,E)}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ps=class extends yi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bd,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function va(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oh:r=t,o=2*e-n;break;case lh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:a=t,l=2*n-e;break;case lh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),b=x*x,m=b*x,p=-f*m+2*f*b-f*x,E=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*x+1,T=(-1-u)*m+(1.5+u)*b+.5*x,S=u*m-u*b;for(let $=0;$!==o;++$)r[$]=p*a[d+$]+E*a[c+$]+T*a[l+$]+S*a[h+$];return r}},mc=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),h=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*d;return r}},gc=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return _o}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,u=h+n;for(let x=0;x!==n;++x){let b=e[h+x];if(b!==e[f+x]||b!==e[u+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[h+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ol;var ms=class extends ti{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Sa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends ti{};xc.prototype.ValueTypeName="color";var vc=class extends ti{};vc.prototype.ValueTypeName="number";var yc=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)Xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},$a=class extends ti{InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ti{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Sa;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends ti{};_c.prototype.ValueTypeName="vector";var bc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=c.length;h<f;h+=2){let u=c[h],x=c[h+1];if(u.global&&(u.lastIndex=0),u.test(d))return x}return null}}},Yg=new bc,Mc=class{constructor(t){this.manager=t!==void 0?t:Yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ka=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ja=class extends Ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Qo=new Ue,cd=new J,hd=new J,wc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(cd),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Sc=class extends wc{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Sc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kc="\\[\\]\\.:\\/",Zg=new RegExp("["+kc+"]","g"),Oc="[^"+kc+"]",Jg="[^"+kc.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",Oc),Kg=/(WCOD+)?/.source.replace("WCOD",Jg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),tx=new RegExp("^"+$g+Kg+jg+Qg+"$"),ex=["material","materials","bones","map"],Tc=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(t){let e=tx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Tc;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ox=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ec);function Dd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new tn,c=0;for(let d=0;d<i.length;++d){let h=i[d],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(h.morphAttributes[u])}if(t){let u;if(e)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,d),c+=u}}if(e){let d=0,h=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let x=0;x<u.count;++x)h.push(u.getX(x)+d);d+=i[f].attributes.position.count}l.setIndex(h)}for(let d in r){let h=Ld(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(let d in a){let h=a[d][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<h;++f){let u=[];for(let b=0;b<a[d].length;++b)u.push(a[d][b][f]);let x=Ld(u);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(x)}}return l}function Ld(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let a=new t(r),o=new Qe(a,e,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let h=l/e;for(let f=0,u=d.count;f<u;f++)for(let x=0;x<e;x++){let b=d.getComponent(f,x);o.setComponent(f+h,x,b)}}else a.set(d.array,l);l+=d.count*e}return s!==void 0&&(o.gpuType=s),o}var Yn=118,dn=-1.25,je={town:[0,0,"เมืองลูมินาร์"],meadow:[6,62,"ทุ่งลมพลิ้ว"],forest:[-22,-66,"ป่าเรืองแสง"],lake:[-66,14,"ทะเลสาบคราม"],peak:[70,-64,"ยอดเขาเมฆ"],king:[44,82,"ลานราชาปุกปุย"],camp:[-54,66,"ค่ายนักผจญภัย"],ruin:[84,14,"วิหารดาวเก่า"]};function xs(i){return()=>(i=i*1664525+1013904223>>>0,i/4294967296)}var so=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Vc(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(so(e,n)*(1-a)+so(e+1,n)*a)*(1-o)+(so(e,n+1)*(1-a)+so(e+1,n+1)*a)*o}var pn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));function Xt(i,t){let e=Math.hypot(i,t),n=pn(22,46,e),s=(Vc(i*.035+9,t*.035)*.7+Vc(i*.09,t*.09+4)*.3-.38)*8.5;s=Math.max(-.5,s)*n;let r=Math.hypot(i-70,t+64);s+=17*Math.exp(-r*r/620);let a=Math.hypot(i-44,t-82);s=s*pn(8,17,a)+.6*(1-pn(8,17,a));let o=Math.hypot(i+54,t-66),l=Math.hypot(i-84,t-14);s=s*pn(8,16,o)+.7*(1-pn(8,16,o)),s=s*pn(14,24,l)+1.2*(1-pn(14,24,l));let c=Math.hypot(i+66,(t-14)*1.15);return s=s*pn(17,33,c)-4.2*(1-pn(12,31,c)),s+pn(Yn-12,Yn+6,e)*15}var Bc=(i,t)=>{let e=Math.abs(i-Math.sin(t*.06)*3*pn(18,40,Math.abs(t))),n=t>8&&t<74?e:99,s=t<-8&&t>-72?Math.abs(i+(t+8)*-.33):99,r=i<-8&&i>-46?Math.abs(t-(i+8)*-.3):99,a=i>8&&i<62&&t<4?Math.abs(t+(i-8)*.98):99;return Math.min(n,s,r,a)},De={},Ud=[];function Nd(){return De.v=new ps({vertexColors:!0}),De.f=new ps({vertexColors:!0,flatShading:!0}),De.glow=new Dn({vertexColors:!0}),Ud=[De.v,De.f,De.glow],Ud}var zr=new fe;function R(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1){i=i.index?i.toNonIndexed():i;for(let f of Object.keys(i.attributes))f!=="position"&&f!=="normal"&&i.deleteAttribute(f);let c=Array.isArray(l)?l:[l,l,l];i.applyMatrix4(new Ue().compose(new J(e,n,s),new Xn().setFromEuler(new Ln(r,a,o)),new J(...c))),zr.set(t);let d=i.attributes.position.count,h=new Float32Array(d*3);for(let f=0;f<d;f++)h[f*3]=zr.r,h[f*3+1]=zr.g,h[f*3+2]=zr.b;return i.setAttribute("color",new Qe(h,3)),i}var _i=i=>{let t=Dd(i);return i.forEach(e=>e.dispose()),t},Ve=(i,t=De.v,e=!0)=>{let n=new Je(_i(i),t);return n.castShadow=e,n},$t=(i,t=14)=>new On(i,t,Math.max(6,t*.7|0)),Se=(i,t,e)=>new cs(i,t,e),_e=(i,t,e,n=10)=>new nr(i,t,e,n),Me=(i,t,e=8)=>new ds(i,t,e),nn=(i,t)=>new Ya(i,t,5,12),sn=(i,t,e=6.2832)=>new fs(i,t,8,26,e),Pe=(i,t=0)=>new us(i,t);function En(i,t={}){let e=document.createElement("canvas"),n=e.getContext("2d"),s=(t.w||600)+' 40px system-ui,"Noto Sans Thai",sans-serif';n.font=s;let r=t.img,a=Math.ceil(n.measureText(i).width)+44+(r?58:0);e.width=a,e.height=68,n.font=s,n.fillStyle=t.bg||"rgba(20,22,27,.72)",n.beginPath(),n.roundRect(2,2,a-4,64,32),n.fill(),n.strokeStyle="rgba(255,255,255,.28)",n.lineWidth=2,n.stroke();let o=22;if(r){n.save(),n.beginPath(),n.arc(34,34,27,0,7),n.clip();try{n.drawImage(r,7,7,54,54)}catch{}n.restore(),o=72}n.fillStyle=t.c||"#fff",n.textBaseline="middle",n.fillText(i,o,36);let l=new er(e);l.colorSpace=Fn;let c=new Wa(new Rr({map:l,depthWrite:!1,fog:!1})),d=t.s||.0085;return c.scale.set(a*d,68*d,1),c.center.set(.5,0),c.renderOrder=5,c}function zd(i,t){let e={solid:new Map,up:[],nodes:[],lamps:[],npc:[],U:{t:{value:0}}},n=xs(20261),s=new Ue,r=new Xn,a=new Ln,o=new J,l=new J,c=(k,z)=>(Math.floor(k/8)+40)*100+Math.floor(z/8)+40;e.add=(k,z,lt,ft=99)=>{for(let yt=-1;yt<2;yt++)for(let P=-1;P<2;P++){let kt=c(k+yt*8,z+P*8);e.solid.has(kt)||e.solid.set(kt,[]),e.solid.get(kt).push([k,z,lt,ft])}},e.near=(k,z)=>e.solid.get(c(k,z))||[];{let lt=new Gi(300,300,150,150);lt.rotateX(-Math.PI/2);let ft=lt.attributes.position,yt=new Float32Array(ft.count*3),P=new fe,kt=new fe;for(let xt=0;xt<ft.count;xt++){let bt=ft.getX(xt),ie=ft.getZ(xt),Lt=Xt(bt,ie),I=Math.hypot(bt,ie),M=Vc(bt*.12,ie*.12);ft.setY(xt,Lt),P.set("#6fbf5a").lerp(kt.set("#93d46a"),M);let V=1-pn(20,46,Math.hypot(bt+22,ie+66));if(P.lerp(kt.set("#3f8a62"),V*.85),Lt>6&&P.lerp(kt.set("#9a94a6"),pn(6,10,Lt)),Lt>12&&P.lerp(kt.set("#d9e2f4"),pn(12,14.5,Lt)),Lt<-.25&&P.lerp(kt.set("#ecd9a4"),pn(-.25,-.95,- -Lt)||pn(.25,.95,-Lt)),I>21){let ht=Bc(bt,ie);ht<3&&P.lerp(kt.set("#dcc08d"),1-pn(1.3,3,ht))}else P.set(Math.floor(bt/2)+Math.floor(ie/2)&1?"#cfc6d9":"#c3b9d1").lerp(kt.set("#e9d9b8"),pn(16,21,I)*.8);yt[xt*3]=P.r,yt[xt*3+1]=P.g,yt[xt*3+2]=P.b}lt.setAttribute("color",new Qe(yt,3)),lt.computeVertexNormals();let Et=new Je(lt,De.f);Et.receiveShadow=!0,i.add(Et)}{let k=new Dr(36,40);k.rotateX(-Math.PI/2);let z=new ps({color:"#4fb7e8",transparent:!0,opacity:.8,emissive:"#0d4f7a",emissiveIntensity:.35});z.onBeforeCompile=ft=>{ft.uniforms.uT=e.U.t,ft.vertexShader=`uniform float uT;
`+ft.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=sin(position.x*.5+uT*1.4)*.07+cos(position.z*.6+uT)*.06;`)};let lt=new Je(k,z);lt.position.set(-66,dn,14),i.add(lt)}let d=(k,z,lt)=>{let ft=Math.hypot(k,z);return!(ft<27||ft>Yn+2||Bc(k,z)<2.6+lt||Xt(k,z)<-.4||Math.hypot(k-44,z-82)<17||Math.hypot(k+54,z-66)<10||Math.hypot(k-84,z-14)<16)};function h(k,z,lt,ft,yt={}){let P=new Pr(k,z,lt),kt=0;for(let Et=0;kt<lt&&Et<lt*14;Et++){let xt=ft();if(!xt||!d(xt[0],xt[1],yt.r||0))continue;let bt=(yt.s0||.8)+n()*(yt.s1||.6),ie=Xt(xt[0],xt[1]);a.set(0,n()*6.28,(n()-.5)*(yt.tilt||.08)),s.compose(o.set(xt[0],ie-(yt.sink||.05),xt[1]),r.setFromEuler(a),l.set(bt,bt*(.9+n()*.25),bt)),P.setMatrixAt(kt,s),yt.tint&&P.setColorAt(kt,zr.set(yt.tint[n()*yt.tint.length|0])),yt.r&&e.add(xt[0],xt[1],yt.r*bt,yt.top?yt.top*bt:99),kt++}return P.count=kt,P.castShadow=!!yt.sh,P.instanceMatrix.needsUpdate=!0,P.computeBoundingSphere(),i.add(P),P}let f=()=>{let k=n()*6.283,z=28+Math.sqrt(n())*(Yn-26);return[Math.cos(k)*z,Math.sin(k)*z]},u=(k,z)=>()=>{let lt=n()*6.283,ft=Math.sqrt(n())*z;return[je[k][0]+Math.cos(lt)*ft,je[k][1]+Math.sin(lt)*ft]},x=_i([R(_e(.16,.26,1.7,7),"#8a5a3c",0,.85),R(Pe(1.05,1),"#5fbf62",0,2.5,0,0,0,0,[1,.92,1]),R(Pe(.72,1),"#7ad672",.55,3.1,.2),R(Pe(.66,1),"#4fae58",-.55,2.9,-.25)]),b=_i([R(_e(.14,.24,1.2,7),"#7a4f38",0,.6),R(Me(1.15,1.7),"#2f8f6b",0,1.8),R(Me(.92,1.5),"#3aa57a",0,2.7),R(Me(.62,1.3),"#4dbb8c",0,3.6)]),m=_i([R(_e(.15,.24,1.6,7),"#7b5360",0,.8),R(Pe(1.05,1),"#ffb3d1",0,2.4),R(Pe(.7,1),"#ffcfe2",.5,3,.2),R(Pe(.62,1),"#ff9cc4",-.5,2.8,-.2)]),p=t.lv,E=()=>{let k=f();return Math.hypot(k[0]+22,k[1]+66)>40&&Xt(k[0],k[1])<7?k:null};h(x,De.f,120,E,{r:.45,sh:1}),h(m,De.f,46,E,{r:.42,sh:1}),h(b,De.f,170,()=>n()<.75?u("forest",40)():u("peak",34)(),{r:.42,sh:1,s0:.9,s1:.9});let T=_i([R(_e(.13,.2,.9,8),"#f5ecd8",0,.45),R(new On(.62,14,8,0,6.2832,0,1.6),"#66e6ff",0,.82,0,0,0,0,[1,.8,1]),R($t(.09,6),"#eaffff",.3,1.2,.25),R($t(.07,6),"#eaffff",-.32,1.14,.2)]);h(T,De.glow,46,u("forest",38),{r:.3,s0:.6,s1:1.6}),h(_i([R(new Tn(.7,0),"#9f9aad",0,.3,0,.3,.2,0,[1.2,.8,1])]),De.f,70,f,{r:.75,s0:.5,s1:1.1,sh:1,top:.95}),h(_i([R(_e(.015,.02,.34,4),"#4d9b4a",0,.17),R(Pe(.1,0),"#ffffff",0,.38),R(Pe(.045,0),"#ffd84d",0,.44)]),De.v,[150,260,420,520][p],E,{tint:["#ffd1dc","#ffe9a8","#cfe3ff","#e4d1ff","#ffffff"],s0:.8,s1:.8});{let k=new tn,z=[];for(let yt=0;yt<5;yt++){let P=yt*1.26,kt=Math.cos(P)*.1,Et=Math.sin(P)*.1,xt=.28+yt%3*.09,bt=Math.cos(P+1)*.035,ie=Math.sin(P+1)*.035;z.push(kt-bt,0,Et-ie,kt+bt,0,Et+ie,kt*1.9,xt,Et*1.9)}k.setAttribute("position",new Ne(z,3));let lt=new Float32Array(z.length);for(let yt=1;yt<lt.length;yt+=3)lt[yt]=1;k.setAttribute("normal",new Qe(lt,3));let ft=new ps({color:"#7fce5e",side:fn});ft.onBeforeCompile=yt=>{yt.uniforms.uT=e.U.t,yt.vertexShader=`uniform float uT;
`+yt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float wv=sin(uT*1.8+instanceMatrix[3][0]*.35+instanceMatrix[3][2]*.3)*.16*position.y*3.;transformed.x+=wv;transformed.z+=wv*.5;`)},h(k,ft,[0,1600,3600,5200][p],()=>{let yt=f();return Xt(yt[0],yt[1])<6?yt:null},{s0:.9,s1:1,tint:["#ffffff","#e8ffd0","#cfeebb"]})}let S=[],$=[];S.push(R(_e(3.3,3.5,.5,26),"#e9e3f2",0,.25),R(_e(.45,.7,1.6,12),"#e9e3f2",0,1),R(_e(1.35,.5,.3,18),"#d9d0ea",0,1.8),R(Pe(.42,0),"#a78bfa",0,2.6)),$.push(R(_e(2.9,2.9,.06,26),"#78d6ff",0,.5),R(_e(1.15,1.15,.05,18),"#a8ecff",0,1.97)),e.add(0,0,3.55,1);function D(k,z,lt,ft){let yt=new Ue().makeRotationY(lt).setPosition(k,0,z),P=[],kt=[],Et=ft.w||6,xt=ft.h||3.6,bt=ft.d||5;P.push(R(Se(Et+.5,.35,bt+.5),"#bdb3cc",0,.17),R(Se(Et,xt,bt),ft.wall,0,xt/2+.3));for(let V of[-1,1])for(let ht of[-1,1])P.push(R(Se(.28,xt+.1,.28),"#8b6a55",V*Et/2,xt/2+.3,ht*bt/2));let ie=new nr(.01,1,1,4,1);P.push(R(ie,ft.roof,0,xt+.3+(ft.rh||2.1)/2,0,0,Math.PI/4,0,[Et*.82,ft.rh||2.1,Et*.82].map((V,ht)=>ht===1?V:V*1.02))),P.push(R(Se(1.25,2.1,.16),"#7c5340",0,1.35,bt/2+.02),R(Se(1.6,.22,.9),ft.roof,0,2.65,bt/2+.4)),P.push(R(_e(.18,.22,1,6),"#9a8fa8",Et*.28,xt+1.7,-bt*.2)),kt.push(R($t(.06,6),"#ffe08a",.42,1.35,bt/2+.14));for(let V of[-1,1])P.push(R(Se(1.15,1.15,.1),"#fff7ea",V*Et*.32,2,bt/2+.02)),kt.push(R(Se(.9,.9,.12),"#ffdf8f",V*Et*.32,2,bt/2+.04)),kt.push(R(Se(.12,.9,.9),"#ffdf8f",V*Et/2+V*.02,2,0)),P.push(R(Se(1.2,.28,.34),"#8b6a55",V*Et*.32,1.28,bt/2+.2),R(Pe(.16,0),"#ff8fb8",V*Et*.32-.3,1.5,bt/2+.24),R(Pe(.16,0),"#ffd166",V*Et*.32+.1,1.52,bt/2+.24),R(Pe(.15,0),"#8be28b",V*Et*.32+.4,1.48,bt/2+.24));ft.tower&&P.push(R(_e(1.25,1.4,xt+3.4,10),ft.wall,-Et/2,(xt+3.4)/2,-bt/4),R(Me(1.8,2.8,10),ft.roof,-Et/2,xt+4.8,-bt/4)),P.forEach(V=>V.applyMatrix4(yt)),kt.forEach(V=>V.applyMatrix4(yt)),S.push(...P),$.push(...kt);for(let V of[-Et/4,Et/4]){let ht=o.set(V,0,0).applyMatrix4(yt);e.add(ht.x,ht.z,Math.max(bt,Et/2)*.56)}if(ft.tower){let V=o.set(-Et/2,0,-bt/4).applyMatrix4(yt);e.add(V.x,V.z,1.5)}let Lt=En(ft.name,{s:.013,w:700}),I=o.set(0,xt+2.9+(ft.tower?.4:0),bt/2).applyMatrix4(yt);Lt.position.copy(I),i.add(Lt);let M=o.set(0,0,bt/2+1.7).applyMatrix4(yt);e.npc.push({id:ft.id,x:M.x,z:M.z,ry:lt})}let W=(k,z)=>{let lt=k*Math.PI/180;return[Math.sin(lt)*z,-Math.cos(lt)*z,-lt+Math.PI*0]};[[-38,{id:"guild",name:"หอนักผจญภัย",wall:"#f3e6d3",roof:"#5b6fd6",w:7.4,h:4.4,rh:2.6,tower:1}],[38,{id:"smith",name:"โรงตีเหล็กลุงค้อน",wall:"#e2d5cd",roof:"#c4574b"}],[-72,{id:"witch",name:"ร้านยาแม่มดน้อย",wall:"#eadcf5",roof:"#8a4fc7"}],[90,{id:"wear",name:"ห้องเสื้อดาวตก",wall:"#ffe3ef",roof:"#e2659c"}],[145,{id:"pet",name:"บ้านสัตว์เลี้ยง",wall:"#e4f5df",roof:"#3fa27a"}]].forEach(([k,z])=>{let[lt,ft]=W(k,17.5);D(lt,ft,Math.atan2(-lt,-ft),z)});for(let k=0;k<10;k++){let z=k/10*6.283+.31,lt=Math.cos(z)*10.6,ft=Math.sin(z)*10.6;S.push(R(_e(.07,.11,2.6,6),"#5c5470",lt,1.3,ft),R(_e(.24,.06,.16,6),"#5c5470",lt,2.62,ft),R(Me(.3,.28,6),"#5c5470",lt,3.12,ft)),$.push(R($t(.2,8),"#ffe29a",lt,2.85,ft)),e.add(lt,ft,.2)}for(let k=0;k<6;k++){let z=k/6*6.283,lt=Math.cos(z)*6.2,ft=Math.sin(z)*6.2,yt=new Ue().makeRotationY(-z).setPosition(lt,0,ft),P=[R(Se(.55,.1,1.7),"#a8734e",0,.5),R(Se(.1,.5,1.7),"#a8734e",.28,.8),R(Se(.4,.5,.12),"#6d6480",0,.25,.6),R(Se(.4,.5,.12),"#6d6480",0,.25,-.6)];P.forEach(kt=>kt.applyMatrix4(yt)),S.push(...P),e.add(lt,ft,.75,.9)}for(let[k,z,lt]of[[0,24,0],[-5.3,-24,0],[-24,4.8,1.57]]){let ft=new Ue().makeRotationY(lt).setPosition(k,Xt(k,z),z),yt=[R(_e(.5,.6,4.6,8),"#cfc4dd",-3,2.3),R(_e(.5,.6,4.6,8),"#cfc4dd",3,2.3),R(Se(7.4,.7,.8),"#5b6fd6",0,4.8),R(Me(.75,1.2,8),"#5b6fd6",-3,5.7),R(Me(.75,1.2,8),"#5b6fd6",3,5.7),R(Pe(.4,0),"#ffd166",0,5.6)];yt.forEach(P=>P.applyMatrix4(ft)),S.push(...yt);for(let P of[-3,3]){let kt=o.set(P,0,0).applyMatrix4(ft);e.add(kt.x,kt.z,.7)}}let C=Ve(S,De.v);C.receiveShadow=!0,i.add(C),i.add(Ve($,De.glow,!1));{let k=new vn,z=Ve([R(sn(1.75,.2),"#c4b5fd"),R(sn(1.98,.06),"#7dd3fc"),R(Pe(.24,0),"#fde68a",0,1.98)],De.glow,!1),lt=new Je(new Dr(1.62,32),new qn({transparent:!0,side:fn,uniforms:{uT:e.U.t},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float uT;void main(){float r=length(p)/1.62,a=atan(p.y,p.x),s=sin(a*3.+r*9.-uT*3.)*.5+.5;vec3 c=mix(vec3(.45,.3,1.),vec3(.35,.9,1.),s);c=mix(c,vec3(1.),pow(1.-r,3.));gl_FragColor=vec4(c,.55+.35*s);}"}));k.add(z,lt);let[ft,yt]=W(-143,15.5);k.position.set(ft,2.15,yt),k.rotation.y=Math.atan2(-ft,-yt),i.add(k);let P=Ve([R(_e(2.3,2.6,.3,18),"#d9d0ea",ft,.15,yt)]);i.add(P);let kt=En("ประตูมิติ",{s:.012});kt.position.set(ft,4.5,yt),i.add(kt),e.gate={x:ft,z:yt},e.up.push(Et=>{z.rotation.z=Et*.5,k.position.y=2.15+Math.sin(Et*1.3)*.08})}[["meadow",0,27],["forest",-5.5,-27.5],["lake",-27,7.8],["peak",19,-15]].forEach(([k,z,lt])=>{let ft=Xt(z+2.4,lt),yt=Ve([R(_e(.07,.09,1.5,6),"#7c5340",z+2.4,ft+.75,lt)]);i.add(yt);let P=En(je[k][2],{s:.0075});P.position.set(z+2.4,ft+1.5,lt),i.add(P)});{let k=[];for(let z=0;z<12;z++){let lt=z/12*6.283,ft=44+Math.cos(lt)*13.5,yt=82+Math.sin(lt)*13.5;z%3!==2&&(k.push(R(new Tn(.9,0),"#b9adc9",ft,Xt(ft,yt)+.6,yt,lt,lt,0,[1,1.9,1])),e.add(ft,yt,1,2.6))}i.add(Ve(k,De.f))}let w=(k,z,lt,ft,yt)=>{let P=new Ue().makeRotationY(yt).setPosition(z,lt,ft);return k.forEach(kt=>kt.applyMatrix4(P)),k},y=[],N=[];function X(k,z,lt,ft,yt,P){let kt=Xt(k,z),Et=[R(Se(2.7,.9,.8),"#a8734e",0,.45,.1),R(Se(2.9,.1,1),"#8b5e3f",0,.93,.1)];for(let xt of[-1.3,1.3])for(let bt of[-.5,.55])Et.push(R(_e(.05,.06,2.3,6),"#8b5e3f",xt,1.15,bt));for(let xt=0;xt<6;xt++)Et.push(R(Se(.5,.07,1.75),xt%2?ft:yt,-1.25+xt*.5,2.36,.08,.22));P.forEach((xt,bt)=>Et.push(R(Pe(.15,1),xt,-.95+bt*.38,1.1,.22+bt%2*.12))),y.push(...w(Et,k,kt,z,lt)),e.add(k,z,1.35,2.2)}let Q=(k,z,lt,ft,yt,P,kt)=>{let[Et,xt]=W(k,z),bt=Math.atan2(-Et,-xt),ie=(z-1.7)/z;if(X(Et,xt,bt,ft,yt,P),lt&&e.npc.push({id:lt,x:Et*ie+Math.cos(bt)*.9,z:xt*ie-Math.sin(bt)*.9,ry:bt}),kt){let Lt=En(kt,{s:.0105,w:700});Lt.position.set(Et,Xt(Et,xt)+2.75,xt),i.add(Lt)}return[Et,xt]};Q(64,14.4,"cook","#ff9d6b","#fff1dd",["#e8b06a","#ffd166","#ff7b7b","#e8b06a","#8be28b"],"ครัวอุ่นใจ"),Q(117,14.6,"box","#9a87ff","#efe9ff",["#8ff3ff","#c4b5fd","#ffd166","#8ff3ff","#c4b5fd"],"คลังเมจิก"),Q(13,15.2,"trade","#4fc8a4","#e9fff5",["#ff8fb8","#8be9ff","#ffd166","#a78bfa","#8be28b"],"พ่อค้าเร่"),e.stalls=[Q(163,15.4,"mart","#5ea6ff","#eaf4ff",["#ffd166","#ff8fb8","#8be28b","#8be9ff","#ffd166"],"ตลาดผู้เล่น"),Q(-163,15.4,"","#f06fba","#ffeaf5",["#8be9ff","#ffd166","#a78bfa","#ff8fb8","#8be28b"]),Q(-120,15.6,"","#f4bb4e","#fff6df",["#ff8fb8","#8be28b","#8be9ff","#ffd166","#a78bfa"])];let v=-36;for(;v>-62&&Xt(v,14)>dn+.12;)v-=.25;let K=dn+.72;e.deck={x0:v-11,x1:v+2.4,z0:12.6,z1:15.4,y:K},e.gy=(k,z)=>{let lt=e.deck,ft=Xt(k,z);return k>lt.x0&&k<lt.x1&&z>lt.z0&&z<lt.z1?Math.max(ft,lt.y):ft};for(let k=0;k<27;k++)y.push(R(Se(.46,.1,2.7),k%2?"#a8734e":"#b98258",v+2.2-k*.5,K-.05,14));for(let k=0;k<5;k++)for(let z of[-1.25,1.25])y.push(R(_e(.1,.12,3.4,7),"#7c5340",v+1.6-k*3.05,K-1.1,14+z));y.push(R(_e(.3,.34,.6,10),"#8b6a55",v-10.2,K+.3,13.2),R(Se(.8,.5,.6),"#a8734e",v-8.6,K+.25,14.9)),e.npc.push({id:"fish",x:v+4.2,z:16.4,ry:-1.9});{let k=En("ท่าตกปลา",{s:.0095});k.position.set(v+3,Xt(v+3,12)+2,11.8),i.add(k)}{let[k,z]=je.camp,lt=Xt(k,z);for(let[P,kt]of[[.4,"#ff9d6b"],[2.2,"#5ea6ff"],[4.3,"#8be28b"]]){let Et=k+Math.cos(P)*6,xt=z+Math.sin(P)*6;y.push(R(Me(2,2.5,4),kt,Et,Xt(Et,xt)+1.25,xt,0,P),R(Me(.75,1.5,3),"#4a3a52",Et-Math.cos(P)*1.1,Xt(Et,xt)+.72,xt-Math.sin(P)*1.1,0,-P)),e.add(Et,xt,1.6,2.5)}for(let P=0;P<8;P++)y.push(R(new Tn(.2,0),"#9f9aad",k+Math.cos(P*.785)*.85,lt+.1,z+Math.sin(P*.785)*.85));for(let P=0;P<4;P++)y.push(R(_e(.09,.1,1,6),"#7c5340",k,lt+.2,z,1.3,P*.785));for(let P of[1.3,3.2,5.2])y.push(R(nn(.22,1.3),"#8b5e3f",k+Math.cos(P)*2.6,lt+.24,z+Math.sin(P)*2.6,0,-P,1.57));y.push(R(new On(.42,12,8,0,6.2832,1.4,1.75),"#3a3f55",k,lt+1.02,z),R(_e(.03,.03,1.9,5),"#5c5470",k-.7,lt+.95,z,0,0,-.3),R(_e(.03,.03,1.9,5),"#5c5470",k+.7,lt+.95,z,0,0,.3)),e.add(k,z,.95,1.4);let ft=Ve([R(Me(.3,.8,7),"#ffb347",0,.4),R(Me(.18,.55,6),"#fff1a8",.05,.32,.06)],De.glow,!1);ft.position.set(k,lt+.12,z),i.add(ft),e.up.push(P=>{ft.scale.set(1+Math.sin(P*11)*.12,1+Math.sin(P*8.3)*.2,1),ft.rotation.y=P*2}),e.fire={x:k,z};let yt=[k+2.2,z-2.6];e.npc.push({id:"camp",x:yt[0],z:yt[1],ry:Math.atan2(k-yt[0],z-yt[1])})}{let[k,z]=je.ruin;for(let lt=0;lt<12;lt++){let ft=lt/12*6.283,yt=k+Math.cos(ft)*11.5,P=z+Math.sin(ft)*11.5,kt=[4.4,1.6,3.4,4.4,.9,2.6][lt%6];lt!==6&&(y.push(R(_e(.62,.7,kt,8),"#cfc6dc",yt,Xt(yt,P)+kt/2,P,0,0,lt%5===2?.09:0),R(Se(1.7,.3,1.7),"#bdb3cc",yt,Xt(yt,P)+.15,P)),kt>4&&y.push(R(Se(1.6,.35,1.6),"#bdb3cc",yt,Xt(yt,P)+kt+.1,P)),e.add(yt,P,.85,kt))}y.push(R(_e(4.4,4.7,.35,24),"#d9d0ea",k,Xt(k,z)+.1,z)),N.push(R(sn(3.4,.07),"#8ff3ff",k,Xt(k,z)+.32,z,1.57),R(sn(2.2,.05),"#c4b5fd",k,Xt(k,z)+.32,z,1.57));for(let lt=0;lt<5;lt++)N.push(R(Pe(.16,0),"#ffe08a",k+Math.cos(lt*1.257+.3)*3.4,Xt(k,z)+.36,z+Math.sin(lt*1.257+.3)*3.4));e.npc.push({id:"lost",x:k-14,z:z+3,ry:-1.6})}e.npc.push({id:"sage",x:-13,z:-44,ry:.5},{id:"bee",x:5.5,z:41,ry:2.6});for(let[k,z]of[[9,43.5],[10.6,42.2],[8.2,45.4]])y.push(R(Se(.8,.7,.8),"#ffd98a",k,Xt(k,z)+.5,z),R(Se(.95,.14,.95),"#e2a94a",k,Xt(k,z)+.92,z),R(Se(.3,.08,.05),"#5a3d28",k,Xt(k,z)+.4,z-.41)),e.add(k,z,.6,1.1);{let k=Ve(y,De.v);k.receiveShadow=!0,i.add(k),i.add(Ve(N,De.glow,!1))}for(let[k,z,lt]of[["camp",-30,34],["ruin",40,2]]){let ft=Xt(z,lt);i.add(Ve([R(_e(.07,.09,1.5,6),"#7c5340",z,ft+.75,lt)]));let yt=En(je[k][2],{s:.0075});yt.position.set(z,ft+1.5,lt),i.add(yt)}let H={flower:[22,"meadow",34,[R(_e(.03,.04,.5,5),"#4d9b4a",0,.25),R(Pe(.2,0),"#ff7eb6",0,.56),R(Pe(.1,0),"#ffe066",0,.7)]],mush:[18,"forest",34,[R(_e(.09,.12,.36,7),"#fff4df",0,.18),R(new On(.28,12,7,0,6.2832,0,1.6),"#ff6b6b",0,.32),R($t(.05,5),"#fff",.12,.54,.12),R($t(.05,5),"#fff",-.12,.52,.08)]],berry:[16,"lake",44,[R(Pe(.42,0),"#4fae58",0,.34),R($t(.08,6),"#6c7bff",.25,.5,.22),R($t(.08,6),"#6c7bff",-.2,.55,.25),R($t(.08,6),"#6c7bff",.05,.7,-.1)]],ore:[14,"peak",30,[R(new Tn(.42,0),"#8f889e",0,.25),R(Me(.14,.6,5),"#7dd3fc",.1,.7,0,0,0,-.2),R(Me(.11,.45,5),"#a78bfa",-.18,.58,.1,0,0,.35)]]};for(let k in H){let[z,lt,ft,yt]=H[k],P=_i(yt);for(let kt=0;kt<z;kt++){let Et,xt,bt=0;do[Et,xt]=u(lt,ft)(),bt++;while(bt<60&&(Math.hypot(Et,xt)<27||Math.hypot(Et,xt)>Yn-12||Xt(Et,xt)<-.7||Bc(Et,xt)<1.4||e.near(Et,xt).some(Lt=>Math.hypot(Lt[0]-Et,Lt[1]-xt)<Lt[2]+.5)));let ie=new Je(P,De.v);ie.position.set(Et,Xt(Et,xt),xt),ie.rotation.y=n()*6,ie.castShadow=!0,i.add(ie),e.nodes.push({k,x:Et,z:xt,o:ie,at:0,sd:n()*6})}}let ct=new Je(new On(330,20,12),new qn({side:Sn,depthWrite:!1,fog:!1,uniforms:{a:{value:new fe},b:{value:new fe},s:{value:new J},sc:{value:new fe}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,s,sc;void main(){vec3 n=normalize(d);float h=clamp(n.y*1.5+.08,0.,1.);vec3 c=mix(b,a,pow(h,.7));float k=max(dot(n,normalize(s)),0.);c+=sc*(pow(k,350.)*1.6+pow(k,14.)*.22);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));ct.frustumCulled=!1,i.add(ct);let rt=new tn,Ut=[];for(let k=0;k<420;k++){let z=n()*6.283,lt=.08+n()*.9,ft=Math.sqrt(1-lt*lt);Ut.push(Math.cos(z)*ft*300,lt*300,Math.sin(z)*ft*300)}rt.setAttribute("position",new Ne(Ut,3));let Vt=new tr(rt,new hs({color:"#fff",size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));i.add(Vt);let se=_i([R(Pe(4,1),"#fff",0,0,0,0,0,0,[1.4,.7,1]),R(Pe(3,1),"#fff",4.6,-.4,.6,0,0,0,[1.2,.7,1]),R(Pe(2.6,1),"#fff",-4.6,-.5,-.4,0,0,0,[1.2,.7,1])]),te=new Pr(se,new Dn({vertexColors:!0,transparent:!0,opacity:.8,fog:!1}),16),he=[];for(let k=0;k<16;k++)he.push([n()*400-200,48+n()*30,n()*400-200,.7+n()*1.1]);te.frustumCulled=!1,i.add(te);let gt=new ja("#fff","#c4b8b0",1),Tt=new Qa("#fff",2);if(i.add(gt,Tt,Tt.target),t.sh){Tt.castShadow=!0;let k=Tt.shadow.camera;k.left=k.bottom=-26,k.right=k.top=26,k.near=1,k.far=130,Tt.shadow.mapSize.set(p>1?2048:1024,p>1?2048:1024),Tt.shadow.bias=-8e-4,Tt.shadow.normalBias=.04}i.fog=new Oa("#cfe8ff",[38,55,70,85][p],[110,150,190,220][p]);let it=[[0,"#0d1440","#3a3f86","#a9b8ff",1,1.5],[.2,"#141d54","#54529a","#a9b8ff",1,1.5],[.27,"#6b7fd6","#ffc2a3","#ffc79a",1.5,1.9],[.36,"#3f97ea","#cdeaff","#fff3d8",1.75,2.25],[.64,"#3f97ea","#cdeaff","#fff3d8",1.75,2.25],[.73,"#5a4fb0","#ff9f8a","#ff9d6b",1.6,1.9],[.8,"#141d54","#4a4a92","#a9b8ff",1,1.5],[1,"#0d1440","#3a3f86","#a9b8ff",1,1.5]].map(k=>[k[0],new fe(k[1]),new fe(k[2]),new fe(k[3]),k[4],k[5]]),dt=new fe,It=new fe("#fff");return e.sky=(k,z,lt,ft,yt)=>{let P=0;for(;P<it.length-2&&k>=it[P+1][0];)P++;let kt=it[P],Et=it[P+1],xt=(k-kt[0])/(Et[0]-kt[0]),bt=ct.material.uniforms;bt.a.value.copy(kt[1]).lerp(Et[1],xt),bt.b.value.copy(kt[2]).lerp(Et[2],xt),dt.copy(kt[3]).lerp(Et[3],xt),bt.sc.value.copy(dt),i.fog.color.copy(bt.b.value),Tt.color.copy(dt),Tt.intensity=kt[4]+(Et[4]-kt[4])*xt,gt.intensity=kt[5]+(Et[5]-kt[5])*xt,gt.color.copy(bt.b.value).lerp(dt,.4).lerp(It,e.night?.1:.5);let ie=k>.23&&k<.77,Lt=ie?(k-.23)/.54*Math.PI:(k+(k<.5?1:0)-.77)/.46*Math.PI,I=Math.cos(Lt),M=Math.max(.25,Math.sin(Lt));bt.s.value.set(I,M,.35),Tt.position.set(lt+I*60,M*60+6,ft+21),Tt.target.position.set(lt,0,ft),e.night=k<.25||k>.76,Vt.material.opacity+=((e.night?.95:0)-Vt.material.opacity)*Math.min(1,z*2),ct.position.copy(yt),Vt.position.copy(yt);for(let V=0;V<16;V++){let ht=he[V];ht[0]+=z*.9,ht[0]>220&&(ht[0]=-220),s.makeScale(ht[3],ht[3],ht[3]).setPosition(ht[0],ht[1],ht[2]),te.setMatrixAt(V,s)}te.instanceMatrix.needsUpdate=!0,te.material.opacity=e.night?.18:.8},e}var ro="#241f3a",Bn=(i,t,e,n=.06,s=ro)=>[R($t(n,8),s,-i,t,e,0,0,0,[.8,1.15,.5]),R($t(n,8),s,i,t,e,0,0,0,[.8,1.15,.5]),R($t(n*.36,6),"#fff",-i+n*.3,t+n*.45,e+n*.42),R($t(n*.36,6),"#fff",i+n*.3,t+n*.45,e+n*.42)],bi=(i,t,e,n=.06)=>[R($t(n,7),"#ff9fb8",-i,t,e,0,0,0,[1.2,.6,.4]),R($t(n,7),"#ff9fb8",i,t,e,0,0,0,[1.2,.6,.4])],Fd=(...i)=>{let t=new vn;return i.forEach(e=>e&&t.add(e)),t},Fr=(i,t,e,n)=>{let s=new vn;return s.position.set(i,t,e),s.add(n),s};function ar(i){let t=i.skin||"#ffd9bf",e=Ve([R(nn(.2,.22),i.cloth,0,.62,0,0,0,0,[1.05,1,.85]),R(Me(.34,.34,14),i.cloth,0,.44),R(sn(.17,.045),i.cloth2||"#fff",0,.82,0,1.57),R(Pe(.06,0),"#ffd166",0,.78,.19)]),n=[R($t(.34,18),t,0,1.16),...Bn(.13,1.13,.305,.062),...bi(.21,1.03,.275,.055),R(sn(.045,.012,3.1),"#b35a66",0,1.035,.325,0,0,3.18),R(new On(.375,18,12,0,6.2832,0,1.55),i.hair,0,1.2,-.035,-.22),R($t(.13,10),i.hair,-.2,1.34,.22,0,0,0,[1.2,.8,.6]),R($t(.13,10),i.hair,.06,1.38,.25,0,0,0,[1.4,.7,.6]),R($t(.1,10),i.hair,.25,1.33,.19,0,0,0,[1,.9,.7])];i.long&&n.push(R(nn(.2,.34),i.hair,0,.98,-.24,.12,0,0,[1.3,1,.6])),i.tie&&n.push(R($t(.14,10),i.hair,-.38,1.28,-.08),R($t(.14,10),i.hair,.38,1.28,-.08),R(nn(.08,.2),i.hair,-.44,1.06,-.08),R(nn(.08,.2),i.hair,.44,1.06,-.08)),i.hat==="witch"&&n.push(R(_e(.56,.58,.05,18),i.cloth,0,1.4),R(Me(.33,.62,14),i.cloth,0,1.72,-.03,-.12),R(sn(.31,.035),"#ffd166",0,1.45,0,1.57)),i.hat==="cap"&&n.push(R(new On(.39,16,8,0,6.2832,0,1.35),i.cloth,0,1.24,-.02),R(_e(.2,.22,.04,12),i.cloth,0,1.34,.32,.15)),i.beard&&n.push(R($t(.2,12),i.hair,0,.99,.2,0,0,0,[1.25,.9,.7])),i.ears&&n.push(R(Me(.1,.24,8),i.hair,-.22,1.55,0,0,0,.25),R(Me(.1,.24,8),i.hair,.22,1.55,0,0,0,-.25));let s=Ve(n),r=d=>Fr(d*.24,.8,0,Ve([R(nn(.065,.2),i.cloth,d*.03,-.13,0,0,0,d*.16),R($t(.075,9),t,d*.06,-.3,0)])),a=d=>Fr(d*.1,.36,0,Ve([R(nn(.075,.16),i.pants||"#4a4668",0,-.14),R($t(.1,9),i.shoe||"#6b4a3a",0,-.29,.03,0,0,0,[.95,.7,1.25])])),o=[r(-1),r(1),a(-1),a(1)],l=Fd(e,s,o[0],o[1]),c=Fd(l,o[2],o[3]);if(i.wand){let d=Ve([R(_e(.025,.035,.62,6),"#8a5a3c",0,.1),R(Pe(i.wg||.1,0),i.wc||"#8be9ff",0,.48),R(sn(.13,.018),"#ffd166",0,.46)]);d.position.set(.08,-.3,.06),d.rotation.x=.9,o[1].add(d),c.userData.wand=d}return c.userData.pose=(d,h,f,u,x)=>{let b=Math.sin(d*11)*Math.min(1,h/4),m=o;m[2].rotation.x=f?.5:b*.9,m[3].rotation.x=f?-.35:-b*.9,m[0].rotation.x=x?Math.sin(d*6)*1.4-.6:f?-2.2:-b*.8,m[1].rotation.x=u>0?-2.6+(1-u)*3.6:x?-Math.sin(d*6)*1.4-.6:f?-2.2:b*.8,m[0].rotation.z=-.08-(f?.4:0),m[1].rotation.z=.08+(f?.4:0),l.position.y=h>.3?Math.abs(Math.cos(d*11))*.045:Math.sin(d*2.2)*.012,l.rotation.x=x?.55:Math.min(.16,h*.018),s.rotation.z=Math.sin(d*1.3)*.03,s.rotation.x=-l.rotation.x*.6},c.userData.head=s,c}var kd={k_:"ghost",slime:"slime",moonbun:"bun",hamster:"ham",owl:"owl",wolf:"dog",fox9:"fox",raccoon:"cat",fennec:"fen",husky:"dog",parrot:"bird",mole:"ham",trex:"dino",tricera:"tri",anky:"turt",ptera:"bird",stego:"steg",raptor:"dino",icedrag:"drag",griffin:"grif",unicorn:"uni",shadowcat:"cat",bear:"bear",panda:"bear",sprout:"spr",phoenix:"bird",octo:"octo",golem:"gol",moth:"moth",turtle:"turt",alpaca:"alp"};function kr(i,t){let e=kd[i.replace(/^s_/,"")]||kd.k_,n="#fff6ea",s=t||"#c9b8ff",r="#"+new fe(s).multiplyScalar(.62).getHexString(),a="#"+new fe(s).lerp(new fe("#fff"),.55).getHexString(),o=[],l=[],c=[],d=[],h=.42,f=.34,u=0,x=(C=s,w=1,y=1,N=1)=>o.push(R($t(f,18),C,0,h,0,0,0,0,[w,y,N])),b=(C=.06,w=.13,y=f*.9,N=.058)=>o.push(...Bn(w,h+C,y,N),...bi(w+.09,h+C-.09,y-.045,.045)),m=()=>{for(let[C,w]of[[-.16,.14],[.16,.14],[-.16,-.16],[.16,-.16]])d.push(R($t(.1,9),r,C,.1,w,0,0,0,[.9,.8,1.1]))},p=(C,w,y,N,X)=>o.push(R(C(),X,-w,h+y,0,0,0,N),R(C(),X,w,h+y,0,0,0,-N)),E=()=>o.push(R($t(f*.72,14),n,0,h-.06,f*.42,0,0,0,[1,.9,.7]));if(e==="ghost"){u=.28,h=.5,x(s,1,1.12,1);for(let C=0;C<6;C++)o.push(R($t(.12,9),s,Math.cos(C*1.047)*.22,.2,Math.sin(C*1.047)*.22));b(.05),o.push(R(Me(.08,.24,8),"#ffb35c",0,h+.5,0),R($t(.08,8),"#fff",-.36,h-.05,.1),R($t(.08,8),"#fff",.36,h-.05,.1))}else if(e==="slime")h=.3,x(s,1.18,.88,1.18),b(.03,.13,.38),o.push(R($t(.07,8),"#fff",-.15,h+.2,.2));else if(e==="spr")h=.32,x(s,1.05,.95,1.05),b(),E(),o.push(R(_e(.025,.03,.2,5),"#4d9b4a",0,h+.4),R($t(.13,8),"#5fd35f",-.13,h+.53,0,0,0,.5,[1.3,.35,.8]),R($t(.13,8),"#5fd35f",.13,h+.53,0,0,0,-.5,[1.3,.35,.8])),m();else if(e==="gol")h=.46,o.push(R(new Tn(.36,0),s,0,h,0),R(new Tn(.13,0),r,-.42,h-.05,.05),R(new Tn(.13,0),r,.42,h-.05,.05),R(Pe(.09,0),"#7ee787",-.1,h+.36,0)),o.push(...Bn(.12,h+.05,.32,.06,"#8df5ff")),m();else if(e==="octo"){u=.24,h=.52,x(s,1.05,1.05,1),b(.02);for(let C=0;C<8;C++){let w=C*.785;o.push(R(nn(.055,.16),C%2?s:a,Math.cos(w)*.23,.2,Math.sin(w)*.23,Math.sin(w)*.5,0,-Math.cos(w)*.5))}}else if(e==="moth")u=.5,f=.26,x(n,1,1.05,1),b(.03,.1,.22,.05),o.push(R(nn(.015,.16),r,-.08,h+.32,.05,.3,0,.4),R(nn(.015,.16),r,.08,h+.32,.05,.3,0,-.4)),l.push(R($t(.3,10),s,.34,.14,0,0,0,.3,[1,1.1,.12]),R($t(.2,10),a,.3,-.16,0,0,0,-.3,[1,1,.12]));else if(e==="turt"){h=.34,o.push(R(new On(.4,16,9,0,6.2832,0,1.65),s,0,.2,-.05),R(sn(.39,.05),r,0,.2,-.05,1.57),R($t(.21,14),a,0,.42,.42));for(let C=0;C<5;C++)o.push(R(Me(.07,i==="s_anky"?.22:.09,6),r,Math.cos(C*1.26)*.2,.54,Math.sin(C*1.26)*.2-.05));o.push(...Bn(.09,.46,.605,.042),...bi(.14,.39,.58,.035)),m()}else if(/^(uni|alp)$/.test(e)){h=.5,o.push(R(nn(.2,.3),s,0,.46,-.08,1.57),R(nn(.12,e==="alp"?.3:.16),s,0,.7,.2,.3),R($t(.21,14),s,0,.95,.27),R($t(.12,10),a,0,.88,.45)),o.push(...Bn(.12,.98,.43,.048),...bi(.15,.9,.41,.035)),e==="uni"?(o.push(R(Me(.05,.3,8),"#ffd166",0,1.26,.34,.35)),["#ff9ccf","#c4a1ff","#8fd3ff"].forEach((C,w)=>o.push(R($t(.11,9),C,0,1.1-w*.16,.08-w*.04))),c.push(R(nn(.07,.24),"#ff9ccf",0,-.12,-.1,.6))):o.push(R(Pe(.2,1),s,0,1.12,.22),R(Pe(.27,1),s,0,.52,-.12)),o.push(R(Me(.05,.16,6),s,-.12,1.16,.2),R(Me(.05,.16,6),s,.12,1.16,.2));for(let[C,w]of[[-.12,.16],[.12,.16],[-.12,-.28],[.12,-.28]])d.push(R(nn(.055,.22),s,C,.18,w),R($t(.065,7),r,C,.06,w))}else{if(x(s,1,.95,1),/^(tri|steg)$/.test(e)||E(),b(/^(bird|grif|owl)$/.test(e)?.1:.07),m(),e==="bun"&&(p(()=>nn(.07,.3),.13,.48,.12,s),p(()=>nn(.04,.22),.13,.48,.12,"#ffb8cf"),c.push(R($t(.11,9),"#fff",0,0,-.04))),/^(ham|bear)$/.test(e)){let C=i==="s_panda"?"#22253a":r;if(i==="s_panda"){o.length=0,o.push(R($t(f,18),"#fbfbff",0,h,0),R($t(.1,9),"#22253a",-.13,h+.06,.27,0,0,.4,[.8,1.1,.5]),R($t(.1,9),"#22253a",.13,h+.06,.27,0,0,-.4,[.8,1.1,.5]),...Bn(.13,h+.07,.325,.045,"#fff")),d.length=0;for(let[w,y]of[[-.16,.14],[.16,.14],[-.16,-.16],[.16,-.16]])d.push(R($t(.1,9),"#22253a",w,.1,y))}if(p(()=>$t(.1,9),.23,.28,0,C),e==="ham"&&o.push(R($t(.12,9),n,-.18,h-.06,.24),R($t(.12,9),n,.18,h-.06,.24)),i==="s_mole")for(let w=0;w<6;w++)o.push(R($t(.035,6),"#ff8fa8",Math.cos(w*1.05)*.06,h-.02+Math.sin(w*1.05)*.06,.36));i==="s_bear"&&o.push(R(_e(.04,.05,.12,7),"#fff",.02,h+.38),R(new On(.12,10,6,0,6.28,0,1.6),"#ff6b6b",.02,h+.42)),c.push(R($t(.07,8),C,0,0,0))}if(/^(dog|fox|fen|cat)$/.test(e)){let C=e==="fen"?.42:.24;p(()=>Me(e==="fen"?.14:.11,C,7),.19,.3+C*.25,e==="fen"?.45:.22,s),p(()=>Me(.06,C*.62,7),.19,.3+C*.23,e==="fen"?.45:.22,"#ffc4d3"),e!=="cat"&&o.push(R($t(.13,10),n,0,h-.03,.3)),o.push(R($t(.035,7),ro,0,h+(e==="cat"?-.02:0),e==="cat"?.345:.43)),i==="s_raccoon"&&o.push(R(Se(.44,.11,.05),"#2f3342",0,h+.07,.28));let w=e==="fox"?9:1;for(let y=0;y<w;y++){let N=w>1?(y-4)*.3:0;c.push(R(nn(e==="cat"?.05:.09,.32),s,Math.sin(N)*.26,Math.cos(N)*.26,-.08,-.35,0,-N),R($t(.085,8),w>1?"#fff":i==="s_raccoon"?"#2f3342":a,Math.sin(N)*.46,Math.cos(N)*.46,-.16))}}if(/^(bird|owl|grif)$/.test(e)&&(o.push(R(Me(.07,.16,6),"#ffb02e",0,h+.02,.4,1.57)),e==="owl"?(p(()=>Me(.07,.18,6),.17,.36,.3,r),o.push(R(sn(.1,.018),"#ffe29a",-.13,h+.1,.31),R(sn(.1,.018),"#ffe29a",.13,h+.1,.31))):o.push(R(Me(.06,.22,6),i==="s_ptera"?r:"#ffd166",0,h+.42,-.08,-.6),R(Me(.05,.18,6),s,.07,h+.4,-.04,-.4,0,-.4)),l.push(R($t(.22,10),s,.2,0,0,0,0,-.35,[1.35,.8,.2]),R($t(.14,9),a,.36,-.06,-.02,0,0,-.5,[1.2,.7,.2])),c.push(R(nn(.06,.22),i==="s_phoenix"?"#ffd166":r,-.07,0,-.08,-1),R(nn(.06,.22),i==="s_phoenix"?"#ff5b5b":s,.07,0,-.08,-1)),u=e==="owl"?0:.3),/^(dino|tri|steg|drag)$/.test(e)){if(c.push(R(Me(.15,.5,9),s,0,-.02,-.16,-1.75)),o.push(R($t(.17,11),a,0,h-.06,.27,0,0,0,[1.15,.75,.8])),e==="tri")o.push(R(_e(.36,.3,.07,14),r,0,h+.2,-.08,1.2),R(Me(.05,.24,7),"#fff",-.14,h+.36,.2,.5),R(Me(.05,.24,7),"#fff",.14,h+.36,.2,.5),R(Me(.045,.14,7),"#fff",0,h+.06,.42,1));else for(let C=0;C<4;C++)o.push(R(Me(e==="steg"?.12:.06,e==="steg"?.24:.14,4),e==="steg"?"#ffd166":r,0,h+.36-C*.13+(C===0?.02:0),-.05-C*.1,-.5-C*.25));e==="drag"&&(o.push(R(Me(.045,.2,7),"#fff",-.14,h+.38,0,0,0,.3),R(Me(.045,.2,7),"#fff",.14,h+.38,0,0,0,-.3)),l.push(R($t(.22,9),a,.24,.08,0,0,0,.5,[1.3,.75,.12])),u=.3)}}let T=new vn,S=new vn;T.add(S),S.add(Ve(o));let $=null,D=null,W=null;if(l.length){let C=Ve(l),w=C.clone();$=[Fr(.2,h,-.1,C),Fr(-.2,h,-.1,w)],$[1].scale.x=-1,S.add(...$),w.material=De.w||(De.w=De.v.clone()),w.material.side=fn}return c.length&&(D=Fr(0,h-.02,-f*.9,Ve(c)),/^(uni|alp)$/.test(e)&&D.position.set(0,.55,-.4),S.add(D)),d.length&&(W=Ve(d),T.add(W)),T.userData.fly=u,T.userData.h=h+.75+u,T.userData.pose=(C,w,y,N)=>{let X=Math.min(1,w/3),Q=Math.abs(Math.sin(C*9));S.position.y=u?u+Math.sin(C*2.6)*.07:Q*.13*X+y,W&&(W.position.y=u?u+Math.sin(C*2.6)*.07:y,W.rotation.x=Math.sin(C*9)*.22*X);let v=1+(u?0:(Q-.5)*.1*X)+Math.sin(C*2.4)*.015;if(S.scale.set(2-v,v,2-v),S.rotation.x=N>0?Math.sin(N*3.14)*.7:0,$){let K=Math.sin(C*(u?13:5))*(u?.7:.2);$[0].rotation.z=K,$[1].rotation.z=-K}D&&(D.rotation.y=Math.sin(C*7)*.35)},T}var Or={puff:{n:"ปุกปุย",hp:34,dmg:5,sp:2.4,xp:9,d:"fluff",pl:"meadow",r:34,c:9,lv:1},sprite:{n:"เห็ดงอน",hp:60,dmg:8,sp:2.6,xp:16,d:"spore",pl:"forest",r:34,c:8,lv:3,mad:5},thorn:{n:"หนามจ๋า",hp:95,dmg:12,sp:2.1,xp:26,d:"glass",pl:"peak",r:27,c:6,lv:5,mad:6},wisp:{n:"โคมซน",hp:55,dmg:9,sp:3.4,xp:22,d:"light",pl:"lake",r:44,c:6,lv:4,night:1},king:{n:"ราชาปุกปุย",hp:620,dmg:16,sp:2.2,xp:150,d:"crown",pl:"king",r:3,c:1,lv:8,big:2.9,mad:9,wait:480,boss:15},bee:{n:"ผึ้งขนปุย",hp:42,dmg:6,sp:3.6,xp:12,d:"honey",pl:"meadow",r:36,c:7,lv:2},crab:{n:"ปูก้ามโต",hp:70,dmg:9,sp:2.2,xp:18,d:"shell",pl:"lake",r:40,c:7,lv:3},shade:{n:"เงาขี้เล่น",hp:85,dmg:11,sp:3.2,xp:27,d:"dust",pl:"forest",r:36,c:6,lv:6,night:1,mad:6},golem:{n:"โกเลมหิน",hp:170,dmg:16,sp:1.8,xp:42,d:"core",pl:"ruin",r:20,c:6,lv:8,mad:6},warden:{n:"ผู้พิทักษ์วิหาร",hp:1500,dmg:24,sp:2.1,xp:320,d:"relic",pl:"ruin",r:1,c:1,lv:12,big:2.5,mad:9,wait:900,boss:20}};function Od(i){let t=[];if(i==="puff"||i==="king"){let s=i==="king"?"#c9a2ff":"#ffc2dc";t.push(R(Pe(.42,2),s,0,.42));for(let r=0;r<16;r++){let a=r*2.4,o=1-r/8,l=Math.sqrt(Math.max(0,1-o*o));t.push(R(Pe(.13,1),r%2?s:"#ffe3f0",Math.cos(a)*l*.36,.42+o*.36,Math.sin(a)*l*.36-.05))}if(t.push(...Bn(.14,.46,.43,.06),...bi(.24,.37,.4,.05),R($t(.09,8),"#ff8fb8",-.17,.05,.1),R($t(.09,8),"#ff8fb8",.17,.05,.1)),i==="king"){t.push(R(_e(.24,.2,.14,10),"#ffd166",0,.92));for(let r=0;r<5;r++)t.push(R(Me(.055,.18,5),"#ffd166",Math.cos(r*1.257)*.2,1.06,Math.sin(r*1.257)*.2),R($t(.03,6),"#ff5f8f",Math.cos(r*1.257)*.23,.93,Math.sin(r*1.257)*.23))}}else if(i==="sprite")t.push(R(nn(.2,.16),"#fff1dc",0,.3),R(new On(.46,18,9,0,6.2832,0,1.6),"#8f7bff",0,.46,0,0,0,0,[1,.85,1]),R($t(.08,7),"#fff",.2,.78,.18),R($t(.07,7),"#fff",-.22,.74,.2),R($t(.06,7),"#fff",.02,.84,-.05),...Bn(.09,.33,.19,.05),R(Se(.12,.025,.02),ro,-.09,.42,.21,0,0,-.4),R(Se(.12,.025,.02),ro,.09,.42,.21,0,0,.4),R($t(.08,8),"#ffdcb8",-.1,.06,.05),R($t(.08,8),"#ffdcb8",.1,.06,.05));else if(i==="thorn"){t.push(R($t(.4,14),"#57c98f",0,.42));for(let s=0;s<22;s++){let r=s*2.4,a=1-s/11,o=Math.sqrt(Math.max(0,1-a*a)),l=new J(Math.cos(r)*o,a,Math.sin(r)*o);if(l.z>.55&&Math.abs(l.y)<.5)continue;let c=new Ln().setFromQuaternion(new Xn().setFromUnitVectors(new J(0,1,0),l));t.push(R(Me(.045,.22,5),"#c8fff0",l.x*.46,.42+l.y*.46,l.z*.46,c.x,c.y,c.z))}t.push(...Bn(.13,.46,.375,.06),...bi(.21,.36,.35,.05),R(Pe(.11,0),"#ff8fb8",0,.9))}else if(i==="bee")t.push(R($t(.32,14),"#ffd45e",0,.75,0,0,0,0,[1,.95,1.15]),R(sn(.31,.055),"#4a3527",0,.75,-.06),R(sn(.25,.055),"#4a3527",0,.75,-.24),R(Pe(.17,1),"#fff6dd",0,.82,.2),R($t(.2,9),"#e6f7ff",.28,1.08,-.08,0,0,.5,[1.2,.16,.7]),R($t(.2,9),"#e6f7ff",-.28,1.08,-.08,0,0,-.5,[1.2,.16,.7]),R(Me(.05,.16,6),"#4a3527",0,.72,-.42,-1.57),...Bn(.12,.8,.33,.055),...bi(.2,.71,.28,.045));else if(i==="crab"){t.push(R($t(.36,14),"#ff8a6b",0,.36,0,0,0,0,[1.25,.72,1]));for(let s of[-1,1]){t.push(R($t(.17,10),"#ff6f55",s*.55,.42,.2,0,0,0,[1,1.1,.7]),R(Me(.09,.24,6),"#ff6f55",s*.6,.64,.2,0,0,-s*.35),R(_e(.03,.03,.22,5),"#ff8a6b",s*.14,.68,.14));for(let r=0;r<3;r++)t.push(R(nn(.04,.16),"#e85f48",s*.42,.13,.16-r*.18,0,0,s*.7))}t.push(...Bn(.14,.82,.16,.075),...bi(.24,.36,.31,.05))}else if(i==="golem"||i==="warden"){let s=i==="warden",r=s?"#8d86c9":"#a39db3",a=s?"#8ff3ff":"#a8f0a0";if(t.push(R(new Tn(.42,0),r,0,.62,0,.2,.3),R(new Tn(.2,0),r,-.52,.5,.06,.4),R(new Tn(.2,0),r,.52,.5,.06,.1,.5),R(new Tn(.16,0),r,-.2,.14,.04),R(new Tn(.16,0),r,.2,.14,.04),R(Pe(.1,0),a,0,.5,.4),...Bn(.15,.74,.36,.06,s?"#2b2168":"#3a3f55")),s){for(let o=0;o<6;o++){let l=o*1.047;t.push(R(Pe(.09,0),"#ffe08a",Math.cos(l)*.42,1.2,Math.sin(l)*.42-.05))}t.push(R(sn(.42,.03),"#ffe08a",0,1.2,-.05,1.57),R(Me(.12,.42,5),a,-.3,1.02,-.1,0,0,.4),R(Me(.12,.42,5),a,.3,1.02,-.1,0,0,-.4))}else t.push(R($t(.13,7),"#6fbf5a",-.12,1,.04,0,0,0,[1.3,.5,1]),R(Pe(.06,0),"#ff8fb8",.1,1.05,.02))}else if(i==="shade"){t.push(R($t(.32,14),"#4b3f86",0,.55,0,0,0,0,[1,1.1,1]));for(let s=0;s<6;s++)t.push(R(Me(.11,.34,6),"#3a3070",Math.cos(s*1.047)*.19,.18,Math.sin(s*1.047)*.19,3.14));t.push(R(Me(.1,.3,6),"#4b3f86",-.17,.94,0,0,0,.3),R(Me(.1,.3,6),"#4b3f86",.17,.94,0,0,0,-.3),...Bn(.12,.6,.3,.07,"#ffe36b"),R(sn(.07,.014,3.1),"#ffe36b",0,.47,.31,0,0,3.14))}else t.push(R($t(.26,14),"#ffe9a3",0,.8),R(Me(.16,.4,9),"#ffd166",0,.5,0,3.14),R(_e(.12,.2,.08,10),"#7a5cff",0,1.06),R(sn(.09,.015),"#7a5cff",0,1.16),...Bn(.1,.82,.235,.05),...bi(.16,.73,.21,.04));let e=Ve(t,i==="wisp"?De.glow:De.v),n=new vn;return n.add(e),n.userData.m=e,n}function Xi(i="#ffd166"){let t=new Je(new Ja(.62,.74,30),new Dn({color:i,transparent:!0,opacity:.85,depthWrite:!1,side:fn}));return t.rotation.x=-Math.PI/2,t.renderOrder=3,t}var Br=["#b9c2d0","#7fd4ff","#c4a1ff","#ffd166"];var ne={w0:{n:"คทาไม้",i:"wand",k:"w",r:0,atk:0,lv:1,c:"#8be9ff",d:"คทาเล่มแรกของนักผจญภัย"},w1:{n:"คทาใบลม",i:"wand",k:"w",r:0,atk:6,lv:2,p:120,c:"#8be28b",d:"เบา เหวี่ยงสบาย"},w2:{n:"คทาเห็ดเรืองแสง",i:"wand",k:"w",r:1,atk:13,lv:5,p:340,c:"#a99bff",d:"ส่องทางในป่าได้ด้วย"},w3:{n:"คทาแก้วหนาม",i:"wand",k:"w",r:2,atk:21,lv:9,p:780,c:"#8ff0d8",d:"คมใสเหมือนน้ำแข็ง"},w4:{n:"คทาดาวตก",i:"wand",k:"w",r:3,atk:32,lv:14,p:1700,c:"#ffd166",d:"หัวคทาทำจากดาวจริง"},a1:{n:"ผ้าคลุมเดินทาง",i:"shirt",k:"a",r:0,hp:25,lv:1,p:90,c:"#ff9d6b",d:"กันลมกันฝน"},a2:{n:"เกราะหนังเห็ด",i:"shield",k:"a",r:1,hp:60,lv:5,p:300,c:"#a99bff",d:"นุ่มแต่ทน"},a3:{n:"เกราะแก้วใส",i:"shield",k:"a",r:2,hp:110,lv:9,p:720,c:"#8ff0d8",d:"แวววาวทุกก้าว"},a4:{n:"เกราะแห่งดวงดาว",i:"shield",k:"a",r:3,hp:180,lv:14,p:1600,c:"#ffd166",d:"ของขวัญจากวิหารเก่า"},r1:{n:"คันเบ็ดไม้",i:"fish-symbol",k:"r",r:0,luck:0,lv:1,p:50,c:"#c79a6b",d:"คันแรกที่ตาไม้เหลาเอง"},r2:{n:"คันเบ็ดเงิน",i:"fish-symbol",k:"r",r:1,luck:1,lv:4,p:380,c:"#cfd9ea",d:"แถบกว้างขึ้น ปลาหายากขึ้นบ่อยขึ้น"},r3:{n:"คันเบ็ดคริสตัล",i:"fish-symbol",k:"r",r:2,luck:2,lv:9,p:1200,c:"#8be9ff",d:"ได้ยินเสียงปลาจากใต้น้ำ"},bread:{n:"ขนมปังป้าแป้ง",i:"croissant",k:"f",r:0,heal:45,p:10,c:"#ffcf8f",d:"ฟื้นพลังชีวิต 45"},soup:{n:"ซุปเห็ด",i:"soup",k:"f",r:0,heal:95,p:26,c:"#ffb089",d:"ฟื้นพลังชีวิต 95"},grill:{n:"ปลาย่างค่าย",i:"flame",k:"f",r:1,heal:140,p:40,no:1,c:"#ff9d6b",d:"ฟื้นพลังชีวิต 140 ทำเองที่ค่าย"},stew:{n:"สตูว์ทะเลสาบ",i:"cooking-pot",k:"f",r:2,heal:220,buff:["atk",1.15,120],p:90,no:1,c:"#7fd4ff",d:"ฟื้น 220 และโจมตีแรงขึ้น 2 นาที"},juice:{n:"น้ำเบอร์รี่",i:"cup-soda",k:"f",r:1,buff:["atk",1.2,90],p:34,c:"#8d9bff",d:"โจมตีแรงขึ้น 20% นาน 90 วินาที"},tea:{n:"ชาดอกลม",i:"coffee",k:"f",r:0,st:1,buff:["spd",1.18,90],p:22,c:"#ff8fbf",d:"หายเหนื่อย เดินเร็วขึ้น 90 วินาที"},bomb:{n:"พลุดอกไม้",i:"bomb",k:"u",r:1,p:28,c:"#ff8fb8",d:"ระเบิดเป็นวงรอบตัว"},warp:{n:"ใบวาร์ปกลับเมือง",i:"scroll",k:"u",r:0,p:14,c:"#c4b5fd",d:"กลับลานน้ำพุทันที"},charm:{n:"เครื่องรางกันล้ม",i:"heart",k:"u",r:2,p:120,auto:1,c:"#ffd166",d:"พลังหมดแล้วลุกเอง 1 ครั้ง ใช้เองอัตโนมัติ"},f1:{n:"ปลาซิวฟ้า",i:"fish",k:"s",r:0,v:7,c:"#8fd0ff",cm:[4,11]},f2:{n:"ปลาคราฟส้ม",i:"fish",k:"s",r:0,v:11,c:"#ffa56b",cm:[18,42]},f3:{n:"ปลาใบไม้",i:"fish",k:"s",r:0,v:9,c:"#8be28b",cm:[8,20]},f4:{n:"ปลาปักเป้าลูกโป่ง",i:"fish",k:"s",r:1,v:20,c:"#ffd98a",cm:[10,26]},f5:{n:"ปลาพระจันทร์",i:"fish",k:"s",r:1,v:32,night:1,c:"#e9ecff",cm:[20,48]},f6:{n:"ปลาแก้วคริสตัล",i:"fish",k:"s",r:2,v:55,c:"#8ff0d8",cm:[24,55]},f7:{n:"ปลาทองราชวงศ์",i:"fish",k:"s",r:2,v:90,c:"#ffc24d",cm:[30,70]},f8:{n:"ปลาดาวตก",i:"fish",k:"s",r:3,v:180,c:"#c4a1ff",cm:[50,120]}},ao=[0,200,500,1e3,2e3],ei={fluff:["ปุยนุ่ม",2,"#ffc2dc"],spore:["สปอร์เรืองแสง",3,"#a99bff"],glass:["หนามแก้ว",5,"#8ff0d8"],light:["แสงโคม",4,"#ffe08a"],crown:["มงกุฎราชา",25,"#ffd166"],flower:["ดอกลมพลิ้ว",1,"#ff8fbf"],mush:["เห็ดแดงหวาน",2,"#ff7b7b"],berry:["เบอร์รี่ทะเลสาบ",1,"#8d9bff"],ore:["แร่คริสตัล",3,"#86dcff"],honey:["น้ำผึ้งลมพลิ้ว",3,"#ffcf5e"],shell:["เปลือกปูเงา",3,"#ff9a80"],dust:["ผงเงา",4,"#8a7be0"],core:["แก่นหินโบราณ",6,"#a8f0a0"],relic:["เศษดวงดาว",30,"#ffe08a"]},Bd=i=>Math.max(1,ne[i].v||Math.floor((ne[i].p||4)*.4));var Vd=[["grill",{fish:1}],["stew",{fish:1,mush:3}],["soup",{mush:3}],["tea",{flower:3}],["juice",{berry:4}]],nx=[[{fluff:8},"soup",3],[{spore:6},"bomb",3],[{honey:6},"juice",4],[{shell:5},"tea",5],[{glass:4},"gl",95],[{core:4},"gl",150],[{dust:5},"charm",1],[{ore:6},"gl",80],[{light:4},"warp",6]],ix={smith:["w1","w2","w3","w4","a1","a2","a3","a4"],cook:["bread","soup","juice","tea"],trade:["bomb","warp","charm"],fish:["r1","r2","r3","bread"]},Vr={bee:[["kill","bee",5,"ผึ้งของฉันตื่นตกใจกันใหญ่ ช่วยไปปลอบให้สงบสัก 5 ตัวได้ไหม","เงียบลงแล้ว ขอบคุณนะ น้ำผึ้งรอบนี้หวานแน่",80,"juice",2],["get","flower",8,"ผึ้งต้องการดอกไม้เพิ่ม เก็บดอกลมพลิ้วมา 8 ดอกนะ","ทุ่งกลับมาคึกคักเลย เอานี่ไปเป็นของขอบคุณ",120,"tea",3]],sage:[["get","mush",6,"ฉันกำลังบันทึกเห็ดทุกชนิด ช่วยหาเห็ดแดงหวาน 6 ดอกที","บันทึกหน้านี้มีชื่อคุณอยู่ด้วยนะ",90,"soup",3],["kill","shade",3,"กลางคืนมีเงาขี้เล่นมาขโมยปากกาฉัน ไล่ไปสัก 3 ตัวนะ","ปากกาครบทุกด้าม ป่าคืนนี้เงียบสงบ",160,"charm",1]],camp:[["fish","any",3,"เย็นนี้จะย่างปลาเลี้ยงทั้งค่าย ขอปลาสัก 3 ตัวจากท่าทะเลสาบ","หอมไปทั้งค่ายเลย มากินด้วยกันสิ",100,"grill",2],["cook","any",2,"ลองทำอาหารที่กองไฟเองสัก 2 จานสิ วัตถุดิบหาได้รอบโลกนี้","ฝีมือใช้ได้เลยนะ เปิดร้านแข่งกับป้าแป้งได้",140,"stew",1]],lost:[["kill","golem",4,"โกเลมขวางทางเข้าวิหาร ช่วยเปิดทางสัก 4 ตัว","ทางโล่งแล้ว แต่ข้างในมีบางอย่างตื่นขึ้นมา",200,"soup",4],["kill","warden",1,"ผู้พิทักษ์วิหารกำลังทดสอบเรา ถ้าชนะได้ ความลับของดวงดาวจะเป็นของคุณ","คุณคือคนแรกที่ผ่านบททดสอบ รับเกราะนี้ไปเถอะ",400,"a3",1]],fish:[["fish","any",1,"ลองหย่อนเบ็ดดูสักครั้งสิ เอาคันเบ็ดนี่ไปเลย ไม่คิดตังค์","มือขึ้นนี่ ตัวแรกจำไปตลอดชีวิตนะ",60,"bread",3],["fish","r2",1,"ในทะเลสาบมีปลาหายากซ่อนอยู่ จับตัวสีม่วงหรือทองมาให้ดูหน่อย","โอ้โห ตาไม้รอดูมาทั้งชีวิต",260,"r2",1]]};function Wd(i){let{S:t,A:e,el:n,$:s,p:r,W:a,MATS:o,sfx:l,tip:c,big:d,burst:h,float:f,save:u,hud:x,xp:b,say:m,bye:p,setTalk:E,near:T,hurtAll:S,tele:$,ic:D,Q:W}=i;t.gl=t.gl==null?60:t.gl,t.inv=Array.isArray(t.inv)?t.inv:[{i:"bread",n:3},{i:"warp",n:2}],t.pg=Math.max(1,Math.min(5,t.pg||1)),t.bx=Array.isArray(t.bx)?t.bx:[],t.bp=Math.max(1,Math.min(5,t.bp||1)),t.eq=Object.assign({w:"w0",a:"",r:""},t.eq),t.hb=(Array.isArray(t.hb)?t.hb:["bread","warp","","",""]).slice(0,5),t.fs=t.fs||{},t.sq=t.sq||{};let C={},w=B=>String(B??"").replace(/[&<>"]/g,pt=>"&#"+pt.charCodeAt(0)+";"),y=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),N=()=>t.pg*20,X=B=>t.inv.reduce((pt,nt)=>pt+(nt&&nt.i===B?nt.n:0),0),Q=B=>/[war]/.test(ne[B].k),v=B=>X(B)>0||t.eq.w===B||t.eq.a===B||t.eq.r===B;function K(B,pt,nt,tt){let _t=Q(nt);if(!_t){for(let mt of B)if(mt&&mt.i===nt&&mt.n<99){let Rt=Math.min(tt,99-mt.n);if(mt.n+=Rt,tt-=Rt,!tt)return 0}}for(;tt>0;){let mt=0;for(;mt<pt&&B[mt];)mt++;if(mt>=pt)return tt;let Rt=_t?1:Math.min(99,tt);B[mt]={i:nt,n:Rt},tt-=Rt}return 0}function H(B,pt=1,nt){let tt=K(t.inv,N(),B,pt);return tt&&c("กระเป๋าเต็ม ฝากของที่คลังเมจิกหรือขยายช่องก่อน"),tt<pt&&!nt&&(f("+"+(pt-tt)+" "+ne[B].n,r.x,r.y+2,r.z,"it"),l("pick")),It(),u(),tt}function ct(B,pt=1){for(let nt=t.inv.length-1;nt>=0&&pt>0;nt--){let tt=t.inv[nt];if(!tt||tt.i!==B)continue;let _t=Math.min(pt,tt.n);tt.n-=_t,pt-=_t,tt.n||(t.inv[nt]=null)}return It(),u(),pt===0}let rt=(B,pt)=>{t.gl=Math.max(0,t.gl+B),B>0&&!pt&&(f("+"+B+" ลูมิ",r.x,r.y+2.3,r.z,"rw"),l("coin")),u()},Ut=()=>(ne[t.eq.w]||ne.w0).atk||0,Vt=()=>t.eq.a&&ne[t.eq.a]?ne[t.eq.a].hp:0,se=B=>C[B]&&C[B].t>0?C[B].v:1,te=(B,pt)=>{let nt=ne[B];return'<i class="ii" style="--c:'+nt.c+";--r:"+Br[nt.r]+'">'+D(nt.i)+"</i>"};function he(B){let pt=ne[B];if(!pt||!X(B)||r.ko)return!1;if(pt.k==="f")return pt.heal&&r.hp>=i.mhp()&&!pt.buff&&!pt.st?(c("พลังชีวิตเต็มอยู่แล้ว"),!1):(ct(B),pt.heal&&(r.hp=Math.min(i.mhp(),r.hp+pt.heal),f("+"+pt.heal,r.x,r.y+2,r.z,"hl")),pt.st&&(r.st=100),pt.buff&&(C[pt.buff[0]]={v:pt.buff[1],t:pt.buff[2]},c(pt.d)),h(r.x,r.y+1,r.z,pt.c,18,3),l("ok"),x(),!0);if(B==="bomb"){ct(B),d("พลุดอกไม้!","");for(let nt=0;nt<3;nt++)h(r.x,r.y+1,r.z,["#ff8fb8","#ffd166","#8be9ff"][nt],30,7);return S(r.x,r.z,6.5,45+t.lv*6),l("boom"),!0}return B==="warp"?(ct(B),i.warp(0,7),!0):pt.k==="w"||pt.k==="a"||pt.k==="r"?gt(B):(pt.auto?c(pt.d):pt.k==="s"&&c("ปลาเอาไปย่างที่ค่ายหรือขายได้"),!1)}function gt(B){let pt=ne[B];if(t.lv<pt.lv)return c("ต้องเลเวล "+pt.lv+" ก่อน"),!1;let nt=t.eq[pt.k];return ct(B),t.eq[pt.k]=B,nt&&nt!=="w0"&&K(t.inv,N(),nt,1),pt.k==="w"&&i.dress(),r.hp=Math.min(r.hp,i.mhp()),x(),l("up"),c("สวม"+pt.n+"แล้ว"),It(),u(),!0}function Tt(B){let pt=t.eq[B];if(!(!pt||pt==="w0")){if(K(t.inv,N(),pt,1)){c("กระเป๋าเต็ม ถอดไม่ได้");return}t.eq[B]=B==="w"?"w0":"",B==="w"&&i.dress(),r.hp=Math.min(r.hp,i.mhp()),x(),u()}}let it=s(".hb"),dt="";function It(){let B=t.hb.map((pt,nt)=>{let tt=ne[pt],_t=tt?X(pt):0;return'<button type="button" data-hb="'+nt+'" class="'+(tt?_t?"":"mt":"em")+'" aria-label="'+(tt?w(tt.n):"ช่องว่าง")+'">'+(tt?te(pt)+"<b>"+_t+"</b>":D("plus"))+"<u>"+(nt+1)+"</u></button>"}).join("");B!==dt&&(dt=B,it.innerHTML=B)}function k(B){let pt=t.hb[B];if(!pt)return Yt("all",B);if(!X(pt))return c(ne[pt].n+" หมดแล้ว");he(pt)}let z=s(".pan"),lt=null,ft=(B,pt)=>'<div class="rw">'+B+"<span>"+pt+"</span></div>",yt=()=>'<em class="gl">'+D("gem")+t.gl.toLocaleString("th-TH")+"</em>";function P(B){lt=B,E({id:"pan"}),I(),z.classList.add("on"),n.classList.add("tk"),l("tap")}function kt(){lt=null,z.classList.remove("on"),p()}let Et=(B,pt,nt)=>'<button type="button" data-s="'+pt+'" class="cl'+(B?"":" em")+(nt===pt?" on":"")+'"'+(B?' style="--r:'+Br[ne[B.i].r]+'" aria-label="'+w(ne[B.i].n)+'"':' aria-label="ช่องว่าง"')+">"+(B?te(B.i)+(B.n>1?"<b>"+B.n+"</b>":""):"")+"</button>",xt=(B,pt,nt)=>'<div class="pg">'+Array.from({length:5},(tt,_t)=>'<button type="button" data-'+nt+'="'+_t+'" class="'+(_t===pt?"on":_t>=B?"lk":"")+'" aria-label="หน้า '+(_t+1)+'">'+(_t>=B?D("lock"):_t+1)+"</button>").join("")+"</div>",bt=()=>Object.keys(o).filter(B=>t.m[B]),ie=(B,pt)=>{let nt=t.eq[B],tt=ne[nt];return'<div class="eq">'+(tt?te(nt):'<i class="ii em">'+D({w:"wand",a:"shirt",r:"fish-symbol"}[B])+"</i>")+"<div><small>"+pt+"</small><b>"+(tt?w(tt.n)+(B==="w"&&t.wp?" +"+t.wp:""):"ยังไม่ได้สวม")+"</b></div>"+(tt&&nt!=="w0"?'<button type="button" data-off="'+B+'">ถอด</button>':"")+"</div>"};function Lt(B,pt){if(!B)return'<div class="dt em">แตะของเพื่อดูรายละเอียด</div>';let nt=ne[B.i],tt=nt.atk!=null&&nt.k==="w"?"โจมตี +"+nt.atk:nt.hp?"พลังชีวิต +"+nt.hp:nt.luck!=null?"โชคตกปลา "+(nt.luck?"+"+nt.luck:"ปกติ"):nt.v?"ขายได้ "+nt.v+" ลูมิ"+(t.fs[B.i]?" • ตัวใหญ่สุด "+t.fs[B.i]+" ซม.":""):"";return'<div class="dt">'+te(B.i)+"<div><b>"+w(nt.n)+"</b><small>"+w([tt,nt.d,nt.lv>1?"เลเวล "+nt.lv+" ขึ้นไป":""].filter(Boolean).join(" • "))+'</small></div><div class="bs2">'+pt+"</div></div>"}function I(){if(!lt)return;let B=lt,pt=z.querySelector(".sc"),nt=pt&&B.t===z.dataset.t?pt.scrollTop:0,tt="",_t="";if(B.t==="bag")if(tt="กระเป๋า",_t='<div class="tb">'+[["all","ของ"],["mat","วัตถุดิบ"],["eq","สวมใส่"],["log","สมุดปลา"]].map(Rt=>'<button type="button" data-t="'+Rt[0]+'" aria-selected="'+(B.b===Rt[0])+'">'+Rt[1]+"</button>").join("")+"</div>",B.b==="all"){let Rt=B.pg*20,Nt=t.inv[B.s];_t+='<div class="gd">'+Array.from({length:20},(Te,A)=>Et(t.inv[Rt+A],Rt+A,B.s)).join("")+"</div>"+xt(t.pg,B.pg,"pg")+Lt(Nt,Nt?(/[fuwar]/.test(ne[Nt.i].k)&&!ne[Nt.i].auto?'<button type="button" class="p" data-use>'+(/[war]/.test(ne[Nt.i].k)?"สวม":"ใช้")+"</button>":"")+(/[fu]/.test(ne[Nt.i].k)?'<button type="button" data-pin>ใส่แถบ</button>':""):"")+(B.pin!=null?'<p class="ht">เลือกของใส่แถบช่องที่ '+(B.pin+1)+"</p>":"")}else if(B.b==="mat"){let Rt=bt();_t+=Rt.length?'<div class="ls">'+Rt.map(Nt=>ft('<i class="dtc" style="background:'+o[Nt][2]+'"></i><b>'+o[Nt][0]+"</b>","×"+t.m[Nt])).join("")+"</div>":'<p class="ht">ยังไม่มีวัตถุดิบ เก็บได้จากดอกไม้ เห็ด แร่ และมอนสเตอร์</p>'}else if(B.b==="eq")_t+='<div class="ls">'+ie("w","อาวุธ")+ie("a","ชุดเกราะ")+ie("r","คันเบ็ด")+'</div><div class="sts"><span>พลังชีวิต<b>'+i.mhp()+"</b></span><span>โจมตี<b>"+Math.round(i.dmg())+"</b></span><span>เลเวล<b>"+t.lv+"</b></span></div>";else{let Rt=Object.keys(ne).filter(Nt=>ne[Nt].k==="s");_t+='<div class="gd fsh2">'+Rt.map(Nt=>'<div class="cl'+(t.fs[Nt]?"":" un")+'" style="--r:'+Br[ne[Nt].r]+'">'+te(Nt)+"<small>"+(t.fs[Nt]?w(ne[Nt].n)+"<br>"+t.fs[Nt]+" ซม.":"???")+"</small></div>").join("")+'</div><p class="ht">จับได้แล้ว '+Rt.filter(Nt=>t.fs[Nt]).length+"/"+Rt.length+" ชนิด</p>"}if(B.t==="shop"&&(tt=B.n,_t=B.rw?"":'<div class="tb"><button type="button" data-t="buy" aria-selected="'+(B.b==="buy")+'">ซื้อ</button><button type="button" data-t="sell" aria-selected="'+(B.b==="sell")+'">ขาย</button></div>',B.b==="buy"?_t+='<div class="ls">'+ix[B.k].map(mt=>{let Rt=ne[mt],Nt=Q(mt)&&v(mt),Te=t.lv<Rt.lv,A=t.gl<Rt.p;return'<div class="it">'+te(mt)+"<div><b>"+w(i.nm?i.nm(mt):Rt.n)+"</b><small>"+w([Rt.atk?"โจมตี +"+Rt.atk:Rt.hp?"พลังชีวิต +"+Rt.hp:"",Rt.d].filter(Boolean).join(" • "))+'</small></div><button type="button" data-buy="'+mt+'"'+(Nt||Te||A?" disabled":"")+">"+(Nt?"มีแล้ว":Te?"เลเวล "+Rt.lv:D("gem")+Rt.p)+"</button></div>"}).join("")+"</div>":_t+=ut(B)),B.t==="box"){tt="คลังเมจิก";let mt=B.b==="in",Rt=mt?t.inv:t.bx,Nt=mt?t.pg:t.bp,Te=B.pg*20,A=Rt[B.s];_t='<div class="tb"><button type="button" data-t="in" aria-selected="'+mt+'">กระเป๋า</button><button type="button" data-t="out" aria-selected="'+!mt+'">กล่องเมจิก</button></div><div class="gd">'+Array.from({length:20},(j,G)=>Et(Rt[Te+G],Te+G,B.s)).join("")+"</div>"+xt(Nt,B.pg,"pg")+Lt(A,A?'<button type="button" class="p" data-mv>'+(mt?"ฝากในกล่อง":"หยิบเข้ากระเป๋า")+"</button>":"")+(Nt<5?'<button type="button" class="big" data-exp'+(t.gl<ao[Nt]?" disabled":"")+">"+D("plus")+"เพิ่มหน้า "+(mt?"กระเป๋า":"กล่อง")+" (+20 ช่อง) "+D("gem")+ao[Nt]+"</button>":'<p class="ht">ขยายครบ 5 หน้าแล้ว</p>')}if(B.t==="cook"){tt="ครัวกองไฟ";let mt=Object.keys(ne).filter(Rt=>ne[Rt].k==="s"&&X(Rt)).sort((Rt,Nt)=>ne[Rt].v-ne[Nt].v);_t='<div class="ls">'+Vd.map(([Rt,Nt],Te)=>{let A=Object.keys(Nt).every(j=>j==="fish"?mt.length:(t.m[j]||0)>=Nt[j]);return'<div class="it">'+te(Rt)+"<div><b>"+ne[Rt].n+"</b><small>"+Object.keys(Nt).map(j=>j==="fish"?"ปลา "+(mt.length?ne[mt[0]].n:"ยังไม่มี"):o[j][0]+" "+(t.m[j]||0)+"/"+Nt[j]).join(" • ")+'</small></div><button type="button" data-ck="'+Te+'"'+(A?"":" disabled")+">ทำ</button></div>"}).join("")+'</div><p class="ht">ปลาจะใช้ตัวที่ถูกที่สุดก่อน</p>'}B.t==="trade"&&(tt="แลกของวันนี้",_t='<div class="ls">'+zt().map(([mt,Rt,Nt],Te)=>{let A=Object.keys(mt)[0],j=(t.m[A]||0)>=mt[A],G=t.td&&t.td.d===y()&&t.td.o.includes(Te);return'<div class="it"><i class="dtc" style="background:'+o[A][2]+'"></i><div><b>'+o[A][0]+" "+(t.m[A]||0)+"/"+mt[A]+"</b><small>แลก "+(Rt==="gl"?Nt+" ลูมิ":ne[Rt].n+" ×"+Nt)+'</small></div><button type="button" data-td="'+Te+'"'+(j&&!G?"":" disabled")+">"+(G?"แลกแล้ว":"แลก")+"</button></div>"}).join("")+'</div><p class="ht">เปลี่ยนรายการทุกวัน</p>'),(B.t==="quest"||B.t==="set")&&(tt=B.n||"ภารกิจ",_t=B.html),z.dataset.t=B.t,z.innerHTML='<div class="px"><header><b>'+w(tt)+"</b>"+yt()+'<button type="button" data-x aria-label="ปิด">'+D("x")+'</button></header><div class="sc">'+_t+"</div></div>",z.querySelector(".sc").scrollTop=nt}let M={},V=[],ht=[["all","ทั้งหมด"],["m","วัตถุดิบ"],["s","ปลา"],["g","ของสวม"],["f","ของใช้"]];function At(B){let pt=[];if(!B.rw){let nt={};t.inv.forEach(tt=>{tt&&(nt[tt.i]=(nt[tt.i]||0)+tt.n)}),Object.keys(nt).forEach(tt=>pt.push({id:tt,n:nt[tt],p:Bd(tt),k:/[war]/.test(ne[tt].k)?"g":ne[tt].k==="s"?"s":"f",nm:ne[tt].n}))}return bt().forEach(nt=>pt.push({id:"m:"+nt,n:t.m[nt],p:o[nt][1]*(B.rw?1:2),k:"m",nm:o[nt][0],c:o[nt][2]})),t.lk=t.lk||{},pt}function ut(B){let pt=At(B),nt=B.f||"all",tt=pt.filter(A=>nt==="all"||A.k===nt);for(let A in M){let j=pt.find(G=>G.id===A);!j||t.lk[A]?delete M[A]:M[A]=Math.max(1,Math.min(j.n,M[A]))}let _t=Object.keys(M),mt=_t.reduce((A,j)=>A+pt.find(G=>G.id===j).p*M[j],0),Rt=_t.reduce((A,j)=>A+M[j],0),Nt=B.rw?e.room():1e9,Te=B.at&&M[B.at]?pt.find(A=>A.id===B.at):null;return(B.rw?'<p class="ht">วันนี้ยังรับได้อีก '+Nt+" RW</p>":'<div class="chp">'+ht.map(A=>'<button type="button" data-sf="'+A[0]+'" class="'+(nt===A[0]?"on":"")+'">'+A[1]+"</button>").join("")+"</div>")+(tt.length?'<div class="gd sl">'+tt.map(A=>'<button type="button" class="cl'+(M[A.id]?" on":"")+(t.lk[A.id]?" lkd":"")+'" data-pk="'+A.id+'" style="--r:'+(A.c||Br[ne[A.id].r])+'" aria-label="'+w(A.nm)+'" aria-pressed="'+!!M[A.id]+'">'+(A.c?'<i class="dtc" style="background:'+A.c+'"></i>':te(A.id))+"<b>"+(M[A.id]?M[A.id]+"/":"")+A.n+"</b>"+(t.lk[A.id]?'<em class="lc">'+D("lock")+"</em>":"")+"</button>").join("")+"</div>":'<p class="ht">ไม่มีของในหมวดนี้</p>')+(Te?'<div class="dt"><div><b>'+w(Te.nm)+"</b><small>ชิ้นละ "+Te.p+(B.rw?" RW":" ลูมิ")+" • มี "+Te.n+'</small></div><div class="bs2 stp"><button type="button" data-q="-1" aria-label="ลด">'+D("minus")+"</button><b>"+M[Te.id]+'</b><button type="button" data-q="1" aria-label="เพิ่ม">'+D("plus")+'</button><button type="button" data-q="max">ทั้งหมด</button></div><button type="button" class="lkb" data-lk="'+Te.id+'">'+D("lock")+"ล็อกไว้ไม่ให้ขาย</button></div>":'<p class="ht">แตะของที่อยากขาย เลือกได้หลายชิ้น</p>')+(B.rw?"":'<div class="chp"><button type="button" data-qk="junk">เลือกวัตถุดิบทั้งหมด</button><button type="button" data-qk="fish">เลือกปลาทั้งหมด</button><button type="button" data-qk="none">ล้างที่เลือก</button></div>')+'<div class="sbr"><button type="button" class="big" data-go'+(Rt&&mt<=Nt?"":" disabled")+">"+(Rt?mt>Nt?"เกินที่รับได้วันนี้":"ขาย "+Rt+" ชิ้น ได้ "+mt+(B.rw?" RW":" ลูมิ"):"ยังไม่ได้เลือกของ")+"</button></div>"+(!B.rw&&V.length?'<h4>ซื้อคืน</h4><div class="ls">'+V.map((A,j)=>'<div class="it">'+(A.c?'<i class="dtc" style="background:'+A.c+'"></i>':te(A.id))+"<div><b>"+w(A.nm)+" ×"+A.n+'</b><small>ขายพลาดก็เอาคืนได้ในราคาเดิม</small></div><button type="button" data-bk="'+j+'"'+(t.gl<A.p*A.n?" disabled":"")+">"+D("gem")+A.p*A.n+"</button></div>").join("")+"</div>":"")}function re(B,pt){let nt=At(pt);if(B.sf)return pt.f=B.sf,1;if(B.pk)return t.lk[B.pk]?(delete t.lk[B.pk],c("ปลดล็อกแล้ว"),u(),1):(M[B.pk]&&pt.at===B.pk?(delete M[B.pk],pt.at=""):(M[B.pk]||(M[B.pk]=1),pt.at=B.pk),1);if(B.q){let tt=nt.find(_t=>_t.id===pt.at);return tt&&(M[tt.id]=B.q==="max"?tt.n:Math.max(1,Math.min(tt.n,M[tt.id]+ +B.q))),1}if(B.lk)return t.lk[B.lk]=1,delete M[B.lk],pt.at="",u(),c("ล็อกแล้ว แตะซ้ำเพื่อปลด"),1;if(B.qk)return B.qk==="none"?M={}:nt.forEach(tt=>{!t.lk[tt.id]&&tt.k===(B.qk==="junk"?"m":"s")&&(M[tt.id]=tt.n)}),pt.at="",1;if("go"in B){let tt=0,_t=[];for(let mt in M){let Rt=nt.find(Te=>Te.id===mt),Nt=Rt&&Math.min(Rt.n,M[mt]);if(!(!Nt||t.lk[mt])){if(Rt.c)t.m[mt.slice(2)]-=Nt;else if(!ct(mt,Nt))continue;tt+=Rt.p*Nt,_t.push({id:mt,nm:Rt.nm,n:Nt,p:Rt.p,c:Rt.c})}}if(M={},pt.at="",tt){if(pt.rw){let mt=e.rw(tt)||0;mt<tt?(_t.forEach(Rt=>{Rt.c&&(t.m[Rt.id.slice(2)]+=Rt.n)}),mt&&e.rw(-mt),c("วันนี้รับ RW ครบแล้ว ของยังอยู่ครบ")):(c("ได้ "+mt+" RW"),l("coin"))}else rt(tt),V=_t.concat(V).slice(0,8);u(1)}return 1}if(B.bk){let tt=V[+B.bk];if(!tt||t.gl<tt.p*tt.n)return 1;if(tt.c)t.m[tt.id.slice(2)]=(t.m[tt.id.slice(2)]||0)+tt.n;else{let _t=K(t.inv,N(),tt.id,tt.n);if(_t)return ct(tt.id,tt.n-_t),c("กระเป๋าเต็ม"),1}return rt(-tt.p*tt.n,1),V.splice(+B.bk,1),It(),l("coin"),u(),1}return 0}z.addEventListener("click",B=>{if(B.target===z)return kt();let pt=B.target.closest("button");if(!pt||!lt)return;let nt=pt.dataset,tt=lt;if("x"in nt)return kt();if(!(nt.g||nt.c||nt.w)){if(l("tap"),tt.t==="shop"&&tt.b==="sell"&&re(nt,tt))return I();if(nt.t)tt.b=nt.t,tt.pg=0,tt.s=-1;else if(nt.pg){let _t=tt.t==="box"&&tt.b==="out"?t.bp:t.pg;if(+nt.pg>=_t){c(tt.t==="box"?"กดเพิ่มหน้าด้านล่างก่อน":"ขยายได้ที่คลังเมจิกของลูน่า");return}tt.pg=+nt.pg,tt.s=-1}else if(nt.s){if(tt.s=+nt.s,tt.pin!=null){let _t=t.inv[tt.s];if(_t&&/[fu]/.test(ne[_t.i].k))return t.hb[tt.pin]=_t.i,It(),u(),kt()}}else if("use"in nt){let _t=t.inv[tt.s];if(_t&&he(_t.i),_t&&_t.i==="warp")return kt()}else if("pin"in nt){let _t=t.inv[tt.s].i,mt=t.hb.indexOf(_t),Rt=mt>=0?mt:t.hb.findIndex(Nt=>!Nt||!X(Nt));Rt<0&&(Rt=4),t.hb[Rt]=_t,It(),u(),c("ใส่ช่อง "+(Rt+1)+" แล้ว")}else if(nt.off)Tt(nt.off);else if(nt.buy){let _t=ne[nt.buy];t.gl<_t.p||K(t.inv,N(),nt.buy,1)?c(t.gl<_t.p?"ลูมิไม่พอ":"กระเป๋าเต็ม"):(rt(-_t.p,1),l("coin"),It(),Q(nt.buy)&&t.lv>=_t.lv&&(!t.eq[_t.k]||t.eq[_t.k]==="w0"||ne[t.eq[_t.k]].r<_t.r)&&gt(nt.buy))}else if("mv"in nt){let _t=tt.b==="in",mt=_t?t.inv:t.bx,Rt=_t?t.bx:t.inv,Nt=mt[tt.s];if(Nt){let Te=K(Rt,(_t?t.bp:t.pg)*20,Nt.i,Nt.n);Te?(Nt.n=Te,c("ปลายทางเต็ม ย้ายได้บางส่วน")):(mt[tt.s]=null,tt.s=-1),It(),u()}}else if("exp"in nt){let _t=tt.b==="in"?"pg":"bp",mt=ao[t[_t]];t[_t]<5&&t.gl>=mt&&(rt(-mt,1),t[_t]++,tt.pg=t[_t]-1,l("up"),c("เพิ่มช่องแล้ว"))}else if(nt.ck){let[_t,mt]=Vd[+nt.ck],Rt=Object.keys(ne).filter(Nt=>ne[Nt].k==="s"&&X(Nt)).sort((Nt,Te)=>ne[Nt].v-ne[Te].v)[0];if(K(t.inv.map(Nt=>Nt&&{...Nt}),N(),_t,1))return c("กระเป๋าเต็ม");for(let Nt in mt)Nt==="fish"?ct(Rt):t.m[Nt]-=mt[Nt];H(_t),i.ev("cook","any"),b(8),h(a.fire.x,Xt(a.fire.x,a.fire.z)+1.2,a.fire.z,"#ffb347",20,3)}else if(nt.td){let[_t,mt,Rt]=zt()[+nt.td],Nt=Object.keys(_t)[0];t.m[Nt]>=_t[Nt]&&(t.m[Nt]-=_t[Nt],(!t.td||t.td.d!==y())&&(t.td={d:y(),o:[]}),t.td.o.push(+nt.td),mt==="gl"?rt(Rt):H(mt,Rt))}I()}});let zt=()=>{let B=xs([...y()].reduce((tt,_t)=>tt*31+_t.charCodeAt(0)|0,5)),pt=nx.slice(),nt=[];for(;nt.length<4;)nt.push(pt.splice(B()*pt.length|0,1)[0]);return nt},Yt=(B,pt)=>P({t:"bag",b:B||"all",pg:0,s:-1,pin:pt}),Ae=(B,pt,nt)=>{M={},P(Object.assign({t:"shop",k:B,n:pt,b:"buy",s:-1},nt))},Dt=[];function Kt(B){let pt=xs([...y()].reduce((tt,_t)=>tt*31+_t.charCodeAt(0)|0,11)),nt=["meadow","forest","lake","peak","camp","ruin"];(!t.ch||t.ch.d!==y())&&(t.ch={d:y(),o:[]}),nt.forEach((tt,_t)=>{let mt,Rt,Nt=0;do{let A=pt()*6.283,j=6+pt()*20;mt=je[tt][0]+Math.cos(A)*j,Rt=je[tt][1]+Math.sin(A)*j}while(++Nt<60&&(Xt(mt,Rt)<-.6||Math.hypot(mt,Rt)>104||Math.hypot(mt,Rt)<28||a.near(mt,Rt).some(A=>Math.hypot(A[0]-mt,A[1]-Rt)<A[2]+.9)));let Te=B(t.ch.o.includes(_t));Te.position.set(mt,Xt(mt,Rt),Rt),Te.rotation.y=pt()*6,Dt.push({i:_t,x:mt,z:Rt,g:Te,op:t.ch.o.includes(_t)})})}function oe(B){if(B.op)return;B.op=1,t.ch.o.push(B.i),B.g.userData.open(),h(B.x,Xt(B.x,B.z)+.8,B.z,"#ffd166",40,5),l("up"),rt(25+t.lv*4+(Math.random()*25|0)),H(["soup","bomb","juice","tea","charm"][Math.random()*(t.ch.o.length>4?5:4)|0],1),t.ch.o.length===6&&(d("เปิดหีบครบทุกใบ","พรุ่งนี้มีหีบใหม่"),rt(120)),u()}let le=B=>{let pt=t.sq[B]||{s:0,n:0,on:0},nt=Vr[B];return nt&&pt.s<nt.length?{q:pt,d:nt[pt.s]}:null};function jt(B,pt){let nt=le(B.id);if(!nt)return null;let{q:tt,d:_t}=nt;return t.sq[B.id]=tt,tt.on?tt.n>=_t[2]?[_t[4],["รับรางวัล "+_t[5]+" ลูมิ",()=>{p(),tt.s++,tt.n=0,tt.on=0,rt(_t[5]),H(_t[6],_t[7]),b(60),h(r.x,r.y+1.5,r.z,"#ffd166",30,5),i.quests(),u(1)},"p"]]:["ยังเหลืออีก "+(_t[2]-tt.n)+" นะ ค่อยๆ ทำก็ได้ ฉันรออยู่ตรงนี้",["นำทางให้หน่อย",()=>{p(),c("ตามลูกศรไปได้เลย")},"p"]]:[pt+_t[3],["รับภารกิจ",()=>{tt.on=1,tt.n=0,p(),B.id==="fish"&&!v("r1")&&!v("r2")&&!v("r3")?(t.eq.r="r1",c("ได้คันเบ็ดไม้แล้ว ไปยืนที่ท่าน้ำแล้วกดตกปลา")):c("ตามลูกศรไปได้เลย"),i.quests(),u()},"p"]]}function ve(B,pt){let nt=0;for(let tt in Vr){let _t=le(tt);!_t||!_t.q.on||_t.q.n>=_t.d[2]||_t.d[0]!==B||_t.d[1]!==pt&&_t.d[1]!=="any"&&!(_t.d[1]==="r2"&&ne[pt]&&ne[pt].r>=2)||(_t.q.n++,nt=1,_t.q.n>=_t.d[2]&&(c("ทำครบแล้ว กลับไปหา"+i.name(tt),3600),l("ok")))}nt&&i.quests()}let ge=()=>Object.keys(Vr).map(B=>({id:B,c:le(B)})).filter(B=>B.c&&B.c.q.on),we=s(".fsh"),U={st:"",t:0,y:.3,v:0,z:.5,zv:0,pr:.35,hold:0,id:""},Wt=(B,pt)=>{for(let nt=0;nt<6.3;nt+=.785)if(Xt(B+Math.cos(nt)*3.4,pt+Math.sin(nt)*3.4)<dn-.7)return nt;return-1},ot=()=>!r.swim&&!r.air&&!r.ko&&Math.hypot(r.x+66,r.z-14)<42&&Wt(r.x,r.z)>=0;function at(){if(!t.eq.r){c("ต้องมีคันเบ็ดก่อน คุยกับตาไม้ที่ท่าน้ำ");return}let B=Wt(r.x,r.z);r.ry=Math.PI/2-B,U.bx=r.x+Math.cos(B)*3.6,U.bz=r.z+Math.sin(B)*3.6,U.st="wait",U.t=1.6+Math.random()*3.6,E({id:"fish"}),n.classList.add("tk"),we.className="fsh on wait",we.querySelector("p").textContent="รอปลากินเบ็ด…",h(U.bx,dn+.1,U.bz,"#d8f4ff",10,2),r.atk=1,l("swing")}function Bt(B){U.st="",U.hold=0,we.className="fsh",p(),B&&c(B)}function Zt(){let B=ne[t.eq.r].luck,pt=Object.keys(ne).filter(tt=>ne[tt].k==="s"&&!(ne[tt].night&&!a.night)).map(tt=>[tt,[30,11+B*4,3.2+B*2,.8+B*.8][ne[tt].r]]),nt=pt.reduce((tt,_t)=>tt+_t[1],0)*Math.random();for(let tt of pt)if((nt-=tt[1])<=0)return tt[0];return pt[0][0]}let de=B=>{if(B&&(B.preventDefault(),B.stopPropagation()),U.st==="wait")return Bt("ดึงเร็วไป ปลาตกใจหนีแล้ว");U.st==="bite"&&(U.st="reel",U.id=Zt(),U.y=.35,U.v=0,U.pr=.35,U.z=.5,U.zt=0,we.className="fsh on reel",we.querySelector("p").textContent="กดค้างให้แถบอยู่ตรงปลา"),U.hold=1},Oe=()=>{U.hold=0};we.addEventListener("pointerdown",B=>{if(B.target.closest("[data-fx]"))return B.stopPropagation(),Bt();de(B);try{we.setPointerCapture(B.pointerId)}catch{}}),we.addEventListener("pointerup",Oe),we.addEventListener("pointercancel",Oe);let qe=we.querySelector(".zn"),ye=we.querySelector(".mk2"),an=we.querySelector(".pr i");function _n(B,pt){if(!U.st)return;let nt=U.st==="bite"?-.25:0;if(Math.random()<B*(U.st==="wait"?1.5:9)&&h(U.bx,dn+.08+nt,U.bz,"#d8f4ff",1,U.st==="wait"?.6:1.8),U.st==="wait"){if((U.t-=B)<=0){U.st="bite",U.t=1.35,we.className="fsh on bite",we.querySelector("p").textContent="กินเบ็ดแล้ว แตะเลย!",l("ok");try{navigator.vibrate&&navigator.vibrate([30,40,30])}catch{}}return}if(U.st==="bite"){(U.t-=B)<=0&&Bt("ช้าไปนิดเดียว ปลาหลุดไปแล้ว");return}let tt=ne[U.id],_t=1+tt.r*.42,mt=Math.max(.17,.33-tt.r*.035+ne[t.eq.r].luck*.035);(U.zt-=B)<=0&&(U.zt=.5+Math.random()*1.1/_t,U.zv=(Math.random()-.5)*.95*_t),U.z+=U.zv*B,(U.z<.06||U.z>.94)&&(U.zv*=-1,U.z=Math.max(.06,Math.min(.94,U.z))),U.v+=(U.hold?2.5:-2.1)*B,U.v*=1-Math.min(1,B*1.6),U.y+=U.v*B,U.y<mt/2&&(U.y=mt/2,U.v=Math.max(0,U.v*-.3)),U.y>1-mt/2&&(U.y=1-mt/2,U.v=Math.min(0,U.v*-.3));let Rt=Math.abs(U.y-U.z)<mt/2;if(U.pr+=(Rt?.3:-.2*(1+tt.r*.12))*B,qe.style.cssText="height:"+mt*100+"%;bottom:"+(U.y-mt/2)*100+"%",qe.classList.toggle("ok",Rt),ye.style.bottom=U.z*100+"%",an.style.height=Math.max(0,Math.min(1,U.pr))*100+"%",U.pr>=1){let Nt=Math.round(tt.cm[0]+Math.random()*(tt.cm[1]-tt.cm[0])),Te=!t.fs[U.id],A=Nt>(t.fs[U.id]||0);A&&(t.fs[U.id]=Nt);let j=U.id;Bt(),H(j,1),b(8+tt.r*12),h(r.x,r.y+1.6,r.z,tt.c,34,5),d(tt.n,Nt+" ซม."+(Te?" • ชนิดใหม่!":A?" • สถิติใหม่!":"")),l("up"),i.ev("fish",j),u()}else U.pr<=0&&Bt("ปลาหลุดไปแล้ว ลองใหม่นะ")}return It(),{IT:ne,cnt:X,add:H,take:ct,gold:rt,atk:Ut,hp:Vt,mul:se,use:he,slot:k,bar:It,bag:Yt,shop:Ae,show:P,shut:kt,draw:I,isPan:()=>!!lt,chests:Kt,CH:Dt,openCh:oe,story:jt,sev:ve,active:ge,sNow:le,can:ot,cast:at,F:U,stepF:_n,press:de,rel:Oe,stopF:Bt,cook:()=>P({t:"cook"}),box:()=>P({t:"box",b:"in",pg:0,s:-1}),trade:()=>P({t:"trade"}),step(B){for(let pt in C)C[pt].t>0&&(C[pt].t-=B)},buf:C,revive(){return X("charm")?(ct("charm"),!0):!1}}}var mn={fire:["ไฟ","#ff7a3d","#ffd166","flame"],water:["น้ำ","#4fb8ff","#c8f1ff","droplets"],wind:["ลม","#7df0c0","#eafff5","wind"],earth:["ดิน","#d9a45b","#ffe3a8","mountain"]},qi={"":{n:"นักเดินทาง",i:"compass",c:"#9fb6d8",wp:"คทา",hp:1,atk:1,rg:3.1,d:"ยังไม่ได้เลือกสาย",sk:[["ลมโชย","wind","bolt",4,16,1.5,11,1.2,1,"ปล่อยลูกลมไปข้างหน้า"]]},blade:{n:"นักดาบ",i:"sword",c:"#ff8f6b",wp:"ดาบ",hp:1.15,atk:1.12,rg:3.3,d:"บุกประชิด ฟันแรง พุ่งตัวไว",sk:[["ฟันเปลวไฟ","fire","cone",5,18,2,5.2,.9,1,"ฟันไฟเป็นวงกว้างด้านหน้า"],["พุ่งสายลม","wind","dash",7,20,1.8,8,1.4,4,"พุ่งทะลุศัตรูตามทิศที่ลาก"],["ดาบอุกกาบาต","fire","zone",14,36,3.6,10,3.2,8,"ดาบไฟยักษ์ตกลงจุดที่เล็ง"]]},mage:{n:"จอมเวท",i:"wand-sparkles",c:"#9a8bff",wp:"คทา",hp:.9,atk:1.2,rg:9.5,shot:"fire",d:"ยิงไกล เวทธาตุรุนแรง ตัวบาง",sk:[["ลูกไฟ","fire","bolt",3.5,16,2.1,14,1.8,1,"ลูกไฟพุ่งแล้วระเบิด"],["คลื่นน้ำวน","water","zone",9,26,2.3,12,3.4,4,"น้ำวนดูดศัตรูให้ช้าลง"],["พายุเพลิง","fire","zone",16,42,4,13,4.2,8,"พายุไฟถล่มทั้งบริเวณ"]]},archer:{n:"นักธนู",i:"target",c:"#7be0a0",wp:"ธนู",hp:.95,atk:1.08,rg:11,shot:"wind",d:"ยิงไกลมาก ว่องไว คริติคอลบ่อย",crit:.12,sk:[["ศรลมทะลุ","wind","bolt",4,16,2,18,.9,1,"ลูกศรทะลุทุกตัวในแนว"],["ถอยหลบ","wind","dash",6,14,1.2,6,1.6,4,"พุ่งตามทิศที่ลากทิ้งลมบาด"],["ฝนศร","wind","zone",13,34,3.2,15,3.8,8,"ศรตกทั้งบริเวณที่เล็ง"]]},guard:{n:"ผู้พิทักษ์",i:"shield",c:"#e0b069",wp:"ค้อน",hp:1.5,atk:.95,rg:3.2,df:.22,d:"เลือดหนา รับดาเมจน้อยลง",sk:[["ทุบพสุธา","earth","cone",5,18,1.8,5,1.2,1,"หินผุดเป็นแนวด้านหน้า"],["เกราะหิน","earth","heal",14,26,.5,0,0,4,"รับดาเมจครึ่งเดียว 8 วินาที"],["แผ่นดินไหว","earth","zone",15,38,3.4,8,4.6,8,"แผ่นดินแยก ศัตรูมึนชั่วครู่"]]},priest:{n:"นักบวช",i:"heart",c:"#8fd8ff",wp:"ไม้เท้า",hp:1.1,atk:.95,rg:8.5,shot:"water",d:"ฟื้นพลังให้ตัวเองและน้อง",sk:[["หยดน้ำศักดิ์สิทธิ์","water","bolt",3.5,14,1.8,13,1.4,1,"ลูกน้ำพุ่งใส่ศัตรู"],["ฝนชุ่มใจ","water","heal",11,28,.4,0,0,4,"ฟื้นพลังชีวิตให้คุณและน้อง 40%"],["คลื่นยักษ์","water","cone",13,34,3.2,9,.8,8,"คลื่นซัดศัตรูด้านหน้าทั้งแถบ"]]}},Hd={str:["พลัง","sword","#ff9d7a","โจมตี +2"],vit:["อึด","heart","#ff8fa8","พลังชีวิต +12"],agi:["ว่องไว","wind","#8ff0c8","เดินเร็วและคูลดาวน์ไวขึ้น"],spi:["เวท","sparkles","#b7a3ff","สกิลและน้องแรงขึ้น"],luk:["โชค","clover","#ffe08a","คริติคอลและของดรอป"]},Mi=(i,t,e)=>Math.max(t,Math.min(e,i)),Wc=i=>String(i).replace(/[&<>"]/g,t=>"&#"+t.charCodeAt(0)+";");function Gd(i){let{S:t,A:e,el:n,$:s,p:r,o:a,W:o,C:l,scene:c,mon:d,sfx:h,tip:f,big:u,burst:x,float:b,save:m,hud:p,ic:E,Q:T,near:S}=i,$=()=>i.L();t.st=Object.assign({str:0,vit:0,agi:0,spi:0,luk:0},t.st),t.sk=Object.assign({},t.sk),qi[t.cls]||(t.cls="");let D=()=>qi[t.cls],W=()=>Object.values(t.st).reduce((A,j)=>A+j,0),C=()=>Math.max(0,(t.lv-1)*3-W()),w=()=>Object.values(t.sk).reduce((A,j)=>A+j,0),y=()=>Math.max(0,Math.floor(t.lv/2)-w()),N=A=>t.sk[(t.cls||"x")+A]||0,X={info:()=>e.petStat&&e.petStat()||{lv:1,atk:4,def:2,plus:0},hp:1,down:0,cd:0},Q=()=>{let A=X.info();return Math.round(70+t.lv*9+A.lv*4+A.def*3)},v=()=>{let A=X.info();return(6+t.lv*1.3+A.atk*.55+A.lv*.5)*(1+t.st.spi*.012)};X.hp=Q(),r.mp=100;let K=[0,0,0,0],H=0,ct=()=>.08+t.st.luk*.01+(D().crit||0),rt=()=>1-Math.min(.35,t.st.agi*.008),Ut=(A,j,G=.9)=>{let vt=new Je(A,new Dn({color:j,transparent:!0,opacity:G,depthWrite:!1,side:fn,blending:Ys}));return vt.visible=!1,vt.renderOrder=4,c.add(vt),vt},Vt=[10,16,22,28][T.lv],se={orb:new us(.34,1),ring:new fs(1,.09,6,26),spike:new ds(.42,1.7,5),flame:new ds(.4,1.3,7),wave:new fs(1,.2,6,18,2.4)},te={};for(let A in se)te[A]=[];let he=[];function gt(A,j,G,vt,Ct,_,F){let Y=te[A].find(q=>!q.visible);Y||(te[A].length>=Vt?Y=te[A][Math.random()*Vt|0]:te[A].push(Y=Ut(se[A],Ct)));let et=he.findIndex(q=>q.m===Y);return et>=0&&he.splice(et,1),Y.material.color.set(Ct),Y.material.opacity=.9,Y.position.set(j,G,vt),Y.rotation.set(0,0,0),Y.scale.setScalar(1),Y.visible=!0,he.push({m:Y,t:0,life:_,f:F}),Y}let Tt=A=>{A.rotation.x=-Math.PI/2};function it(A,j,G,vt){let Ct=Xt(j,G),[,_,F]=mn[A],Y=Math.min(Vt-2,5+vt*1.6|0);if(x(j,Ct+.6,G,_,26,3+vt),x(j,Ct+.9,G,F,14,2+vt),Tt(gt("ring",j,Ct+.15,G,F,.5,(et,q)=>{et.scale.setScalar(.3+vt*q),et.material.opacity=.9*(1-q)})),A==="fire")for(let et=0;et<Y;et++){let q=et/Y*6.28,Mt=Math.random()*vt*.8;gt("flame",j+Math.cos(q)*Mt,Ct,G+Math.sin(q)*Mt,et%2?_:F,.55+Math.random()*.3,(Ot,qt)=>{Ot.scale.set(1.2-qt,.5+2.2*Math.sin(Math.min(1,qt*1.4)*3.14),1.2-qt),Ot.position.y=Ct+.5+qt,Ot.material.opacity=.85*(1-qt)})}if(A==="earth")for(let et=0;et<Y;et++){let q=et/Y*6.28,Mt=vt*(.3+Math.random()*.6);gt("spike",j+Math.cos(q)*Mt,Ct-1,G+Math.sin(q)*Mt,et%2?"#c98f4c":"#e9c98f",.9,(qt,Ht)=>{qt.position.y=Ct-.9+Math.min(1,Ht*7)*1.5-Math.max(0,Ht-.7)*5,qt.material.opacity=1-Math.max(0,Ht-.6)*2.4}).rotation.set((Math.random()-.5)*.7,q,(Math.random()-.5)*.7)}if(A==="water")for(let et=0;et<4;et++)Tt(gt("ring",j,Ct+.1,G,et%2?_:F,.5+et*.16,(q,Mt)=>{q.scale.set(vt*(.2+Mt),vt*(.2+Mt),1+Mt*3),q.position.y=Ct+.1+Math.sin(Mt*3.14)*(.5+et*.35),q.rotation.z+=.12,q.material.opacity=.8*(1-Mt)}));if(A==="wind")for(let et=0;et<5;et++)Tt(gt("ring",j,Ct,G,et%2?_:F,.75,(q,Mt)=>{q.scale.setScalar(vt*(.25+et*.14)*(.6+Mt*.6)),q.position.y=Ct+.2+et*.55,q.position.x=j+Math.sin(Mt*14+et)*.25,q.rotation.z+=.25,q.material.opacity=.75*(1-Mt)}))}let dt=[];function It(A,j,G,vt,Ct,_,F,Y={}){let et=gt("orb",j,Xt(j,G)+1,G,mn[A][1],9,()=>{});et.scale.setScalar(Y.s||1),dt.push({m:et,e:A,x:j,z:G,y:(Y.y||r.y)+.95,a:vt,left:Ct,r:_,dmg:F,v:Y.v||17,hit:new Set,thru:Y.thru,foe:Y.foe,pet:Y.pet,small:Y.small})}function k(A){for(let j=dt.length-1;j>=0;j--){let G=dt[j],vt=Math.min(G.left,G.v*A);G.x+=Math.sin(G.a)*vt,G.z+=Math.cos(G.a)*vt,G.left-=vt;let Ct=Math.max(Xt(G.x,G.z),dn);G.y+=(Ct+1-G.y)*Math.min(1,A*4),G.m.position.set(G.x,G.y,G.z),G.m.rotation.y+=A*9,Math.random()<A*40&&x(G.x,G.y,G.z,mn[G.e][Math.random()<.5?1:2],1,.8);let _=G.left<=.01||o.near(G.x,G.z).some(F=>F[3]>2&&Math.hypot(F[0]-G.x,F[1]-G.z)<F[2]);if(G.foe)Math.hypot(r.x-G.x,r.z-G.z)<.9&&Math.abs(r.y+.8-G.y)<1.5&&(i.ouch(G.dmg,G.foe),_=1);else for(let F of d)!F.dead&&F.g.visible&&!G.hit.has(F)&&Math.hypot(F.x-G.x,F.z-G.z)<.55*F.sc+(G.small?.35:.5)&&(G.hit.add(F),(G.thru||G.small)&&z(F,G.dmg,G.e,G.pet),G.thru||(_=1));if(_){!G.thru&&!G.small&&!G.foe&&lt(G.x,G.z,G.r,G.dmg,G.e,G.pet),G.small?x(G.x,G.y,G.z,mn[G.e][1],8,2.4):it(G.e,G.x,G.z,G.foe?1.2:G.r),G.m.visible=!1;let F=he.findIndex(Y=>Y.m===G.m);F>=0&&he.splice(F,1),dt.splice(j,1)}}}function z(A,j,G,vt){let Ct=Math.random()<ct();i.hurt(A,j*(.92+Math.random()*.16)*(Ct?1.8:1),vt,Ct,G),G==="water"&&(A.slow=H+3),G==="fire"&&!A.dead&&(A.burn={t:H+3,n:Math.max(1,j*.08),at:0}),G==="earth"&&!A.d.big&&(A.stun=H+1.1)}function lt(A,j,G,vt,Ct,_){d.forEach(F=>{!F.dead&&F.g.visible&&Math.hypot(F.x-A,F.z-j)<G+.4*F.sc&&z(F,vt,Ct,_)})}let ft=()=>{let A=String(e.pet.id),j=Object.keys(mn)[[...A].reduce((G,vt)=>G+vt.charCodeAt(0),0)%4];return["ท่าน้อง"+mn[j][0],j,"zone",12,0,0,12,3.4,1,"น้องกระโดดไปถล่มจุดที่เล็ง"]},yt=A=>A===3?ft():D().sk[A],P=A=>{let j=yt(A);return!!j&&t.lv>=j[8]&&H>=K[A]&&(A===3?!X.down:r.mp>=j[4])};function kt(A,j,G){let vt=yt(A);if(!vt||r.ko||r.swim)return!1;if(t.lv<vt[8])return f("ปลดล็อกที่เลเวล "+vt[8]),!1;if(H<K[A])return!1;if(A===3&&X.down)return f(e.pet.name+"กำลังพักอยู่"),!1;if(r.mp<vt[4])return f("พลังเวทไม่พอ"),!1;let[Ct,_,F,Y,et,q,Mt,Ot]=vt;if(j==null){let Gt=S(Mt+1)||null;Gt?(j=Math.atan2(Gt.x-r.x,Gt.z-r.z),G=Math.hypot(Gt.x-r.x,Gt.z-r.z)):(j=r.ry,G=F==="zone"?Mt*.6:Mt)}G=Mi(G??Mt,1,Mt||1),K[A]=H+Y*rt(),r.mp-=et,F!=="heal"&&(r.ry=j),r.atk=1;let qt=A===3?v()*3.4:i.dmg()*q*(1+N(A)*.15)*(1+t.st.spi*.02),Ht=r.x+Math.sin(j)*G,ce=r.z+Math.cos(j)*G;if(h(_),xt(Ct,_),A===3)a.x=Ht,a.z=ce,a.atk=1,i.shake(.3),lt(Ht,ce,Ot,qt,_,1),it(_,Ht,ce,Ot);else if(F==="bolt")It(_,r.x,r.z,j,Mt,Ot,qt,{thru:t.cls==="archer"});else if(F==="cone"){for(let Gt=1;Gt<=4;Gt++)setTimeout(()=>i.on()&&it(_,r.x+Math.sin(j)*Mt*Gt/4,r.z+Math.cos(j)*Mt*Gt/4,.7+Gt*.4),Gt*55);d.forEach(Gt=>{if(Gt.dead||!Gt.g.visible)return;let ee=Math.hypot(Gt.x-r.x,Gt.z-r.z),xe=Math.atan2(Gt.x-r.x,Gt.z-r.z)-j;ee<Mt+Gt.sc*.5&&(ee<1.4||Math.abs(Math.atan2(Math.sin(xe),Math.cos(xe)))<Ot)&&z(Gt,qt,_)}),i.shake(.16)}else if(F==="dash"){r.dash=G/17,r.inv=.5;let Gt=r.x,ee=r.z;for(let xe=0;xe<5;xe++)setTimeout(()=>i.on()&&x(r.x,r.y+.7,r.z,mn[_][1],9,2),xe*60);d.forEach(xe=>{if(xe.dead||!xe.g.visible)return;let ue=xe.x-Gt,ze=xe.z-ee,ln=ue*Math.sin(j)+ze*Math.cos(j),Ie=Math.abs(ue*Math.cos(j)-ze*Math.sin(j));ln>-.5&&ln<G+1&&Ie<Ot+xe.sc*.4&&z(xe,qt,_)})}else if(F==="heal")if(_==="earth")r.guard=H+8,it("earth",r.x,r.z,1.6),f("เกราะหินคุ้มครอง 8 วินาที");else{let Gt=i.mhp()*(.4+N(A)*.05);r.hp=Math.min(i.mhp(),r.hp+Gt),X.hp=Math.min(Q(),X.hp+Q()*.4),X.down&&(X.down=0,X.hp=Q()*.5),b("+"+Math.round(Gt),r.x,r.y+2,r.z,"hl"),it("water",r.x,r.z,2.2),p()}else{let Gt=Xi(mn[_][1]);Gt.position.set(Ht,Xt(Ht,ce)+.1,ce),Gt.scale.setScalar(Ot*1.35),c.add(Gt),setTimeout(()=>{c.remove(Gt),Gt.geometry.dispose(),Gt.material.dispose(),i.on()&&(i.shake(.34),lt(Ht,ce,Ot,qt,_),it(_,Ht,ce,Ot),h("boom"))},330)}return Bt(),!0}let Et=0;function xt(A,j){if(H<Et)return;Et=H+.4;let G=s(".cmb");G.innerHTML="";let vt=document.createElement("b");vt.textContent=A,vt.style.color=mn[j][2],G.appendChild(vt),G.classList.remove("on"),G.offsetWidth,G.classList.add("on")}let bt=0;function ie(A=0){if(r.atk>.35||r.swim||r.ko)return;r.atk=1,h(A>.8?"dash":"swing");let j=D(),G=i.dmg()*(1+A*1.6),vt=S(j.rg+(i.tg()&&i.tg().d.boss?1.6:0));if(vt&&(r.ry=Math.atan2(vt.x-r.x,vt.z-r.z)),A>.3&&(r.st=Math.max(0,r.st-12*A),i.shake(.12*A)),j.shot){It(j.shot,r.x,r.z,r.ry,j.rg+1,1+A,G*.82,{small:A<.8,s:.55+A*.7,v:21});return}vt&&setTimeout(()=>{!i.on()||vt.dead||Math.hypot(vt.x-r.x,vt.z-r.z)>4.8+(vt.d.big||0)||(z(vt,G,""),A>.8&&d.forEach(Ct=>{Ct!==vt&&!Ct.dead&&Ct.g.visible&&Math.hypot(Ct.x-vt.x,Ct.z-vt.z)<2.2&&z(Ct,G*.6,"")}))},140)}let Lt=new Je(new Gi(1,1),new Dn({color:"#fff",transparent:!0,opacity:.34,depthWrite:!1,depthTest:!1,side:fn}));Lt.rotation.order="YXZ",Lt.visible=!1,Lt.renderOrder=6;let I=Xi("#ffffff"),M=Xi("#ffffff");for(let A of[I,M])A.visible=!1,A.material.depthTest=!1,A.renderOrder=6;c.add(Lt,I,M);let V=null,ht=s(".cnc"),At=58,ut=()=>{Lt.visible=I.visible=M.visible=!1,ht.className="cnc"};function re(A,j){let G=+A.dataset.k,vt=A.getBoundingClientRect();if(!V){if(!P(G)){let Ct=yt(G);A.classList.add("no"),setTimeout(()=>A.classList.remove("no"),320),Ct&&t.lv<Ct[8]?f(Ct[0]+" ปลดล็อกที่เลเวล "+Ct[8]):Ct&&H>=K[G]&&f(G===3?e.pet.name+"กำลังพักอยู่":"พลังเวทไม่พอ รอฟื้นสักครู่");return}V={i:G,b:A,id:j.pointerId,x0:vt.left+vt.width/2,y0:vt.top+vt.height/2,x:0,y:0,d:0,off:0},A.classList.add("aim");try{A.setPointerCapture(j.pointerId)}catch{}h("tap")}}function zt(A){if(!V||A.pointerId!==V.id)return;V.x=A.clientX-V.x0,V.y=A.clientY-V.y0,V.d=Math.min(1,Math.hypot(V.x,V.y)/At);let j=V.b.querySelector(".kn");j&&(j.style.transform="translate("+Mi(V.x,-34,34)+"px,"+Mi(V.y,-34,34)+"px)");let G=ht.getBoundingClientRect();V.off=G.width&&Math.hypot(A.clientX-G.left-G.width/2,A.clientY-G.top-G.height/2)<G.width*.75,ht.classList.toggle("hot",!!V.off)}function Yt(A){if(!V||A.pointerId!==V.id)return;let j=V;V=null,ut(),j.b.classList.remove("aim");let G=j.b.querySelector(".kn");G&&(G.style.transform=""),!(j.off||A.type==="pointercancel")&&(j.d<.28?kt(j.i):kt(j.i,Ae(j),Dt(j)))}let Ae=A=>Math.atan2(A.x,A.y)+l.yaw,Dt=A=>{let j=yt(A.i);return j[2]==="zone"?1.5+(j[6]-1.5)*A.d:j[6]};function Kt(){if(!V)return;let A=yt(V.i),j=mn[A[1]][2],G=V.d<.28?r.ry:Ae(V),vt=V.d<.28?A[6]*.6:Dt(V);if(ht.className="cnc on"+(V.off?" hot":""),A[2]!=="heal")if(I.visible=!0,I.position.set(r.x,r.y+.07,r.z),I.scale.setScalar((A[6]||2)*1.35),I.material.opacity=.3,I.material.color.set(j),A[2]==="zone"){let Ct=r.x+Math.sin(G)*vt,_=r.z+Math.cos(G)*vt;M.visible=!0,Lt.visible=!1,M.position.set(Ct,Math.max(Xt(Ct,_),dn)+.1,_),M.scale.setScalar(A[7]*1.35),M.material.color.set(V.off?"#ff6b6b":j),M.material.opacity=.9}else{M.visible=!1,Lt.visible=!0;let Ct=A[2]==="cone"?A[7]*A[6]:1;Lt.scale.set(Ct,A[6],1),Lt.position.set(r.x+Math.sin(G)*A[6]/2,r.y+.12,r.z+Math.cos(G)*A[6]/2),Lt.rotation.set(-Math.PI/2,G,0),Lt.material.color.set(V.off?"#ff6b6b":j)}}let oe=s(".skz"),le="";function jt(){let A=D(),j=[0,1,2,3].map(G=>{let vt=G===3?ft():A.sk[G];if(!vt)return"";let Ct=t.lv<vt[8];return'<button type="button" class="sb s'+G+(Ct?" lk":"")+'" data-k="'+G+'" style="--c:'+mn[vt[1]][1]+";--d:"+mn[vt[1]][2]+'" aria-label="'+Wc(vt[0])+'"><i class="cd"></i><span class="kn">'+E(Ct?"lock":G===3?"paw-print":mn[vt[1]][3])+"</span><b></b></button>"}).join("");j!==le&&(le=j,oe.innerHTML=j)}oe.addEventListener("pointerdown",A=>{let j=A.target.closest(".sb");j&&(A.preventDefault(),A.stopPropagation(),i.wake(),i.talk()||re(j,A))}),oe.addEventListener("pointermove",zt),oe.addEventListener("pointerup",Yt),oe.addEventListener("pointercancel",Yt),oe.addEventListener("lostpointercapture",A=>{V&&V.id===A.pointerId&&Yt({type:"pointercancel",pointerId:A.pointerId})});let ve=s(".mp i"),ge=s(".pbr"),we=s(".pbr .ph i"),U=s(".pbr b"),Wt=s(".pbr em"),ot=s(".pwr");U.textContent=e.pet.name;let at=0;function Bt(){ve.style.width=Mi(r.mp,0,100)+"%";let A=Q();we.style.width=Mi(X.hp/A*100,0,100)+"%",Wt.textContent=X.down?"พัก "+Math.ceil(X.down)+" วิ":Math.max(0,Math.round(X.hp))+"/"+A,ge.classList.toggle("dn",!!X.down),s(".dot").classList.toggle("on",C()+y()>0||!t.cls&&t.lv>1),oe.querySelectorAll(".sb").forEach(j=>{let G=+j.dataset.k,vt=yt(G);if(!vt)return;let Ct=Math.max(0,K[G]-H),_=vt[3]*rt();j.style.setProperty("--p",Ct?Mi(Ct/_,0,1):0),j.querySelector("b").textContent=Ct>0?Ct<1?Ct.toFixed(1):Math.ceil(Ct):"",j.classList.toggle("cdn",Ct>0),j.classList.toggle("lo",G<3&&r.mp<vt[4])})}function Zt(A){if(X.down)return;let j=X.info();A=Math.max(1,Math.round(A*(1-Math.min(.5,j.def*.004)))),X.hp-=A,b("-"+A,a.x,a.y+1.3,a.z,"bad"),X.hp<=0&&(X.hp=0,X.down=15,f(e.pet.name+"เหนื่อยแล้ว ขอพัก 15 วินาที")),Bt()}let de=[],Oe=new us(.17,0);function qe(A,j,G){G.slice(0,10).forEach((vt,Ct)=>{let _=new Je(Oe,new Dn({color:vt})),F=Xt(A,j)+.8;_.position.set(A,F,j),c.add(_);let Y=Ct/G.length*6.28+Math.random();de.push({m:_,t:-Ct*.05,vx:Math.cos(Y)*2.6,vz:Math.sin(Y)*2.6,vy:5})})}let ye=s(".lot");function an(A,j,G){let vt=document.createElement("div");for(vt.innerHTML='<i style="color:'+j+'">'+E(A)+"</i><span></span>",vt.lastChild.textContent=G,ye.appendChild(vt);ye.children.length>5;)ye.firstChild.remove();setTimeout(()=>vt.classList.add("bye"),3400),setTimeout(()=>vt.remove(),3800)}function _n(A,j,G,vt){let Ct=Math.max(.05,G*vt),_=.35*A.sc,F=[0,.5,-.5,1,-1,1.6,-1.6,2.2,-2.2];A.side&&A.sideT>H&&F.sort((q,Mt)=>(Math.sign(Mt)===A.side)-(Math.sign(q)===A.side)||Math.abs(q)-Math.abs(Mt));let Y=j,et=-9;for(let q of F){let Mt=j+q,Ot=Math.max(.6,Ct*3),qt=A.x+Math.sin(Mt)*Ot,Ht=A.z+Math.cos(Mt)*Ot;if(o.near(qt,Ht).some(ee=>ee[3]>.5&&Math.hypot(ee[0]-qt,ee[1]-Ht)<ee[2]+_))continue;let Gt=Math.cos(q);if(Gt>et&&(et=Gt,Y=Mt,!q))break}return Y!==j&&(A.side=Math.sign(Math.sin(Y-j))||1,A.sideT=H+1.4),Y}function B(A,j,G,vt){if(A.stun>H)return A.g.rotation.z=Math.sin(H*22)*.12,!0;if(A.g.rotation.z=0,A.burn&&A.burn.t>H&&H>A.burn.at){A.burn.at=H+.6;let F=A.burn.n;if(x(A.x,Xt(A.x,A.z)+.8*A.sc,A.z,"#ff7a3d",4,1.6),i.hurt(A,F,1,0,"fire",1),A.dead)return!0}if(A.leap){let F=A.leap;F.t+=j;let Y=Math.min(1,F.t/.85);return A.x=F.x0+(F.x1-F.x0)*Y,A.z=F.z0+(F.z1-F.z0)*Y,A.g.position.set(A.x,Xt(A.x,A.z)+Math.sin(Y*3.14)*4.2,A.z),F.r.position.set(F.x1,Xt(F.x1,F.z1)+.1,F.z1),F.r.scale.setScalar(F.rad*1.35*Y),Y>=1&&(A.leap=0,c.remove(F.r),F.r.geometry.dispose(),F.r.material.dispose(),A.st="rest",A.t=0,i.shake(.3),it("earth",A.x,A.z,F.rad),h("boom"),G<F.rad+.3&&r.y-Xt(r.x,r.z)<1.3&&i.ouch(Math.round(A.d.dmg*1.25),A),A.pD=99,A.pT=H),!0}if(A.st!=="chase")return A.pD=99,A.pT=H,!1;G<A.pD-.25&&(A.pD=G,A.pT=H);let Ct=H-A.pT,_=A.d.boss;if(_&&(A.nx=A.nx||H+3,H>A.nx&&G>vt+1&&G<22)){if(A.nx=H+3.4+Math.random()*2-(A.hp<A.d.hp*.4?1.6:0),A.k==="warden"?Math.random()<.7:Math.random()<.35){let F=Math.atan2(r.x-A.x,r.z-A.z);for(let Y of A.hp<A.d.hp*.4?[-.25,0,.25]:[0])It(A.k==="warden"?"earth":"wind",A.x+Math.sin(F)*A.sc*.6,A.z+Math.cos(F)*A.sc*.6,F+Y,20,1,A.d.dmg,{foe:A,v:11,s:1.5,y:Xt(A.x,A.z)+.4});return A.st="rest",A.t=.2,!1}return pt(A),!0}return Ct>(_?1.6:3.2)&&G>vt&&G<24&&!r.swim?(pt(A),!0):!1}function pt(A){let j=Math.atan2(r.x-A.x,r.z-A.z),G=Math.hypot(r.x-A.x,r.z-A.z),vt=Math.max(0,G-.8),[Ct,_]=i.push(A.x+Math.sin(j)*vt,A.z+Math.cos(j)*vt,.35*A.sc,0),F=Xi("#ff5f7f");c.add(F),A.ry=j,A.leap={t:0,x0:A.x,z0:A.z,x1:Ct,z1:_,r:F,rad:A.d.boss?2.6:1.2}}let nt=s(".lvc"),tt=0;function _t(){h("lvl"),i.shake(.2);for(let j of["#ffd166","#8be9ff","#c4a1ff"])x(r.x,r.y+1,r.z,j,30,6);for(let j=0;j<4;j++)Tt(gt("ring",r.x,r.y+.1,r.z,j%2?"#ffd166":"#c4a1ff",.9+j*.15,(G,vt)=>{G.scale.setScalar(.5+vt*2.4),G.position.set(r.x,r.y+.1+vt*(1+j*.5),r.z),G.material.opacity=.9*(1-vt)}));let A=D().sk.filter(j=>j[8]===t.lv).map(j=>"ปลดล็อกสกิล "+j[0])[0];nt.innerHTML='<i class="ry"></i><div><small>เลเวลอัป</small><b>'+t.lv+"</b><p>"+Wc(A||"ได้แต้มสเตตัส 3 แต้ม"+(t.lv%2?"":" และแต้มสกิล 1 แต้ม"))+'</p><button type="button" data-a="stat">'+(t.cls?"อัปสเตตัส":"เลือกสายอาชีพ")+"</button></div>",nt.classList.remove("on"),nt.offsetWidth,nt.classList.add("on"),clearTimeout(tt),tt=setTimeout(()=>nt.classList.remove("on"),6500),jt(),Bt()}let mt="st";function Rt(A){mt=A||mt;let j=D(),G=X.info();nt.classList.remove("on");let vt='<div class="tb"><button type="button" data-c="t:st" aria-selected="'+(mt==="st")+'">สเตตัส</button><button type="button" data-c="t:sk" aria-selected="'+(mt==="sk")+'">สกิล</button><button type="button" data-c="t:cl" aria-selected="'+(mt==="cl")+'">สาย</button><button type="button" data-c="t:pt" aria-selected="'+(mt==="pt")+'">น้อง</button></div>';mt==="st"&&(vt+='<div class="hrc" style="--c:'+j.c+'"><i class="ii" style="--c:'+j.c+";--r:"+j.c+'">'+E(j.i)+"</i><div><b>"+j.n+" เลเวล "+t.lv+"</b><small>"+t.xp+" / "+i.need(t.lv)+' EXP</small><div class="br"><i style="width:'+Mi(t.xp/i.need(t.lv)*100,0,100)+'%"></i></div></div></div><p class="ht">แต้มสเตตัสเหลือ <b>'+C()+'</b></p><div class="ls">'+Object.keys(Hd).map(Ct=>{let _=Hd[Ct];return'<div class="it"><i class="ii" style="--c:'+_[2]+";--r:"+_[2]+'">'+E(_[1])+"</i><div><b>"+_[0]+" "+t.st[Ct]+"</b><small>"+_[3]+'</small></div><button type="button" data-c="u:'+Ct+'" aria-label="เพิ่ม'+_[0]+'"'+(C()?"":" disabled")+">"+E("plus")+"</button>"+(C()>=5?'<button type="button" class="q" data-c="5:'+Ct+'">+5</button>':"")+"</div>"}).join("")+'</div><div class="sts"><span>พลังชีวิต<b>'+i.mhp()+"</b></span><span>โจมตี<b>"+Math.round(i.dmg())+"</b></span><span>คริติคอล<b>"+Math.round(ct()*100)+"%</b></span></div>"+(W()?'<button type="button" class="big gh" data-c="r:"'+(t.gl<100?" disabled":"")+">คืนแต้มทั้งหมด "+E("gem")+"100</button>":"")),mt==="sk"&&(vt+='<p class="ht">แต้มสกิลเหลือ <b>'+y()+'</b> แตะปุ่มสกิลค้างแล้วลากเพื่อเล็ง ปล่อยเพื่อใช้</p><div class="ls">'+j.sk.map((Ct,_)=>{let F=N(_),Y=t.lv<Ct[8];return'<div class="it"><i class="ii" style="--c:'+mn[Ct[1]][1]+";--r:"+mn[Ct[1]][1]+'">'+E(Y?"lock":mn[Ct[1]][3])+"</i><div><b>"+Ct[0]+(F?" +"+F:"")+"</b><small>"+(Y?"ปลดล็อกเลเวล "+Ct[8]+" • ":"ธาตุ"+mn[Ct[1]][0]+" • ")+Ct[9]+" • คูลดาวน์ "+Ct[3]+' วิ</small></div><button type="button" data-c="s:'+_+'"'+(Y||!y()||F>=5?" disabled":"")+' aria-label="อัปสกิล">'+(F>=5?"เต็ม":E("plus"))+"</button></div>"}).join("")+"</div>"),mt==="cl"&&(vt+='<p class="ht">'+(t.cls?"เปลี่ยนสายได้เสมอ ใช้ 200 ลูมิ แต้มสกิลจะคืนให้":"เลือกสายแรกฟรี เปลี่ยนทีหลังได้")+'</p><div class="ls">'+Object.keys(qi).filter(Boolean).map(Ct=>{let _=qi[Ct],F=t.cls===Ct;return'<div class="it cl2'+(F?" me2":"")+'"><i class="ii" style="--c:'+_.c+";--r:"+_.c+'">'+E(_.i)+"</i><div><b>"+_.n+"</b><small>"+_.d+"</small><small>"+_.sk.map(Y=>Y[0]).join(" • ")+'</small></div><button type="button" data-c="c:'+Ct+'"'+(F||t.cls&&t.gl<200?" disabled":"")+">"+(F?"ใช้อยู่":"เลือก")+"</button></div>"}).join("")+"</div>"),mt==="pt"&&(vt+='<div class="hrc" style="--c:'+(e.pet.col||"#cdbcff")+'"><i class="ii" style="--c:'+(e.pet.col||"#cdbcff")+";--r:"+(e.pet.col||"#cdbcff")+'">'+E("paw-print")+"</i><div><b>"+Wc(e.pet.name)+" เลเวล "+G.lv+"</b><small>ท่าประจำตัว ธาตุ"+mn[ft()[1]][0]+'</small></div></div><div class="sts"><span>พลังชีวิต<b>'+Q()+"</b></span><span>โจมตี<b>"+Math.round(v())+"</b></span><span>ป้องกัน<b>"+G.def+'</b></span></div><p class="ht">ใช้เลเวล ชุด การ์ด และการตีบวกของน้องจากหน้าหลักโดยตรง แต่งน้องให้เก่งขึ้นข้างนอก ในโลกนี้ก็เก่งขึ้นด้วย และเลเวลที่ได้ในโลกนี้ก็ส่งกลับไปให้น้อง</p>'),$().show({t:"set",n:"ตัวละคร",html:vt})}s(".pan").addEventListener("click",A=>{let j=A.target.closest("[data-c]");if(!j)return;let[G,vt]=j.dataset.c.split(":");if(h("tap"),G==="t")return Rt(vt);if(G==="u"||G==="5"){let Ct=Math.min(C(),G==="5"?5:1);Ct>0&&(t.st[vt]+=Ct,vt==="vit"&&(r.hp=Math.min(i.mhp(),r.hp+12*Ct)),h("pick"))}else if(G==="r"){if(t.gl>=100){$().gold(-100,1);for(let Ct in t.st)t.st[Ct]=0}}else if(G==="s"){let Ct=(t.cls||"x")+vt;y()>0&&(t.sk[Ct]||0)<5&&(t.sk[Ct]=(t.sk[Ct]||0)+1,h("pick"))}else if(G==="c"&&qi[vt]&&vt!==t.cls){if(t.cls){if(t.gl<200)return;$().gold(-200,1)}t.cls=vt,t.sk={},i.dress(),h("lvl"),u(qi[vt].n,qi[vt].d),x(r.x,r.y+1,r.z,qi[vt].c,50,6)}r.hp=Math.min(r.hp,i.mhp()),p(),jt(),Bt(),m(1),Rt()});function Nt(A,j){if(!A||!t.cls||t.cls==="mage"||t.cls==="priest")return;let G=A.userData.wand;if(!G)return;let vt=t.cls==="blade"?[R(Se(.09,.85,.03),"#e9f0ff",0,.55),R(Se(.03,.8,.045),j,0,.53),R(Se(.3,.06,.08),"#ffd166",0,.13),R(_e(.03,.03,.22,6),"#7c5340",0,0)]:t.cls==="archer"?[R(sn(.46,.028,3.1),"#a8734e",.1,.15,0,0,0,-1.55),R(_e(.006,.006,.92,4),"#ffffff",.1,.15),R(Pe(.06,0),j,.56,.15)]:[R(_e(.03,.035,.8,6),"#8a5a3c",0,.25),R(Se(.42,.26,.26),"#b9b2c8",0,.68),R(Se(.44,.07,.28),j,0,.68)],Ct=Ve(vt);Ct.position.copy(G.position),Ct.rotation.copy(G.rotation),G.parent.add(Ct),G.parent.remove(G),G.geometry&&G.geometry.dispose(),A.userData.wand=Ct}function Te(A){H+=A,r.mp=Math.min(100,r.mp+A*(5+t.st.spi*.12)),X.down?(X.down-=A,X.down<=0&&(X.down=0,X.hp=Q()*.6,f(e.pet.name+"กลับมาแล้ว"))):i.tg()||(X.hp=Math.min(Q(),X.hp+A*4));for(let j=he.length-1;j>=0;j--){let G=he[j];G.t+=A;let vt=G.t/G.life;vt>=1?(G.m.visible=!1,he.splice(j,1)):G.f(G.m,vt)}k(A);for(let j=de.length-1;j>=0;j--){let G=de[j];if(G.t+=A,G.t<0)continue;let vt=G.m.position;if(G.t<.7)vt.x+=G.vx*A,vt.z+=G.vz*A,G.vy-=14*A,vt.y=Math.max(Xt(vt.x,vt.z)+.25,vt.y+G.vy*A);else{let Ct=Math.min(1,A*(4+G.t*5));vt.x+=(r.x-vt.x)*Ct,vt.y+=(r.y+.9-vt.y)*Ct,vt.z+=(r.z-vt.z)*Ct}(G.t>2||G.t>.8&&Math.hypot(vt.x-r.x,vt.z-r.z)<.5)&&(c.remove(G.m),G.m.material.dispose(),de.splice(j,1))}if(Kt(),bt){let j=Mi((H-bt-.22)/.8,0,1);ot.classList.toggle("on",j>0),ot.firstChild.style.width=j*100+"%",ot.classList.toggle("mx",j>=1),j>0&&Math.random()<A*20&&x(r.x,r.y+1,r.z,D().c,1,1.4)}(at-=A)<0&&(at=.1,Bt())}return jt(),Nt(i.me(),"#8be9ff"),{step:Te,cast:kt,attack:ie,charge(A){if(A)bt=H||.001;else if(bt){let j=Mi((H-bt-.22)/.8,0,1);bt=0,ot.className="pwr",ie(j)}},brain:B,steer:_n,petHurt:Zt,petAtk:v,petMax:Q,pet:X,drop:qe,loot:an,levelUp:_t,panel:Rt,paint:jt,bars:Bt,weapon:Nt,cls:D,crit:ct,free:C,skF:y,ready:P,boom:it,cdU:K,tm:()=>H,aim:()=>V,cancel(){V&&(V.b.classList.remove("aim"),V=null,ut()),bt=0,ot.className="pwr"},hpM:()=>D().hp,atkM:()=>D().atk,wp:()=>D().wp,df:()=>(D().df||0)+(r.guard>H?.5:0)}}var Xd={town:["เมืองลูมินาร์",9.2,9.6],meadow:["ทุ่งลมพลิ้ว",-7,38],camp:["ค่ายนักผจญภัย",-46,60],lake:["ทะเลสาบคราม",-33,24],forest:["ป่าเรืองแสง",-6,-42],peak:["ยอดเขาเมฆ",50,-40],ruin:["วิหารดาวเก่า",66,12]};function qd(i){let{S:t,el:e,p:n,W:s,scene:r,sfx:a,tip:o,big:l,burst:c,save:d,ic:h,npc:f,mon:u}=i;t.pil=Array.isArray(t.pil)?t.pil:["town"],t.pil.includes("town")||t.pil.push("town");let x={},b=[];for(let C in Xd){let[w,y,N]=Xd[C];for(let K=0;K<40&&(s.near(y,N).some(H=>Math.hypot(H[0]-y,H[1]-N)<H[2]+1.2)||Xt(y,N)<-.4);K++)y+=Math.cos(K*2.4)*(1+K*.25),N+=Math.sin(K*2.4)*(1+K*.25);let X=Xt(y,N);b.push(R(_e(1.15,1.35,.3,10),"#d9d0ea",y,X+.12,N),R(_e(.34,.5,2.7,6),"#cfc4dd",y,X+1.6,N),R(_e(.6,.34,.3,6),"#bdb3cc",y,X+3,N),R(Se(.12,1.7,.12),"#ffd166",y,X+1.6,N+.4)),s.add(y,N,.62,3);let Q=Ve([R(Pe(.36,0),"#ffffff",0,0),R(sn(.62,.045),"#ffffff",0,0,0,1.57)],De.glow,!1);Q.material=new Dn({color:"#6b6f80"}),Q.position.set(y,X+3.75,N),r.add(Q);let v=En(w,{s:.0085});v.position.set(y,X+4.5,N),r.add(v),s.up.push(K=>{Q.rotation.y=K,Q.position.y=X+3.75+Math.sin(K*1.7+y)*.1}),x[C]={k:C,n:w,x:y,z:N,g:Q,s:v},t.pil.includes(C)&&Q.material.color.set("#8be9ff")}let m=Ve(b,De.v);r.add(m);let p=()=>{for(let C in x)if(Math.hypot(x[C].x-n.x,x[C].z-n.z)<2.6)return x[C];return null};function E(C){if(!t.pil.includes(C.k)){t.pil.push(C.k),C.g.material.color.set("#8be9ff"),c(C.x,Xt(C.x,C.z)+3,C.z,"#8be9ff",46,5),l("เปิดเสาวาร์ปแล้ว",C.n),a("up"),d(1),i.xp(25);return}D()}let T=null;function S(){if(T)return T;T=document.createElement("canvas"),T.width=T.height=520;let C=T.getContext("2d"),w=260,y=C.createImageData(w,w);for(let X=0;X<w*w;X++){let Q=X%w-130,v=(X/w|0)-130,K=Xt(Q,v),H=Xt(Q-1.5,v-1.5),ct=Math.hypot(Q,v),rt=Math.max(.7,Math.min(1.25,1+(K-H)*.16)),Ut=ct<21?[222,212,234]:K<-.9?[86,178,226]:K<-.3?[236,217,164]:K>12?[240,243,255]:K>6.5?[160,156,176]:Math.hypot(Q+22,v+66)<34?[66,142,102]:[122,194,96];y.data.set([Ut[0]*rt,Ut[1]*rt,Ut[2]*rt,ct>Yn?0:255],X*4)}let N=document.createElement("canvas");return N.width=N.height=w,N.getContext("2d").putImageData(y,0,0),C.imageSmoothingQuality="high",C.drawImage(N,0,0,520,520),T}let $=C=>((C+130)/260*100).toFixed(2)+"%";function D(){let C=S().toDataURL("image/webp",.8),w=(N,X,Q,v)=>'<i class="'+Q+'" style="left:'+$(N)+";top:"+$(X)+'">'+(v||"")+"</i>",y=t.pil.length;i.L().show({t:"set",n:"แผนที่",html:'<div class="mpz"><img src="'+C+'" alt="แผนที่โลก">'+f.map(N=>w(N.x,N.z,"np")).join("")+u.filter(N=>N.d.boss&&!N.dead).map(N=>w(N.x,N.z,"bs3",h("swords"))).join("")+w(i.gate().x,i.gate().z,"gt3")+Object.values(x).map(N=>'<button type="button" class="pl3'+(t.pil.includes(N.k)?" on":"")+'" data-w="'+N.k+'" style="left:'+$(N.x)+";top:"+$(N.z)+'" aria-label="'+N.n+'">'+h(t.pil.includes(N.k)?"map-pin":"lock")+"<span>"+N.n+"</span></button>").join("")+'<i class="me3" style="left:'+$(n.x)+";top:"+$(n.z)+";rotate:"+(Math.PI-n.ry)+'rad">'+h("navigation")+'</i></div><p class="ht">เปิดเสาแล้ว '+y+"/"+Object.keys(x).length+" จุด แตะหมุดที่เปิดแล้วเพื่อวาร์ป</p>"})}e.querySelector(".pan").addEventListener("click",C=>{let w=C.target.closest("[data-w]");if(!w)return;let y=x[w.dataset.w];if(!t.pil.includes(w.dataset.w))return o("เดินไปแตะเสาที่"+y.n+"ก่อน แล้วจะวาร์ปมาได้");if(i.tg())return o("กำลังต่อสู้อยู่ วาร์ปไม่ได้");i.L().shut(),W(y)});function W(C){let w=e.querySelector(".fade");e.querySelector(".ld").innerHTML="",w.classList.add("on"),a("up"),setTimeout(()=>{if(!i.on())return;let y=Math.atan2(-C.x,-C.z);i.warp(C.x+Math.sin(y)*2,C.z+Math.cos(y)*2),w.classList.remove("on"),l(C.n,"วาร์ปมาถึงแล้ว")},420)}return{nearP:p,open:E,map:D,L:x,go:W}}function Yd(i){let{A:t,S:e,el:n,$:s,p:r,scene:a,label:o,cam:l,max:c,far:d}=i,h=new Map,f=null,u=0,x=0,b=0,m=0,p=!1,E=0,T="",S=0,$=1,D=t.net!==void 0&&t.netOn!==!1,W=s(".jn"),C=s(".ol"),w=it=>String(it||"").slice(0,24),y=[],N=0;function X(it,dt,It){t.netTell&&!t.netTell()||(y.push([it,dt,It]),Q())}function Q(){if(N||!y.length||p)return;let it=y[0][1],dt=y.filter(z=>z[1]===it),It=dt[0];y=dt.length>2?y.filter(z=>z[1]!==it):(y.shift(),y);let k=document.createElement("div");k.className=it?"in":"out",k.innerHTML="<i></i><b></b><span></span>",k.children[1].textContent=It[2]||w(It[0]),k.children[2].textContent=It[2]?"":(dt.length>2?"กับอีก "+(dt.length-1)+" คน ":"")+(it?"เข้ามาในโลก":"ออกจากโลกแล้ว"),W.appendChild(k),N=1,it&&t.sfx2&&t.sfx2("join"),setTimeout(()=>k.classList.add("bye"),2900),setTimeout(()=>{k.remove(),N=0,Q()},3250)}let v=()=>{let it=f&&u?h.size+1:0;C.textContent=it?it+" คนออนไลน์":"",C.classList.toggle("on",!!it)};function K(it,dt,It){!it||it.i===u||(ct(it.i,1),h.set(it.i,{f:it,x:dt[0]/10,z:dt[1]/10,y:dt[2]/10,r:dt[3]/100,s:dt[4]|0,sp:0,g:null,t:Math.random()*9,at:0}),It||X(it.n,1),v())}let H=it=>{it&&(a.remove(it),it.traverse(dt=>{dt.geometry&&dt.geometry.dispose(),dt.isSprite&&(dt.material.map&&dt.material.map.dispose(),dt.material.dispose())}))};function ct(it,dt){let It=h.get(it);It&&(H(It.g),H(It.q),h.delete(it),dt||X(It.f.n,0),v())}function rt(it){it.g=ar({hair:it.f.h,cloth:it.f.c,cloth2:"#fff",wand:1});let dt=o(it.f.n+"  "+it.f.l,{s:.0052,c:"#bfe6ff"});dt.position.y=1.82,it.g.add(dt);try{it.q=kr(it.f.p,it.f.pc)}catch{it.q=kr("k_ghost",it.f.pc)}for(let It of[it.g,it.q])It.traverse(k=>{k.isMesh&&(k.castShadow=!1)});a.add(it.g,it.q),it.gx=it.x,it.gy=it.y,it.gz=it.z,it.gr=it.r,it.qx=it.x+1,it.qz=it.z+1}function Ut(it){let dt;try{dt=JSON.parse(it.data)}catch{return}if(!Array.isArray(dt))return;let It=dt[0];if(It===1){let k=h.get(dt[1]);k&&(k.x=dt[2]/10,k.z=dt[3]/10,k.y=dt[4]/10,k.r=dt[5]/100,k.s=dt[6]|0)}else It===2?(u=dt[1],[...h.keys()].forEach(k=>ct(k,1)),(dt[2]||[]).forEach(k=>K(k[0],k[1],1)),v(),$&&($=0,h.size&&X("",1,"มีผู้เล่นอื่นอยู่ในโลก "+h.size+" คน"))):It===3?K(dt[1],dt[2]):It===4&&ct(dt[1])}async function Vt(){if(clearTimeout(b),p||f||!D||document.hidden)return;f=0;let it=null;try{it=await t.net()}catch{}if(!it||p)return f=null,it===!1?0:se();let dt;try{dt=new WebSocket(it[0],it[1])}catch{return f=null,se()}f=dt,dt.onopen=()=>{x=0,T="",dt.send(JSON.stringify([0,{n:t.me.name,l:e.lv,h:t.me.hair,c:t.me.cloth,p:t.pet.id,pc:t.pet.col,pn:t.pet.name,x:Math.round(r.x*10),z:Math.round(r.z*10)}])),clearInterval(m),m=setInterval(()=>{dt.readyState===1&&dt.send("p")},4e4)},dt.onmessage=Ut,dt.onclose=It=>{if(f===dt){if(f=null,u=0,clearInterval(m),[...h.keys()].forEach(k=>ct(k,1)),v(),It.code===4001){D=!1,i.tip("เปิดโลกนี้จากอีกเครื่องแล้ว เครื่องนี้เล่นคนเดียวต่อ");return}se()}}}function se(){p||!D||(b=setTimeout(Vt,[3e3,7e3,15e3,4e4,9e4][Math.min(4,x++)]))}let te=()=>{clearInterval(m),clearTimeout(b);let it=f;if(f=null,u=0,it)try{it.close()}catch{}[...h.keys()].forEach(dt=>ct(dt,1)),v()},he=0,gt=()=>{clearTimeout(he),document.hidden?he=setTimeout(te,25e3):f||(x=0,Vt())};document.addEventListener("visibilitychange",gt);function Tt(it,dt){if(f&&f.readyState===1&&u&&(E-=it)<=0){let z=JSON.stringify([1,Math.round(r.x*10),Math.round(r.z*10),Math.round(r.y*10),Math.round(Math.atan2(Math.sin(r.ry),Math.cos(r.ry))*100),(r.swim?1:0)|(r.air?2:0)|(r.atk>0?8:0)]);(z!==T||(S+=.125)>6)&&(f.send(z),T=z,S=0),E=.125}if(!h.size)return;let It=[...h.values()];for(let z of It)z.d=Math.hypot(z.x-r.x,z.z-r.z);It.length>c()&&It.sort((z,lt)=>z.d-lt.d);let k=1;It.forEach((z,lt)=>{if(!(lt<c()&&z.d<d())){z.g&&(z.g.visible=z.q.visible=!1);return}if(!z.g){if(!k)return;k=0,rt(z)}z.g.visible=!0,z.q.visible=lt<c()/2;let yt=Math.min(1,it*9),P=Math.hypot(z.x-z.gx,z.z-z.gz)>14,kt=z.gx,Et=z.gz;P?(z.gx=z.x,z.gz=z.z,z.gy=z.y,z.qx=z.x+1,z.qz=z.z+1):(z.gx+=(z.x-z.gx)*yt,z.gz+=(z.z-z.gz)*yt,z.gy+=(z.y-z.gy)*yt);let xt=P?0:Math.hypot(z.gx-kt,z.gz-Et)/Math.max(.001,it);if(z.sp+=(xt-z.sp)*Math.min(1,it*8),z.gr+=Math.atan2(Math.sin(z.r-z.gr),Math.cos(z.r-z.gr))*yt,z.at=z.s&8?Math.max(.05,z.at>0?z.at-it*3:1):0,z.g.position.set(z.gx,z.gy,z.gz),z.g.rotation.y=z.gr,z.g.userData.pose(dt+z.t,z.sp,z.s&2,z.at,z.s&1),z.q.visible){let bt=Math.atan2(z.gx-z.qx,z.gz-z.qz),ie=Math.hypot(z.gx-z.qx,z.gz-z.qz),Lt=ie>1.7?Math.min(1,it*3.2)*(ie-1.5):0;z.qx+=Math.sin(bt)*Lt,z.qz+=Math.cos(bt)*Lt,z.q.position.set(z.qx,Math.max(i.H(z.qx,z.qz),-1.9),z.qz),z.q.rotation.y=bt,z.q.userData.pose(dt+z.t,Lt/Math.max(.001,it),0,0)}})}return setTimeout(Vt,900),{step:Tt,P:h,set(it){D=it&&!!t.net,x=0,D?Vt():te()},on:()=>D,live:()=>!!u,stop(){p=!0,document.removeEventListener("visibilitychange",gt),clearTimeout(he),te()}}}function Zd(i,t,e){let n=String(i||""),s=a=>{let o=a.exec(n);return o?+o[1]:0},r=s(/Adreno[^0-9]{0,8}(\d{3})/i);if(r)return r>=800||r>=740&&r<800||r===730||r===660||r===690?[2,0]:r>=640&&r<700||r>=720?[1,0]:r>=616?[1,1]:[0,r<512?3:1];if(/Immortalis|Xclipse/i.test(n))return[2,0];if(r=s(/Mali-G(\d{2,3})/i),r)return r>=710&&r!==715&&r<1e3||r===715?[2,0]:r>=610||r===78||r===77?[1,0]:r===76||r===68||r===72?[1,1]:r===57||r===71?[0,0]:[0,2];if(/Mali-[T4]/i.test(n))return[0,3];if(/PowerVR|IMG/i.test(n))return/(BXM|BXT|CXT|DXT)/i.test(n)?[1,1]:[0,2];if(/Apple/i.test(n)&&e){let a=Math.max(...t);return Math.min(...t)>=744?[a>=1180?2:1,0]:a<=736?[0,0]:[852,932,874,956,912].includes(a)?[2,0]:[1,0]}return/SwiftShader|llvmpipe|Software/i.test(n)?[0,0]:e?[1,0]:/Intel|HD Graphics|UHD/i.test(n)?[1,0]:[2,0]}var Vn=[["kill","puff",5,"ชวนปุกปุยกลับบ้าน"],["kill","sprite",4,"ปลอบเห็ดงอนให้หายงอน"],["kill","thorn",3,"ปราบหนามจ๋าบนเขา"],["get","flower",5,"เก็บดอกลมพลิ้วให้เมือง"],["get","mush",4,"หาเห็ดแดงหวานในป่า"],["get","berry",4,"เก็บเบอร์รี่ริมทะเลสาบ"],["get","ore",3,"ขุดแร่คริสตัลบนเขา"],["go","peak",1,"ปีนขึ้นยอดเขาเมฆ"],["go","lake",1,"ไปสูดอากาศที่ทะเลสาบคราม"],["go","forest",1,"สำรวจป่าเรืองแสง"],["kill","bee",4,"ปลอบผึ้งขนปุยให้ใจเย็น"],["kill","crab",4,"ไล่ปูก้ามโตริมทะเลสาบ"],["kill","golem",3,"ปลุกโกเลมหินที่วิหารเก่า"],["fish","any",2,"ตกปลาที่ทะเลสาบคราม"],["cook","any",1,"ทำอาหารที่กองไฟค่าย"],["go","ruin",1,"สำรวจวิหารดาวเก่า"],["go","camp",1,"แวะค่ายนักผจญภัย"]],Jd={puff:"meadow",sprite:"forest",thorn:"peak",king:"king",flower:"meadow",mush:"forest",berry:"lake",ore:"peak",bee:"meadow",crab:"lake",golem:"ruin",warden:"ruin",shade:"forest"},Hc=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),Gc=i=>40+i*i*14,wi=(i,t,e)=>Math.max(t,Math.min(e,i)),Un=null;function qx(i){if(Un)return Un;let e=Object.assign({lv:1,xp:0,m:{},wp:0,cls:"",q:[],qd:"",seen:{},tut:0,k:0},i.load()||{});for(let g of["lv","xp","wp","k"])Number.isFinite(+e[g])?e[g]=+e[g]:e[g]=g==="lv"?1:0;if(e.lv=Math.max(1,Math.min(60,e.lv|0)),e.m=Object.assign({},e.m),e.seen=Object.assign({},e.seen),e.qd!==Hc()){e.qd=Hc();let g=xs([...e.qd].reduce((Z,st)=>Z*31+st.charCodeAt(0)|0,7)),L=Vn.map((Z,st)=>st).filter(Z=>!(Vn[Z][1]==="thorn"&&e.lv<4)&&!(Vn[Z][1]==="golem"&&e.lv<7));for(e.q=[];e.q.length<3;){let Z=L.splice(g()*L.length|0,1)[0];e.q.some(st=>Vn[st.i][1]===Vn[Z][1]&&Vn[Z][1]!=="any")||e.q.push({i:Z,n:0,d:0})}}let n=matchMedia("(pointer:coarse)").matches,s=i.tier==="low",r=i.gfx||{},a=Zd(i.gpu,[screen.width,screen.height],n),o={lv:r.safe?0:r.lv!=null?r.lv:s?0:Math.min(a[0],n?2:3)},l=r.shadow!=null?r.shadow:o.lv>0,c=document.createElement("div");c.id="rwWld",c.dataset.rwBusy="กำลังเล่นแดนพเนจร",c.innerHTML='<canvas></canvas><div class="fx"></div><div class="top"><button class="ib" data-a="exit" aria-label="ออก">'+rn("x")+'</button><div class="me" data-a="stat"><i class="lv"></i><div><b class="nm"></b><u class="ol"></u><div class="br hp"><i></i><em></em></div><div class="br mp"><i></i></div><div class="br st"><i></i></div></div></div><div class="rt"><canvas class="map" width="200" height="200"></canvas></div></div><div class="qs"></div><div class="arw">'+rn("navigation")+'<span></span></div><div class="boss"><b></b><div class="br"><i></i></div></div><div class="zone"></div><div class="cmb"></div><div class="joy"><i></i></div><div class="btns"><button class="ab dg" data-a="dash" aria-label="หลบ">'+rn("wind")+'<s></s></button><button class="ab jp" data-a="jump" aria-label="กระโดด">'+rn("chevrons-up")+'</button><button class="ab at" data-a="act" aria-label="โจมตี">'+rn("wand-sparkles")+'<span></span></button></div><div class="side"><button class="ib" data-a="stat" aria-label="ตัวละคร">'+rn("user-round")+'<u class="dot"></u></button><button class="ib" data-a="bag" aria-label="กระเป๋า">'+rn("backpack")+'</button><button class="ib" data-a="quest" aria-label="ภารกิจ">'+rn("scroll-text")+'</button><button class="ib" data-a="photo" aria-label="ถ่ายรูป">'+rn("camera")+'</button><button class="ib" data-a="gfx" aria-label="ตั้งค่า">'+rn("settings")+'</button></div><div class="skz"></div><div class="cnc">'+rn("x")+'</div><div class="pwr"><i></i></div><div class="pbr"><b></b><div class="br ph"><i></i></div><em></em></div><div class="lot"></div><div class="lvc" role="status"></div><div class="hb"></div><div class="jn" role="status"></div><div class="dlg"></div><div class="pan"></div><div class="fsh"><button type="button" data-fx aria-label="เลิกตก">'+rn("x")+'</button><p></p><div class="gg"><div class="zn"></div><div class="mk2">'+rn("fish")+'</div><div class="pr"><i></i></div></div></div><div class="tips"></div><div class="fade on"><div class="ld"><u></u><b>แดนพเนจร</b><span>กำลังปลุกเมืองลูมินาร์…</span></div></div>';let d=document.createElement("style");d.textContent=ax,c.prepend(d),document.body.appendChild(c);let h=g=>c.querySelector(g),f=h("canvas");c.classList.toggle("pc",!n);let u;try{u=new ka({canvas:f,antialias:o.lv>0&&devicePixelRatio<3,powerPreference:"high-performance"})}catch(g){throw c.remove(),g}let x=0;u.shadowMap.enabled=l,u.shadowMap.autoUpdate=!1,u.shadowMap.needsUpdate=!0,u.shadowMap.type=n?to:Ac;let b=Math.min(devicePixelRatio||1,[.8,1.5,1.75,2][o.lv]),m=b,p=new Ba,E=new Pn(58,1,.1,420);Nd(),o.sh=l;let T=zd(p,o),S=0,$=0,D=()=>{let g=c.clientWidth||innerWidth,L=c.clientHeight||innerHeight;S=g,$=L,c.classList.toggle("ls",g>L),u.setPixelRatio(b),u.setSize(g,L,!1),E.aspect=g/L,E.fov=g<L?66:55,E.updateProjectionMatrix()};D(),addEventListener("resize",D);let W=()=>{c.clientWidth&&(Math.abs(c.clientWidth-S)>1||Math.abs(c.clientHeight-$)>1)&&D()},C=window.ResizeObserver?new ResizeObserver(W):null;C&&C.observe(c);let w=ar({hair:i.me.hair||"#5b4a8a",cloth:i.me.cloth||"#5f8bff",cloth2:"#fff",wand:1,wc:(ne[(e.eq||{}).w]||ne.w0).c}),y=kr(i.pet.id,i.pet.col);p.add(w,y);let N=(g,L)=>(g.userData.b=[g.scale.x,g.scale.y],g),X=N(En(i.me.name,{s:.0048}));X.position.y=1.82,w.add(X);let Q=N(En(i.pet.name,{s:.0044,c:"#ffe9a8"}));if(Q.position.y=y.userData.h,y.add(Q),i.me.avatar){let g=new Image;g.crossOrigin="anonymous",g.onload=()=>{if(Un)try{let L=N(En(i.me.name,{s:.0048,img:g})),Z=X.parent||w;L.position.y=1.82,Z.remove(X),Z.add(L),X.material.map.dispose(),X.material.dispose(),X=L}catch{}},g.src=i.me.avatar}let v={x:0,z:7,y:0,vy:0,ry:Math.PI,sp:0,hp:1,st:100,atk:0,inv:0,dash:0,dx:0,dz:0,cdS:0,cdD:0,tr:0,air:0,swim:0},K={x:1.4,z:8,y:0,ry:0,sp:0,atk:0,cd:0},H=null,ct=null,rt=null,Ut=()=>Math.round((80+e.lv*20+(e.st?e.st.vit*12:0)+(H?H.hp():0))*(ct?ct.hpM():1)),Vt=()=>(9+e.lv*2+e.wp*3+(e.st?e.st.str*2:0)+(H?H.atk():0))*(H?H.mul("atk"):1)*(ct?ct.atkM():1);v.hp=Ut();let se=i.cast||{},te={guild:["เอลิน","หัวหน้าศูนย์บัญชาการกิลด์",{hair:"#f2c879",cloth:"#4f6bd8",long:1}],smith:["ลุงค้อน","ช่างตีเหล็ก",{hair:"#d9d4d0",cloth:"#a1523f",skin:"#f0bd97",beard:1}],witch:["มินต์","แม่มดน้อยปรุงยา",{hair:"#6fd6bd",cloth:"#6b3fa8",hat:"witch",tie:1}],wear:["ดาว","ช่างเสื้อ",{hair:"#ff9ac8",cloth:"#ffd166",long:1}],pet:["โมโม","พี่เลี้ยงสัตว์",{hair:"#8a5a3c",cloth:"#57b98a",ears:1}],cook:["ป้าแป้ง","ครัวอุ่นใจ",{hair:"#c98b5a",cloth:"#ff9d6b",tie:1}],box:["ลูน่า","ผู้ดูแลคลังเมจิก",{hair:"#b9a6ff",cloth:"#5b4a9e",hat:"witch",long:1}],trade:["รันรัน","พ่อค้าเร่",{hair:"#3d3348",cloth:"#4fc8a4",skin:"#eab58c"}],mart:["โอโซน","ผู้ดูแลตลาดผู้เล่น",{hair:"#4b6fb0",cloth:"#f4bb4e"}],fish:["ตาไม้","นักตกปลาแห่งทะเลสาบ",{hair:"#e9e6e0",cloth:"#4b7fa8",skin:"#e8b48f",beard:1}],camp:["พลอย","หัวหน้าค่ายนักผจญภัย",{hair:"#7a3f2e",cloth:"#57985a",long:1}],sage:["โอ๊ค","นักบันทึกแห่งป่า",{hair:"#5d7a4a",cloth:"#7a5a43",beard:1}],bee:["เมย","คนเลี้ยงผึ้ง",{hair:"#ffd98a",cloth:"#ffcf5e",tie:1}],lost:["ไลลา","นักสำรวจวิหารเก่า",{hair:"#ff8f6b",cloth:"#8a7be0",long:1}]},he=T.npc.map(g=>{let L=te[g.id],Z=ar(L[2]);Z.position.set(g.x,T.gy(g.x,g.z),g.z),Z.rotation.y=g.ry,Z.traverse(wt=>{wt.isMesh&&(wt.castShadow=o.lv>1)}),p.add(Z);let st=En(L[0],{s:.0066,c:"#bff5dd"});return st.position.y=L[2].hat==="witch"?2.2:1.75,Z.add(st),T.add(g.x,g.z,.4,1.6),{id:g.id,g:Z,x:g.x,z:g.z,ry:g.ry,n:L[0],r:L[1],t:Math.random()*9}}),gt=(()=>{let g=En("!",{s:.013,c:"#1c1303",bg:"#ffd166",w:900});return p.add(g),g})(),Tt=[];{let g=xs(Hc().length+Date.now()/6e4|0);for(let L in Or)for(let Z=0;Z<Or[L].c;Z++){let st=Or[L],wt=Od(L),St={k:L,d:st,g:wt,x:0,z:0,hx:0,hz:0,hp:st.hp,t:g()*5,st:"idle",ry:g()*6,w:0,hit:0,dead:0,sc:st.big||.85+g()*.3,vx:0,vz:0,r:g};for(let Pt=0;Pt<40;Pt++){let be=g()*6.283,me=Math.sqrt(g())*st.r;if(St.hx=je[st.pl][0]+Math.cos(be)*me,St.hz=je[st.pl][1]+Math.sin(be)*me,Math.hypot(St.hx,St.hz)>34&&Math.hypot(St.hx,St.hz)<Yn-14&&Xt(St.hx,St.hz)>-.9)break}St.x=St.hx,St.z=St.hz,wt.position.set(St.x,Xt(St.x,St.z),St.z),wt.scale.setScalar(St.sc),wt.castShadow=!0,p.add(wt),Tt.push(St)}}let it=Xi();p.add(it),it.visible=!1;let dt=[0,1,2].map(()=>{let g=Xi("#ff5f7f");return g.visible=!1,p.add(g),g}),It=220,k=new tn,z=new Float32Array(It*3).fill(-99),lt=new Float32Array(It*3),ft=Array.from({length:It},()=>({l:0,x:0,y:0,z:0}));k.setAttribute("position",new Qe(z,3)),k.setAttribute("color",new Qe(lt,3));let yt=(()=>{let g=document.createElement("canvas");g.width=g.height=32;let L=g.getContext("2d"),Z=L.createRadialGradient(16,16,0,16,16,16);return Z.addColorStop(0,"#fff"),Z.addColorStop(.4,"rgba(255,255,255,.8)"),Z.addColorStop(1,"rgba(255,255,255,0)"),L.fillStyle=Z,L.fillRect(0,0,32,32),new er(g)})(),P=new tr(k,new hs({size:.22,map:yt,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ys}));P.frustumCulled=!1,p.add(P);let kt=0,Et=new fe,xt=(g,L,Z,st,wt=12,St=3)=>{Et.set(st);for(let Pt=0;Pt<wt;Pt++){let be=kt++%It,me=Math.random()*6.283,Le=Math.random();z[be*3]=g,z[be*3+1]=L,z[be*3+2]=Z,lt[be*3]=Et.r,lt[be*3+1]=Et.g,lt[be*3+2]=Et.b,ft[be]={l:.5+Math.random()*.5,x:Math.cos(me)*St*Le,y:St*(.4+Math.random()),z:Math.sin(me)*St*Le}}},bt=h(".fx"),ie=new J,Lt=[],I=(g,L,Z,st,wt="")=>{let St=document.createElement("span");St.textContent=g,St.className=wt,bt.appendChild(St),Lt.push({s:St,x:L,y:Z,z:st,t:0}),Lt.length>14&&Lt.shift().s.remove()},M=0,V=(g,L=2600)=>{let Z=h(".tips");Z.textContent=g,Z.classList.add("on"),clearTimeout(M),M=setTimeout(()=>Z.classList.remove("on"),L)},ht=rx(),At=e.mus!==!1&&i.music!==!1,ut=g=>{let L=0;try{L=i.sfx(g)}catch{}L||ht.fx(g)},re=0,zt=g=>{clearTimeout(re),g?i.save(JSON.parse(JSON.stringify(e))):re=setTimeout(()=>zt(1),1500)},Yt=g=>{e.xp+=g,I("+"+g+" EXP",v.x,v.y+2,v.z,"xp");let L=0;for(;e.xp>=Gc(e.lv)&&e.lv<60;)e.xp-=Gc(e.lv),e.lv++,L=1;L&&(v.hp=Ut(),xt(v.x,v.y+1,v.z,"#ffd166",40,6),ct&&ct.levelUp()),ve(),zt()},Ae=(g,L,Z,st,wt)=>{e.m[g]=Math.min(999,(e.m[g]||0)+L),I("+"+L+" "+ei[g][0],Z,st,wt,"it"),ut("pick"),Dt("get",g);try{i.quest("wd")}catch{}zt()},Dt=(g,L)=>{H&&H.sev(g,L);let Z=0;e.q.forEach(st=>{let wt=Vn[st.i];st.d||wt[0]!==g||wt[1]!==L&&wt[1]!=="any"||st.n>=wt[2]||(st.n++,Z=1,st.n>=wt[2]&&(V("ทำครบแล้ว กลับไปหาเอลินที่ศูนย์บัญชาการกิลด์",3600),ut("ok")))}),Z&&(le(),zt())},Kt=(g,L)=>{let Z=h(".zone");Z.innerHTML="";let st=document.createElement("b"),wt=document.createElement("span");st.textContent=g,wt.textContent=L||"",Z.append(st,wt),Z.classList.remove("on"),Z.offsetWidth,Z.classList.add("on")},oe=g=>{let L=i.rw(g)||0;return I(L?"+"+L+" RW":"วันนี้รับ RW ครบแล้ว",v.x,v.y+2.3,v.z,"rw"),ut("coin"),L};function le(){let g=h(".qs");g.innerHTML="",H&&H.active().slice(0,2).forEach(({id:L,c:Z})=>{let st=document.createElement("div"),wt=Z.q.n>=Z.d[2];st.className=wt?"ok":"st2",st.innerHTML=rn(wt?"circle-check":"star");let St=document.createElement("span");St.textContent=te[L][0]+(wt?": กลับไปรับรางวัล":": "+jt(Z.d)+"  "+Z.q.n+"/"+Z.d[2]),st.appendChild(St),g.appendChild(st)}),e.q.forEach(L=>{if(L.d)return;let Z=Vn[L.i],st=document.createElement("div");st.className=L.n>=Z[2]?"ok":"",st.innerHTML=rn(L.n>=Z[2]?"circle-check":Z[0]==="kill"?"swords":Z[0]==="go"?"map-pin":Z[0]==="fish"?"fish":Z[0]==="cook"?"cooking-pot":"flower-2");let wt=document.createElement("span");wt.textContent=Z[3]+(Z[2]>1?"  "+L.n+"/"+Z[2]:""),st.appendChild(wt),g.appendChild(st)})}let jt=g=>g[0]==="kill"?"ปราบ"+Or[g[1]].n:g[0]==="get"?"เก็บ"+ei[g[1]][0]:g[0]==="fish"?g[1]==="r2"?"ตกปลาหายาก":"ตกปลา":"ทำอาหาร";function ve(){h(".lv").textContent=e.lv,h(".nm").textContent=i.me.name,h(".hp i").style.width=wi(v.hp/Ut()*100,0,100)+"%",h(".hp em").textContent=Math.max(0,Math.ceil(v.hp))+"/"+Ut()}let ge={fish:()=>[T.deck.x0+3,14,"ท่าตกปลา"],cook:()=>[T.fire.x,T.fire.z,"ค่ายนักผจญภัย"]},we=()=>{if(H)for(let{id:g,c:L}of H.active()){if(L.q.n>=L.d[2]){let Pt=he.find(be=>be.id===g);return[Pt.x,Pt.z,Pt.n]}if(ge[L.d[0]])return ge[L.d[0]]();let Z=L.d[0]==="kill"?Tt.filter(Pt=>Pt.k===L.d[1]&&!Pt.dead&&(!Pt.d.night||T.night)):T.nodes.filter(Pt=>Pt.k===L.d[1]&&!Pt.at),st=null,wt=1e9;Z.forEach(Pt=>{let be=Math.hypot(Pt.x-v.x,Pt.z-v.z);be<wt&&(wt=be,st=Pt)});let St=Jd[L.d[1]];return st?[st.x,st.z,je[St][2]]:[je[St][0],je[St][1],je[St][2]]}for(let g of e.q){if(g.d)continue;let L=Vn[g.i];if(g.n>=L[2]){let Z=he[0];return[Z.x,Z.z,"เอลิน"]}}for(let g of e.q){if(g.d)continue;let L=Vn[g.i];if(ge[L[0]])return ge[L[0]]();let Z=L[0]==="go"?L[1]:Jd[L[1]],st=null,wt=1e9;return L[0]==="kill"&&Tt.forEach(St=>{if(St.k===L[1]&&!St.dead){let Pt=Math.hypot(St.x-v.x,St.z-v.z);Pt<wt&&(wt=Pt,st=St)}}),L[0]==="get"&&T.nodes.forEach(St=>{if(St.k===L[1]&&!St.at){let Pt=Math.hypot(St.x-v.x,St.z-v.z);Pt<wt&&(wt=Pt,st=St)}}),st?[st.x,st.z,je[Z][2]]:[je[Z][0],je[Z][1],je[Z][2]]}return null},U=null,Wt=h(".dlg");function ot(g,L,Z){U=g,g.hi&&(L=g.hi+`
`+L,g.hi=""),g.g&&i.actor&&i.actor()&&(Z=Z.filter(Boolean),Z.splice(Math.max(0,Z.length-1),0,["พากย์เสียงตัวนี้",()=>{at(),Ei(Ai=>i.studio("npc_"+g.id,Ai))}])),Wt.innerHTML="";let st=document.createElement("div");st.className="bx";let wt=document.createElement("div");wt.className="wh";let St=document.createElement("b"),Pt=document.createElement("small"),be=document.createElement("p"),me=document.createElement("div");me.className="op",St.textContent=g.n,Pt.textContent=g.r,wt.append(St,Pt),st.append(wt,be,me),Wt.appendChild(st),Wt.classList.add("on"),c.classList.add("tk");let Le=0,Ge=()=>{be.isConnected&&(Le+=2,be.textContent=L.slice(0,Le),Le<L.length&&setTimeout(Ge,18))};Ge(),st.addEventListener("click",Ai=>{Ai.target.closest("button")||(Le=L.length,be.textContent=L)}),Z.forEach(([Ai,cr,hr])=>{let Ji=document.createElement("button");Ji.type="button",Ji.textContent=Ai,hr&&(Ji.className=hr),Ji.addEventListener("click",()=>{ut("tap"),cr()}),me.appendChild(Ji)}),ut("talk")}let at=()=>{if(U=null,H&&H.isPan()){H.shut();return}Wt.classList.remove("on"),c.classList.remove("tk")},Bt=g=>g[Math.random()*g.length|0],Zt={guild(g){let L=e.q.filter(st=>!st.d&&st.n>=Vn[st.i][2]),Z=e.q.filter(st=>!st.d&&st.n<Vn[st.i][2]);if(L.length)return ot(g,"เก่งมากเลย! นี่ค่าตอบแทนของคุณ พักดื่มน้ำก่อนไหม",[["รับรางวัล "+L.length+" ภารกิจ",()=>{L.forEach(st=>{st.d=1}),le(),at(),oe(L.length*6),H.gold(L.length*40),Yt(L.length*30),xt(v.x,v.y+1.5,v.z,"#ffd166",30,5),zt(1)},"p"],["เดี๋ยวมา",at]]);if(Z.length)return ot(g,Bt(["วันนี้มีงานให้ช่วย ","เมืองกำลังต้องการคุณ "])+Z.length+" อย่าง: "+Z.map(st=>Vn[st.i][3]).join(" • "),[["นำทางให้หน่อย",()=>{at(),V("ตามลูกศรไปได้เลย")},"p"],["สายอาชีพ",()=>{at(),ct.panel("cl")}],["รวมปาร์ตี้",Oe],["ไปละ",at]]);ot(g,"วันนี้ครบทุกงานแล้ว พรุ่งนี้มีงานใหม่นะ ถ้ายังมีแรง ลองไปทักราชาปุกปุย หรือผู้พิทักษ์วิหารดูสิ",[["รวมปาร์ตี้",Oe,"p"],["สายอาชีพ",()=>{at(),ct.panel("cl")}],["รับทราบ",at]])},witch(g){let L=Object.keys(e.m).some(Z=>e.m[Z]>0&&ei[Z]);ot(g,L?"เลือกวัตถุดิบที่อยากขายได้เลย ฉันจ่ายเป็นเหรียญ RW วันนี้ยังรับได้อีก "+i.room()+" RW":"ยังไม่มีของมาขายเหรอ ลองเก็บดอกไม้ในทุ่งหรือเห็ดในป่ามาสิ",[L?["เลือกของขาย",()=>{at(),H.shop("witch","ร้านยามินต์",{b:"sell",rw:1})},"p"]:0,["ร้านยา",()=>{at(),H.shop("trade","ร้านยามินต์")}],["ไว้คราวหน้า",at]].filter(Boolean))},smith(g){let L=e.wp+1,Z={ore:2+e.wp*2,fluff:e.wp>1?e.wp*2:0,glass:e.wp>3?e.wp-2:0},st=Object.keys(Z).filter(Pt=>Z[Pt]),wt=st.every(Pt=>(e.m[Pt]||0)>=Z[Pt]),St=["ร้านอาวุธและเกราะ",()=>{at(),H.shop("smith","ร้านลุงค้อน")},"p"];if(e.wp>=10)return ot(g,"คทาเล่มนี้ตีบวกสุดฝีมือลุงแล้ว ภูมิใจกับมันเถอะ",[St,["ขอบคุณครับลุง",at]]);ot(g,"ตีบวกคทาเป็น +"+L+" ไหม สำเร็จแน่นอน ไม่มีของแตก ใช้ "+st.map(Pt=>ei[Pt][0]+" "+(e.m[Pt]||0)+"/"+Z[Pt]).join(" • "),[wt?["ตีบวก +"+L,()=>{at(),st.forEach(Pt=>{e.m[Pt]-=Z[Pt]}),e.wp=L,xt(v.x,v.y+1.2,v.z,"#8be9ff",36,5),Kt("คทา +"+L,"พลังโจมตี +"+e.wp*3),ut("up"),zt(1)},"p"]:0,St,["ไว้ก่อน",at]].filter(Boolean))},wear(g){ot(g,"อยากแต่งตัวน้องใหม่ไหม ชุดในกระเป๋าหยิบมาใส่ได้เลยนะ",[["เปิดกระเป๋าน้อง",()=>{at(),Ei(i.bag)},"p"],["เปลี่ยนสีชุดของฉัน",()=>{at(),e.cl=((e.cl||0)+1)%qe.length,an(),zt()}],["แค่แวะมาดู",at]])},pet(g){ot(g,"น้อง"+i.pet.name+"น่ารักจัง! มีของกินของเล่นเพียบเลย ไปดูไหม",[["ไปตลาดสัตว์เลี้ยง",()=>{at(),Ei(i.market)},"p"],["ลูบหัวน้อง",()=>{at(),K.love=2,xt(K.x,K.y+1,K.z,"#ff8fb8",18,2.5),ut("ok");try{i.pat()}catch{}}],["ไว้คราวหน้า",at]])},cook(g){ot(g,"ของกินพกไปเยอะๆ นะลูก กดที่แถบด้านล่างก็กินได้เลย",[["ดูเมนู",()=>{at(),H.shop("cook","ครัวอุ่นใจ")},"p"],["ไว้คราวหน้า",at]])},box(g){ot(g,"ฝากของกับกล่องเมจิก หรือเพิ่มช่องเก็บของได้ถึง 5 หน้าเลยนะ",[["เปิดคลังเมจิก",()=>{at(),H.box()},"p"],["ไว้คราวหน้า",at]])},trade(g){ot(g,"วันนี้มีของแลกสี่อย่าง พรุ่งนี้เปลี่ยนใหม่หมดนะ",[["แลกของ",()=>{at(),H.trade()},"p"],["ซื้อขาย",()=>{at(),H.shop("trade","ร้านรันรัน")}],["ไว้คราวหน้า",at]])},mart(g){ot(g,"ตั้งแผงขายของหรือการ์ดน้องของคุณเองได้ ขายเป็นเหรียญ RW ให้ผู้เล่นคนอื่นซื้อได้จริง",[["ตั้งแผงขาย",()=>{at(),Ei(L=>i.mart("sell",L))},"p"],["เดินดูแผง",()=>{at(),Ei(L=>i.mart("buy",L))}],["ไว้คราวหน้า",at]])},fish(g){de(g,"อากาศดีแบบนี้ต้องตกปลา คันเบ็ดดีขึ้น ปลาหายากก็มาบ่อยขึ้น",[["ร้านคันเบ็ด",()=>{at(),H.shop("fish","ร้านตาไม้")}],["สมุดปลา",()=>{at(),H.bag("log")}]])},camp(g){de(g,"กองไฟว่างอยู่ เอาวัตถุดิบมาทำอาหารได้เลย",[["ทำอาหาร",()=>{at(),H.cook()}]])},sage(g){de(g,"ทุกอย่างในป่ามีเรื่องเล่า ค่อยๆ เดิน ค่อยๆ ฟังนะ",[])},bee(g){de(g,"แวะมาดมดอกไม้ได้ทุกวันเลยนะ",[])},lost(g){de(g,"วิหารนี้ยังมีอะไรให้ค้นหาอีกเยอะ ระวังผู้พิทักษ์ตัวใหญ่ด้วย",[])}};function de(g,L,Z){let st=H.story(g,"");ot(g,st?st[0]:L,[].concat(st?[st[1]]:[],Z,[["ไว้คราวหน้า",at,st||Z.length?"":"p"]]))}function Oe(){at(),i.party&&Ei(i.party)}let qe=["#5f8bff","#ff7fae","#4fc79a","#f2a94a","#9b7bff","#3a3f55","#f4f1ea"],ye=w;function an(){let g=ar({hair:i.me.hair||"#5b4a8a",cloth:e.cl?qe[e.cl]:i.me.cloth||qe[0],cloth2:"#fff",wand:1,wc:ne[e.eq.w].c,wg:.1+ne[e.eq.w].r*.02});ct&&ct.weapon(g,ne[e.eq.w].c),g.position.copy(ye.position),g.rotation.copy(ye.rotation),ye.children.filter(L=>L.isSprite).forEach(L=>g.add(L)),p.remove(ye),ye.traverse(L=>L.geometry&&!L.isSprite&&L.geometry.dispose()),p.add(g),ye=g,xt(v.x,v.y+1,v.z,qe[e.cl||0],20,3)}function _n(){let g=(Z,st,wt,St)=>"<h4>"+st+'</h4><div class="tb sg" role="radiogroup" aria-label="'+st+'">'+St.map(Pt=>'<button type="button" data-g="'+Z+'" data-v="'+Pt[0]+'" role="radio" aria-checked="'+(String(wt)===String(Pt[0]))+'" aria-selected="'+(String(wt)===String(Pt[0]))+'">'+Pt[1]+"</button>").join("")+"</div>",L=["ต่ำ","กลาง","สูง","สูงสุด"];H.show({t:"set",n:"ตั้งค่าโลก",html:'<div class="fpz"><b>'+Math.round(Zi)+"</b><span>เฟรมต่อวินาที<small>"+(Ie()?"อัตโนมัติ เลือกระดับ"+L[o.lv]+"ให้เครื่องนี้"+(Ye?" และลดภาระเพิ่มให้ลื่น":""):"ตั้งเองที่ระดับ"+L[o.lv])+"</small></span></div>"+g("lv","ภาพ",Ie()?"auto":o.lv,[["auto","อัตโนมัติ"],[0,"ต่ำ"],[1,"กลาง"],[2,"สูง"],[3,"สูงสุด"]])+g("res","ความคม",r.res||"auto",[["auto","อัตโนมัติ"],[.5,"เบา"],[.75,"พอดี"],[1,"คมชัด"]])+g("shadow","เงา",r.shadow==null?"auto":r.shadow?1:0,[["auto","อัตโนมัติ"],[0,"ปิด"],[1,"เปิด"]])+g("fps","เฟรมเรต",r.fps||0,[[0,"ลื่นสุด"],[60,"60"],[30,"ประหยัดแบต"]])+g("far","ระยะมองเห็น",r.far||"auto",[["auto","อัตโนมัติ"],[48,"ใกล้"],[84,"กลาง"],[130,"ไกล"]])+g("mus","เพลง",At?1:0,[[1,"เปิด"],[0,"ปิด"]])+(i.net?g("net","เล่นออนไลน์",Ce&&Ce.on()?1:0,[[1,"เห็นผู้เล่นอื่น"],[0,"เล่นคนเดียว"]])+g("tell","แจ้งคนเข้าออก",i.netTell&&i.netTell()?1:0,[[1,"เปิด"],[0,"ปิด"]]):"")+'<p class="ht">'+(B?"รายละเอียดต้นไม้และหญ้าจะเปลี่ยนเมื่อเข้าโลกครั้งถัดไป":"ตั้งแยกแต่ละเครื่อง เปลี่ยนแล้วเห็นผลทันที")+"</p>"})}let B=0;h(".pan").addEventListener("click",g=>{let L=g.target.closest("[data-g]");if(!L)return;let Z=L.dataset.g,st=L.dataset.v,wt=st==="auto"?null:+st;ut("tap"),Z==="mus"?(At=!!wt,e.mus=At,ht.on(At),zt()):Z==="net"?(Ce.set(!!wt),i.gset&&i.gset("net",wt)):Z==="tell"?i.gset&&i.gset("tell",wt):(Z==="lv"?(r.lv=wt,wt!=null&&(o.lv=wt,B=1),gn(ae,0),po=0):r[Z]=Z==="fps"||Z==="res"||Z==="far"?wt||0:wt==null?null:!!wt,i.gset&&i.gset(Z,st),Z==="shadow"&&wt&&!o.sh&&(B=1),Be(Ie()&&+ni(ae)||0),uo=1),_n()});function pt(g){if(g==="bag")return H.bag();let L=St=>String(St).replace(/[&<>"]/g,Pt=>"&#"+Pt.charCodeAt(0)+";"),Z=(St,Pt,be,me,Le)=>'<div class="rw'+(Le?" dn":"")+'"><i class="ii" style="--c:'+Pt+";--r:"+Pt+'">'+rn(St)+"</i><b>"+L(be)+"</b><span>"+L(me)+"</span></div>",st=H.active(),wt=Object.keys(Vr).filter(St=>{let Pt=H.sNow(St);return Pt&&!Pt.q.on});H.show({t:"quest",html:'<h4>งานกิลด์วันนี้</h4><div class="ls">'+e.q.map(St=>{let Pt=Vn[St.i];return Z(St.d?"circle-check":Pt[0]==="kill"?"swords":Pt[0]==="go"?"map-pin":Pt[0]==="fish"?"fish":Pt[0]==="cook"?"cooking-pot":"flower-2",St.d?"#5fd6b3":"#f7c765",Pt[3],St.d?"รับแล้ว":St.n+"/"+Pt[2],St.d)}).join("")+'</div><h4>เรื่องราว</h4><div class="ls">'+(st.length?st.map(({id:St,c:Pt})=>Z("star","#c4a1ff",te[St][0]+": "+jt(Pt.d),Pt.q.n+"/"+Pt.d[2])).join(""):"")+wt.map(St=>Z("message-circle","#7fd4ff",te[St][0]+" "+te[St][1],"มีเรื่องให้ช่วย")).join("")+(st.length+wt.length?"":'<p class="ht">ช่วยครบทุกคนแล้ว</p>')+'</div><p class="ht">หีบสมบัติวันนี้ '+e.ch.o.length+"/6 ใบ</p>"})}let nt={},tt={id:-1,x:0,y:0,ox:0,oy:0},_t={id:-1,x:0,y:0,t:0},mt={yaw:0,pit:.32,pp:.32,d:n?6.6:7.2,dd:7,man:0},Rt=new Map,Nt=h(".joy"),Te=g=>{if(lr||/INPUT|TEXTAREA/.test(g.target.tagName))return;let L=g.key.toLowerCase();if(L==="escape"){g.preventDefault(),g.stopPropagation(),H.F.st?H.stopF():U?at():_s();return}if(H.F.st){g.preventDefault(),g.stopPropagation(),g.repeat||H.press();return}lr||(g.stopPropagation(),[" ","arrowup","arrowdown","arrowleft","arrowright","tab"].includes(L)&&g.preventDefault(),g.repeat||(L===" "&&Y("jump"),(L==="e"||L==="enter")&&Y(Ct?"act":"atk"),L==="j"&&!U&&ct.charge(1),L==="q"&&Y("skill"),(L==="r"||L==="f"||L==="g")&&Y({r:"s1",f:"s2",g:"s3"}[L]),L==="p"&&Y("stat"),L==="n"&&Y("map"),L==="c"&&Y("dash"),L==="b"&&Y("bag"),L==="m"&&Y("quest"),/^[1-5]$/.test(L)&&!U&&H.slot(L-1)),nt[L]=1)},A=g=>{H.rel(),g.key.toLowerCase()==="j"&&ct.charge(0),delete nt[g.key.toLowerCase()]};addEventListener("keydown",Te,!0),addEventListener("keyup",A,!0);let j=()=>{for(let g in nt)delete nt[g]};addEventListener("blur",j),c.addEventListener("contextmenu",g=>g.preventDefault()),c.addEventListener("pointerdown",g=>{ht.wake();let L=g.target.closest("button,.bx,.pan.on,.map,.me");if(L){if(L.dataset.a&&/act|jump|dash/.test(L.dataset.a)){if(g.preventDefault(),L.dataset.a==="act"&&!Ct&&!U&&!v.ko&&!v.swim){ct.charge(1),L.classList.add("hold");try{L.setPointerCapture(g.pointerId)}catch{}let st=()=>{L.classList.remove("hold"),ct.charge(0),L.removeEventListener("pointerup",st),L.removeEventListener("pointercancel",st)};L.addEventListener("pointerup",st),L.addEventListener("pointercancel",st)}else Y(L.dataset.a);L.classList.add("dn"),setTimeout(()=>L.classList.remove("dn"),130)}return}if(U)return;let Z=c.getBoundingClientRect();try{c.setPointerCapture(g.pointerId)}catch{}g.pointerType!=="mouse"&&tt.id<0&&g.clientX-Z.left<Z.width*.46?(tt.id=g.pointerId,tt.ox=g.clientX,tt.oy=g.clientY,tt.x=tt.y=0,Nt.style.cssText="left:"+(g.clientX-Z.left)+"px;top:"+(g.clientY-Z.top)+"px;bottom:auto",Nt.classList.add("on")):(Rt.set(g.pointerId,[g.clientX,g.clientY]),_t.id=g.pointerId,_t.t=performance.now(),_t.m=0)}),c.addEventListener("pointermove",g=>{if(g.pointerId===tt.id){let wt=g.clientX-tt.ox,St=g.clientY-tt.oy,Pt=Math.hypot(wt,St),be=52;Pt>be&&(wt*=be/Pt,St*=be/Pt),tt.x=wt/be,tt.y=St/be,Nt.firstChild.style.transform="translate("+wt+"px,"+St+"px)";return}let L=Rt.get(g.pointerId);if(!L)return;let Z=g.clientX-L[0],st=g.clientY-L[1];if(Rt.size>1){let wt=[...Rt].find(be=>be[0]!==g.pointerId)[1],St=Math.hypot(L[0]-wt[0],L[1]-wt[1]),Pt=Math.hypot(g.clientX-wt[0],g.clientY-wt[1]);mt.d=wi(mt.d*St/Math.max(20,Pt),3.2,13)}else mt.yaw-=Z*.0062,mt.pit=wi(mt.pit+st*.0045,-.12,1.25),mt.man=2.2,_t.m=(_t.m||0)+Math.abs(Z)+Math.abs(st);Rt.set(g.pointerId,[g.clientX,g.clientY])});let G=g=>{g.pointerId===tt.id&&(tt.id=-1,tt.x=tt.y=0,Nt.classList.remove("on"),Nt.style.cssText="",Nt.firstChild.style.transform=""),Rt.delete(g.pointerId)&&g.pointerType==="mouse"&&(_t.m||0)<6&&!U&&Y(Ct?"act":"atk")};c.addEventListener("pointerup",G),c.addEventListener("pointercancel",G),c.addEventListener("wheel",g=>{g.preventDefault(),mt.d=wi(mt.d*(1+g.deltaY*.001),3.2,13)},{passive:!1}),c.addEventListener("click",g=>{let L=g.target.closest("[data-hb]");if(L){U||H.slot(+L.dataset.hb);return}let Z=g.target.closest("[data-a]");!Z||/act|jump|dash/.test(Z.dataset.a)||Y(Z.dataset.a)}),vt();function vt(){h(".map").dataset.a="map",h(".map").style.pointerEvents="auto"}let Ct=null,_=null,F=null;function Y(g){if(g==="exit")return _s();if(g==="snd"){At=!At,ht.on(At),h("[data-a=snd]").classList.toggle("off",!At);return}if(g==="gfx")return U?0:_n();if(g==="photo")return ee();if(U){if(g==="act")return;let L=U.id==="pan"||U.id==="fish";if(at(),L&&/bag|quest|stat|map/.test(g))return}if(g==="bag"||g==="quest")return ut("tap"),pt(g);if(g==="stat")return ut("tap"),ct.panel(e.cls||e.lv<2?"st":"cl");if(g==="map")return ut("tap"),rt.map();if(!v.ko){if(g==="jump"){if(v.swim){v.vy=3.2;return}v.air<2&&v.st>6&&(v.vy=v.air?6.6:7.4,v.air&&xt(v.x,v.y,v.z,"#cfe8ff",8,2),v.air++,v.st-=6,ut("jump"));return}if(g==="dash"){if(v.cdD>0||v.st<15)return;v.dash=.24,v.inv=.4,v.cdD=1,v.st-=15,xt(v.x,v.y+.6,v.z,"#bfe3ff",10,2),ut("dash");return}if(g==="skill")return ct.cast(3);if(g==="s1"||g==="s2"||g==="s3")return ct.cast(+g[1]-1);if(g==="act"&&Ct)return Ct.f();ct.attack()}}let et=(g,L,Z,st)=>Tt.forEach(wt=>{!wt.dead&&wt.g.visible&&Math.hypot(wt.x-g,wt.z-L)<Z&&ce(wt,st,1)}),q=g=>{let L=null,Z=g;return Tt.forEach(st=>{if(st.dead||!st.g.visible)return;let wt=Math.hypot(st.x-v.x,st.z-v.z)-(st.sc-1)*.5;wt<Z&&(Z=wt,L=st)}),L},Mt=0,Ot=(g,L)=>{if(!i.voice||ke<Mt)return;let Z=i.voice("mon_"+g.k,L);Mt=ke+5,Z&&I(Z,g.x,Xt(g.x,g.z)+1.9*g.sc,g.z,"cry")};function qt(g,L){let Z=g.d,st=[],wt=me=>{try{me()}catch(Le){console.warn("w3 reward",Le)}},St=(me,Le,Ge)=>{st.push([me,Le,Ge]),ct.loot(me,Le,Ge)},Pt=1+e.st.luk*.015,be=["#ffd166","#ffd166",ei[Z.d][2]];wt(()=>{let me=Z.boss?2+(Math.random()*2|0):1+(Math.random()<.25*Pt?1:0);e.m[Z.d]=Math.min(999,(e.m[Z.d]||0)+me),St("package",ei[Z.d][2],ei[Z.d][0]+" ×"+me),Dt("get",Z.d)}),wt(()=>{let me=Z.boss?180+Z.lv*6:2+Z.lv+(Math.random()*3|0);H.gold(me,1),St("gem","#ffd166",me+" ลูมิ")}),wt(()=>{let me=Z.boss?["w1","a1","w2","a2","w3","a3","w4","a4"].filter(Le=>ne[Le].lv<=e.lv+3).slice(-3):["bread","tea","soup","bomb","juice","warp"];if(Z.boss||Math.random()<.13*Pt){let Le=me[Math.random()*me.length|0];H.add(Le,1,1)||(St(ne[Le].i,ne[Le].c,ne[Le].n),be.push(ne[Le].c))}}),wt(()=>{if(Math.random()<.12*Pt||Z.boss){let me=i.item();me&&(St("gift","#ff9ad0",(me.n||"ของน้อง")+" (กระเป๋าน้อง)"),be.push("#ff9ad0"))}}),wt(()=>{if(Z.boss){let me=i.rw(Z.boss)||0;me?St("coins","#ffe08a",me+" RW"):ct.loot("coins","#aab2c0","วันนี้รับ RW ครบแล้ว")}}),wt(()=>Yt(Z.xp)),St("star","#9ff0b8",Z.xp+" EXP"),wt(()=>Dt("kill",g.k)),wt(()=>{i.quest("wd")}),zt(1),wt(()=>ct.drop(g.x,g.z,be)),ut("pick"),wt(()=>Ot(g,"ko")),Z.boss&&wt(()=>{let me=document.createElement("div");me.className="rwd",me.innerHTML='<i class="ry"></i><div><small>ชนะแล้ว</small><b></b><ul>'+st.map(Le=>'<li><i style="color:'+Le[1]+'">'+rn(Le[0])+"</i><span></span></li>").join("")+"</ul></div>",me.querySelector("b").textContent=Z.n,me.querySelectorAll("li span").forEach((Le,Ge)=>{Le.textContent=st[Ge][2]}),c.appendChild(me),ut("lvl"),setTimeout(()=>me.classList.add("bye"),5200),setTimeout(()=>me.remove(),5700)})}let Ht=0;function ce(g,L,Z,st,wt,St){if(g.dead)return;if(g.st==="back"&&(L*=.15),L=Math.max(1,Math.round(L)),g.hp-=L,g.hit=.22,!g.leap&&g.st!=="back"&&g.st!=="wind"&&(g.st="chase",g.t=0),!g.d.big&&!St){let be=Math.atan2(g.x-v.x,g.z-v.z);g.vx=Math.sin(be)*5,g.vz=Math.cos(be)*5}let Pt=Xt(g.x,g.z)+1.1*g.sc;I(st?L+"!":L,g.x,Pt+.4,g.z,st?"crt":wt?"e-"+wt:Z?"pet":""),St||(xt(g.x,Pt-.4,g.z,"#fff3c4",st?14:7,st?4:2.6),ut("hit")),_=g,g.hp<=0&&(g.leap&&(p.remove(g.leap.r),g.leap=0),g.dead=(g.d.wait||22)+Math.random()*8,g.pop=.35,xt(g.x,Pt-.3,g.z,ei[g.d.d][2],26,4),e.k++,qt(g,Pt),_=null)}function Gt(g,L){if(v.inv>0||v.ko||U)return;if(g=Math.max(1,Math.round(g*(1-Math.min(.7,ct.df())))),v.hp-=g,v.hp<=0&&H.revive()){v.hp=Ut()*.6,v.inv=2,xt(v.x,v.y+1,v.z,"#ffd166",40,5),V("เครื่องรางช่วยไว้ ลุกขึ้นสู้ต่อ"),ve();return}v.inv=.7,Ht=.18,I("-"+g,v.x,v.y+1.9,v.z,"bad"),ut("ouch"),c.classList.add("ow"),setTimeout(()=>c.classList.remove("ow"),160);let Z=Math.atan2(v.x-L.x,v.z-L.z);v.dx=Math.sin(Z)*6,v.dz=Math.cos(Z)*6,v.hp<=0&&(v.ko=1,h(".fade").classList.add("on"),h(".ld").innerHTML="<b>พักก่อนนะ</b><span></span>",h(".ld span").textContent=i.pet.name+" พากลับมาที่ลานน้ำพุ ของไม่หายสักชิ้น",setTimeout(()=>{Un&&(v.ko=0,v.x=0,v.z=7,v.y=0,v.hp=Ut(),K.x=1,K.z=8,_=null,Tt.forEach(st=>{st.st="back",st.leap&&(p.remove(st.leap.r),st.leap=0)}),ve(),h(".fade").classList.remove("on"))},2100)),ve()}function ee(){c.classList.add("ph"),u.render(p,E),f.toBlob(async g=>{if(c.classList.remove("ph"),!g)return;ut("ok");let L=new File([g],"realworld-photo.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[L]})&&n){await navigator.share({files:[L]});return}}catch(st){if(st&&st.name==="AbortError")return}let Z=document.createElement("a");Z.href=URL.createObjectURL(g),Z.download=L.name,Z.click(),setTimeout(()=>URL.revokeObjectURL(Z.href),5e3),V("บันทึกรูปแล้ว")},"image/jpeg",.92)}let xe=h(".map"),ue=xe.getContext("2d"),ze=document.createElement("canvas");{ze.width=ze.height=260;let g=ze.getContext("2d"),L=g.createImageData(260,260);for(let Z=0;Z<67600;Z++){let st=Z%260-130,wt=(Z/260|0)-130,St=Xt(st,wt),Pt=Math.hypot(st,wt),be=Pt<21?[214,203,226]:St<-.9?[86,178,226]:St<-.3?[236,217,164]:St>12?[240,243,255]:St>6.5?[150,146,164]:Math.hypot(st+22,wt+66)<34?[58,128,92]:[112,184,88];L.data.set([...be,Pt>Yn?90:255],Z*4)}g.putImageData(L,0,0)}function ln(){ue.clearRect(0,0,200,200),ue.save(),ue.beginPath(),ue.arc(100,100,98,0,7),ue.clip(),ue.fillStyle="#1b2430",ue.fillRect(0,0,200,200),ue.translate(100,100),ue.scale(1.9,1.9),ue.rotate(mt.yaw),ue.drawImage(ze,-v.x-130,-v.z-130);let g=(L,Z,st,wt)=>{ue.fillStyle=st,ue.beginPath(),ue.arc(L-v.x,Z-v.z,wt,0,7),ue.fill()};he.forEach(L=>g(L.x,L.z,"#bff5dd",2.2)),g(T.gate.x,T.gate.z,"#c4b5fd",2.6),Tt.forEach(L=>{!L.dead&&L.g.visible&&Math.hypot(L.x-v.x,L.z-v.z)<55&&g(L.x,L.z,L.d.boss?"#ffd166":"#ff7f99",L.d.boss?3:1.7)}),H.CH.forEach(L=>{!L.op&&Math.hypot(L.x-v.x,L.z-v.z)<55&&g(L.x,L.z,"#ffd166",2.2)}),ue.rotate(-mt.yaw),ue.rotate(-(v.ry-mt.yaw)+Math.PI),ue.fillStyle="#fff",ue.beginPath(),ue.moveTo(0,-6),ue.lineTo(4,5),ue.lineTo(0,2.6),ue.lineTo(-4,5),ue.fill(),ue.restore()}let Ie=()=>r.lv==null,ae="rw_w3_st",bn=92,Ce=null,Ye=0,ni=g=>{try{return localStorage.getItem(g)}catch{return null}},gn=(g,L)=>{try{localStorage.setItem(g,L)}catch{}};function Yi(g){u.shadowMap.enabled!==g&&(u.shadowMap.enabled=g,u.shadowMap.needsUpdate=!0,p.traverse(L=>{L.material&&[].concat(L.material).forEach(Z=>{Z.needsUpdate=!0})}))}function Be(g){Ye=wi(g,0,4);let L=r.res?Math.min(devicePixelRatio||1,2)*r.res:[.8,1.5,1.75,2][o.lv];b=Math.min(devicePixelRatio||1,Math.max(.6,L*[1,.82,.82,.72,.58][Ye]));let Z=r.shadow!=null?!!r.shadow:o.lv>0&&Ye<2;Yi(Z&&o.sh),bn=r.far||[46,72,92,120][o.lv]*[1,1,1,.72,.58][Ye],E.far=Math.max(150,bn*3.4),An=r.fps||(Ye>3?30:0),D(),Ti=0}let An=0,Si=!1;function Nn(){he.forEach(St=>{St.g.visible=Math.hypot(St.x-v.x,St.z-v.z)<bn}),T.nodes.forEach(St=>{St.at||(St.o.visible=Math.hypot(St.x-v.x,St.z-v.z)<bn)}),H.CH.forEach(St=>{St.g.visible=Math.hypot(St.x-v.x,St.z-v.z)<bn});let g=wi(mt.dd/7,.62,1.25);for(let St of[X,Q])St.scale.set(St.userData.b[0]*g,St.userData.b[1]*g,1);let L=c.clientWidth,Z=c.clientHeight,st=ie.set(v.x,v.y+1.82,v.z).project(E).clone(),wt=ie.set(K.x,K.y+Q.position.y,K.z).project(E);Q.visible=!(Math.abs(st.x-wt.x)*L/2<96&&Math.abs(st.y-wt.y)*Z/2<30)}let Cn=performance.now(),ke=0,vs=0,lr=0,Wr=0,oo=0,Xc=0,qc="",lo=h(".arw"),co=h(".boss"),Ti=0,Zi=60,ho=new J(0,4,14),ys=new J,$d=()=>i.tod&&i.tod()!==void 0?i.tod():Date.now()/24e5%1,Hr=(g,L,Z,st)=>{for(let St=0;St<2;St++)for(let Pt of T.near(g,L)){let be=g-Pt[0],me=L-Pt[1],Le=Math.hypot(be,me),Ge=Pt[2]+Z;Le<Ge&&Le>1e-4&&st<Pt[3]&&(g=Pt[0]+be/Le*Ge,L=Pt[1]+me/Le*Ge)}let wt=Math.hypot(g,L);return wt>Yn-5&&(g*=(Yn-5)/wt,L*=(Yn-5)/wt),[g,L]};function Yc(g){ke+=g,ct.step(g),H.step(g),H.stepF(g,ke),Ce&&Ce.step(g,ke),T.U.t.value=ke,T.up.forEach(O=>O(ke));let L=tt.x,Z=tt.y;!U&&!v.ko?((nt.a||nt.arrowleft)&&(L-=1),(nt.d||nt.arrowright)&&(L+=1),(nt.w||nt.arrowup)&&(Z-=1),(nt.s||nt.arrowdown)&&(Z+=1)):L=Z=0;let st=Math.min(1,Math.hypot(L,Z)),wt=st>.92&&(tt.id>=0||nt.shift)&&v.st>1&&!v.tr,St=(v.swim?2.6:wt?7:4.3)*st*H.mul("spd")*(1+e.st.agi*.006);if(wt?v.st-=g*7:v.st=Math.min(100,v.st+g*(st?12:22)),v.st<1&&(v.tr=1),v.st>25&&(v.tr=0),st>.05){let O=Math.atan2(L,Z)+mt.yaw,Ft=O-v.ry;if(Ft=Math.atan2(Math.sin(Ft),Math.cos(Ft)),v.ry+=Ft*Math.min(1,g*13),v.x+=Math.sin(O)*St*g,v.z+=Math.cos(O)*St*g,mt.man<=0&&tt.id>=0&&Z<.3){let pe=O+Math.PI-mt.yaw;pe=Math.atan2(Math.sin(pe),Math.cos(pe)),mt.yaw+=pe*g*.55}}mt.man-=g,v.sp+=(St-v.sp)*Math.min(1,g*10),v.dash>0&&(v.dash-=g,v.x+=Math.sin(v.ry)*17*g,v.z+=Math.cos(v.ry)*17*g),v.x+=v.dx*g,v.z+=v.dz*g,v.dx*=1-Math.min(1,g*7),v.dz*=1-Math.min(1,g*7),[v.x,v.z]=Hr(v.x,v.z,.32,v.y);let Pt=T.gy(v.x,v.z);Pt>Xt(v.x,v.z)+.3&&v.y<Pt-1.1&&(Pt=Xt(v.x,v.z));let be=Pt<dn-.75;if(v.swim=be&&v.y<dn-.3,v.swim){v.air=0;let O=dn-.82;v.vy+=((O-v.y)*14-v.vy*5)*g,v.y+=v.vy*g,Math.random()<g*5*st&&xt(v.x,dn+.1,v.z,"#d8f4ff",3,1.4)}else v.vy-=20*g,v.y+=v.vy*g,v.y<=Pt&&!be?(v.air&&v.vy<-5&&xt(v.x,Pt+.1,v.z,"#e8e0c8",6,1.6),v.y=Pt,v.vy=0,v.air=0):v.y>Pt+.35&&!v.air&&!be&&(v.air=1);for(let O of["inv","cdD"])v[O]>0&&(v[O]-=g);v.atk>0&&(v.atk=Math.max(0,v.atk-g*3.2)),ye.position.set(v.x,v.y,v.z),ye.rotation.y=v.ry,ye.userData.pose(ke*(wt?1.15:.95),v.sp,v.air&&!v.swim,v.atk,v.swim),ye.visible=!(v.inv>0&&v.dash<=0&&(ke*14|0)&1);{let O=_&&!_.dead&&Math.hypot(_.x-v.x,_.z-v.z)<11?_:null,Ft=O?O.x+Math.sin(ke)*1.1:v.x-Math.sin(v.ry+.75)*1.7,pe=O?O.z+Math.cos(ke)*1.1:v.z-Math.cos(v.ry+.75)*1.7,Ze=Math.hypot(Ft-K.x,pe-K.z);Ze>22&&(K.x=Ft,K.z=pe,xt(Ft,Xt(Ft,pe)+.6,pe,"#ffe9a8",10,2));let $e=Ze>.25?Math.min(Ze*3.2,9.5):0;K.sp+=($e-K.sp)*Math.min(1,g*9),Ze>.25&&(K.x+=(Ft-K.x)/Ze*K.sp*g,K.z+=(pe-K.z)/Ze*K.sp*g,[K.x,K.z]=Hr(K.x,K.z,.3,0));let Xe=O||(K.sp<.4?v:{x:Ft,z:pe}),Ri=Math.atan2(Xe.x-K.x,Xe.z-K.z)-K.ry;Ri=Math.atan2(Math.sin(Ri),Math.cos(Ri)),K.ry+=Ri*Math.min(1,g*8),O&&(K.cd-=g)<=0&&Math.hypot(O.x-K.x,O.z-K.z)<2.2+O.sc&&(K.cd=1.7,K.atk=1,ce(O,Vt()*.45+(i.pet.atk||0),1)),K.atk>0&&(K.atk=Math.max(0,K.atk-g*3)),K.y=Math.max(T.gy(K.x,K.z),dn-.25),K.love>0&&(K.love-=g,Math.random()<g*8&&xt(K.x,K.y+1,K.z,"#ff8fb8",1,1.2)),y.position.set(K.x,K.y,K.z),y.rotation.y=K.ry,y.userData.pose(ke,K.sp,K.love>0?Math.abs(Math.sin(ke*7))*.35:0,K.atk)}let me=null,Le=2.7;he.forEach(O=>{let Ft=Math.hypot(O.x-v.x,O.z-v.z);if(Ft<40){let pe=Ft<6?Math.atan2(v.x-O.x,v.z-O.z)-O.ry:0;pe=wi(Math.atan2(Math.sin(pe),Math.cos(pe)),-1,1)+O.ry,O.g.rotation.y+=Math.atan2(Math.sin(pe-O.g.rotation.y),Math.cos(pe-O.g.rotation.y))*Math.min(1,g*5),O.g.userData.pose(ke+O.t,0,0,0)}Ft<Le&&(Le=Ft,me=O)});{let O=he[0],Ft=e.q.some(pe=>!pe.d);if(gt.visible=Ft,!Ft||ke%6>3){let pe=he.find(Ze=>{let $e=H.sNow(Ze.id);return $e&&(!$e.q.on||$e.q.n>=$e.d[2])&&Math.hypot(Ze.x-v.x,Ze.z-v.z)<45});pe&&(gt.visible=!0,gt.position.set(pe.x,T.gy(pe.x,pe.z)+2.4+Math.sin(ke*3)*.1,pe.z))}gt.visible&&Ft&&ke%6<=3&&gt.position.set(O.x,Xt(O.x,O.z)+2.4+Math.sin(ke*3)*.1,O.z)}let Ge=null,Ai=1.7;T.nodes.forEach(O=>{if(O.at){O.at-=g,O.at<=0&&(O.at=0,O.o.visible=!0,O.o.scale.setScalar(.01));return}let Ft=Math.hypot(O.x-v.x,O.z-v.z);O.o.scale.x<1&&O.o.scale.setScalar(Math.min(1,O.o.scale.x+g*2)),Ft<26&&(O.o.rotation.z=Math.sin(ke*1.8+O.sd)*.06),Ft<Ai&&(Ai=Ft,Ge=O)});let cr=null;H.CH.forEach(O=>{!O.op&&Math.hypot(O.x-v.x,O.z-v.z)<2.1&&(cr=O)});let hr=!(F=q(6))||F.st==="idle",Ji=Math.hypot(T.gate.x-v.x,T.gate.z-v.z),jc=q(4),zn=null;if(me)zn={i:"message-circle",t:"คุย",f:()=>{v.ry=Math.atan2(me.x-v.x,me.z-v.z),me.hi=i.voice&&i.voice("npc_"+me.id,"hi")||"",Zt[me.id](me)}};else if(rt.nearP()&&!(F&&F.st==="chase")){let O=rt.nearP();zn={i:"map-pin",t:e.pil.includes(O.k)?"วาร์ป":"เปิดเสา",f:()=>rt.open(O)}}else cr?zn={i:"gift",t:"เปิดหีบ",f:()=>H.openCh(cr)}:Ge&&!(jc&&jc.st==="chase")?zn={i:"hand",t:"เก็บ",f:()=>{Ge.at||(Ge.at=50+Math.random()*40,Ge.o.visible=!1,v.atk=.6,xt(Ge.x,Xt(Ge.x,Ge.z)+.5,Ge.z,ei[Ge.k][2],12,2.4),Ae(Ge.k,1,Ge.x,Xt(Ge.x,Ge.z)+1,Ge.z),Yt(3))}}:Ji<2.8?zn={i:"log-out",t:"กลับ",f:_s}:hr&&Math.hypot(T.fire.x-v.x,T.fire.z-v.z)<2.6?zn={i:"cooking-pot",t:"ทำอาหาร",f:()=>H.cook()}:T.stalls.some(O=>Math.hypot(O[0]-v.x,O[1]-v.z)<2.9)?zn={i:"store",t:"ดูแผง",f:()=>Ei(O=>i.mart("buy",O))}:hr&&Si&&(zn={i:"fish",t:"ตกปลา",f:()=>H.cast()});let Qc=zn?zn.t:"";if((Ct?Ct.t:"")!==Qc){let O=h(".at");O.innerHTML=rn(zn?zn.i:"wand-sparkles")+"<span>"+Qc+"</span>",O.classList.toggle("cx",!!zn)}Ct=zn;let dr=0,mo=null;for(Tt.forEach(O=>{let Ft=O.d;if(O.dead){O.dead-=g,O.pop>0?(O.pop-=g,O.g.scale.setScalar(O.sc*Math.max(.01,O.pop/.35))):O.g.visible=!1,O.dead<=0&&(O.dead=0,O.hp=Ft.hp,O.x=O.hx,O.z=O.hz,O.st="idle",O.g.visible=!0,O.g.scale.setScalar(O.sc));return}if(Ft.night){let $i=!!T.night;if(O.g.visible!==$i&&(O.g.visible=$i),!$i)return}let pe=Math.hypot(O.x-v.x,O.z-v.z);if(pe>60){O.g.visible=!Ft.night&&pe<110;return}O.g.visible=!0,O.t+=g,O.hit>0&&(O.hit-=g),O.x+=O.vx*g,O.z+=O.vz*g,O.vx*=1-Math.min(1,g*6),O.vz*=1-Math.min(1,g*6);let Ze=Math.hypot(O.x-O.hx,O.z-O.hz),$e=1.15+O.sc*.45,Xe=0;if(ct.brain(O,g,pe,$e)){O.g.rotation.y=O.ry,Ft.boss&&pe<24&&!O.dead&&(mo=O);return}if(O.st==="idle")Ft.mad&&pe<Ft.mad+(O.sc-1)*2&&!v.ko&&e.lv+6>Ft.lv&&(O.st="chase",I("!",O.x,Xt(O.x,O.z)+1.4*O.sc,O.z,"bad"),Ot(O,"mad")),O.t>2.4&&(O.t=0,O.ry=Ze>7?Math.atan2(O.hx-O.x,O.hz-O.z):Math.random()*6.28,O.w=Math.random()<.65?1:0),Xe=O.w*.7;else if(O.st==="chase")O.ry=ct.steer(O,Math.atan2(v.x-O.x,v.z-O.z),Ft.sp,g),Ze>24||v.ko||Math.hypot(v.x,v.z)<23?O.st="back":pe<$e?(O.st="wind",O.t=0):Xe=Ft.sp;else if(O.st==="back")O.ry=ct.steer(O,Math.atan2(O.hx-O.x,O.hz-O.z),Ft.sp,g),Xe=Ft.sp*1.4,O.hp=Math.min(Ft.hp,O.hp+Ft.hp*g*.3),Ze<1.5&&(O.st="idle",O.t=0);else if(O.st==="wind"){if(dr<3){let $i=dt[dr++];$i.visible=!0,$i.position.set(O.x,Xt(O.x,O.z)+.08,O.z),$i.scale.setScalar(($e+.5)*Math.min(1,.4+O.t))}O.t>.7&&(O.st="rest",O.t=0,xt(O.x,Xt(O.x,O.z)+.3,O.z,"#ffb3c4",10,3),pe<$e+.55&&Math.abs(v.y-Xt(v.x,v.z))<1&&Gt(Ft.dmg,O),Math.hypot(K.x-O.x,K.z-O.z)<$e+.7&&ct.petHurt(Ft.dmg*.6))}else O.t>.9&&(O.st="chase");O.slow>ct.tm()&&(Xe*=.5),Xe&&(O.x+=Math.sin(O.ry)*Xe*g,O.z+=Math.cos(O.ry)*Xe*g,[O.x,O.z]=Hr(O.x,O.z,.35*O.sc,0));let vo=/wisp|shade|bee/.test(O.k)?Math.sin(ke*(O.k==="bee"?5:2)+O.hx)*.15:Xe?Math.abs(Math.sin(ke*6+O.hx))*.28:0,Ri=O.st==="wind"?1-Math.sin(Math.min(1,O.t/.7)*3.14)*.3:O.hit>0?.78:1+Math.sin(ke*3+O.hx)*.03+vo*.25;O.g.position.set(O.x,Math.max(Xt(O.x,O.z),O.k==="wisp"?dn:-99)+vo*O.sc,O.z),O.g.rotation.y+=Math.atan2(Math.sin(O.ry-O.g.rotation.y),Math.cos(O.ry-O.g.rotation.y))*Math.min(1,g*7),O.g.scale.set(O.sc*(2-Ri),O.sc*Ri,O.sc*(2-Ri)),Ft.boss&&pe<24&&(mo=O)});dr<3;dr++)dt[dr].visible=!1;_&&(_.dead||Math.hypot(_.x-v.x,_.z-v.z)>14)&&(_=null),it.visible=!!_,_&&(it.position.set(_.x,Xt(_.x,_.z)+.06,_.z),it.scale.setScalar(_.sc*1.05+Math.sin(ke*6)*.05));let bs=mo||_;if(co.classList.toggle("on",!!bs),bs&&(co.firstChild.textContent=bs.d.n+"  Lv "+bs.d.lv,co.querySelector("i").style.width=wi(bs.hp/bs.d.hp*100,0,100)+"%"),T.night&&Math.random()<g*9&&o.lv){let O=Math.random()*6.28,Ft=3+Math.random()*10;xt(v.x+Math.cos(O)*Ft,Xt(v.x+Math.cos(O)*Ft,v.z+Math.sin(O)*Ft)+.4,v.z+Math.sin(O)*Ft,"#d8ff8f",1,.7)}Math.hypot(v.x,v.z)<26&&Math.random()<g*34&&xt(0,2.9,0,"#a8ecff",1,2.2);for(let O=0;O<It;O++){let Ft=ft[O];Ft.l<=0||(Ft.l-=g,Ft.y-=6*g,z[O*3]+=Ft.x*g,z[O*3+1]+=Ft.y*g,z[O*3+2]+=Ft.z*g,Ft.l<=0&&(z[O*3+1]=-99))}k.attributes.position.needsUpdate=!0,k.attributes.color.needsUpdate=!0,mt.dd+=((U&&U.g?4.4:mt.d)-mt.dd)*Math.min(1,g*6);let Ms=mt.dd,Ci=mt.pit,go=v.y+1.35,xo=mt.dd*Math.cos(Ci);for(let O=1;O<=10;O++){let Ft=xo*O/10,pe=v.x+Math.sin(mt.yaw)*Ft,Ze=v.z+Math.cos(mt.yaw)*Ft,$e=Math.max(Xt(pe,Ze),v.swim?dn:-99);Ft>2&&T.near(pe,Ze).some(Xe=>Xe[2]<.6&&Xe[3]>5&&Math.hypot(pe-Xe[0],Ze-Xe[1])<.75)&&(Ms=Math.min(Ms,Math.max(2.4,Ft-1)));for(let Xe of T.near(pe,Ze))Ft>1.8&&Xe[2]>.6&&Xe[3]<4&&Math.hypot(pe-Xe[0],Ze-Xe[1])<Xe[2]+.3&&($e=Math.max($e,Xt(Xe[0],Xe[1])+Xe[3]));Ci=Math.max(Ci,Math.min(.85,Math.atan2(($e-v.y-.3)*xo/Ft-.85,xo)))}mt.pp+=(Math.min(1.3,Ci)-mt.pp)*Math.min(1,g*9),Ci=mt.pp;let th=Math.cos(Ci),eh=Math.sin(mt.yaw)*th,nh=Math.cos(mt.yaw)*th;for(let O=1;O<=8;O++){let Ft=mt.dd*O/8,pe=v.x+eh*Ft,Ze=v.z+nh*Ft;if(T.near(pe,Ze).some($e=>$e[2]>1.4&&$e[3]>5&&Math.hypot(pe-$e[0],Ze-$e[1])<$e[2]+.15&&go+Math.sin(Ci)*Ft<6.5)){Ms=Math.max(2.4,Ft-mt.dd/8);break}}ys.set(v.x+eh*Ms,go+Math.sin(Ci)*Ms,v.z+nh*Ms),ys.y=Math.max(ys.y,Xt(ys.x,ys.z)+.45,dn+.4),ho.lerp(ys,Math.min(1,g*11)),E.position.copy(ho),Ht>0&&(Ht-=g,E.position.x+=(Math.random()-.5)*Ht*.7,E.position.y+=(Math.random()-.5)*Ht*.7),E.lookAt(v.x,go,v.z),T.sky($d(),g,v.x,v.z,E.position),h(".st i").style.width=v.st+"%",h(".dg s").style.transform="scaleY("+wi(v.cdD,0,1)+")",v.hp<Ut()&&!_&&!v.ko&&(v.hp=Math.min(Ut(),v.hp+g*(Math.hypot(v.x,v.z)<23?14:2.5)),ve());let Kd=c.clientWidth,jd=c.clientHeight;for(let O=Lt.length-1;O>=0;O--){let Ft=Lt[O];if(Ft.t+=g,Ft.t>1.25){Ft.s.remove(),Lt.splice(O,1);continue}ie.set(Ft.x,Ft.y+Ft.t*1.1,Ft.z).project(E),Ft.s.style.cssText="transform:translate(-50%,-50%) translate("+((ie.x*.5+.5)*Kd).toFixed(1)+"px,"+((-ie.y*.5+.5)*jd).toFixed(1)+"px) scale("+Math.min(1,.5+Ft.t*4)+");opacity:"+(ie.z>1?0:Ft.t>.9?(1.25-Ft.t)/.35:1)}if((Xc-=g)<0){Xc=.1,ln(),Si=H.can(),Nn();let O=we();if(lo.classList.toggle("on",!!O&&!U),O){let pe=O[0]-v.x,Ze=O[1]-v.z,$e=Math.hypot(pe,Ze),Xe=Math.atan2(pe,Ze)-mt.yaw;lo.firstChild.style.transform="rotate("+(Math.PI-Xe-Math.PI/4)+"rad)",lo.lastChild.textContent=O[2]+" "+Math.round($e)+" ม."}let Ft="";for(let pe in je)if(Math.hypot(v.x-je[pe][0],v.z-je[pe][1])<{town:22,king:14,peak:17,lake:34,forest:30,meadow:24,camp:12,ruin:15}[pe]&&(Ft=pe,pe==="king"))break;Ft&&Ft!==qc&&(Kt(je[Ft][2],Ft==="town"?"เขตปลอดภัย":Ft==="king"?"ระวัง ราชาหลับไม่ลึก":Ft==="ruin"?"ผู้พิทักษ์เฝ้าอยู่ตรงกลาง":Ft==="camp"?"พักกองไฟ ทำอาหารได้":""),Dt("go",Ft),e.seen[Ft]=1),Ft&&(qc=Ft)}}function Zc(g){if(!Un)return;if(vs=requestAnimationFrame(Zc),lr||document.hidden){Cn=g;return}if(An&&g-Cn<1e3/An-3)return;let L=(g-Cn)/1e3;Cn=g;let Z=Math.min(.1,L);for(;Z>0;){let st=Math.min(.034,Z);Yc(st),Z-=st}if(u.shadowMap.enabled&&(x++,(o.lv>1||x%2===0)&&(u.shadowMap.needsUpdate=!0)),x%30===0&&W(),u.render(p,E),Wr+=L,oo++,Wr>2.5){if(Zi=oo/Wr,Wr=oo=0,L>1)return;if(uo<2){uo++;return}Jc+=Zi,fo++;let st=An||60;Zi<st*.74?Ti=Math.max(0,Ti)+(Zi<st*.45?2:1):Zi>st*.92?Ti=Math.min(0,Ti)-1:Ti=0,Ie()&&Ti>=2&&Ye<4?(Be(Ye+1),po++,gn(ae,Ye)):Ie()&&Ti<=-14&&Ye>0&&po<3&&(Be(Ye-1),gn(ae,Ye))}}let uo=0,Jc=0,fo=0,po=0,$c=()=>{Cn=performance.now(),document.hidden?(zt(1),ht.on(!1)):ht.on(At)};document.addEventListener("visibilitychange",$c),f.addEventListener("webglcontextlost",g=>{if(!(!Un||Un.exit!==_s)){g.preventDefault();try{i.toast("การแสดงผล 3 มิติหยุดชั่วคราว ลองเข้าประตูใหม่หรือเลือกฉาก 2 มิติ")}catch{}_s(1)}});function Ei(g){zt(1);for(let L in nt)delete nt[L];tt.id=-1,tt.x=tt.y=0,Rt.clear(),Nt.classList.remove("on"),lr=1,ct&&ct.cancel(),c.classList.add("sub"),document.documentElement.classList.add("rwInW"),ht.on(!1),g(()=>{Un&&(lr=0,Cn=performance.now(),c.classList.remove("sub"),document.documentElement.classList.remove("rwInW"),ht.on(At))})}function _s(g){Un&&(Un=null,document.documentElement.classList.remove("rwInW"),Ce&&Ce.stop(),fo&&i.perf&&i.perf({fps:Math.round(Jc/fo),lv:o.lv,st:Ye,pr:+b.toFixed(2),sh:u.shadowMap.enabled?1:0,at:Date.now()}),zt(1),cancelAnimationFrame(vs),ht.stop(),removeEventListener("resize",D),C&&C.disconnect(),i.hush&&i.hush(),removeEventListener("keydown",Te,!0),removeEventListener("keyup",A,!0),removeEventListener("blur",j),document.removeEventListener("visibilitychange",$c),c.classList.add("out"),setTimeout(()=>{c.remove();try{i.onExit()}catch{}try{p.traverse(L=>{L.geometry&&L.geometry.dispose(),L.material&&[].concat(L.material).forEach(Z=>{Z.map&&Z.map.dispose(),Z.dispose()})});for(let L in De)De[L].dispose(),delete De[L];u.dispose(),u.forceContextLoss()}catch{}},g===1?0:380))}Un={exit:_s,pauseFor:Ei,st:()=>({x:v.x,z:v.z,y:v.y,hp:v.hp,lv:e.lv,xp:e.xp,fps:Zi,pr:b,tri:u.info.render.triangles,call:u.info.render.calls,talk:U&&U.id,ctx:Ct&&Ct.t,asp:[E.aspect,c.clientWidth/c.clientHeight,f.width/f.height],q:e.q,m:e.m,wp:e.wp,mon:Tt.map(g=>({k:g.k,x:g.x,z:g.z,hp:g.hp,dead:g.dead,st:g.st})),npc:he.map(g=>({id:g.id,x:g.x,z:g.z})),nodes:T.nodes.map(g=>({k:g.k,x:g.x,z:g.z,at:g.at}))}),go:(g,L)=>{v.x=g,v.z=L,v.y=Xt(g,L)+.1,K.x=g+1,K.z=L+1,ho.set(g,v.y+4,L+7)},act:Y,mon:g=>Tt.find(L=>L.k===g),hurt:ce,near:(g,L)=>{let Z=[];for(let[st,wt]of[[0,0],[8,0],[-8,0],[0,8],[0,-8],[8,8],[-8,-8]])Z.push(...T.near(g+st,L+wt));return Z},ry:()=>v.ry,mp:()=>{v.mp=100,v.hp=Ut()},get L(){return H},get F(){return ct},get PL(){return rt},get N(){return Ce},tune:Be,stage:()=>Ye,night:()=>T.night,cam:(g,L,Z)=>{mt.yaw=g,L!==void 0&&(mt.pit=L),Z&&(mt.d=Z),mt.man=99},S:e,step:Yc};let Kc=(g,L)=>{v.x=g,v.z=L,v.y=Xt(g,L),v.vy=0,K.x=g+1,K.z=L+1,_=null,xt(g,v.y+1,L,"#c4b5fd",40,5),ut("up")};return H=Wd({S:e,A:i,el:c,$:h,p:v,W:T,MATS:ei,sfx:ut,tip:V,big:Kt,burst:xt,float:I,save:zt,hud:ve,xp:Yt,say:ot,bye:at,setTalk:g=>{U=g},near:q,hurtAll:et,warp:Kc,mhp:Ut,dmg:Vt,ic:rn,Q:o,ev:Dt,quests:le,name:g=>te[g][0],nm:g=>ne[g].k==="w"&&ct?ne[g].n.replace("คทา",ct.wp()):ne[g].n,dress:()=>an()}),H.nameOf=g=>ne[g].n,ct=Gd({S:e,A:i,el:c,$:h,p:v,o:K,W:T,C:mt,scene:p,mon:Tt,sfx:ut,tip:V,big:Kt,burst:xt,float:I,save:zt,hud:ve,ic:rn,Q:o,near:q,push:Hr,hurt:ce,ouch:Gt,mhp:Ut,dmg:Vt,need:Gc,me:()=>ye,dress:()=>an(),L:()=>H,talk:()=>U,tg:()=>_,on:()=>!!Un,wake:()=>ht.wake(),shake:g=>{Ht=Math.max(Ht,g)}}),rt=qd({S:e,el:c,p:v,W:T,scene:p,sfx:ut,tip:V,big:Kt,burst:xt,save:zt,ic:rn,npc:he,mon:Tt,xp:Yt,warp:Kc,gate:()=>T.gate,L:()=>H,tg:()=>_&&!_.dead&&_.st!=="idle"&&_.st!=="back"?_:null,on:()=>!!Un}),H.chests(g=>{let L=new vn,Z=Ve([R(Se(.9,.5,.6),"#a8734e",0,.27),R(Se(.96,.1,.66),"#ffd166",0,.5),R(Se(.16,.2,.06),"#ffd166",0,.42,.32)]),st=Ve([R(Se(.92,.22,.62),"#b98258",0,.11,.31),R(Se(.98,.07,.66),"#ffd166",0,.23,.31)]),wt=new vn;return wt.position.set(0,.54,-.31),wt.add(st),L.add(Z,wt),L.userData.open=()=>{wt.rotation.x=-1.25},g&&L.userData.open(),p.add(L),L}),(e.eq.w!=="w0"||e.cl)&&an(),v.hp=Ut(),i.listings&&i.listings().then(g=>{Un&&(g||[]).slice(0,T.stalls.length).forEach((L,Z)=>{let st=En(L,{s:.0078,c:"#ffe9a8"});st.position.set(T.stalls[Z][0],Xt(T.stalls[Z][0],T.stalls[Z][1])+(Z?2.7:3.4),T.stalls[Z][1]),p.add(st)})}).catch(()=>{}),Be(r.safe?4:Ie()?Math.min(4,ni(ae)==null?a[1]:+ni(ae)||0):0),Ce=Yd({A:i,S:e,el:c,$:h,p:v,scene:p,label:En,cam:E,H:Xt,tip:V,max:()=>[6,10,16,23][o.lv],far:()=>bn}),ve(),le(),ht.on(At),vs=requestAnimationFrame(Zc),setTimeout(()=>{h(".fade").classList.remove("on"),Kt("เมืองลูมินาร์","แดนพเนจร"),e.tut||(e.tut=1,zt(),setTimeout(()=>V(n?"ลากฝั่งซ้ายเพื่อเดิน ลากฝั่งขวาเพื่อหมุนกล้อง":"WASD เดิน • Shift วิ่ง • Space กระโดด • ลากเมาส์หมุนกล้อง • E คุย/เก็บ",6e3),1500),setTimeout(()=>V("ไปคุยกับเอลินที่มีเครื่องหมาย ! เพื่อรับงานวันนี้",5e3),8200))},700),Un}function rn(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(sx[i]||"")+"</svg>"}var sx={backpack:"<path d='M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z'/> <path d='M8 10h8'/> <path d='M8 18h8'/> <path d='M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6'/> <path d='M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2'/>",bomb:"<circle cx='11' cy='13' r='9'/> <path d='M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95'/> <path d='m22 2-1.5 1.5'/>",camera:"<path d='M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z'/> <circle cx='12' cy='13' r='3'/>","chevrons-up":"<path d='m17 11-5-5-5 5'/> <path d='m17 18-5-5-5 5'/>","circle-check":"<circle cx='12' cy='12' r='10'/> <path d='m9 12 2 2 4-4'/>",clover:"<path d='M16.17 7.83 2 22'/> <path d='M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12'/> <path d='m7.83 7.83 8.34 8.34'/>",coffee:"<path d='M10 2v2'/> <path d='M14 2v2'/> <path d='M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1'/> <path d='M6 2v2'/>",coins:"<circle cx='8' cy='8' r='6'/> <path d='M18.09 10.37A6 6 0 1 1 10.34 18'/> <path d='M7 6h1v4'/> <path d='m16.71 13.88.7.71-2.82 2.82'/>",compass:"<path d='m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z'/> <circle cx='12' cy='12' r='10'/>","cooking-pot":"<path d='M2 12h20'/> <path d='M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8'/> <path d='m4 8 16-4'/> <path d='m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8'/>",croissant:"<path d='m4.6 13.11 5.79-3.21c1.89-1.05 4.79 1.78 3.71 3.71l-3.22 5.81C8.8 23.16.79 15.23 4.6 13.11Z'/> <path d='m10.5 9.5-1-2.29C9.2 6.48 8.8 6 8 6H4.5C2.79 6 2 6.5 2 8.5a7.71 7.71 0 0 0 2 4.83'/> <path d='M8 6c0-1.55.24-4-2-4-2 0-2.5 2.17-2.5 4'/> <path d='m14.5 13.5 2.29 1c.73.3 1.21.7 1.21 1.5v3.5c0 1.71-.5 2.5-2.5 2.5a7.71 7.71 0 0 1-4.83-2'/> <path d='M18 16c1.55 0 4-.24 4 2 0 2-2.17 2.5-4 2.5'/>","cup-soda":"<path d='m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8'/> <path d='M5 8h14'/> <path d='M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0'/> <path d='m12 8 1-6h2'/>",droplets:"<path d='M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z'/> <path d='M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97'/>",fish:"<path d='M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z'/> <path d='M18 12v.5'/> <path d='M16 17.93a9.77 9.77 0 0 1 0-11.86'/> <path d='M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33'/> <path d='M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4'/> <path d='m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98'/>","fish-symbol":"<path d='M2 16s9-15 20-4C11 23 2 8 2 8'/>",flame:"<path d='M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z'/>","flower-2":"<path d='M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1'/> <circle cx='12' cy='8' r='2'/> <path d='M12 10v12'/> <path d='M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z'/> <path d='M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z'/>",gem:"<path d='M6 3h12l4 6-10 13L2 9Z'/> <path d='M11 3 8 9l4 13 4-13-3-6'/> <path d='M2 9h20'/>",gift:"<rect x='3' y='8' width='18' height='4' rx='1'/> <path d='M12 8v13'/> <path d='M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7'/> <path d='M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5'/>",hand:"<path d='M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2'/> <path d='M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2'/> <path d='M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8'/> <path d='M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'/>",heart:"<path d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'/>",lock:"<rect width='18' height='11' x='3' y='11' rx='2' ry='2'/> <path d='M7 11V7a5 5 0 0 1 10 0v4'/>","log-out":"<path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'/> <polyline points='16 17 21 12 16 7'/> <line x1='21' x2='9' y1='12' y2='12'/>","map-pin":"<path d='M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0'/> <circle cx='12' cy='10' r='3'/>","message-circle":"<path d='M7.9 20A9 9 0 1 0 4 16.1L2 22Z'/>",minus:"<path d='M5 12h14'/>",mountain:"<path d='m8 3 4 8 5-5 5 15H2L8 3z'/>",navigation:"<polygon points='3 11 22 2 13 21 11 13 3 11'/>",package:"<path d='M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z'/> <path d='M12 22V12'/> <path d='m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7'/> <path d='m7.5 4.27 9 5.15'/>","paw-print":"<circle cx='11' cy='4' r='2'/> <circle cx='18' cy='8' r='2'/> <circle cx='20' cy='16' r='2'/> <path d='M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z'/>",plus:"<path d='M5 12h14'/> <path d='M12 5v14'/>",scroll:"<path d='M19 17V5a2 2 0 0 0-2-2H4'/> <path d='M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3'/>","scroll-text":"<path d='M15 12h-5'/> <path d='M15 8h-5'/> <path d='M19 17V5a2 2 0 0 0-2-2H4'/> <path d='M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3'/>",settings:"<path d='M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'/> <circle cx='12' cy='12' r='3'/>",shield:"<path d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'/>",shirt:"<path d='M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z'/>",soup:"<path d='M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z'/> <path d='M7 21h10'/> <path d='M19.5 12 22 6'/> <path d='M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62'/> <path d='M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62'/> <path d='M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62'/>",sparkles:"<path d='M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z'/> <path d='M20 3v4'/> <path d='M22 5h-4'/> <path d='M4 17v2'/> <path d='M5 18H3'/>",star:"<path d='M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z'/>",store:"<path d='m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7'/> <path d='M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8'/> <path d='M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4'/> <path d='M2 7h20'/> <path d='M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7'/>",sword:"<polyline points='14.5 17.5 3 6 3 3 6 3 17.5 14.5'/> <line x1='13' x2='19' y1='19' y2='13'/> <line x1='16' x2='20' y1='16' y2='20'/> <line x1='19' x2='21' y1='21' y2='19'/>",swords:"<polyline points='14.5 17.5 3 6 3 3 6 3 17.5 14.5'/> <line x1='13' x2='19' y1='19' y2='13'/> <line x1='16' x2='20' y1='16' y2='20'/> <line x1='19' x2='21' y1='21' y2='19'/> <polyline points='14.5 6.5 18 3 21 3 21 6 17.5 9.5'/> <line x1='5' x2='9' y1='14' y2='18'/> <line x1='7' x2='4' y1='17' y2='20'/> <line x1='3' x2='5' y1='19' y2='21'/>",target:"<circle cx='12' cy='12' r='10'/> <circle cx='12' cy='12' r='6'/> <circle cx='12' cy='12' r='2'/>","user-round":"<circle cx='12' cy='8' r='5'/> <path d='M20 21a8 8 0 0 0-16 0'/>",wand:"<path d='M15 4V2'/> <path d='M15 16v-2'/> <path d='M8 9h2'/> <path d='M20 9h2'/> <path d='M17.8 11.8 19 13'/> <path d='M15 9h.01'/> <path d='M17.8 6.2 19 5'/> <path d='m3 21 9-9'/> <path d='M12.2 6.2 11 5'/>","wand-sparkles":"<path d='m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72'/> <path d='m14 7 3 3'/> <path d='M5 6v4'/> <path d='M19 14v4'/> <path d='M10 2v2'/> <path d='M7 8H3'/> <path d='M21 16h-4'/> <path d='M11 3H9'/>",wind:"<path d='M12.8 19.6A2 2 0 1 0 14 16H2'/> <path d='M17.5 8a2.5 2.5 0 1 1 2 4H2'/> <path d='M9.8 4.4A2 2 0 1 1 11 8H2'/>",x:"<path d='M18 6 6 18'/> <path d='m6 6 12 12'/>"};function rx(){let i=null,t=null,e=0,n=!0,s=0,r=[0,2,4,7,9,12,14,16],a=[0,-3,5,7],o=()=>{if(i)return i;try{i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=0,t.connect(i.destination)}catch{}return i},l=(d,h,f,u,x="sine",b=t)=>{let m=i.createOscillator(),p=i.createGain();return m.type=x,m.frequency.value=d,p.gain.setValueAtTime(0,h),p.gain.linearRampToValueAtTime(u,h+.012),p.gain.exponentialRampToValueAtTime(1e-4,h+f),m.connect(p),p.connect(b),m.start(h),m.stop(h+f+.05),m},c=()=>{if(!i||!n||i.state!=="running")return;let d=i.currentTime+.05,h=a[(s/8|0)%4],f=u=>261.6*Math.pow(2,u/12);if(s%8===0&&(l(f(h-12),d,3.4,.1),l(f(h-5),d,3.4,.05)),s%2===0||Math.random()<.35){let u=h+r[Math.random()*r.length|0];l(f(u+12),d,1.3,.075,"triangle"),l(f(u+24),d,.7,.018)}s++};return{wake(){o()&&i.state!=="running"&&i.resume().catch(()=>{}),e||(e=setInterval(c,430)),t&&t.gain.setTargetAtTime(n?.5:0,i.currentTime,.4)},on(d){n=d,t&&t.gain.setTargetAtTime(d?.5:0,i.currentTime,.2),i&&!d?setTimeout(()=>{!n&&i&&i.suspend().catch(()=>{})},700):i&&d&&i.resume().catch(()=>{})},stop(){clearInterval(e),n=!1,i&&i.close().catch(()=>{}),i=null},fx(d){if(!i||i.state!=="running")return;let h=i.currentTime,f=i.destination,u=(x,b,m,p,E)=>{l(x,h,m,p,E,f).frequency.exponentialRampToValueAtTime(b,h+m)};d==="jump"?u(300,620,.16,.05,"sine"):d==="swing"?u(900,260,.12,.035,"triangle"):d==="hit"?u(420,130,.12,.08,"square"):d==="dash"?u(700,1500,.14,.035,"sine"):d==="ouch"?u(260,110,.25,.09,"sawtooth"):d==="boom"?(u(160,50,.5,.16,"sine"),u(1200,300,.35,.05,"triangle")):d==="pick"?[0,4,7].forEach((x,b)=>l(784*Math.pow(2,x/12),h+b*.05,.2,.045,"triangle",f)):d==="coin"?[0,5].forEach((x,b)=>l(988*Math.pow(2,x/12),h+b*.07,.3,.05,"triangle",f)):d==="ok"?[0,4,7,12].forEach((x,b)=>l(523*Math.pow(2,x/12),h+b*.07,.35,.05,"triangle",f)):d==="up"?[0,4,7,12,16,19].forEach((x,b)=>l(523*Math.pow(2,x/12),h+b*.08,.6,.06,"triangle",f)):d==="talk"?[0,3,1].forEach((x,b)=>l(520+x*60,h+b*.07,.08,.03,"sine",f)):d==="fire"?(u(180,60,.55,.13,"sawtooth"),u(900,120,.4,.05,"square")):d==="water"?(u(420,900,.3,.07,"sine"),u(980,300,.5,.05,"sine"),u(240,160,.5,.06,"triangle")):d==="wind"?(u(500,1700,.3,.045,"triangle"),u(1500,500,.45,.03,"sine")):d==="earth"?(u(110,38,.6,.2,"triangle"),u(300,60,.3,.08,"square")):d==="lvl"?[0,4,7,12,16,19,24].forEach((x,b)=>{l(523*Math.pow(2,x/12),h+b*.09,.9,.07,"triangle",f),l(261*Math.pow(2,x/12),h+b*.09,.7,.04,"sine",f)}):d==="tap"&&l(660,h,.07,.035,"sine",f)}}}var ax=`body:has(#rwWld:not(.hid)) :is(main,#rwPet,#rwPetBub,#rwWcOrb,#rwQOrb,#rwEvBub,#rwFanD,.fb-floating-nav,#mobileHeader){visibility:hidden!important}#rwWld{position:fixed;inset:0;z-index:9900;background:#0e0f12;color:#fff;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:inherit;--gl:rgba(24,26,31,.62);--ed:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.2);transition:opacity .35s;--t:env(safe-area-inset-top);--b:env(safe-area-inset-bottom);--l:env(safe-area-inset-left);--r:env(safe-area-inset-right)}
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
#rwWld .ol{display:none;font:600 13px/1.25 system-ui,inherit;color:#8bffb9;text-decoration:none;white-space:nowrap}#rwWld .ol.on{display:block}#rwWld .jn{position:absolute;left:50%;top:calc(172px + var(--t));translate:-50% 0;pointer-events:none;z-index:3}#rwWld.pc .jn,#rwWld.ls .jn{top:calc(62px + var(--t))}#rwWld .jn div{display:flex;align-items:center;gap:8px;max-width:min(84vw,420px);padding:9px 18px 9px 13px;border-radius:99px;font-size:14.5px;white-space:nowrap;background:rgba(22,40,46,.9);box-shadow:var(--ed),0 8px 26px rgba(0,0,0,.35);animation:rwJnI .4s cubic-bezier(.2,1.4,.4,1)}#rwWld .jn .out{background:rgba(44,34,44,.9)}#rwWld .jn i{flex:none;width:11px;height:11px;border-radius:50%;background:#5dffa1;box-shadow:0 0 12px #5dffa1}#rwWld .jn .out i{background:#ff9db0;box-shadow:none}#rwWld .jn b{overflow:hidden;text-overflow:ellipsis}#rwWld .jn .bye{opacity:0;transform:translateY(-14px);transition:.3s}@keyframes rwJnI{from{opacity:0;transform:translateY(-22px) scale(.8)}}#rwWld .fpz{display:flex;align-items:center;gap:15px;padding:12px 18px;border-radius:30px;background:rgba(122,130,255,.16)}#rwWld .fpz b{font-size:36px;line-height:1.1;font-variant-numeric:tabular-nums}#rwWld .fpz span{font-size:15px}#rwWld .fpz small{display:block;font-size:13.5px;line-height:1.45;color:#cdd4e0}#rwWld .sg{position:static;margin-bottom:0}#rwWld .sg button{font-size:14px;padding:0 3px}
#rwWld.sub{z-index:9280}#rwWld.sub>:not(canvas){opacity:0;pointer-events:none}#rwWld.sub>canvas{filter:blur(5px) brightness(.55)}#rwWld .mp{height:6px}#rwWld .mp i{background:linear-gradient(180deg,#9fd0ff,#4d8dff)}#rwWld .me{pointer-events:auto;cursor:pointer}#rwWld .skz{position:absolute;right:calc(14px + var(--r));bottom:calc(14px + var(--b));width:0;height:0}#rwWld .sb{position:absolute;width:58px;height:58px;padding:0;border-radius:50%;display:grid;place-items:center;touch-action:none;background:radial-gradient(circle at 35% 28%,color-mix(in srgb,var(--d) 70%,#fff),var(--c) 46%,color-mix(in srgb,var(--c) 45%,#0b0d18));box-shadow:inset 0 0 0 2px rgba(255,255,255,.35),0 6px 18px color-mix(in srgb,var(--c) 45%,transparent);transition:scale .16s cubic-bezier(.3,1.6,.5,1),filter .2s}#rwWld .s0{right:118px;bottom:6px}#rwWld .s1{right:104px;bottom:76px}#rwWld .s2{right:44px;bottom:118px}#rwWld .s3{right:-4px;bottom:180px;width:54px;height:54px}#rwWld .sb svg{width:27px;height:27px;filter:drop-shadow(0 1px 3px rgba(0,0,0,.55))}#rwWld .kn{display:grid;place-items:center;transition:transform .12s}#rwWld .aim .kn{transition:none}#rwWld .sb.aim{scale:1.18;box-shadow:inset 0 0 0 3px #fff,0 0 0 9px color-mix(in srgb,var(--c) 32%,transparent),0 0 34px var(--c)}#rwWld .sb::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid var(--d);opacity:0}#rwWld .sb.aim::after{animation:rwSbR .8s ease-out infinite}@keyframes rwSbR{from{opacity:.9;transform:scale(.9)}to{opacity:0;transform:scale(1.5)}}#rwWld .cd{position:absolute;inset:0;border-radius:50%;background:conic-gradient(rgba(6,8,16,.8) calc(var(--p,0)*360deg),transparent 0)}#rwWld .sb b{position:absolute;inset:0;display:grid;place-items:center;font:800 19px/1 system-ui;text-shadow:0 2px 5px #000}#rwWld .cdn .kn{opacity:.35}#rwWld .lo:not(.cdn){filter:saturate(.35) brightness(.7)}#rwWld .lk{filter:grayscale(.9) brightness(.65)}#rwWld .sb.no{animation:rwSbN .3s}@keyframes rwSbN{25%{translate:-5px 0}75%{translate:5px 0}}
#rwWld .cnc{position:absolute;left:50%;top:calc(24% + var(--t));translate:-50% 0;display:none;place-items:center;width:66px;height:66px;border-radius:50%;background:rgba(24,26,36,.75);box-shadow:var(--ed);z-index:3;pointer-events:none}#rwWld .cnc.on{display:grid}#rwWld .cnc.hot{scale:1.2;background:#d6433c}#rwWld .pwr{position:absolute;left:50%;top:62%;translate:-50% 0;width:130px;height:12px;border-radius:9px;background:rgba(0,0,0,.5);box-shadow:var(--ed);overflow:hidden;opacity:0;transition:opacity .12s;pointer-events:none}#rwWld .pwr.on{opacity:1}#rwWld .pwr i{position:absolute;inset:0 auto 0 0;border-radius:9px;background:linear-gradient(90deg,#8be9ff,#ffd166)}#rwWld .pwr.mx i{background:linear-gradient(90deg,#ffd166,#ff6b3d);animation:rwSbG .3s infinite alternate}@keyframes rwSbG{to{filter:brightness(1.5)}}#rwWld .at.hold{scale:1.12;box-shadow:inset 0 0 0 3px #fff,0 0 30px #6fa8ff}
#rwWld .pbr{position:absolute;left:calc(64px + var(--l));top:calc(86px + var(--t));display:flex;align-items:center;gap:7px;padding:4px 11px;border-radius:99px;background:rgba(24,26,31,.6);pointer-events:none;font-size:13px}#rwWld .pbr b{max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;color:#ffe9a8}#rwWld .pbr .br{width:74px;height:8px;margin:0}#rwWld .pbr .br i{background:linear-gradient(180deg,#ffc7e1,#f46fae)}#rwWld .pbr em{font-style:normal;font-size:13px;font-variant-numeric:tabular-nums}#rwWld .pbr.dn{opacity:.65}#rwWld .qs{top:calc(120px + var(--t))}#rwWld .dot{display:none;position:absolute;right:2px;top:2px;width:13px;height:13px;border-radius:50%;background:#ff5a6e;box-shadow:0 0 0 2px #1b1d25}#rwWld .dot.on{display:block}#rwWld .side .ib{position:relative}
#rwWld .lot{position:absolute;left:calc(12px + var(--l));bottom:calc(232px + var(--b));display:flex;flex-direction:column;gap:5px;pointer-events:none}#rwWld .lot div{display:flex;align-items:center;gap:7px;align-self:flex-start;padding:5px 13px 5px 8px;border-radius:99px;font-size:13.5px;background:rgba(18,20,28,.72);animation:rwLoI .3s cubic-bezier(.2,1.3,.4,1)}#rwWld .lot .bye{opacity:0;translate:-24px 0;transition:.35s}#rwWld .lot svg{width:17px;height:17px}@keyframes rwLoI{from{opacity:0;transform:translateX(-26px)}}
#rwWld .lvc,#rwWld .rwd{position:absolute;left:50%;top:calc(17% + var(--t));translate:-50% 0;z-index:4;display:none;place-items:center;width:min(300px,82vw);pointer-events:none}#rwWld .lvc.on,#rwWld .rwd{display:grid;animation:rwLvI .6s cubic-bezier(.2,1.5,.35,1)}@keyframes rwLvI{from{opacity:0;transform:scale(.4) translateY(30px)}}#rwWld .rwd.bye{opacity:0;transform:translateY(-26px);transition:.45s}#rwWld .ry{position:absolute;width:330px;height:330px;border-radius:50%;background:repeating-conic-gradient(rgba(255,214,110,.34) 0 8deg,transparent 8deg 22deg);-webkit-mask:radial-gradient(circle,#000 18%,transparent 66%);mask:radial-gradient(circle,#000 18%,transparent 66%);animation:rwLvR 9s linear infinite}@keyframes rwLvR{to{rotate:360deg}}#rwWld .lvc>div,#rwWld .rwd>div{position:relative;width:100%;padding:15px 18px 17px;border-radius:34px;text-align:center;background:radial-gradient(240px 130px at 50% 0,rgba(255,206,92,.5),transparent),rgba(28,27,48,.93);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 18px 50px rgba(0,0,0,.45)}#rwWld .lvc small,#rwWld .rwd small{font-size:15px;color:#ffe6a3}#rwWld .lvc b{display:block;font-size:54px;line-height:1.05;background:linear-gradient(180deg,#fff,#ffcf5e);-webkit-background-clip:text;background-clip:text;color:transparent}#rwWld .lvc p{margin:3px 0 11px;font-size:14.5px}#rwWld .lvc button{pointer-events:auto;min-height:46px;padding:0 25px;border-radius:99px;font-size:15px;font-weight:600;background:linear-gradient(180deg,#5a63e0,#3f46b8)}#rwWld .rwd b{display:block;margin:1px 0 8px;font-size:22px}#rwWld .rwd ul{display:grid;gap:5px;margin:0;padding:0;list-style:none}#rwWld .rwd li{display:flex;align-items:center;gap:9px;padding:7px 14px;border-radius:99px;font-size:14.5px;background:rgba(255,255,255,.1)}#rwWld .rwd svg{width:19px;height:19px}
#rwWld .fx .crt{font-size:27px;color:#ffd84d}#rwWld .fx .e-fire{color:#ff9a62}#rwWld .fx .e-water{color:#8fd8ff}#rwWld .fx .e-wind{color:#a5ffd9}#rwWld .fx .e-earth{color:#ffd59a}#rwWld .hrc{display:flex;align-items:center;gap:14px;padding:14px;border-radius:30px;background:linear-gradient(100deg,color-mix(in srgb,var(--c) 30%,transparent),rgba(255,255,255,.06))}#rwWld .hrc>div{flex:1;min-width:0}#rwWld .hrc b{font-size:17px}#rwWld .hrc small{display:block;font-size:13.5px;color:#d2d8e4}#rwWld .hrc .br{width:100%;height:9px}#rwWld .big.gh{background:rgba(255,255,255,.12)}#rwWld .me2{box-shadow:inset 0 0 0 2px #8f97ff}#rwWld .it button{flex:none}#rwWld .chp{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}#rwWld .chp button{min-height:44px;padding:0 15px;border-radius:99px;font-size:14px;background:rgba(255,255,255,.1)}#rwWld .chp .on{background:linear-gradient(180deg,#5a63e0,#3f46b8);font-weight:600}#rwWld .lkd{opacity:.5}#rwWld .lc{position:absolute;left:7px;top:6px}#rwWld .lc svg{width:15px!important;height:15px!important}#rwWld .stp{align-items:center}#rwWld .stp b{min-width:34px;text-align:center;font-size:18px}#rwWld .stp button{min-width:46px;padding:0 12px}#rwWld .lkb{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:99px;font-size:14px;color:#cdd4e0!important;background:rgba(255,255,255,.07)}#rwWld .lkb svg{width:16px;height:16px}#rwWld .sl .cl .dtc{margin:0}#rwWld .sbr{position:sticky;bottom:0;z-index:2;padding-top:4px;background:linear-gradient(transparent,#17181f 40%)}#rwWld .sl+.dt{margin-top:11px}
#rwWld .mpz{position:relative;width:100%;aspect-ratio:1;border-radius:50%;background:#26344a;box-shadow:inset 0 0 0 3px rgba(255,255,255,.25)}#rwWld .mpz img{width:100%;height:100%;border-radius:50%}#rwWld .mpz>*:not(img){position:absolute;translate:-50% -50%}#rwWld .np{width:8px;height:8px;border-radius:50%;background:#bff5dd;box-shadow:0 0 0 1.5px #1b3a2e}#rwWld .gt3{width:12px;height:12px;border-radius:50%;background:#c4b5fd;box-shadow:0 0 10px #a78bfa}#rwWld .bs3{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#c43d4b}#rwWld .bs3 svg{width:15px;height:15px}#rwWld .me3{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#fff;color:#2f62e0;box-shadow:0 0 0 5px rgba(255,255,255,.3)}#rwWld .me3 svg{width:18px;height:18px;rotate:-45deg}#rwWld .pl3{display:grid;justify-items:center;min-width:50px;min-height:50px;align-content:center;padding:0;background:none;filter:drop-shadow(0 2px 4px rgba(0,0,0,.7))}#rwWld .pl3 svg{width:28px;height:28px;padding:5px;border-radius:50%;background:#59606f}#rwWld .pl3.on svg{background:#2f7bf0}#rwWld .pl3 span{font-size:13px;font-weight:600;white-space:nowrap;text-shadow:0 1px 3px #000,0 0 6px #000}
#rwWld .ab.dg,#rwWld .ab.jp{width:48px;height:48px}#rwWld .ab.dg{right:62px;bottom:168px;left:auto;top:auto}#rwWld .ab.jp{right:122px;bottom:134px;left:auto;top:auto}#rwWld .btns{width:230px;height:236px}
@media(min-width:760px) and (min-height:481px){#rwWld .sb{width:66px;height:66px}#rwWld .s0{right:132px}#rwWld .s1{right:118px;bottom:86px}#rwWld .s2{right:48px;bottom:134px}#rwWld .s3{right:-4px;bottom:206px;width:60px;height:60px}#rwWld .ab.dg{right:70px;bottom:204px}#rwWld .ab.jp{right:142px;bottom:160px}#rwWld .lot{bottom:calc(200px + var(--b))}}#rwWld.ls .qs{top:calc(118px + var(--t))}@media(max-height:480px){#rwWld .lot{bottom:calc(84px + var(--b));left:calc(150px + var(--l))}#rwWld.ls .qs div:nth-child(n+3){display:none}#rwWld .lvc,#rwWld .rwd{top:calc(8px + var(--t))}#rwWld .lvc b{font-size:36px}#rwWld .rwd ul{grid-template-columns:1fr 1fr}#rwWld .rwd{width:min(420px,60vw)}}
#rwWld .tips{position:absolute;left:50%;bottom:calc(228px + var(--b));translate:-50% 0;width:max-content;max-width:86vw;padding:9px 18px;border-radius:24px;font-size:15px;line-height:1.4;text-align:center;background:rgba(24,26,31,.84);box-shadow:var(--ed);opacity:0;transform:translateY(8px);transition:.25s;pointer-events:none}#rwWld .tips.on{opacity:1;transform:none}#rwWld.pc .tips{bottom:60px}
#rwWld .fx{position:absolute;inset:0;pointer-events:none;overflow:hidden}#rwWld .fx span{position:absolute;left:0;top:0;font-weight:800;font-size:19px;white-space:nowrap;text-shadow:0 0 4px #000,0 2px 3px rgba(0,0,0,.8)}#rwWld .fx .pet{color:#ffe08a}#rwWld .fx .bad{color:#ff8b9f}#rwWld .fx .xp{color:#a9d2ff;font-size:14px}#rwWld .fx .it{color:#b9ffd9;font-size:15px}#rwWld .fx .rw{color:#ffd166;font-size:17px}
#rwWld .fade{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(circle at 50% 42%,#2a2e3b,#0e0f12 72%);opacity:0;pointer-events:none;transition:opacity .6s}#rwWld .fade.on{opacity:1;pointer-events:auto}#rwWld .ld{text-align:center;padding:0 24px}#rwWld .ld u{display:block;width:74px;height:74px;margin:0 auto 18px;border-radius:50%;background:conic-gradient(#c4b5fd,#7dd3fc,#ffd166,#c4b5fd);-webkit-mask:radial-gradient(circle,transparent 54%,#000 56%);mask:radial-gradient(circle,transparent 54%,#000 56%);animation:rwWs 1.1s linear infinite}@keyframes rwWs{to{rotate:360deg}}#rwWld .ld b{display:block;font-size:26px}#rwWld .ld span{font-size:15px;color:#d5dae4}#rwWld.ow::after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 90px rgba(255,60,90,.65)}#rwWld.ph>*:not(canvas){visibility:hidden}
@media(max-height:480px){#rwWld .map{width:78px;height:78px}#rwWld .side{top:calc(10px + var(--t));right:calc(100px + var(--r));flex-direction:row}#rwWld .arw{top:calc(66px + var(--t))}#rwWld .boss{top:calc(100px + var(--t))}#rwWld .tips{bottom:24px}#rwWld .zone{top:20%}}
@media(min-width:760px) and (min-height:481px){#rwWld .map{width:140px;height:140px}#rwWld .side{top:calc(164px + var(--t))}#rwWld .arw{top:calc(20px + var(--t))}#rwWld .boss{top:calc(66px + var(--t))}#rwWld .br{width:170px}#rwWld .nm{max-width:170px}}
@media(prefers-reduced-motion:reduce){#rwWld .zone.on{animation-duration:2.8s}#rwWld .dlg{transition:opacity .2s}}`;export{qx as start};
