/* RealWorld แดนพเนจร • three.js r170 (MIT, threejs.org) • Lucide (ISC) • ต้นฉบับอยู่ที่ tools/world3d */
var mc="170";var Bu=0,Yc=1,ku=2;var Xa=1,gc=2,li=3,Ni=0,pn=1,yn=2,Li=0,Ps=1,ua=2,Zc=3,Jc=4,Vu=5,$i=100,Hu=101,Wu=102,Gu=103,Xu=104,qu=200,Yu=201,Zu=202,Ju=203,Wo=204,Go=205,$u=206,Ku=207,ju=208,Qu=209,td=210,ed=211,nd=212,id=213,sd=214,Xo=0,qo=1,Yo=2,Ns=3,Zo=4,Jo=5,$o=6,Ko=7,xc=0,rd=1,ad=2,Di=0,od=1,ld=2,cd=3,hd=4,ud=5,dd=6,fd=7;var eu=300,Fs=301,zs=302,jo=303,Qo=304,qa=306,tl=1e3,ji=1001,el=1002,Fn=1003,pd=1004;var Pr=1005;var Qn=1006,oo=1007;var Qi=1008;var di=1009,nu=1010,iu=1011,gr=1012,vc=1013,ts=1014,ti=1015,Sr=1016,_c=1017,yc=1018,Os=1020,su=35902,ru=1021,au=1022,Zn=1023,ou=1024,lu=1025,Ls=1026,Bs=1027,bc=1028,Mc=1029,cu=1030,wc=1031;var Sc=1033,aa=33776,oa=33777,la=33778,ca=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37808,hl=37809,ul=37810,dl=37811,fl=37812,pl=37813,ml=37814,gl=37815,xl=37816,vl=37817,_l=37818,yl=37819,bl=37820,Ml=37821,ha=36492,wl=36494,Sl=36495,hu=36283,Tl=36284,El=36285,Al=36286;var da=2300,Cl=2301,lo=2302,$c=2400,Kc=2401,jc=2402;var md=3200,gd=3201;var uu=0,xd=1,Ii="",Mn="srgb",qs="srgb-linear",Ya="linear",Ne="srgb";var us=7680;var Qc=519,vd=512,_d=513,yd=514,du=515,bd=516,Md=517,wd=518,Sd=519,Rl=35044;var th="300 es",hi=2e3,fa=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var co=Math.PI/180,Il=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function ho(i,t,e){return(1-e)*i+e*t}function jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],v=n[8],y=s[0],m=s[3],p=s[6],T=s[1],S=s[4],w=s[7],H=s[2],L=s[5],z=s[8];return r[0]=a*y+o*T+l*H,r[3]=a*m+o*S+l*L,r[6]=a*p+o*w+l*z,r[1]=c*y+u*T+h*H,r[4]=c*m+u*S+h*L,r[7]=c*p+u*w+h*z,r[2]=f*y+d*T+v*H,r[5]=f*m+d*S+v*L,r[8]=f*p+d*w+v*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,v=e*h+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=h*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(uo.makeScale(t,e)),this}rotate(t){return this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uo=new me;function fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=pa("canvas");return i.style.display="block",i}var eh={};function ur(i){i in eh||(eh[i]=!0,console.warn(i))}function Ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ce={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ne&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ne&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?Ya:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nh=[.64,.33,.3,.6,.15,.06],ih=[.2126,.7152,.0722],sh=[.3127,.329],rh=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce.define({[qs]:{primaries:nh,whitePoint:sh,transfer:Ya,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:nh,whitePoint:sh,transfer:Ne,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}});var ds,Pl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ds===void 0&&(ds=pa("canvas")),ds.width=t.width,ds.height=t.height;let n=ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Id=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fo(s[a].image)):r.push(fo(s[a]))}else r=fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pd=0,wn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ji,s=ji,r=Qn,a=Qi,o=Zn,l=di,c=i.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ui(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tl:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tl:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=eu;wn.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],v=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,w=(d+1)/2,H=(p+1)/2,L=(u+f)/4,z=(h+y)/4,I=(v+m)/4;return S>w&&S>H?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=L/n,r=z/n):w>H?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=L/s,r=I/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=z/r,s=I/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-v)*(m-v)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-v)/T,this.y=(h-y)/T,this.z=(f-u)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],v=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=v,t[e+3]=y;return}if(h!==y||l!==f||c!==d||u!==v){let m=1-o,p=l*f+c*d+u*v+h*y,T=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let H=Math.sqrt(S),L=Math.atan2(H,p*T);m=Math.sin(m*L)/H,o=Math.sin(o*L)/H}let w=o*T;if(l=l*m+f*w,c=c*m+d*w,u=u*m+v*w,h=h*m+y*w,m===1-o){let H=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=H,c*=H,u*=H,h*=H}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return t[e]=o*v+u*h+l*d-c*f,t[e+1]=l*v+u*f+c*h-o*d,t[e+2]=c*v+u*d+o*f-l*h,t[e+3]=u*v-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"YZX":this._x=f*u*h+c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h-f*d*v;break;case"XZY":this._x=f*u*h-c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new B,oh=new zn,pi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Dr.subVectors(this.max,nr),fs.subVectors(t.a,nr),ps.subVectors(t.b,nr),ms.subVectors(t.c,nr),Si.subVectors(ps,fs),Ti.subVectors(ms,ps),Wi.subVectors(fs,ms);let e=[0,-Si.z,Si.y,0,-Ti.z,Ti.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,Ti.z,0,-Ti.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-Ti.y,Ti.x,0,-Wi.y,Wi.x,0];return!mo(e,fs,ps,ms,Dr)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,fs,ps,ms,Dr))?!1:(Ur.crossVectors(Si,Ti),e=[Ur.x,Ur.y,Ur.z],mo(e,fs,ps,ms,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new B,new B,new B,new B,new B,new B,new B,new B],Xn=new B,Lr=new pi,fs=new B,ps=new B,ms=new B,Si=new B,Ti=new B,Wi=new B,nr=new B,Dr=new B,Ur=new B,Gi=new B;function mo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),u=n.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ld=new pi,ir=new B,go=new B,zi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(go)),this.expandByPoint(ir.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new B,xo=new B,Nr=new B,Ei=new B,vo=new B,Fr=new B,_o=new B,xa=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xo.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(xo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Nr),o=Ei.dot(this.direction),l=-Ei.dot(Nr),c=Ei.lengthSq(),u=Math.abs(1-a*a),h,f,d,v;if(u>0)if(h=a*l-o,f=a*o-l,v=r*u,h>=0)if(f>=-v)if(f<=v){let y=1/u;h*=y,f*=y,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xo).addScaledVector(Nr,f),d}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){vo.subVectors(e,t),Fr.subVectors(n,t),_o.crossVectors(vo,Fr);let a=this.direction.dot(_o),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,t);let l=o*this.direction.dot(Fr.crossVectors(Ei,Fr));if(l<0)return null;let c=o*this.direction.dot(vo.cross(Ei));if(c<0||l+c>a)return null;let u=-o*Ei.dot(_o);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(t,e,n,s,r,a,o,l,c,u,h,f,d,v,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,d,v,y,m)}set(t,e,n,s,r,a,o,l,c,u,h,f,d,v,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=v,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,v=o*u,y=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+v*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=v+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,v=c*u,y=c*h;e[0]=f+y*o,e[4]=v*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-v,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,v=c*u,y=c*h;e[0]=f-y*o,e[4]=-a*h,e[8]=v+d*o,e[1]=d+v*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,v=o*u,y=o*h;e[0]=l*u,e[4]=v*c-d,e[8]=f*c+y,e[1]=l*h,e[5]=y*c+f,e[9]=d*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=y-f*h,e[8]=v*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+v,e[10]=f-y*h}else if(t.order==="XZY"){let f=a*l,d=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+y,e[5]=a*u,e[9]=d*h-v,e[2]=v*h-d,e[6]=o*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Ud)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ai.crossVectors(n,Un),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ai.crossVectors(n,Un)),Ai.normalize(),zr.crossVectors(Un,Ai),s[0]=Ai.x,s[4]=zr.x,s[8]=Un.x,s[1]=Ai.y,s[5]=zr.y,s[9]=Un.y,s[2]=Ai.z,s[6]=zr.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],v=n[2],y=n[6],m=n[10],p=n[14],T=n[3],S=n[7],w=n[11],H=n[15],L=s[0],z=s[4],I=s[8],M=s[12],_=s[1],N=s[5],Z=s[9],J=s[13],g=s[2],Y=s[6],G=s[10],gt=s[14],et=s[3],Ft=s[7],Ut=s[11],qt=s[15];return r[0]=a*L+o*_+l*g+c*et,r[4]=a*z+o*N+l*Y+c*Ft,r[8]=a*I+o*Z+l*G+c*Ut,r[12]=a*M+o*J+l*gt+c*qt,r[1]=u*L+h*_+f*g+d*et,r[5]=u*z+h*N+f*Y+d*Ft,r[9]=u*I+h*Z+f*G+d*Ut,r[13]=u*M+h*J+f*gt+d*qt,r[2]=v*L+y*_+m*g+p*et,r[6]=v*z+y*N+m*Y+p*Ft,r[10]=v*I+y*Z+m*G+p*Ut,r[14]=v*M+y*J+m*gt+p*qt,r[3]=T*L+S*_+w*g+H*et,r[7]=T*z+S*N+w*Y+H*Ft,r[11]=T*I+S*Z+w*G+H*Ut,r[15]=T*M+S*J+w*gt+H*qt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],v=t[3],y=t[7],m=t[11],p=t[15];return v*(+r*l*h-s*c*h-r*o*f+n*c*f+s*o*d-n*l*d)+y*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*u-r*l*u)+m*(+e*c*h-e*o*d-r*a*h+n*a*d+r*o*u-n*c*u)+p*(-s*o*u-e*l*h+e*o*f+s*a*h-n*a*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],v=t[12],y=t[13],m=t[14],p=t[15],T=h*m*c-y*f*c+y*l*d-o*m*d-h*l*p+o*f*p,S=v*f*c-u*m*c-v*l*d+a*m*d+u*l*p-a*f*p,w=u*y*c-v*h*c+v*o*d-a*y*d-u*o*p+a*h*p,H=v*h*l-u*y*l-v*o*f+a*y*f+u*o*m-a*h*m,L=e*T+n*S+s*w+r*H;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=T*z,t[1]=(y*f*r-h*m*r-y*s*d+n*m*d+h*s*p-n*f*p)*z,t[2]=(o*m*r-y*l*r+y*s*c-n*m*c-o*s*p+n*l*p)*z,t[3]=(h*l*r-o*f*r-h*s*c+n*f*c+o*s*d-n*l*d)*z,t[4]=S*z,t[5]=(u*m*r-v*f*r+v*s*d-e*m*d-u*s*p+e*f*p)*z,t[6]=(v*l*r-a*m*r-v*s*c+e*m*c+a*s*p-e*l*p)*z,t[7]=(a*f*r-u*l*r+u*s*c-e*f*c-a*s*d+e*l*d)*z,t[8]=w*z,t[9]=(v*h*r-u*y*r-v*n*d+e*y*d+u*n*p-e*h*p)*z,t[10]=(a*y*r-v*o*r+v*n*c-e*y*c-a*n*p+e*o*p)*z,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*d-e*o*d)*z,t[12]=H*z,t[13]=(u*y*s-v*h*s+v*n*f-e*y*f-u*n*m+e*h*m)*z,t[14]=(v*o*s-a*y*s-v*n*l+e*y*l+a*n*m-e*o*m)*z,t[15]=(a*h*s-u*o*s+u*n*l-e*h*l-a*n*f+e*o*f)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,v=r*h,y=a*u,m=a*h,p=o*h,T=l*c,S=l*u,w=l*h,H=n.x,L=n.y,z=n.z;return s[0]=(1-(y+p))*H,s[1]=(d+w)*H,s[2]=(v-S)*H,s[3]=0,s[4]=(d-w)*L,s[5]=(1-(f+p))*L,s[6]=(m+T)*L,s[7]=0,s[8]=(v+S)*z,s[9]=(m-T)*z,s[10]=(1-(f+y))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),a=gs.set(s[4],s[5],s[6]).length(),o=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);let c=1/r,u=1/a,h=1/o;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,e.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=hi){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),d,v;if(o===hi)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===fa)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hi){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(a-r),f=(e+t)*c,d=(n+s)*u,v,y;if(o===hi)v=(a+r)*h,y=-2*h;else if(o===fa)v=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gs=new B,qn=new Se,Dd=new B(0,0,0),Ud=new B(1,1,1),Ai=new B,zr=new B,Un=new B,lh=new Se,ch=new zn,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,hh=new B,xs=new zn,ri=new Se,Or=new B,sr=new B,Fd=new B,zd=new zn,uh=new B(1,0,0),dh=new B(0,1,0),fh=new B(0,0,1),ph={type:"added"},Od={type:"removed"},vs={type:"childadded",child:null},yo={type:"childremoved",child:null},ln=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new bn,n=new zn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new me}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Or.copy(t):Or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(sr,Or,this.up):ri.lookAt(Or,sr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ri),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new B(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new B,ai=new B,bo=new B,oi=new B,_s=new B,ys=new B,mh=new B,Mo=new B,wo=new B,So=new B,To=new Ze,Eo=new Ze,Ao=new Ze,Pi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),ai.subVectors(n,e),bo.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(ai),l=Yn.dot(bo),c=ai.dot(ai),u=ai.dot(bo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return To.setScalar(0),Eo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,n),Ao.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(Ao,r.z),a}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),ai.subVectors(t,e),Yn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Yn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,n),ys.subVectors(r,n),Mo.subVectors(t,n);let l=_s.dot(Mo),c=ys.dot(Mo);if(l<=0&&c<=0)return e.copy(n);wo.subVectors(t,s);let u=_s.dot(wo),h=ys.dot(wo);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(_s,a);So.subVectors(t,r);let d=_s.dot(So),v=ys.dot(So);if(v>=0&&d<=v)return e.copy(r);let y=d*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(ys,o);let m=u*v-d*h;if(m<=0&&h-u>=0&&d-v>=0)return mh.subVectors(r,s),o=(h-u)/(h-u+(d-v)),e.copy(s).addScaledVector(mh,o);let p=1/(m+y+f);return a=y*p,o=f*p,e.copy(n).addScaledVector(_s,a).addScaledVector(ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Br={h:0,s:0,l:0};function Co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Td(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Co(a,r,t+1/3),this.g=Co(a,r,t),this.b=Co(a,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Ce.fromWorkingColorSpace(fn.copy(this),t),Math.round(an(fn.r*255,0,255))*65536+Math.round(an(fn.g*255,0,255))*256+Math.round(an(fn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Mn){Ce.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Br);let n=ho(Ci.h,Br.h,e),s=ho(Ci.s,Br.s,e),r=ho(Ci.l,Br.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ae;ae.NAMES=pu;var Bd=0,mi=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ui(),this.name="",this.blending=Ps,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Go,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gi=class extends mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ke=new B,kr=new Xt,Ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}};var _a=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ya=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=0,Hn=new Se,Ro=new ln,bs=new B,Nn=new pi,rr=new pi,en=new B,Xe=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fu(t)?ya:_a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Nn.min,rr.min),Nn.expandByPoint(en),en.addVectors(Nn.max,rr.max),Nn.expandByPoint(en)):(Nn.expandByPoint(rr.min),Nn.expandByPoint(rr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)en.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(t,c),en.add(bs)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new B,l[I]=new B;let c=new B,u=new B,h=new B,f=new Xt,d=new Xt,v=new Xt,y=new B,m=new B;function p(I,M,_){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),v.fromBufferAttribute(r,_),u.sub(c),h.sub(c),d.sub(f),v.sub(f);let N=1/(d.x*v.y-v.x*d.y);isFinite(N)&&(y.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(N),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(N),o[I].add(y),o[M].add(y),o[_].add(y),l[I].add(m),l[M].add(m),l[_].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,M=T.length;I<M;++I){let _=T[I],N=_.start,Z=_.count;for(let J=N,g=N+Z;J<g;J+=3)p(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let S=new B,w=new B,H=new B,L=new B;function z(I){H.fromBufferAttribute(s,I),L.copy(H);let M=o[I];S.copy(M),S.sub(H.multiplyScalar(H.dot(M))).normalize(),w.crossVectors(L,M);let N=w.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,N)}for(let I=0,M=T.length;I<M;++I){let _=T[I],N=_.start,Z=_.count;for(let J=N,g=N+Z;J<g;J+=3)z(t.getX(J+0)),z(t.getX(J+1)),z(t.getX(J+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,h=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let v=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,v=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let p=0;p<u;p++)f[v++]=c[d++]}return new Ge(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gh=new Se,Xi=new xa,Vr=new zi,xh=new B,Hr=new B,Wr=new B,Gr=new B,Io=new B,Xr=new B,vh=new B,qr=new B,Je=class extends ln{constructor(t=new Xe,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Io.fromBufferAttribute(h,t),a?Xr.addScaledVector(Io,u):Xr.addScaledVector(Io.sub(e),u))}e.add(Xr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Vr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Vr,xh)===null||Xi.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let m=f[v],p=a[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let w=T,H=S;w<H;w+=3){let L=o.getX(w),z=o.getX(w+1),I=o.getX(w+2);s=Yr(this,p,t,n,c,u,h,L,z,I),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=v,p=y;m<p;m+=3){let T=o.getX(m),S=o.getX(m+1),w=o.getX(m+2);s=Yr(this,a,t,n,c,u,h,T,S,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let m=f[v],p=a[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=T,H=S;w<H;w+=3){let L=w,z=w+1,I=w+2;s=Yr(this,p,t,n,c,u,h,L,z,I),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=v,p=y;m<p;m+=3){let T=m,S=m+1,w=m+2;s=Yr(this,a,t,n,c,u,h,T,S,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vd(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ni,o),l===null)return null;qr.copy(o),qr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qr);return c<e.near||c>e.far?null:{distance:c,point:qr.clone(),object:i}}function Yr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Hr),i.getVertexPosition(l,Wr),i.getVertexPosition(c,Gr);let u=Vd(i,t,e,n,Hr,Wr,Gr,vh);if(u){let h=new B;Pi.getBarycoord(vh,Hr,Wr,Gr,h),s&&(u.uv=Pi.getInterpolatedAttribute(s,o,l,c,h,new Xt)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,o,l,c,h,new Xt)),a&&(u.normal=Pi.getInterpolatedAttribute(a,o,l,c,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};Pi.getNormal(Hr,Wr,Gr,f.normal),u.face=f,u.barycoord=h}return u}var es=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function v(y,m,p,T,S,w,H,L,z,I,M){let _=w/z,N=H/I,Z=w/2,J=H/2,g=L/2,Y=z+1,G=I+1,gt=0,et=0,Ft=new B;for(let Ut=0;Ut<G;Ut++){let qt=Ut*N-J;for(let jt=0;jt<Y;jt++){let le=jt*_-Z;Ft[y]=le*T,Ft[m]=qt*S,Ft[p]=g,c.push(Ft.x,Ft.y,Ft.z),Ft[y]=0,Ft[m]=0,Ft[p]=L>0?1:-1,u.push(Ft.x,Ft.y,Ft.z),h.push(jt/z),h.push(1-Ut/I),gt+=1}}for(let Ut=0;Ut<I;Ut++)for(let qt=0;qt<z;qt++){let jt=f+qt+Y*Ut,le=f+qt+Y*(Ut+1),ct=f+(qt+1)+Y*(Ut+1),St=f+(qt+1)+Y*Ut;l.push(jt,le,St),l.push(le,ct,St),et+=6}o.addGroup(d,et,M),d+=et,f+=gt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Wd={clone:ks,merge:vn},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ba=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new B,_h=new Xt,yh=new Xt,_n=class extends ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,_h,yh),e.subVectors(yh,_h)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,ws=1,Ul=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Ms,ws,t,e);s.layers=this.layers,this.add(s);let r=new _n(Ms,ws,t,e);r.layers=this.layers,this.add(r);let a=new _n(Ms,ws,t,e);a.layers=this.layers,this.add(a);let o=new _n(Ms,ws,t,e);o.layers=this.layers,this.add(o);let l=new _n(Ms,ws,t,e);l.layers=this.layers,this.add(l);let c=new _n(Ms,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ma=class extends wn{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nl=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Li});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Qn),new Ul(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Po=new B,qd=new B,Yd=new me,ci=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Po.subVectors(n,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yd.getNormalMatrix(t),s=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new zi,Zr=new B,xr=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],v=s[9],y=s[10],m=s[11],p=s[12],T=s[13],S=s[14],w=s[15];if(n[0].setComponents(l-r,f-c,m-d,w-p).normalize(),n[1].setComponents(l+r,f+c,m+d,w+p).normalize(),n[2].setComponents(l+a,f+u,m+v,w+T).normalize(),n[3].setComponents(l-a,f-u,m-v,w-T).normalize(),n[4].setComponents(l-o,f-h,m-y,w-S).normalize(),e===hi)n[5].setComponents(l+o,f+h,m+y,w+S).normalize();else if(e===fa)n[5].setComponents(o,h,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zd(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<h.length;d++){let v=h[f],y=h[d];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,v=h.length;d<v;d++){let y=h[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Vs=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],v=[],y=[],m=[];for(let p=0;p<u;p++){let T=p*f-a;for(let S=0;S<c;S++){let w=S*h-r;v.push(w,-T,0),y.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let S=T+c*p,w=T+c*(p+1),H=T+1+c*(p+1),L=T+1+c*p;d.push(S,w,L),d.push(w,H,L)}this.setIndex(d),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$d=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sf=`#ifdef USE_BATCHING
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
#endif`,rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cf=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_f=`#define PI 3.141592653589793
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
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vf=`uniform bool receiveShadow;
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
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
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
#endif`,Zf=`struct PhysicalMaterial {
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
}`,Jf=`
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$p=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,vm=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,Mm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Am=`uniform float rotation;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Jd,alphahash_pars_fragment:$d,alphamap_fragment:Kd,alphamap_pars_fragment:jd,alphatest_fragment:Qd,alphatest_pars_fragment:tf,aomap_fragment:ef,aomap_pars_fragment:nf,batching_pars_vertex:sf,batching_vertex:rf,begin_vertex:af,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:cf,bumpmap_pars_fragment:hf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:ff,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:xf,color_vertex:vf,common:_f,cube_uv_reflection_fragment:yf,defaultnormal_vertex:bf,displacementmap_pars_vertex:Mf,displacementmap_vertex:wf,emissivemap_fragment:Sf,emissivemap_pars_fragment:Tf,colorspace_fragment:Ef,colorspace_pars_fragment:Af,envmap_fragment:Cf,envmap_common_pars_fragment:Rf,envmap_pars_fragment:If,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Hf,envmap_vertex:Lf,fog_vertex:Df,fog_pars_vertex:Uf,fog_fragment:Nf,fog_pars_fragment:Ff,gradientmap_pars_fragment:zf,lightmap_pars_fragment:Of,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:kf,lights_pars_begin:Vf,lights_toon_fragment:Wf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Xf,lights_phong_pars_fragment:qf,lights_physical_fragment:Yf,lights_physical_pars_fragment:Zf,lights_fragment_begin:Jf,lights_fragment_maps:$f,lights_fragment_end:Kf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:ep,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:ap,metalnessmap_pars_fragment:op,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:hp,morphtarget_pars_vertex:up,morphtarget_vertex:dp,normal_fragment_begin:fp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:xp,normalmap_pars_fragment:vp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:Mp,opaque_fragment:wp,packing:Sp,premultiplied_alpha_fragment:Tp,project_vertex:Ep,dithering_fragment:Ap,dithering_pars_fragment:Cp,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Up,skinbase_vertex:Np,skinning_pars_vertex:Fp,skinning_vertex:zp,skinnormal_vertex:Op,specularmap_fragment:Bp,specularmap_pars_fragment:kp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Hp,transmission_fragment:Wp,transmission_pars_fragment:Gp,uv_pars_fragment:Xp,uv_pars_vertex:qp,uv_vertex:Yp,worldpos_vertex:Zp,background_vert:Jp,background_frag:$p,backgroundCube_vert:Kp,backgroundCube_frag:jp,cube_vert:Qp,cube_frag:tm,depth_vert:em,depth_frag:nm,distanceRGBA_vert:im,distanceRGBA_frag:sm,equirect_vert:rm,equirect_frag:am,linedashed_vert:om,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:dm,meshmatcap_vert:fm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:xm,meshphong_frag:vm,meshphysical_vert:_m,meshphysical_frag:ym,meshtoon_vert:bm,meshtoon_frag:Mm,points_vert:wm,points_frag:Sm,shadow_vert:Tm,shadow_frag:Em,sprite_vert:Am,sprite_frag:Cm},kt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Kn={basic:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:vn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:vn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:vn([kt.points,kt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:vn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:vn([kt.common,kt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:vn([kt.sprite,kt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:vn([kt.common,kt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:vn([kt.lights,kt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Kn.physical={uniforms:vn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Jr={r:0,b:0,g:0},Yi=new bn,Rm=new Se;function Im(i,t,e,n,s,r,a){let o=new ae(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function v(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?e:t).get(S)),S}function y(T){let S=!1,w=v(T);w===null?p(o,l):w&&w.isColor&&(p(w,1),S=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,a):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,S){let w=v(S);w&&(w.isCubeTexture||w.mapping===qa)?(u===void 0&&(u=new Je(new es(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:ks(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(H,L,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Yi.copy(S.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(Yi)),u.material.toneMapped=Ce.getTransfer(w.colorSpace)!==Ne,(h!==w||f!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Je(new Vs(2,2),new On({name:"BackgroundMaterial",uniforms:ks(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(w.colorSpace)!==Ne,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,S){T.getRGB(Jr,mu(i)),n.buffers.color.setClear(Jr.r,Jr.g,Jr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:y,addToRenderList:m}}function Pm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(_,N,Z,J,g){let Y=!1,G=h(J,Z,N);r!==G&&(r=G,c(r.object)),Y=d(_,J,Z,g),Y&&v(_,J,Z,g),g!==null&&t.update(g,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(_,N,Z,J),g!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,N,Z){let J=Z.wireframe===!0,g=n[_.id];g===void 0&&(g={},n[_.id]=g);let Y=g[N.id];Y===void 0&&(Y={},g[N.id]=Y);let G=Y[J];return G===void 0&&(G=f(l()),Y[J]=G),G}function f(_){let N=[],Z=[],J=[];for(let g=0;g<e;g++)N[g]=0,Z[g]=0,J[g]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Z,attributeDivisors:J,object:_,attributes:{},index:null}}function d(_,N,Z,J){let g=r.attributes,Y=N.attributes,G=0,gt=Z.getAttributes();for(let et in gt)if(gt[et].location>=0){let Ut=g[et],qt=Y[et];if(qt===void 0&&(et==="instanceMatrix"&&_.instanceMatrix&&(qt=_.instanceMatrix),et==="instanceColor"&&_.instanceColor&&(qt=_.instanceColor)),Ut===void 0||Ut.attribute!==qt||qt&&Ut.data!==qt.data)return!0;G++}return r.attributesNum!==G||r.index!==J}function v(_,N,Z,J){let g={},Y=N.attributes,G=0,gt=Z.getAttributes();for(let et in gt)if(gt[et].location>=0){let Ut=Y[et];Ut===void 0&&(et==="instanceMatrix"&&_.instanceMatrix&&(Ut=_.instanceMatrix),et==="instanceColor"&&_.instanceColor&&(Ut=_.instanceColor));let qt={};qt.attribute=Ut,Ut&&Ut.data&&(qt.data=Ut.data),g[et]=qt,G++}r.attributes=g,r.attributesNum=G,r.index=J}function y(){let _=r.newAttributes;for(let N=0,Z=_.length;N<Z;N++)_[N]=0}function m(_){p(_,0)}function p(_,N){let Z=r.newAttributes,J=r.enabledAttributes,g=r.attributeDivisors;Z[_]=1,J[_]===0&&(i.enableVertexAttribArray(_),J[_]=1),g[_]!==N&&(i.vertexAttribDivisor(_,N),g[_]=N)}function T(){let _=r.newAttributes,N=r.enabledAttributes;for(let Z=0,J=N.length;Z<J;Z++)N[Z]!==_[Z]&&(i.disableVertexAttribArray(Z),N[Z]=0)}function S(_,N,Z,J,g,Y,G){G===!0?i.vertexAttribIPointer(_,N,Z,g,Y):i.vertexAttribPointer(_,N,Z,J,g,Y)}function w(_,N,Z,J){y();let g=J.attributes,Y=Z.getAttributes(),G=N.defaultAttributeValues;for(let gt in Y){let et=Y[gt];if(et.location>=0){let Ft=g[gt];if(Ft===void 0&&(gt==="instanceMatrix"&&_.instanceMatrix&&(Ft=_.instanceMatrix),gt==="instanceColor"&&_.instanceColor&&(Ft=_.instanceColor)),Ft!==void 0){let Ut=Ft.normalized,qt=Ft.itemSize,jt=t.get(Ft);if(jt===void 0)continue;let le=jt.buffer,ct=jt.type,St=jt.bytesPerElement,Q=ct===i.INT||ct===i.UNSIGNED_INT||Ft.gpuType===vc;if(Ft.isInterleavedBufferAttribute){let it=Ft.data,Tt=it.stride,U=Ft.offset;if(it.isInstancedInterleavedBuffer){for(let D=0;D<et.locationSize;D++)p(et.location+D,it.meshPerAttribute);_.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let D=0;D<et.locationSize;D++)m(et.location+D);i.bindBuffer(i.ARRAY_BUFFER,le);for(let D=0;D<et.locationSize;D++)S(et.location+D,qt/et.locationSize,ct,Ut,Tt*St,(U+qt/et.locationSize*D)*St,Q)}else{if(Ft.isInstancedBufferAttribute){for(let it=0;it<et.locationSize;it++)p(et.location+it,Ft.meshPerAttribute);_.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let it=0;it<et.locationSize;it++)m(et.location+it);i.bindBuffer(i.ARRAY_BUFFER,le);for(let it=0;it<et.locationSize;it++)S(et.location+it,qt/et.locationSize,ct,Ut,qt*St,qt/et.locationSize*it*St,Q)}}else if(G!==void 0){let Ut=G[gt];if(Ut!==void 0)switch(Ut.length){case 2:i.vertexAttrib2fv(et.location,Ut);break;case 3:i.vertexAttrib3fv(et.location,Ut);break;case 4:i.vertexAttrib4fv(et.location,Ut);break;default:i.vertexAttrib1fv(et.location,Ut)}}}}T()}function H(){I();for(let _ in n){let N=n[_];for(let Z in N){let J=N[Z];for(let g in J)u(J[g].object),delete J[g];delete N[Z]}delete n[_]}}function L(_){if(n[_.id]===void 0)return;let N=n[_.id];for(let Z in N){let J=N[Z];for(let g in J)u(J[g].object),delete J[g];delete N[Z]}delete n[_.id]}function z(_){for(let N in n){let Z=n[N];if(Z[_.id]===void 0)continue;let J=Z[_.id];for(let g in J)u(J[g].object),delete J[g];delete Z[_.id]}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:H,releaseStatesOfGeometry:L,releaseStatesOfProgram:z,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function Lm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let v=0;v<h;v++)d+=u[v];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)a(c[v],u[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let v=0;for(let y=0;y<h;y++)v+=u[y]*f[y];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Dm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let z=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){return!(z!==Zn&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(z){let I=z===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==di&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ti&&!I)}function l(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=v>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:H,maxSamples:L}}function Um(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ci,o=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let v=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{let T=r?0:n,S=T*4,w=p.clippingState||null;l.value=w,w=u(v,f,S,d);for(let H=0;H!==S;++H)w[H]=e[H];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,v){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,v!==!0||m===null){let p=d+y*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,w=d;S!==y;++S,w+=4)a.copy(h[S]).applyMatrix4(T,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Nm(i){let t=new WeakMap;function e(a,o){return o===jo?a.mapping=Fs:o===Qo&&(a.mapping=zs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===jo||o===Qo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Nl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var wa=class extends ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Is=4,bh=[.125,.215,.35,.446,.526,.582],Ki=20,Lo=new wa,Mh=new ae,Do=null,Uo=0,No=0,Fo=!1,Ji=(1+Math.sqrt(5))/2,Ss=1/Ji,wh=[new B(-Ji,Ss,0),new B(Ji,Ss,0),new B(-Ss,0,Ji),new B(Ss,0,Ji),new B(0,Ji,-Ss),new B(0,Ji,Ss),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Do,Uo,No),this._renderer.xr.enabled=Fo,t.scissorTest=!1,$r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Sr,format:Zn,colorSpace:qs,depthBuffer:!1},s=Sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fm(r)),this._blurMaterial=zm(r,t,e)}return s}_compileMaterial(t){let e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,Lo)}_sceneToCubeUV(t,e,n,s){let o=new _n(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Mh),u.toneMapping=Di,u.autoClear=!1;let d=new gi({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),v=new Je(new es,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(Mh),y=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):T===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let S=this._cubeSize;$r(s,T*S,p>2?S:0,S,S),u.setRenderTarget(s),y&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Fs||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;$r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Lo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wh[(s-r-1)%wh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Je(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),y=r/v,m=isFinite(r)?1+Math.floor(u*y):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let p=[],T=0;for(let z=0;z<Ki;++z){let I=z/y,M=Math.exp(-I*I/2);p.push(M),z===0?T+=M:z<m&&(T+=2*M)}for(let z=0;z<p.length;z++)p[z]=p[z]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=v,f.mipInt.value=S-n;let w=this._sizeLods[s],H=3*w*(s>S-Is?s-S+Is:0),L=4*(this._cubeSize-w);$r(e,H,L,3*w,2*w),l.setRenderTarget(e),l.render(h,Lo)}};function Fm(i){let t=[],e=[],n=[],s=i,r=i-Is+1+bh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Is?l=bh[a-i+Is-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,y=3,m=2,p=1,T=new Float32Array(y*v*d),S=new Float32Array(m*v*d),w=new Float32Array(p*v*d);for(let L=0;L<d;L++){let z=L%3*2/3-1,I=L>2?0:-1,M=[z,I,0,z+2/3,I,0,z+2/3,I+1,0,z,I,0,z+2/3,I+1,0,z,I+1,0];T.set(M,y*v*L),S.set(f,m*v*L);let _=[L,L,L,L,L,L];w.set(_,p*v*L)}let H=new Xe;H.setAttribute("position",new Ge(T,y)),H.setAttribute("uv",new Ge(S,m)),H.setAttribute("faceIndex",new Ge(w,p)),t.push(H),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sh(i,t,e){let n=new fi(i,t,e);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zm(i,t,e){let n=new Float32Array(Ki),s=new B(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Th(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Eh(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function Om(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===jo||l===Qo,u=l===Fs||l===zs;if(c||u){let h=t.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Sa(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Sa(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Bm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,t,e,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let y=f.morphAttributes[v];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let v in f)t.update(f[v],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let v in d){let y=d[v];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,v=h.attributes.position,y=0;if(d!==null){let T=d.array;y=d.version;for(let S=0,w=T.length;S<w;S+=3){let H=T[S+0],L=T[S+1],z=T[S+2];f.push(H,L,L,z,z,H)}}else if(v!==void 0){let T=v.array;y=v.version;for(let S=0,w=T.length/3-1;S<w;S+=3){let H=S+0,L=S+1,z=S+2;f.push(H,L,L,z,z,H)}}else return;let m=new(fu(f)?ya:_a)(f,1);m.version=y;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Vm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,f*a,v),e.update(d,n,v))}function u(f,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,v);let m=0;for(let p=0;p<v;p++)m+=d[p];e.update(m,n,1)}function h(f,d,v,y){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,v);let p=0;for(let T=0;T<v;T++)p+=d[T]*y[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wm(i,t,e){let n=new WeakMap,s=new Ze;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let M=function(){z.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;d===!0&&(S=1),v===!0&&(S=2),y===!0&&(S=3);let w=o.attributes.position.count*S,H=1;w>t.maxTextureSize&&(H=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let L=new Float32Array(w*H*4*h),z=new ga(L,w,H,h);z.type=ti,z.needsUpdate=!0;let I=S*4;for(let _=0;_<h;_++){let N=m[_],Z=p[_],J=T[_],g=w*H*4*_;for(let Y=0;Y<N.count;Y++){let G=Y*I;d===!0&&(s.fromBufferAttribute(N,Y),L[g+G+0]=s.x,L[g+G+1]=s.y,L[g+G+2]=s.z,L[g+G+3]=0),v===!0&&(s.fromBufferAttribute(Z,Y),L[g+G+4]=s.x,L[g+G+5]=s.y,L[g+G+6]=s.z,L[g+G+7]=0),y===!0&&(s.fromBufferAttribute(J,Y),L[g+G+8]=s.x,L[g+G+9]=s.y,L[g+G+10]=s.z,L[g+G+11]=J.itemSize===4?s.w:1)}}f={count:h,texture:z,size:new Xt(w,H)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ta=class extends wn{constructor(t,e,n,s,r,a,o,l,c,u=Ls){if(u!==Ls&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ls&&(n=ts),n===void 0&&u===Bs&&(n=Os),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xu=new wn,Ah=new Ta(1,1),vu=new ga,_u=new Dl,yu=new Ma,Ch=[],Rh=[],Ih=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Za(i,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Qe(e,n)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),Qe(e,n)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),Qe(e,n)}}function jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function n0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function a0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ah.compareFunction=du,r=Ah):r=xu,e.setTexture2D(t||r,s)}function o0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_u,s)}function l0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yu,s)}function c0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vu,s)}function h0(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return Jm;case 35675:return $m;case 35676:return Km;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function u0(i,t){i.uniform1fv(this.addr,t)}function d0(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function f0(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function p0(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function m0(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g0(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x0(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function v0(i,t){i.uniform1iv(this.addr,t)}function _0(i,t){i.uniform2iv(this.addr,t)}function y0(i,t){i.uniform3iv(this.addr,t)}function b0(i,t){i.uniform4iv(this.addr,t)}function M0(i,t){i.uniform1uiv(this.addr,t)}function w0(i,t){i.uniform2uiv(this.addr,t)}function S0(i,t){i.uniform3uiv(this.addr,t)}function T0(i,t){i.uniform4uiv(this.addr,t)}function E0(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||xu,r[a])}function A0(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_u,r[a])}function C0(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||yu,r[a])}function R0(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vu,r[a])}function I0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return v0;case 35667:case 35671:return _0;case 35668:case 35672:return y0;case 35669:case 35673:return b0;case 5125:return M0;case 36294:return w0;case 36295:return S0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}var Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h0(e.type)}},zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I0(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},zo=/(\w+)(\])?(\[|\.)?/g;function Dh(i,t){i.seq.push(t),i.map[t.id]=t}function P0(i,t,e){let n=i.name,s=n.length;for(zo.lastIndex=0;;){let r=zo.exec(n),a=zo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dh(e,c===void 0?new Fl(o,i,t):new zl(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Ol(o),Dh(e,h)),e=h}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);P0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L0=37297,D0=0;function U0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nh=new me;function N0(i){Ce._getMatrix(Nh,Ce.workingColorSpace,i);let t=`mat3( ${Nh.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Ya:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+U0(i.getShaderSource(t),a)}else return s}function F0(i,t){let e=N0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z0(i,t){let e;switch(t){case od:e="Linear";break;case ld:e="Reinhard";break;case cd:e="Cineon";break;case hd:e="ACESFilmic";break;case dd:e="AgX";break;case fd:e="Neutral";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kr=new B;function O0(){Ce.getLuminanceCoefficients(Kr);let i=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function k0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function dr(i){return i!==""}function zh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(H0,G0)}var W0=new Map;function G0(i,t){let e=ge[t];if(e===void 0){let n=W0.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bl(e)}var X0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(X0,q0)}function q0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Y0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Z0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case zs:t="ENVMAP_TYPE_CUBE";break;case qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zs:t="ENVMAP_MODE_REFRACTION";break}return t}function $0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xc:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function K0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function j0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Y0(e),c=Z0(e),u=J0(e),h=$0(e),f=K0(e),d=B0(e),v=k0(r),y=s.createProgram(),m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(dr).join(`
`),p.length>0&&(p+=`
`)):(m=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),p=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ge.tonemapping_pars_fragment:"",e.toneMapping!==Di?z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,F0("linearToOutputTexel",e.outputColorSpace),O0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),a=Bl(a),a=zh(a,e),a=Oh(a,e),o=Bl(o),o=zh(o,e),o=Oh(o,e),a=Bh(a),o=Bh(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=T+m+a,w=T+p+o,H=Uh(s,s.VERTEX_SHADER,S),L=Uh(s,s.FRAGMENT_SHADER,w);s.attachShader(y,H),s.attachShader(y,L),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function z(N){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(y).trim(),J=s.getShaderInfoLog(H).trim(),g=s.getShaderInfoLog(L).trim(),Y=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,H,L);else{let gt=Fh(s,H,"vertex"),et=Fh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+Z+`
`+gt+`
`+et)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(J===""||g==="")&&(G=!1);G&&(N.diagnostics={runnable:Y,programLog:Z,vertexShader:{log:J,prefix:m},fragmentShader:{log:g,prefix:p}})}s.deleteShader(H),s.deleteShader(L),I=new Us(s,y),M=V0(s,y)}let I;this.getUniforms=function(){return I===void 0&&z(this),I};let M;this.getAttributes=function(){return M===void 0&&z(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,L0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=H,this.fragmentShader=L,this}var Q0=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vl(t),e.set(t,n)),n}},Vl=class{constructor(t){this.id=Q0++,this.code=t,this.usedTimes=0}};function tg(i,t,e,n,s,r,a){let o=new va,l=new kl,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,N,Z,J){let g=Z.fog,Y=J.geometry,G=M.isMeshStandardMaterial?Z.environment:null,gt=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),et=gt&&gt.mapping===qa?gt.image.height:null,Ft=v[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let Ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qt=Ut!==void 0?Ut.length:0,jt=0;Y.morphAttributes.position!==void 0&&(jt=1),Y.morphAttributes.normal!==void 0&&(jt=2),Y.morphAttributes.color!==void 0&&(jt=3);let le,ct,St,Q;if(Ft){let j=Kn[Ft];le=j.vertexShader,ct=j.fragmentShader}else le=M.vertexShader,ct=M.fragmentShader,l.update(M),St=l.getVertexShaderID(M),Q=l.getFragmentShaderID(M);let it=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),U=J.isInstancedMesh===!0,D=J.isBatchedMesh===!0,st=!!M.map,rt=!!M.matcap,ut=!!gt,A=!!M.aoMap,Mt=!!M.lightMap,bt=!!M.bumpMap,mt=!!M.normalMap,ft=!!M.displacementMap,Jt=!!M.emissiveMap,Nt=!!M.metalnessMap,C=!!M.roughnessMap,b=M.anisotropy>0,W=M.clearcoat>0,K=M.dispersion>0,wt=M.iridescence>0,lt=M.sheen>0,Kt=M.transmission>0,Ot=b&&!!M.anisotropyMap,Ht=W&&!!M.clearcoatMap,fe=W&&!!M.clearcoatNormalMap,Ct=W&&!!M.clearcoatRoughnessMap,Yt=wt&&!!M.iridescenceMap,$t=wt&&!!M.iridescenceThicknessMap,ht=lt&&!!M.sheenColorMap,Gt=lt&&!!M.sheenRoughnessMap,_e=!!M.specularMap,te=!!M.specularColorMap,ye=!!M.specularIntensityMap,k=Kt&&!!M.transmissionMap,vt=Kt&&!!M.thicknessMap,at=!!M.gradientMap,yt=!!M.alphaMap,zt=M.alphaTest>0,Bt=!!M.alphaHash,ce=!!M.extensions,O=Di;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(O=i.toneMapping);let ot={shaderID:Ft,shaderType:M.type,shaderName:M.name,vertexShader:le,fragmentShader:ct,defines:M.defines,customVertexShaderID:St,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:D,batchingColor:D&&J._colorsTexture!==null,instancing:U,instancingColor:U&&J.instanceColor!==null,instancingMorph:U&&J.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:qs,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:rt,envMap:ut,envMapMode:ut&&gt.mapping,envMapCubeUVHeight:et,aoMap:A,lightMap:Mt,bumpMap:bt,normalMap:mt,displacementMap:f&&ft,emissiveMap:Jt,normalMapObjectSpace:mt&&M.normalMapType===xd,normalMapTangentSpace:mt&&M.normalMapType===uu,metalnessMap:Nt,roughnessMap:C,anisotropy:b,anisotropyMap:Ot,clearcoat:W,clearcoatMap:Ht,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ct,dispersion:K,iridescence:wt,iridescenceMap:Yt,iridescenceThicknessMap:$t,sheen:lt,sheenColorMap:ht,sheenRoughnessMap:Gt,specularMap:_e,specularColorMap:te,specularIntensityMap:ye,transmission:Kt,transmissionMap:k,thicknessMap:vt,gradientMap:at,opaque:M.transparent===!1&&M.blending===Ps&&M.alphaToCoverage===!1,alphaMap:yt,alphaTest:zt,alphaHash:Bt,combine:M.combine,mapUv:st&&y(M.map.channel),aoMapUv:A&&y(M.aoMap.channel),lightMapUv:Mt&&y(M.lightMap.channel),bumpMapUv:bt&&y(M.bumpMap.channel),normalMapUv:mt&&y(M.normalMap.channel),displacementMapUv:ft&&y(M.displacementMap.channel),emissiveMapUv:Jt&&y(M.emissiveMap.channel),metalnessMapUv:Nt&&y(M.metalnessMap.channel),roughnessMapUv:C&&y(M.roughnessMap.channel),anisotropyMapUv:Ot&&y(M.anisotropyMap.channel),clearcoatMapUv:Ht&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&y(M.sheenRoughnessMap.channel),specularMapUv:_e&&y(M.specularMap.channel),specularColorMapUv:te&&y(M.specularColorMap.channel),specularIntensityMapUv:ye&&y(M.specularIntensityMap.channel),transmissionMapUv:k&&y(M.transmissionMap.channel),thicknessMapUv:vt&&y(M.thicknessMap.channel),alphaMapUv:yt&&y(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(mt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!Y.attributes.uv&&(st||yt),fog:!!g,useFog:M.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Tt,skinning:J.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:qt,morphTextureStride:jt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:O,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&Ce.getTransfer(M.map.colorSpace)===Ne,decodeVideoTextureEmissive:Jt&&M.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(M.emissiveMap.colorSpace)===Ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yn,flipSided:M.side===pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ce&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&M.extensions.multiDraw===!0||D)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)_.push(N),_.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(T(_,M),S(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function T(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function w(M){let _=v[M.type],N;if(_){let Z=Kn[_];N=Wd.clone(Z.uniforms)}else N=M.uniforms;return N}function H(M,_){let N;for(let Z=0,J=u.length;Z<J;Z++){let g=u[Z];if(g.cacheKey===_){N=g,++N.usedTimes;break}}return N===void 0&&(N=new j0(i,_,M,r),u.push(N)),N}function L(M){if(--M.usedTimes===0){let _=u.indexOf(M);u[_]=u[u.length-1],u.pop(),M.destroy()}}function z(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:w,acquireProgram:H,releaseProgram:L,releaseShaderCache:z,programs:u,dispose:I}}function eg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,f,d,v,y,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:v,renderOrder:h.renderOrder,z:y,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=y,p.group=m),t++,p}function o(h,f,d,v,y,m){let p=a(h,f,d,v,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,v,y,m){let p=a(h,f,d,v,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||ng),n.length>1&&n.sort(f||Vh),s.length>1&&s.sort(f||Vh)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function ig(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hh,i.set(n,[a])):s>=r.length?(a=new Hh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ae};break;case"SpotLight":e={position:new B,direction:new B,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ag=0;function og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lg(i){let t=new sg,e=rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new Se,a=new Se;function o(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,v=0,y=0,m=0,p=0,T=0,S=0,w=0,H=0,L=0,z=0;c.sort(og);for(let M=0,_=c.length;M<_;M++){let N=c[M],Z=N.color,J=N.intensity,g=N.distance,Y=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=Z.r*J,h+=Z.g*J,f+=Z.b*J;else if(N.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(N.sh.coefficients[G],J);z++}else if(N.isDirectionalLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let gt=N.shadow,et=e.get(N);et.shadowIntensity=gt.intensity,et.shadowBias=gt.bias,et.shadowNormalBias=gt.normalBias,et.shadowRadius=gt.radius,et.shadowMapSize=gt.mapSize,n.directionalShadow[d]=et,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=N.shadow.matrix,T++}n.directional[d]=G,d++}else if(N.isSpotLight){let G=t.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(Z).multiplyScalar(J),G.distance=g,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,n.spot[y]=G;let gt=N.shadow;if(N.map&&(n.spotLightMap[H]=N.map,H++,gt.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[y]=gt.matrix,N.castShadow){let et=e.get(N);et.shadowIntensity=gt.intensity,et.shadowBias=gt.bias,et.shadowNormalBias=gt.normalBias,et.shadowRadius=gt.radius,et.shadowMapSize=gt.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=Y,w++}y++}else if(N.isRectAreaLight){let G=t.get(N);G.color.copy(Z).multiplyScalar(J),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=G,m++}else if(N.isPointLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let gt=N.shadow,et=e.get(N);et.shadowIntensity=gt.intensity,et.shadowBias=gt.bias,et.shadowNormalBias=gt.normalBias,et.shadowRadius=gt.radius,et.shadowMapSize=gt.mapSize,et.shadowCameraNear=gt.camera.near,et.shadowCameraFar=gt.camera.far,n.pointShadow[v]=et,n.pointShadowMap[v]=Y,n.pointShadowMatrix[v]=N.shadow.matrix,S++}n.point[v]=G,v++}else if(N.isHemisphereLight){let G=t.get(N);G.skyColor.copy(N.color).multiplyScalar(J),G.groundColor.copy(N.groundColor).multiplyScalar(J),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==v||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==w||I.numSpotMaps!==H||I.numLightProbes!==z)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=w+H-L,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=z,I.directionalLength=d,I.pointLength=v,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=w,I.numSpotMaps=H,I.numLightProbes=z,n.version=ag++)}function l(c,u){let h=0,f=0,d=0,v=0,y=0,m=u.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let S=c[p];if(S.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(S.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let w=n.hemi[y];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function Wh(i){let t=new lg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function cg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wh(i),t.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hl=class extends mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function dg(i,t,e){let n=new xr,s=new Xt,r=new Xt,a=new Ze,o=new Hl({depthPacking:gd}),l=new Wl,c={},u=e.maxTextureSize,h={[Ni]:pn,[pn]:Ni,[yn]:yn},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Xe;v.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Je(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let p=this.type;this.render=function(L,z,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Li),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let J=p!==li&&this.type===li,g=p===li&&this.type!==li;for(let Y=0,G=L.length;Y<G;Y++){let gt=L[Y],et=gt.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",gt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let Ft=et.getFrameExtents();if(s.multiply(Ft),r.copy(et.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Ft.x),s.x=r.x*Ft.x,et.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Ft.y),s.y=r.y*Ft.y,et.mapSize.y=r.y)),et.map===null||J===!0||g===!0){let qt=this.type!==li?{minFilter:Fn,magFilter:Fn}:{};et.map!==null&&et.map.dispose(),et.map=new fi(s.x,s.y,qt),et.map.texture.name=gt.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();let Ut=et.getViewportCount();for(let qt=0;qt<Ut;qt++){let jt=et.getViewport(qt);a.set(r.x*jt.x,r.y*jt.y,r.x*jt.z,r.y*jt.w),Z.viewport(a),et.updateMatrices(gt,qt),n=et.getFrustum(),w(z,I,et.camera,gt,this.type)}et.isPointLightShadow!==!0&&this.type===li&&T(et,I),et.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,N)};function T(L,z){let I=t.update(y);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new fi(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(z,null,I,f,y,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(z,null,I,d,y,null)}function S(L,z,I,M){let _=null,N=I.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(N!==void 0)_=N;else if(_=I.isPointLight===!0?l:o,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let Z=_.uuid,J=z.uuid,g=c[Z];g===void 0&&(g={},c[Z]=g);let Y=g[J];Y===void 0&&(Y=_.clone(),g[J]=Y,z.addEventListener("dispose",H)),_=Y}if(_.visible=z.visible,_.wireframe=z.wireframe,M===li?_.side=z.shadowSide!==null?z.shadowSide:z.side:_.side=z.shadowSide!==null?z.shadowSide:h[z.side],_.alphaMap=z.alphaMap,_.alphaTest=z.alphaTest,_.map=z.map,_.clipShadows=z.clipShadows,_.clippingPlanes=z.clippingPlanes,_.clipIntersection=z.clipIntersection,_.displacementMap=z.displacementMap,_.displacementScale=z.displacementScale,_.displacementBias=z.displacementBias,_.wireframeLinewidth=z.wireframeLinewidth,_.linewidth=z.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let Z=i.properties.get(_);Z.light=I}return _}function w(L,z,I,M,_){if(L.visible===!1)return;if(L.layers.test(z.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===li)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,L.matrixWorld);let J=t.update(L),g=L.material;if(Array.isArray(g)){let Y=J.groups;for(let G=0,gt=Y.length;G<gt;G++){let et=Y[G],Ft=g[et.materialIndex];if(Ft&&Ft.visible){let Ut=S(L,Ft,M,_);L.onBeforeShadow(i,L,z,I,J,Ut,et),i.renderBufferDirect(I,null,J,Ut,L,et),L.onAfterShadow(i,L,z,I,J,Ut,et)}}}else if(g.visible){let Y=S(L,g,M,_);L.onBeforeShadow(i,L,z,I,J,Y,null),i.renderBufferDirect(I,null,J,Y,L,null),L.onAfterShadow(i,L,z,I,J,Y,null)}}let Z=L.children;for(let J=0,g=Z.length;J<g;J++)w(Z[J],z,I,M,_)}function H(L){L.target.removeEventListener("dispose",H);for(let I in c){let M=c[I],_=L.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var fg={[Xo]:qo,[Yo]:$o,[Zo]:Ko,[Ns]:Jo,[qo]:Xo,[$o]:Yo,[Ko]:Zo,[Jo]:Ns};function pg(i,t){function e(){let k=!1,vt=new Ze,at=null,yt=new Ze(0,0,0,0);return{setMask:function(zt){at!==zt&&!k&&(i.colorMask(zt,zt,zt,zt),at=zt)},setLocked:function(zt){k=zt},setClear:function(zt,Bt,ce,O,ot){ot===!0&&(zt*=O,Bt*=O,ce*=O),vt.set(zt,Bt,ce,O),yt.equals(vt)===!1&&(i.clearColor(zt,Bt,ce,O),yt.copy(vt))},reset:function(){k=!1,at=null,yt.set(-1,0,0,0)}}}function n(){let k=!1,vt=!1,at=null,yt=null,zt=null;return{setReversed:function(Bt){if(vt!==Bt){let ce=t.get("EXT_clip_control");vt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);let O=zt;zt=null,this.setClear(O)}vt=Bt},getReversed:function(){return vt},setTest:function(Bt){Bt?it(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Bt){at!==Bt&&!k&&(i.depthMask(Bt),at=Bt)},setFunc:function(Bt){if(vt&&(Bt=fg[Bt]),yt!==Bt){switch(Bt){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Bt}},setLocked:function(Bt){k=Bt},setClear:function(Bt){zt!==Bt&&(vt&&(Bt=1-Bt),i.clearDepth(Bt),zt=Bt)},reset:function(){k=!1,at=null,yt=null,zt=null,vt=!1}}}function s(){let k=!1,vt=null,at=null,yt=null,zt=null,Bt=null,ce=null,O=null,ot=null;return{setTest:function(j){k||(j?it(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(j){vt!==j&&!k&&(i.stencilMask(j),vt=j)},setFunc:function(j,pt,dt){(at!==j||yt!==pt||zt!==dt)&&(i.stencilFunc(j,pt,dt),at=j,yt=pt,zt=dt)},setOp:function(j,pt,dt){(Bt!==j||ce!==pt||O!==dt)&&(i.stencilOp(j,pt,dt),Bt=j,ce=pt,O=dt)},setLocked:function(j){k=j},setClear:function(j){ot!==j&&(i.clearStencil(j),ot=j)},reset:function(){k=!1,vt=null,at=null,yt=null,zt=null,Bt=null,ce=null,O=null,ot=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],v=null,y=!1,m=null,p=null,T=null,S=null,w=null,H=null,L=null,z=new ae(0,0,0),I=0,M=!1,_=null,N=null,Z=null,J=null,g=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,gt=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(et)[1]),G=gt>=1):et.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),G=gt>=2);let Ft=null,Ut={},qt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),le=new Ze().fromArray(qt),ct=new Ze().fromArray(jt);function St(k,vt,at,yt){let zt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(k,Bt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<at;ce++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(vt+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Bt}let Q={};Q[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Ns),bt(!1),mt(Yc),it(i.CULL_FACE),A(Li);function it(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Tt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function U(k,vt){return h[k]!==vt?(i.bindFramebuffer(k,vt),h[k]=vt,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=vt),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function D(k,vt){let at=d,yt=!1;if(k){at=f.get(vt),at===void 0&&(at=[],f.set(vt,at));let zt=k.textures;if(at.length!==zt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,ce=zt.length;Bt<ce;Bt++)at[Bt]=i.COLOR_ATTACHMENT0+Bt;at.length=zt.length,yt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,yt=!0);yt&&i.drawBuffers(at)}function st(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let rt={[$i]:i.FUNC_ADD,[Hu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};rt[Gu]=i.MIN,rt[Xu]=i.MAX;let ut={[qu]:i.ZERO,[Yu]:i.ONE,[Zu]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function A(k,vt,at,yt,zt,Bt,ce,O,ot,j){if(k===Li){y===!0&&(Tt(i.BLEND),y=!1);return}if(y===!1&&(it(i.BLEND),y=!0),k!==Vu){if(k!==m||j!==M){if((p!==$i||w!==$i)&&(i.blendEquation(i.FUNC_ADD),p=$i,w=$i),j)switch(k){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,S=null,H=null,L=null,z.set(0,0,0),I=0,m=k,M=j}return}zt=zt||vt,Bt=Bt||at,ce=ce||yt,(vt!==p||zt!==w)&&(i.blendEquationSeparate(rt[vt],rt[zt]),p=vt,w=zt),(at!==T||yt!==S||Bt!==H||ce!==L)&&(i.blendFuncSeparate(ut[at],ut[yt],ut[Bt],ut[ce]),T=at,S=yt,H=Bt,L=ce),(O.equals(z)===!1||ot!==I)&&(i.blendColor(O.r,O.g,O.b,ot),z.copy(O),I=ot),m=k,M=!1}function Mt(k,vt){k.side===yn?Tt(i.CULL_FACE):it(i.CULL_FACE);let at=k.side===pn;vt&&(at=!at),bt(at),k.blending===Ps&&k.transparent===!1?A(Li):A(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let yt=k.stencilWrite;o.setTest(yt),yt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Jt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(k){_!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),_=k)}function mt(k){k!==Bu?(it(i.CULL_FACE),k!==N&&(k===Yc?i.cullFace(i.BACK):k===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),N=k}function ft(k){k!==Z&&(G&&i.lineWidth(k),Z=k)}function Jt(k,vt,at){k?(it(i.POLYGON_OFFSET_FILL),(J!==vt||g!==at)&&(i.polygonOffset(vt,at),J=vt,g=at)):Tt(i.POLYGON_OFFSET_FILL)}function Nt(k){k?it(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function C(k){k===void 0&&(k=i.TEXTURE0+Y-1),Ft!==k&&(i.activeTexture(k),Ft=k)}function b(k,vt,at){at===void 0&&(Ft===null?at=i.TEXTURE0+Y-1:at=Ft);let yt=Ut[at];yt===void 0&&(yt={type:void 0,texture:void 0},Ut[at]=yt),(yt.type!==k||yt.texture!==vt)&&(Ft!==at&&(i.activeTexture(at),Ft=at),i.bindTexture(k,vt||Q[k]),yt.type=k,yt.texture=vt)}function W(){let k=Ut[Ft];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Yt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(k){le.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),le.copy(k))}function Gt(k){ct.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ct.copy(k))}function _e(k,vt){let at=c.get(vt);at===void 0&&(at=new WeakMap,c.set(vt,at));let yt=at.get(k);yt===void 0&&(yt=i.getUniformBlockIndex(vt,k.name),at.set(k,yt))}function te(k,vt){let yt=c.get(vt).get(k);l.get(vt)!==yt&&(i.uniformBlockBinding(vt,yt,k.__bindingPointIndex),l.set(vt,yt))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Ft=null,Ut={},h={},f=new WeakMap,d=[],v=null,y=!1,m=null,p=null,T=null,S=null,w=null,H=null,L=null,z=new ae(0,0,0),I=0,M=!1,_=null,N=null,Z=null,J=null,g=null,le.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Tt,bindFramebuffer:U,drawBuffers:D,useProgram:st,setBlending:A,setMaterial:Mt,setFlipSided:bt,setCullFace:mt,setLineWidth:ft,setPolygonOffset:Jt,setScissorTest:Nt,activeTexture:C,bindTexture:b,unbindTexture:W,compressedTexImage2D:K,compressedTexImage3D:wt,texImage2D:Yt,texImage3D:$t,updateUBOMapping:_e,uniformBlockBinding:te,texStorage2D:fe,texStorage3D:Ct,texSubImage2D:lt,texSubImage3D:Kt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ht,scissor:ht,viewport:Gt,reset:ye}}function Gh(i,t,e,n){let s=mg(n);switch(e){case ru:return i*t;case ou:return i*t;case lu:return i*t*2;case bc:return i*t/s.components*s.byteLength;case Mc:return i*t/s.components*s.byteLength;case cu:return i*t*2/s.components*s.byteLength;case wc:return i*t*2/s.components*s.byteLength;case au:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(t,8)/2;case al:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ha:case wl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hu:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mg(i){switch(i){case di:case nu:return{byteLength:1,components:1};case gr:case iu:case Sr:return{byteLength:2,components:1};case _c:case yc:return{byteLength:2,components:4};case ts:case vc:case ti:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,b){return d?new OffscreenCanvas(C,b):pa("canvas")}function y(C,b,W){let K=1,wt=Nt(C);if((wt.width>W||wt.height>W)&&(K=W/Math.max(wt.width,wt.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let lt=Math.floor(K*wt.width),Kt=Math.floor(K*wt.height);h===void 0&&(h=v(lt,Kt));let Ot=b?v(lt,Kt):h;return Ot.width=lt,Ot.height=Kt,Ot.getContext("2d").drawImage(C,0,0,lt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+lt+"x"+Kt+")."),Ot}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,b,W,K,wt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt=b;if(b===i.RED&&(W===i.FLOAT&&(lt=i.R32F),W===i.HALF_FLOAT&&(lt=i.R16F),W===i.UNSIGNED_BYTE&&(lt=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.R8UI),W===i.UNSIGNED_SHORT&&(lt=i.R16UI),W===i.UNSIGNED_INT&&(lt=i.R32UI),W===i.BYTE&&(lt=i.R8I),W===i.SHORT&&(lt=i.R16I),W===i.INT&&(lt=i.R32I)),b===i.RG&&(W===i.FLOAT&&(lt=i.RG32F),W===i.HALF_FLOAT&&(lt=i.RG16F),W===i.UNSIGNED_BYTE&&(lt=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RG8UI),W===i.UNSIGNED_SHORT&&(lt=i.RG16UI),W===i.UNSIGNED_INT&&(lt=i.RG32UI),W===i.BYTE&&(lt=i.RG8I),W===i.SHORT&&(lt=i.RG16I),W===i.INT&&(lt=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),W===i.UNSIGNED_INT&&(lt=i.RGB32UI),W===i.BYTE&&(lt=i.RGB8I),W===i.SHORT&&(lt=i.RGB16I),W===i.INT&&(lt=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),W===i.UNSIGNED_INT&&(lt=i.RGBA32UI),W===i.BYTE&&(lt=i.RGBA8I),W===i.SHORT&&(lt=i.RGBA16I),W===i.INT&&(lt=i.RGBA32I)),b===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),b===i.RGBA){let Kt=wt?Ya:Ce.getTransfer(K);W===i.FLOAT&&(lt=i.RGBA32F),W===i.HALF_FLOAT&&(lt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(lt=Kt===Ne?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function w(C,b){let W;return C?b===null||b===ts||b===Os?W=i.DEPTH24_STENCIL8:b===ti?W=i.DEPTH32F_STENCIL8:b===gr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ts||b===Os?W=i.DEPTH_COMPONENT24:b===ti?W=i.DEPTH_COMPONENT32F:b===gr&&(W=i.DEPTH_COMPONENT16),W}function H(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fn&&C.minFilter!==Qn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function L(C){let b=C.target;b.removeEventListener("dispose",L),I(b),b.isVideoTexture&&u.delete(b)}function z(C){let b=C.target;b.removeEventListener("dispose",z),_(b)}function I(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,K=f.get(W);if(K){let wt=K[b.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&M(C),Object.keys(K).length===0&&f.delete(W)}n.remove(C)}function M(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,K=f.get(W);delete K[b.__cacheKey],a.memory.textures--}function _(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let wt=0;wt<b.__webglFramebuffer[K].length;wt++)i.deleteFramebuffer(b.__webglFramebuffer[K][wt]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=C.textures;for(let K=0,wt=W.length;K<wt;K++){let lt=n.get(W[K]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(W[K])}n.remove(C)}let N=0;function Z(){N=0}function J(){let C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function g(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Y(C,b){let W=n.get(C);if(C.isVideoTexture&&ft(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(W,C,b);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function G(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ct(W,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function gt(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ct(W,C,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function et(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){St(W,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let Ft={[tl]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},Ut={[Fn]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},qt={[vd]:i.NEVER,[Sd]:i.ALWAYS,[_d]:i.LESS,[du]:i.LEQUAL,[yd]:i.EQUAL,[wd]:i.GEQUAL,[bd]:i.GREATER,[Md]:i.NOTEQUAL};function jt(C,b){if(b.type===ti&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Qn||b.magFilter===oo||b.magFilter===Pr||b.magFilter===Qi||b.minFilter===Qn||b.minFilter===oo||b.minFilter===Pr||b.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ft[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ft[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ft[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ut[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ut[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,qt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fn||b.minFilter!==Pr&&b.minFilter!==Qi||b.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function le(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",L));let K=b.source,wt=f.get(K);wt===void 0&&(wt={},f.set(K,wt));let lt=g(b);if(lt!==C.__cacheKey){wt[lt]===void 0&&(wt[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),wt[lt].usedTimes++;let Kt=wt[C.__cacheKey];Kt!==void 0&&(wt[C.__cacheKey].usedTimes--,Kt.usedTimes===0&&M(b)),C.__cacheKey=lt,C.__webglTexture=wt[lt].texture}return W}function ct(C,b,W){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let wt=le(C,b),lt=b.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+W);let Kt=n.get(lt);if(lt.version!==Kt.__version||wt===!0){e.activeTexture(i.TEXTURE0+W);let Ot=Ce.getPrimaries(Ce.workingColorSpace),Ht=b.colorSpace===Ii?null:Ce.getPrimaries(b.colorSpace),fe=b.colorSpace===Ii||Ot===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ct=y(b.image,!1,s.maxTextureSize);Ct=Jt(b,Ct);let Yt=r.convert(b.format,b.colorSpace),$t=r.convert(b.type),ht=S(b.internalFormat,Yt,$t,b.colorSpace,b.isVideoTexture);jt(K,b);let Gt,_e=b.mipmaps,te=b.isVideoTexture!==!0,ye=Kt.__version===void 0||wt===!0,k=lt.dataReady,vt=H(b,Ct);if(b.isDepthTexture)ht=w(b.format===Bs,b.type),ye&&(te?e.texStorage2D(i.TEXTURE_2D,1,ht,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,ht,Ct.width,Ct.height,0,Yt,$t,null));else if(b.isDataTexture)if(_e.length>0){te&&ye&&e.texStorage2D(i.TEXTURE_2D,vt,ht,_e[0].width,_e[0].height);for(let at=0,yt=_e.length;at<yt;at++)Gt=_e[at],te?k&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Gt.width,Gt.height,Yt,$t,Gt.data):e.texImage2D(i.TEXTURE_2D,at,ht,Gt.width,Gt.height,0,Yt,$t,Gt.data);b.generateMipmaps=!1}else te?(ye&&e.texStorage2D(i.TEXTURE_2D,vt,ht,Ct.width,Ct.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct.width,Ct.height,Yt,$t,Ct.data)):e.texImage2D(i.TEXTURE_2D,0,ht,Ct.width,Ct.height,0,Yt,$t,Ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ht,_e[0].width,_e[0].height,Ct.depth);for(let at=0,yt=_e.length;at<yt;at++)if(Gt=_e[at],b.format!==Zn)if(Yt!==null)if(te){if(k)if(b.layerUpdates.size>0){let zt=Gh(Gt.width,Gt.height,b.format,b.type);for(let Bt of b.layerUpdates){let ce=Gt.data.subarray(Bt*zt/Gt.data.BYTES_PER_ELEMENT,(Bt+1)*zt/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Bt,Gt.width,Gt.height,1,Yt,ce)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Gt.width,Gt.height,Ct.depth,Yt,Gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,ht,Gt.width,Gt.height,Ct.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Gt.width,Gt.height,Ct.depth,Yt,$t,Gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,ht,Gt.width,Gt.height,Ct.depth,0,Yt,$t,Gt.data)}else{te&&ye&&e.texStorage2D(i.TEXTURE_2D,vt,ht,_e[0].width,_e[0].height);for(let at=0,yt=_e.length;at<yt;at++)Gt=_e[at],b.format!==Zn?Yt!==null?te?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Gt.width,Gt.height,Yt,Gt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,ht,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?k&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Gt.width,Gt.height,Yt,$t,Gt.data):e.texImage2D(i.TEXTURE_2D,at,ht,Gt.width,Gt.height,0,Yt,$t,Gt.data)}else if(b.isDataArrayTexture)if(te){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ht,Ct.width,Ct.height,Ct.depth),k)if(b.layerUpdates.size>0){let at=Gh(Ct.width,Ct.height,b.format,b.type);for(let yt of b.layerUpdates){let zt=Ct.data.subarray(yt*at/Ct.data.BYTES_PER_ELEMENT,(yt+1)*at/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,Ct.width,Ct.height,1,Yt,$t,zt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Yt,$t,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,Ct.width,Ct.height,Ct.depth,0,Yt,$t,Ct.data);else if(b.isData3DTexture)te?(ye&&e.texStorage3D(i.TEXTURE_3D,vt,ht,Ct.width,Ct.height,Ct.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Yt,$t,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,ht,Ct.width,Ct.height,Ct.depth,0,Yt,$t,Ct.data);else if(b.isFramebufferTexture){if(ye)if(te)e.texStorage2D(i.TEXTURE_2D,vt,ht,Ct.width,Ct.height);else{let at=Ct.width,yt=Ct.height;for(let zt=0;zt<vt;zt++)e.texImage2D(i.TEXTURE_2D,zt,ht,at,yt,0,Yt,$t,null),at>>=1,yt>>=1}}else if(_e.length>0){if(te&&ye){let at=Nt(_e[0]);e.texStorage2D(i.TEXTURE_2D,vt,ht,at.width,at.height)}for(let at=0,yt=_e.length;at<yt;at++)Gt=_e[at],te?k&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Yt,$t,Gt):e.texImage2D(i.TEXTURE_2D,at,ht,Yt,$t,Gt);b.generateMipmaps=!1}else if(te){if(ye){let at=Nt(Ct);e.texStorage2D(i.TEXTURE_2D,vt,ht,at.width,at.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Yt,$t,Ct)}else e.texImage2D(i.TEXTURE_2D,0,ht,Yt,$t,Ct);m(b)&&p(K),Kt.__version=lt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function St(C,b,W){if(b.image.length!==6)return;let K=le(C,b),wt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let lt=n.get(wt);if(wt.version!==lt.__version||K===!0){e.activeTexture(i.TEXTURE0+W);let Kt=Ce.getPrimaries(Ce.workingColorSpace),Ot=b.colorSpace===Ii?null:Ce.getPrimaries(b.colorSpace),Ht=b.colorSpace===Ii||Kt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let fe=b.isCompressedTexture||b.image[0].isCompressedTexture,Ct=b.image[0]&&b.image[0].isDataTexture,Yt=[];for(let yt=0;yt<6;yt++)!fe&&!Ct?Yt[yt]=y(b.image[yt],!0,s.maxCubemapSize):Yt[yt]=Ct?b.image[yt].image:b.image[yt],Yt[yt]=Jt(b,Yt[yt]);let $t=Yt[0],ht=r.convert(b.format,b.colorSpace),Gt=r.convert(b.type),_e=S(b.internalFormat,ht,Gt,b.colorSpace),te=b.isVideoTexture!==!0,ye=lt.__version===void 0||K===!0,k=wt.dataReady,vt=H(b,$t);jt(i.TEXTURE_CUBE_MAP,b);let at;if(fe){te&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,_e,$t.width,$t.height);for(let yt=0;yt<6;yt++){at=Yt[yt].mipmaps;for(let zt=0;zt<at.length;zt++){let Bt=at[zt];b.format!==Zn?ht!==null?te?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,Bt.width,Bt.height,ht,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,_e,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,Bt.width,Bt.height,ht,Gt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,_e,Bt.width,Bt.height,0,ht,Gt,Bt.data)}}}else{if(at=b.mipmaps,te&&ye){at.length>0&&vt++;let yt=Nt(Yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,_e,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Ct){te?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Yt[yt].width,Yt[yt].height,ht,Gt,Yt[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_e,Yt[yt].width,Yt[yt].height,0,ht,Gt,Yt[yt].data);for(let zt=0;zt<at.length;zt++){let ce=at[zt].image[yt].image;te?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,ce.width,ce.height,ht,Gt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,_e,ce.width,ce.height,0,ht,Gt,ce.data)}}else{te?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ht,Gt,Yt[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_e,ht,Gt,Yt[yt]);for(let zt=0;zt<at.length;zt++){let Bt=at[zt];te?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,ht,Gt,Bt.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,_e,ht,Gt,Bt.image[yt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),lt.__version=wt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Q(C,b,W,K,wt,lt){let Kt=r.convert(W.format,W.colorSpace),Ot=r.convert(W.type),Ht=S(W.internalFormat,Kt,Ot,W.colorSpace),fe=n.get(b),Ct=n.get(W);if(Ct.__renderTarget=b,!fe.__hasExternalTextures){let Yt=Math.max(1,b.width>>lt),$t=Math.max(1,b.height>>lt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,lt,Ht,Yt,$t,b.depth,0,Kt,Ot,null):e.texImage2D(wt,lt,Ht,Yt,$t,0,Kt,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),mt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,wt,Ct.__webglTexture,0,bt(b)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,wt,Ct.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let K=b.depthTexture,wt=K&&K.isDepthTexture?K.type:null,lt=w(b.stencilBuffer,wt),Kt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=bt(b);mt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,lt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,C)}else{let K=b.textures;for(let wt=0;wt<K.length;wt++){let lt=K[wt],Kt=r.convert(lt.format,lt.colorSpace),Ot=r.convert(lt.type),Ht=S(lt.internalFormat,Kt,Ot,lt.colorSpace),fe=bt(b);W&&mt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Ht,b.width,b.height):mt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,Ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ht,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let wt=K.__webglTexture,lt=bt(b);if(b.depthTexture.format===Ls)mt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(b.depthTexture.format===Bs)mt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function U(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let wt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",wt)};K.addEventListener("dispose",wt),b.__depthDisposeCallback=wt}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Tt(b.__webglFramebuffer,C)}else if(W){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),it(b.__webglDepthbuffer[K],C,!1);else{let wt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function D(C,b,W){let K=n.get(C);b!==void 0&&Q(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&U(C)}function st(C){let b=C.texture,W=n.get(C),K=n.get(b);C.addEventListener("dispose",z);let wt=C.textures,lt=C.isWebGLCubeRenderTarget===!0,Kt=wt.length>1;if(Kt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,a.memory.textures++),lt){W.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[Ot]=[];for(let Ht=0;Ht<b.mipmaps.length;Ht++)W.__webglFramebuffer[Ot][Ht]=i.createFramebuffer()}else W.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Ot=0;Ot<b.mipmaps.length;Ot++)W.__webglFramebuffer[Ot]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let Ot=0,Ht=wt.length;Ot<Ht;Ot++){let fe=n.get(wt[Ot]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&mt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Ot=0;Ot<wt.length;Ot++){let Ht=wt[Ot];W.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Ot]);let fe=r.convert(Ht.format,Ht.colorSpace),Ct=r.convert(Ht.type),Yt=S(Ht.internalFormat,fe,Ct,Ht.colorSpace,C.isXRRenderTarget===!0),$t=bt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Yt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,W.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),it(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),jt(i.TEXTURE_CUBE_MAP,b);for(let Ot=0;Ot<6;Ot++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ht=0;Ht<b.mipmaps.length;Ht++)Q(W.__webglFramebuffer[Ot][Ht],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ht);else Q(W.__webglFramebuffer[Ot],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let Ot=0,Ht=wt.length;Ot<Ht;Ot++){let fe=wt[Ot],Ct=n.get(fe);e.bindTexture(i.TEXTURE_2D,Ct.__webglTexture),jt(i.TEXTURE_2D,fe),Q(W.__webglFramebuffer,C,fe,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),m(fe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ot=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,K.__webglTexture),jt(Ot,b),b.mipmaps&&b.mipmaps.length>0)for(let Ht=0;Ht<b.mipmaps.length;Ht++)Q(W.__webglFramebuffer[Ht],C,b,i.COLOR_ATTACHMENT0,Ot,Ht);else Q(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Ot,0);m(b)&&p(Ot),e.unbindTexture()}C.depthBuffer&&U(C)}function rt(C){let b=C.textures;for(let W=0,K=b.length;W<K;W++){let wt=b[W];if(m(wt)){let lt=T(C),Kt=n.get(wt).__webglTexture;e.bindTexture(lt,Kt),p(lt),e.unbindTexture()}}}let ut=[],A=[];function Mt(C){if(C.samples>0){if(mt(C)===!1){let b=C.textures,W=C.width,K=C.height,wt=i.COLOR_BUFFER_BIT,lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(C),Ot=b.length>1;if(Ot)for(let Ht=0;Ht<b.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Ht=0;Ht<b.length;Ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Ht]);let fe=n.get(b[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,wt,i.NEAREST),l===!0&&(ut.length=0,A.length=0,ut.push(i.COLOR_ATTACHMENT0+Ht),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ut.push(lt),A.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let Ht=0;Ht<b.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Ht]);let fe=n.get(b[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,fe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function bt(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ft(C){let b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function Jt(C,b){let W=C.colorSpace,K=C.format,wt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==qs&&W!==Ii&&(Ce.getTransfer(W)===Ne?(K!==Zn||wt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=Z,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=gt,this.setTextureCube=et,this.rebindTextures=D,this.setupRenderTarget=st,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=mt}function xg(i,t){function e(n,s=Ii){let r,a=Ce.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===au)return i.RGB;if(n===Zn)return i.RGBA;if(n===ou)return i.LUMINANCE;if(n===lu)return i.LUMINANCE_ALPHA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===bc)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===cu)return i.RG;if(n===wc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===aa||n===oa||n===la||n===ca)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===bl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===wl||n===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===Tl||n===El||n===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},on=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},vg={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:_g,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,v=null,y=new Xl,m=e.getContextAttributes(),p=null,T=null,S=[],w=[],H=new Xt,L=null,z=new _n;z.viewport=new Ze;let I=new _n;I.viewport=new Ze;let M=[z,I],_=new Gl,N=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let St=S[ct];return St===void 0&&(St=new fr,S[ct]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ct){let St=S[ct];return St===void 0&&(St=new fr,S[ct]=St),St.getGripSpace()},this.getHand=function(ct){let St=S[ct];return St===void 0&&(St=new fr,S[ct]=St),St.getHandSpace()};function J(ct){let St=w.indexOf(ct.inputSource);if(St===-1)return;let Q=S[St];Q!==void 0&&(Q.update(ct.inputSource,ct.frame,c||a),Q.dispatchEvent({type:ct.type,data:ct.inputSource}))}function g(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",g),s.removeEventListener("inputsourceschange",Y);for(let ct=0;ct<S.length;ct++){let St=w[ct];St!==null&&(w[ct]=null,S[ct].disconnect(St))}N=null,Z=null,y.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,T=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",g),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(H),s.renderState.layers===void 0){let St={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new fi(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let St=null,Q=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=m.stencil?Bs:Ls,Q=m.stencil?Os:ts);let Tt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new fi(f.textureWidth,f.textureHeight,{format:Zn,type:di,depthTexture:new Ta(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(ct){for(let St=0;St<ct.removed.length;St++){let Q=ct.removed[St],it=w.indexOf(Q);it>=0&&(w[it]=null,S[it].disconnect(Q))}for(let St=0;St<ct.added.length;St++){let Q=ct.added[St],it=w.indexOf(Q);if(it===-1){for(let U=0;U<S.length;U++)if(U>=w.length){w.push(Q),it=U;break}else if(w[U]===null){w[U]=Q,it=U;break}if(it===-1)break}let Tt=S[it];Tt&&Tt.connect(Q)}}let G=new B,gt=new B;function et(ct,St,Q){G.setFromMatrixPosition(St.matrixWorld),gt.setFromMatrixPosition(Q.matrixWorld);let it=G.distanceTo(gt),Tt=St.projectionMatrix.elements,U=Q.projectionMatrix.elements,D=Tt[14]/(Tt[10]-1),st=Tt[14]/(Tt[10]+1),rt=(Tt[9]+1)/Tt[5],ut=(Tt[9]-1)/Tt[5],A=(Tt[8]-1)/Tt[0],Mt=(U[8]+1)/U[0],bt=D*A,mt=D*Mt,ft=it/(-A+Mt),Jt=ft*-A;if(St.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Jt),ct.translateZ(ft),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),Tt[10]===-1)ct.projectionMatrix.copy(St.projectionMatrix),ct.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{let Nt=D+ft,C=st+ft,b=bt-Jt,W=mt+(it-Jt),K=rt*st/C*Nt,wt=ut*st/C*Nt;ct.projectionMatrix.makePerspective(b,W,K,wt,Nt,C),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function Ft(ct,St){St===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(St.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let St=ct.near,Q=ct.far;y.texture!==null&&(y.depthNear>0&&(St=y.depthNear),y.depthFar>0&&(Q=y.depthFar)),_.near=I.near=z.near=St,_.far=I.far=z.far=Q,(N!==_.near||Z!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),N=_.near,Z=_.far),z.layers.mask=ct.layers.mask|2,I.layers.mask=ct.layers.mask|4,_.layers.mask=z.layers.mask|I.layers.mask;let it=ct.parent,Tt=_.cameras;Ft(_,it);for(let U=0;U<Tt.length;U++)Ft(Tt[U],it);Tt.length===2?et(_,z,I):_.projectionMatrix.copy(z.projectionMatrix),Ut(ct,_,it)};function Ut(ct,St,Q){Q===null?ct.matrix.copy(St.matrixWorld):(ct.matrix.copy(Q.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(St.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(St.projectionMatrix),ct.projectionMatrixInverse.copy(St.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Il*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ct){l=ct,f!==null&&(f.fixedFoveation=ct),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ct)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let qt=null;function jt(ct,St){if(u=St.getViewerPose(c||a),v=St,u!==null){let Q=u.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let it=!1;Q.length!==_.cameras.length&&(_.cameras.length=0,it=!0);for(let U=0;U<Q.length;U++){let D=Q[U],st=null;if(d!==null)st=d.getViewport(D);else{let ut=h.getViewSubImage(f,D);st=ut.viewport,U===0&&(t.setRenderTargetTextures(T,ut.colorTexture,f.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(T))}let rt=M[U];rt===void 0&&(rt=new _n,rt.layers.enable(U),rt.viewport=new Ze,M[U]=rt),rt.matrix.fromArray(D.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(D.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(st.x,st.y,st.width,st.height),U===0&&(_.matrix.copy(rt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),it===!0&&_.cameras.push(rt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let U=h.getDepthInformation(Q[0]);U&&U.isValid&&U.texture&&y.init(t,U,s.renderState)}}for(let Q=0;Q<S.length;Q++){let it=w[Q],Tt=S[Q];it!==null&&Tt!==void 0&&Tt.update(it,St,c||a)}qt&&qt(ct,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),v=null}let le=new gu;le.setAnimationLoop(jt),this.setAnimationLoop=function(ct){qt=ct},this.dispose=function(){}}},Zi=new bn,bg=new Se;function Mg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,S,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,T,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),S=T.envMap,w=T.envMapRotation;S&&(m.envMap.value=S,Zi.copy(w),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(Zi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let w=S.program;n.uniformBlockBinding(T,w)}function c(T,S){let w=s[T.id];w===void 0&&(v(T),w=u(T),s[T.id]=w,T.addEventListener("dispose",m));let H=S.program;n.updateUBOMapping(T,H);let L=t.render.frame;r[T.id]!==L&&(f(T),r[T.id]=L)}function u(T){let S=h();T.__bindingPointIndex=S;let w=i.createBuffer(),H=T.__size,L=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,H,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,w),w}function h(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=s[T.id],w=T.uniforms,H=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let L=0,z=w.length;L<z;L++){let I=Array.isArray(w[L])?w[L]:[w[L]];for(let M=0,_=I.length;M<_;M++){let N=I[M];if(d(N,L,M,H)===!0){let Z=N.__offset,J=Array.isArray(N.value)?N.value:[N.value],g=0;for(let Y=0;Y<J.length;Y++){let G=J[Y],gt=y(G);typeof G=="number"||typeof G=="boolean"?(N.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,Z+g,N.__data)):G.isMatrix3?(N.__data[0]=G.elements[0],N.__data[1]=G.elements[1],N.__data[2]=G.elements[2],N.__data[3]=0,N.__data[4]=G.elements[3],N.__data[5]=G.elements[4],N.__data[6]=G.elements[5],N.__data[7]=0,N.__data[8]=G.elements[6],N.__data[9]=G.elements[7],N.__data[10]=G.elements[8],N.__data[11]=0):(G.toArray(N.__data,g),g+=gt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,S,w,H){let L=T.value,z=S+"_"+w;if(H[z]===void 0)return typeof L=="number"||typeof L=="boolean"?H[z]=L:H[z]=L.clone(),!0;{let I=H[z];if(typeof L=="number"||typeof L=="boolean"){if(I!==L)return H[z]=L,!0}else if(I.equals(L)===!1)return I.copy(L),!0}return!1}function v(T){let S=T.uniforms,w=0,H=16;for(let z=0,I=S.length;z<I;z++){let M=Array.isArray(S[z])?S[z]:[S[z]];for(let _=0,N=M.length;_<N;_++){let Z=M[_],J=Array.isArray(Z.value)?Z.value:[Z.value];for(let g=0,Y=J.length;g<Y;g++){let G=J[g],gt=y(G),et=w%H,Ft=et%gt.boundary,Ut=et+Ft;w+=Ft,Ut!==0&&H-Ut<gt.storage&&(w+=H-Ut),Z.__data=new Float32Array(gt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=w,w+=gt.storage}}}let L=w%H;return L>0&&(w+=H-L),T.__size=w,T.__cache={},this}function y(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ea=class{constructor(t={}){let{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=Di,this.toneMappingExposure=1;let w=this,H=!1,L=0,z=0,I=null,M=-1,_=null,N=new Ze,Z=new Ze,J=null,g=new ae(0),Y=0,G=e.width,gt=e.height,et=1,Ft=null,Ut=null,qt=new Ze(0,0,G,gt),jt=new Ze(0,0,G,gt),le=!1,ct=new xr,St=!1,Q=!1,it=new Se,Tt=new Se,U=new B,D=new Ze,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ut(){return I===null?et:1}let A=n;function Mt(E,X){return e.getContext(E,X)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mc}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),A===null){let X="webgl2";if(A=Mt(X,E),A===null)throw Mt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let bt,mt,ft,Jt,Nt,C,b,W,K,wt,lt,Kt,Ot,Ht,fe,Ct,Yt,$t,ht,Gt,_e,te,ye,k;function vt(){bt=new Bm(A),bt.init(),te=new xg(A,bt),mt=new Dm(A,bt,t,te),ft=new pg(A,bt),mt.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),Jt=new Hm(A),Nt=new eg,C=new gg(A,bt,ft,Nt,mt,te,Jt),b=new Nm(w),W=new Om(w),K=new Zd(A),ye=new Pm(A,K),wt=new km(A,K,Jt,ye),lt=new Gm(A,wt,K,Jt),ht=new Wm(A,mt,C),Ct=new Um(Nt),Kt=new tg(w,b,W,bt,mt,ye,Ct),Ot=new Mg(w,Nt),Ht=new ig,fe=new cg(bt),$t=new Im(w,b,W,ft,lt,d,l),Yt=new dg(w,lt,mt),k=new wg(A,Jt,mt,ft),Gt=new Lm(A,bt,Jt),_e=new Vm(A,bt,Jt),Jt.programs=Kt.programs,w.capabilities=mt,w.extensions=bt,w.properties=Nt,w.renderLists=Ht,w.shadowMap=Yt,w.state=ft,w.info=Jt}vt();let at=new ql(w,A);this.xr=at,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let E=bt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=bt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(G,gt,!1))},this.getSize=function(E){return E.set(G,gt)},this.setSize=function(E,X,tt=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,gt=X,e.width=Math.floor(E*et),e.height=Math.floor(X*et),tt===!0&&(e.style.width=E+"px",e.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(G*et,gt*et).floor()},this.setDrawingBufferSize=function(E,X,tt){G=E,gt=X,et=tt,e.width=Math.floor(E*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(qt)},this.setViewport=function(E,X,tt,nt){E.isVector4?qt.set(E.x,E.y,E.z,E.w):qt.set(E,X,tt,nt),ft.viewport(N.copy(qt).multiplyScalar(et).round())},this.getScissor=function(E){return E.copy(jt)},this.setScissor=function(E,X,tt,nt){E.isVector4?jt.set(E.x,E.y,E.z,E.w):jt.set(E,X,tt,nt),ft.scissor(Z.copy(jt).multiplyScalar(et).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(E){ft.setScissorTest(le=E)},this.setOpaqueSort=function(E){Ft=E},this.setTransparentSort=function(E){Ut=E},this.getClearColor=function(E){return E.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(E=!0,X=!0,tt=!0){let nt=0;if(E){let q=!1;if(I!==null){let It=I.texture.format;q=It===Sc||It===wc||It===Mc}if(q){let It=I.texture.type,Wt=It===di||It===ts||It===gr||It===Os||It===_c||It===yc,ee=$t.getClearColor(),ne=$t.getClearAlpha(),Zt=ee.r,he=ee.g,ie=ee.b;Wt?(v[0]=Zt,v[1]=he,v[2]=ie,v[3]=ne,A.clearBufferuiv(A.COLOR,0,v)):(y[0]=Zt,y[1]=he,y[2]=ie,y[3]=ne,A.clearBufferiv(A.COLOR,0,y))}else nt|=A.COLOR_BUFFER_BIT}X&&(nt|=A.DEPTH_BUFFER_BIT),tt&&(nt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Ht.dispose(),fe.dispose(),Nt.dispose(),b.dispose(),W.dispose(),lt.dispose(),ye.dispose(),k.dispose(),Kt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Rt),at.removeEventListener("sessionend",Et),Pt.stop()};function yt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let E=Jt.autoReset,X=Yt.enabled,tt=Yt.autoUpdate,nt=Yt.needsUpdate,q=Yt.type;vt(),Jt.autoReset=E,Yt.enabled=X,Yt.autoUpdate=tt,Yt.needsUpdate=nt,Yt.type=q}function Bt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let X=E.target;X.removeEventListener("dispose",ce),O(X)}function O(E){ot(E),Nt.remove(E)}function ot(E){let X=Nt.get(E).programs;X!==void 0&&(X.forEach(function(tt){Kt.releaseProgram(tt)}),E.isShaderMaterial&&Kt.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,tt,nt,q,It){X===null&&(X=st);let Wt=q.isMesh&&q.matrixWorld.determinant()<0,ee=De(E,X,tt,nt,q);ft.setMaterial(nt,Wt);let ne=tt.index,Zt=1;if(nt.wireframe===!0){if(ne=wt.getWireframeAttribute(tt),ne===void 0)return;Zt=2}let he=tt.drawRange,ie=tt.attributes.position,xe=he.start*Zt,Ae=(he.start+he.count)*Zt;It!==null&&(xe=Math.max(xe,It.start*Zt),Ae=Math.min(Ae,(It.start+It.count)*Zt)),ne!==null?(xe=Math.max(xe,0),Ae=Math.min(Ae,ne.count)):ie!=null&&(xe=Math.max(xe,0),Ae=Math.min(Ae,ie.count));let Re=Ae-xe;if(Re<0||Re===1/0)return;ye.setup(q,nt,ee,tt,ne);let Be,de=Gt;if(ne!==null&&(Be=K.get(ne),de=_e,de.setIndex(Be)),q.isMesh)nt.wireframe===!0?(ft.setLineWidth(nt.wireframeLinewidth*ut()),de.setMode(A.LINES)):de.setMode(A.TRIANGLES);else if(q.isLine){let se=nt.linewidth;se===void 0&&(se=1),ft.setLineWidth(se*ut()),q.isLineSegments?de.setMode(A.LINES):q.isLineLoop?de.setMode(A.LINE_LOOP):de.setMode(A.LINE_STRIP)}else q.isPoints?de.setMode(A.POINTS):q.isSprite&&de.setMode(A.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)de.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let se=q._multiDrawStarts,Pn=q._multiDrawCounts,Ie=q._multiDrawCount,sn=ne?K.get(ne).bytesPerElement:1,Gn=Nt.get(nt).currentProgram.getUniforms();for(let un=0;un<Ie;un++)Gn.setValue(A,"_gl_DrawID",un),de.render(se[un]/sn,Pn[un])}else if(q.isInstancedMesh)de.renderInstances(xe,Re,q.count);else if(tt.isInstancedBufferGeometry){let se=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Pn=Math.min(tt.instanceCount,se);de.renderInstances(xe,Re,Pn)}else de.render(xe,Re)};function j(E,X,tt){E.transparent===!0&&E.side===yn&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,Oi(E,X,tt),E.side=Ni,E.needsUpdate=!0,Oi(E,X,tt),E.side=yn):Oi(E,X,tt)}this.compile=function(E,X,tt=null){tt===null&&(tt=E),p=fe.get(tt),p.init(X),S.push(p),tt.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),E!==tt&&E.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let nt=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let It=q.material;if(It)if(Array.isArray(It))for(let Wt=0;Wt<It.length;Wt++){let ee=It[Wt];j(ee,tt,q),nt.add(ee)}else j(It,tt,q),nt.add(It)}),S.pop(),p=null,nt},this.compileAsync=function(E,X,tt=null){let nt=this.compile(E,X,tt);return new Promise(q=>{function It(){if(nt.forEach(function(Wt){Nt.get(Wt).currentProgram.isReady()&&nt.delete(Wt)}),nt.size===0){q(E);return}setTimeout(It,10)}bt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let pt=null;function dt(E){pt&&pt(E)}function Rt(){Pt.stop()}function Et(){Pt.start()}let Pt=new gu;Pt.setAnimationLoop(dt),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(E){pt=E,at.setAnimationLoop(E),E===null?Pt.stop():Pt.start()},at.addEventListener("sessionstart",Rt),at.addEventListener("sessionend",Et),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(X),X=at.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,X,I),p=fe.get(E,S.length),p.init(X),S.push(p),Tt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ct.setFromProjectionMatrix(Tt),Q=this.localClippingEnabled,St=Ct.init(this.clippingPlanes,Q),m=Ht.get(E,T.length),m.init(),T.push(m),at.enabled===!0&&at.isPresenting===!0){let It=w.xr.getDepthSensingMesh();It!==null&&Dt(It,X,-1/0,w.sortObjects)}Dt(E,X,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(Ft,Ut),rt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,rt&&$t.addToRenderList(m,E),this.info.render.frame++,St===!0&&Ct.beginShadows();let tt=p.state.shadowsArray;Yt.render(tt,E,X),St===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let It=X.cameras;if(q.length>0)for(let Wt=0,ee=It.length;Wt<ee;Wt++){let ne=It[Wt];Ue(nt,q,E,ne)}rt&&$t.render(E);for(let Wt=0,ee=It.length;Wt<ee;Wt++){let ne=It[Wt];be(m,E,ne,ne.viewport)}}else q.length>0&&Ue(nt,q,E,X),rt&&$t.render(E),be(m,E,X);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(w,E,X),ye.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],St===!0&&Ct.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Dt(E,X,tt,nt){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ct.intersectsSprite(E)){nt&&D.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);let Wt=lt.update(E),ee=E.material;ee.visible&&m.push(E,Wt,ee,tt,D.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ct.intersectsObject(E))){let Wt=lt.update(E),ee=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),D.copy(E.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),D.copy(Wt.boundingSphere.center)),D.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)),Array.isArray(ee)){let ne=Wt.groups;for(let Zt=0,he=ne.length;Zt<he;Zt++){let ie=ne[Zt],xe=ee[ie.materialIndex];xe&&xe.visible&&m.push(E,Wt,xe,tt,D.z,ie)}}else ee.visible&&m.push(E,Wt,ee,tt,D.z,null)}}let It=E.children;for(let Wt=0,ee=It.length;Wt<ee;Wt++)Dt(It[Wt],X,tt,nt)}function be(E,X,tt,nt){let q=E.opaque,It=E.transmissive,Wt=E.transparent;p.setupLightsView(tt),St===!0&&Ct.setGlobalState(w.clippingPlanes,tt),nt&&ft.viewport(N.copy(nt)),q.length>0&&Rn(q,X,tt),It.length>0&&Rn(It,X,tt),Wt.length>0&&Rn(Wt,X,tt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Ue(E,X,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new fi(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?Sr:di,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let It=p.state.transmissionRenderTarget[nt.id],Wt=nt.viewport||N;It.setSize(Wt.z,Wt.w);let ee=w.getRenderTarget();w.setRenderTarget(It),w.getClearColor(g),Y=w.getClearAlpha(),Y<1&&w.setClearColor(16777215,.5),w.clear(),rt&&$t.render(tt);let ne=w.toneMapping;w.toneMapping=Di;let Zt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),St===!0&&Ct.setGlobalState(w.clippingPlanes,nt),Rn(E,tt,nt),C.updateMultisampleRenderTarget(It),C.updateRenderTargetMipmap(It),bt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let ie=0,xe=X.length;ie<xe;ie++){let Ae=X[ie],Re=Ae.object,Be=Ae.geometry,de=Ae.material,se=Ae.group;if(de.side===yn&&Re.layers.test(nt.layers)){let Pn=de.side;de.side=pn,de.needsUpdate=!0,$s(Re,tt,nt,Be,de,se),de.side=Pn,de.needsUpdate=!0,he=!0}}he===!0&&(C.updateMultisampleRenderTarget(It),C.updateRenderTargetMipmap(It))}w.setRenderTarget(ee),w.setClearColor(g,Y),Zt!==void 0&&(nt.viewport=Zt),w.toneMapping=ne}function Rn(E,X,tt){let nt=X.isScene===!0?X.overrideMaterial:null;for(let q=0,It=E.length;q<It;q++){let Wt=E[q],ee=Wt.object,ne=Wt.geometry,Zt=nt===null?Wt.material:nt,he=Wt.group;ee.layers.test(tt.layers)&&$s(ee,X,tt,ne,Zt,he)}}function $s(E,X,tt,nt,q,It){E.onBeforeRender(w,X,tt,nt,q,It),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(w,X,tt,nt,E,It),q.transparent===!0&&q.side===yn&&q.forceSinglePass===!1?(q.side=pn,q.needsUpdate=!0,w.renderBufferDirect(tt,X,nt,q,E,It),q.side=Ni,q.needsUpdate=!0,w.renderBufferDirect(tt,X,nt,q,E,It),q.side=yn):w.renderBufferDirect(tt,X,nt,q,E,It),E.onAfterRender(w,X,tt,nt,q,It)}function Oi(E,X,tt){X.isScene!==!0&&(X=st);let nt=Nt.get(E),q=p.state.lights,It=p.state.shadowsArray,Wt=q.state.version,ee=Kt.getParameters(E,q.state,It,X,tt),ne=Kt.getProgramCacheKey(ee),Zt=nt.programs;nt.environment=E.isMeshStandardMaterial?X.environment:null,nt.fog=X.fog,nt.envMap=(E.isMeshStandardMaterial?W:b).get(E.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Zt===void 0&&(E.addEventListener("dispose",ce),Zt=new Map,nt.programs=Zt);let he=Zt.get(ne);if(he!==void 0){if(nt.currentProgram===he&&nt.lightsStateVersion===Wt)return kn(E,ee),he}else ee.uniforms=Kt.getUniforms(E),E.onBeforeCompile(ee,w),he=Kt.acquireProgram(ee,ne),Zt.set(ne,he),nt.uniforms=ee.uniforms;let ie=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ie.clippingPlanes=Ct.uniform),kn(E,ee),nt.needsLights=In(E),nt.lightsStateVersion=Wt,nt.needsLights&&(ie.ambientLightColor.value=q.state.ambient,ie.lightProbe.value=q.state.probe,ie.directionalLights.value=q.state.directional,ie.directionalLightShadows.value=q.state.directionalShadow,ie.spotLights.value=q.state.spot,ie.spotLightShadows.value=q.state.spotShadow,ie.rectAreaLights.value=q.state.rectArea,ie.ltc_1.value=q.state.rectAreaLTC1,ie.ltc_2.value=q.state.rectAreaLTC2,ie.pointLights.value=q.state.point,ie.pointLightShadows.value=q.state.pointShadow,ie.hemisphereLights.value=q.state.hemi,ie.directionalShadowMap.value=q.state.directionalShadowMap,ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ie.spotShadowMap.value=q.state.spotShadowMap,ie.spotLightMatrix.value=q.state.spotLightMatrix,ie.spotLightMap.value=q.state.spotLightMap,ie.pointShadowMap.value=q.state.pointShadowMap,ie.pointShadowMatrix.value=q.state.pointShadowMatrix),nt.currentProgram=he,nt.uniformsList=null,he}function Ks(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=Us.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function kn(E,X){let tt=Nt.get(E);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function De(E,X,tt,nt,q){X.isScene!==!0&&(X=st),C.resetTextureUnits();let It=X.fog,Wt=nt.isMeshStandardMaterial?X.environment:null,ee=I===null?w.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:qs,ne=(nt.isMeshStandardMaterial?W:b).get(nt.envMap||Wt),Zt=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,he=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),ie=!!tt.morphAttributes.position,xe=!!tt.morphAttributes.normal,Ae=!!tt.morphAttributes.color,Re=Di;nt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Re=w.toneMapping);let Be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,de=Be!==void 0?Be.length:0,se=Nt.get(nt),Pn=p.state.lights;if(St===!0&&(Q===!0||E!==_)){let tn=E===_&&nt.id===M;Ct.setState(nt,E,tn)}let Ie=!1;nt.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Pn.state.version||se.outputColorSpace!==ee||q.isBatchedMesh&&se.batching===!1||!q.isBatchedMesh&&se.batching===!0||q.isBatchedMesh&&se.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&se.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&se.instancing===!1||!q.isInstancedMesh&&se.instancing===!0||q.isSkinnedMesh&&se.skinning===!1||!q.isSkinnedMesh&&se.skinning===!0||q.isInstancedMesh&&se.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&se.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&se.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&se.instancingMorph===!1&&q.morphTexture!==null||se.envMap!==ne||nt.fog===!0&&se.fog!==It||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Ct.numPlanes||se.numIntersection!==Ct.numIntersection)||se.vertexAlphas!==Zt||se.vertexTangents!==he||se.morphTargets!==ie||se.morphNormals!==xe||se.morphColors!==Ae||se.toneMapping!==Re||se.morphTargetsCount!==de)&&(Ie=!0):(Ie=!0,se.__version=nt.version);let sn=se.currentProgram;Ie===!0&&(sn=Oi(nt,X,q));let Gn=!1,un=!1,Bi=!1,Pe=sn.getUniforms(),we=se.uniforms;if(ft.useProgram(sn.program)&&(Gn=!0,un=!0,Bi=!0),nt.id!==M&&(M=nt.id,un=!0),Gn||_!==E){ft.buffers.depth.getReversed()?(it.copy(E.projectionMatrix),Cd(it),Rd(it),Pe.setValue(A,"projectionMatrix",it)):Pe.setValue(A,"projectionMatrix",E.projectionMatrix),Pe.setValue(A,"viewMatrix",E.matrixWorldInverse);let Ln=Pe.map.cameraPosition;Ln!==void 0&&Ln.setValue(A,U.setFromMatrixPosition(E.matrixWorld)),mt.logarithmicDepthBuffer&&Pe.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Pe.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,un=!0,Bi=!0)}if(q.isSkinnedMesh){Pe.setOptional(A,q,"bindMatrix"),Pe.setOptional(A,q,"bindMatrixInverse");let tn=q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Pe.setValue(A,"boneTexture",tn.boneTexture,C))}q.isBatchedMesh&&(Pe.setOptional(A,q,"batchingTexture"),Pe.setValue(A,"batchingTexture",q._matricesTexture,C),Pe.setOptional(A,q,"batchingIdTexture"),Pe.setValue(A,"batchingIdTexture",q._indirectTexture,C),Pe.setOptional(A,q,"batchingColorTexture"),q._colorsTexture!==null&&Pe.setValue(A,"batchingColorTexture",q._colorsTexture,C));let ni=tt.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ht.update(q,tt,sn),(un||se.receiveShadow!==q.receiveShadow)&&(se.receiveShadow=q.receiveShadow,Pe.setValue(A,"receiveShadow",q.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(we.envMap.value=ne,we.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&X.environment!==null&&(we.envMapIntensity.value=X.environmentIntensity),un&&(Pe.setValue(A,"toneMappingExposure",w.toneMappingExposure),se.needsLights&&Ir(we,Bi),It&&nt.fog===!0&&Ot.refreshFogUniforms(we,It),Ot.refreshMaterialUniforms(we,nt,et,gt,p.state.transmissionRenderTarget[E.id]),Us.upload(A,Ks(se),we,C)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Us.upload(A,Ks(se),we,C),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Pe.setValue(A,"center",q.center),Pe.setValue(A,"modelViewMatrix",q.modelViewMatrix),Pe.setValue(A,"normalMatrix",q.normalMatrix),Pe.setValue(A,"modelMatrix",q.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let tn=nt.uniformsGroups;for(let Ln=0,Vn=tn.length;Ln<Vn;Ln++){let js=tn[Ln];k.update(js,sn),k.bind(js,sn)}}return sn}function Ir(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function In(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,X,tt){Nt.get(E.texture).__webglTexture=X,Nt.get(E.depthTexture).__webglTexture=tt;let nt=Nt.get(E);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,X){let tt=Nt.get(E);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,tt=0){I=E,L=X,z=tt;let nt=!0,q=null,It=!1,Wt=!1;if(E){let ne=Nt.get(E);if(ne.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(A.FRAMEBUFFER,null),nt=!1;else if(ne.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(ne.__hasExternalTextures)C.rebindTextures(E,Nt.get(E.texture).__webglTexture,Nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(ne.__boundDepthTexture!==ie){if(ie!==null&&Nt.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let Zt=E.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Wt=!0);let he=Nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(he[X])?q=he[X][tt]:q=he[X],It=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?q=Nt.get(E).__webglMultisampledFramebuffer:Array.isArray(he)?q=he[tt]:q=he,N.copy(E.viewport),Z.copy(E.scissor),J=E.scissorTest}else N.copy(qt).multiplyScalar(et).floor(),Z.copy(jt).multiplyScalar(et).floor(),J=le;if(ft.bindFramebuffer(A.FRAMEBUFFER,q)&&nt&&ft.drawBuffers(E,q),ft.viewport(N),ft.scissor(Z),ft.setScissorTest(J),It){let ne=Nt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne.__webglTexture,tt)}else if(Wt){let ne=Nt.get(E.texture),Zt=X||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,ne.__webglTexture,tt||0,Zt)}M=-1},this.readRenderTargetPixels=function(E,X,tt,nt,q,It,Wt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Wt!==void 0&&(ee=ee[Wt]),ee){ft.bindFramebuffer(A.FRAMEBUFFER,ee);try{let ne=E.texture,Zt=ne.format,he=ne.type;if(!mt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-nt&&tt>=0&&tt<=E.height-q&&A.readPixels(X,tt,nt,q,te.convert(Zt),te.convert(he),It)}finally{let ne=I!==null?Nt.get(I).__webglFramebuffer:null;ft.bindFramebuffer(A.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(E,X,tt,nt,q,It,Wt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Wt!==void 0&&(ee=ee[Wt]),ee){let ne=E.texture,Zt=ne.format,he=ne.type;if(!mt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=E.width-nt&&tt>=0&&tt<=E.height-q){ft.bindFramebuffer(A.FRAMEBUFFER,ee);let ie=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ie),A.bufferData(A.PIXEL_PACK_BUFFER,It.byteLength,A.STREAM_READ),A.readPixels(X,tt,nt,q,te.convert(Zt),te.convert(he),0);let xe=I!==null?Nt.get(I).__webglFramebuffer:null;ft.bindFramebuffer(A.FRAMEBUFFER,xe);let Ae=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Ad(A,Ae,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ie),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,It),A.deleteBuffer(ie),A.deleteSync(Ae),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,tt=0){E.isTexture!==!0&&(ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1]);let nt=Math.pow(2,-tt),q=Math.floor(E.image.width*nt),It=Math.floor(E.image.height*nt),Wt=X!==null?X.x:0,ee=X!==null?X.y:0;C.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,tt,0,0,Wt,ee,q,It),ft.unbindTexture()},this.copyTextureToTexture=function(E,X,tt=null,nt=null,q=0){E.isTexture!==!0&&(ur("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,E=arguments[1],X=arguments[2],q=arguments[3]||0,tt=null);let It,Wt,ee,ne,Zt,he,ie,xe,Ae,Re=E.isCompressedTexture?E.mipmaps[q]:E.image;tt!==null?(It=tt.max.x-tt.min.x,Wt=tt.max.y-tt.min.y,ee=tt.isBox3?tt.max.z-tt.min.z:1,ne=tt.min.x,Zt=tt.min.y,he=tt.isBox3?tt.min.z:0):(It=Re.width,Wt=Re.height,ee=Re.depth||1,ne=0,Zt=0,he=0),nt!==null?(ie=nt.x,xe=nt.y,Ae=nt.z):(ie=0,xe=0,Ae=0);let Be=te.convert(X.format),de=te.convert(X.type),se;X.isData3DTexture?(C.setTexture3D(X,0),se=A.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(C.setTexture2DArray(X,0),se=A.TEXTURE_2D_ARRAY):(C.setTexture2D(X,0),se=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,X.unpackAlignment);let Pn=A.getParameter(A.UNPACK_ROW_LENGTH),Ie=A.getParameter(A.UNPACK_IMAGE_HEIGHT),sn=A.getParameter(A.UNPACK_SKIP_PIXELS),Gn=A.getParameter(A.UNPACK_SKIP_ROWS),un=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Re.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Re.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ne),A.pixelStorei(A.UNPACK_SKIP_ROWS,Zt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,he);let Bi=E.isDataArrayTexture||E.isData3DTexture,Pe=X.isDataArrayTexture||X.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let we=Nt.get(E),ni=Nt.get(X),tn=Nt.get(we.__renderTarget),Ln=Nt.get(ni.__renderTarget);ft.bindFramebuffer(A.READ_FRAMEBUFFER,tn.__webglFramebuffer),ft.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let Vn=0;Vn<ee;Vn++)Bi&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Nt.get(E).__webglTexture,q,he+Vn),E.isDepthTexture?(Pe&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Nt.get(X).__webglTexture,q,Ae+Vn),A.blitFramebuffer(ne,Zt,It,Wt,ie,xe,It,Wt,A.DEPTH_BUFFER_BIT,A.NEAREST)):Pe?A.copyTexSubImage3D(se,q,ie,xe,Ae+Vn,ne,Zt,It,Wt):A.copyTexSubImage2D(se,q,ie,xe,Ae+Vn,ne,Zt,It,Wt);ft.bindFramebuffer(A.READ_FRAMEBUFFER,null),ft.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Pe?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(se,q,ie,xe,Ae,It,Wt,ee,Be,de,Re.data):X.isCompressedArrayTexture?A.compressedTexSubImage3D(se,q,ie,xe,Ae,It,Wt,ee,Be,Re.data):A.texSubImage3D(se,q,ie,xe,Ae,It,Wt,ee,Be,de,Re):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,q,ie,xe,It,Wt,Be,de,Re.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,q,ie,xe,Re.width,Re.height,Be,Re.data):A.texSubImage2D(A.TEXTURE_2D,q,ie,xe,It,Wt,Be,de,Re);A.pixelStorei(A.UNPACK_ROW_LENGTH,Pn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ie),A.pixelStorei(A.UNPACK_SKIP_PIXELS,sn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Gn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,un),q===0&&X.generateMipmaps&&A.generateMipmap(se),ft.unbindTexture()},this.copyTextureToTexture3D=function(E,X,tt=null,nt=null,q=0){return E.isTexture!==!0&&(ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,nt=arguments[1]||null,E=arguments[2],X=arguments[3],q=arguments[4]||0),ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,X,tt,nt,q)},this.initRenderTarget=function(E){Nt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){L=0,z=0,I=null,ft.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Aa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ca=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new B,vr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_r=class extends mi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ts,ar=new B,Es=new B,As=new B,Cs=new Xt,or=new Xt,bu=new Se,jr=new B,lr=new B,Qr=new B,Xh=new Xt,Oo=new Xt,qh=new Xt,Ia=class extends ln{constructor(t=new _r){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ra(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new vr(n,3,0,!1)),Ts.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new Xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),bu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ta(jr.set(-.5,-.5,0),As,a,Es,s,r),ta(lr.set(.5,-.5,0),As,a,Es,s,r),ta(Qr.set(.5,.5,0),As,a,Es,s,r),Xh.set(0,0),Oo.set(1,0),qh.set(1,1);let o=t.ray.intersectTriangle(jr,lr,Qr,!1,ar);if(o===null&&(ta(lr.set(-.5,.5,0),As,a,Es,s,r),Oo.set(0,1),o=t.ray.intersectTriangle(jr,Qr,lr,!1,ar),o===null))return;let l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:Pi.getInterpolation(ar,jr,lr,Qr,Xh,Oo,qh,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ta(i,t,e,n,s,r){Cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(or.x=r*Cs.x-s*Cs.y,or.y=s*Cs.x+r*Cs.y):or.copy(Cs),i.copy(t),i.x+=or.x,i.y+=or.y,i.applyMatrix4(bu)}var Yl=class extends wn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fn,u=Fn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new Se,Yh=new Se,ea=[],Zh=new pi,Sg=new Se,cr=new Je,hr=new zi,br=class extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),Zh.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),hr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Yh.multiplyMatrices(n,Rs),cr.matrixWorld=Yh,cr.raycast(t,ea);for(let a=0,o=ea.length;a<o;a++){let l=ea[a];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yl(new Float32Array(s*this.count),s,this.count,bc,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ns=class extends mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jh=new Se,Zl=new xa,na=new zi,ia=new B,Hs=class extends ln{constructor(t=new Xe,e=new ns){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;Jh.copy(s).invert(),Zl.copy(t.ray).applyMatrix4(Jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,y=d;v<y;v++){let m=c.getX(v);ia.fromBufferAttribute(h,m),$h(ia,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let v=f,y=d;v<y;v++)ia.fromBufferAttribute(h,v),$h(ia,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $h(i,t,e,n,s,r,a){let o=Zl.distanceSqToPoint(i);if(o<e){let l=new B;Zl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ws=class extends wn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Xt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],a=[],o=new B,l=new Se;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(an(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(an(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jl=class extends Mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ec(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sa=new B,Bo=new Ec,ko=new Ec,Vo=new Ec,$l=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(sa.subVectors(s[0],s[1]).add(s[0]),c=sa);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),v<1e-4&&(v=y),m<1e-4&&(m=y),Bo.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,v,y,m),ko.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,v,y,m),Vo.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,v,y,m)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ko.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Vo.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Bo.calc(l),ko.calc(l),Vo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Tg(i,t){let e=1-i;return e*e*t}function Eg(i,t){return 2*(1-i)*i*t}function Ag(i,t){return i*i*t}function pr(i,t,e,n){return Tg(i,t)+Eg(i,e)+Ag(i,n)}function Cg(i,t){let e=1-i;return e*e*e*t}function Rg(i,t){let e=1-i;return 3*e*e*i*t}function Ig(i,t){return 3*(1-i)*i*i*t}function Pg(i,t){return i*i*i*t}function mr(i,t,e,n,s){return Cg(i,t)+Rg(i,e)+Ig(i,n)+Pg(i,s)}var Pa=class extends Wn{constructor(t=new Xt,e=new Xt,n=new Xt,s=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kl=class extends Wn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y),mr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends Wn{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends Wn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Wn{constructor(t=new Xt,e=new Xt,n=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends Wn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y),pr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Kh(o,l.x,c.x,u.x,h.x),Kh(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}},jh=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:$l,CubicBezierCurve:Pa,CubicBezierCurve3:Kl,EllipseCurve:Mr,LineCurve:La,LineCurve3:jl,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Ql,SplineCurve:Ua}),tc=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new jh[s.type]().fromJSON(s))}return this}},ec=class extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new Xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new La(this.currentPoint.clone(),new Xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Da(this.currentPoint.clone(),new Xt(t,e),new Xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Pa(this.currentPoint.clone(),new Xt(t,e),new Xt(n,s),new Xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ua(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nc=class i extends Xe{constructor(t=[new Xt(0,-.5),new Xt(.5,0),new Xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new B,f=new Xt,d=new B,v=new B,y=new B,m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(v)}for(let T=0;T<=e;T++){let S=n+T*u*s,w=Math.sin(S),H=Math.cos(S);for(let L=0;L<=t.length-1;L++){h.x=t[L].x*w,h.y=t[L].y,h.z=t[L].x*H,a.push(h.x,h.y,h.z),f.x=T/e,f.y=L/(t.length-1),o.push(f.x,f.y);let z=l[3*L+0]*w,I=l[3*L+1],M=l[3*L+0]*H;c.push(z,I,M)}}for(let T=0;T<e;T++)for(let S=0;S<t.length-1;S++){let w=S+T*t.length,H=w,L=w+t.length,z=w+t.length+1,I=w+1;r.push(H,L,I),r.push(z,I,L)}this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Na=class i extends nc{constructor(t=1,e=1,n=4,s=8){let r=new ec;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},wr=class i extends Xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,u=new Xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gs=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],v=0,y=[],m=n/2,p=0;T(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(d,2));function T(){let w=new B,H=new B,L=0,z=(e-t)/n;for(let I=0;I<=r;I++){let M=[],_=I/r,N=_*(e-t)+t;for(let Z=0;Z<=s;Z++){let J=Z/s,g=J*l+o,Y=Math.sin(g),G=Math.cos(g);H.x=N*Y,H.y=-_*n+m,H.z=N*G,h.push(H.x,H.y,H.z),w.set(Y,z,G).normalize(),f.push(w.x,w.y,w.z),d.push(J,1-_),M.push(v++)}y.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let _=y[M][I],N=y[M+1][I],Z=y[M+1][I+1],J=y[M][I+1];(t>0||M!==0)&&(u.push(_,N,J),L+=3),(e>0||M!==r-1)&&(u.push(N,Z,J),L+=3)}c.addGroup(p,L,0),p+=L}function S(w){let H=v,L=new Xt,z=new B,I=0,M=w===!0?t:e,_=w===!0?1:-1;for(let Z=1;Z<=s;Z++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),v++;let N=v;for(let Z=0;Z<=s;Z++){let g=Z/s*l+o,Y=Math.cos(g),G=Math.sin(g);z.x=M*G,z.y=m*_,z.z=M*Y,h.push(z.x,z.y,z.z),f.push(0,_,0),L.x=Y*.5+.5,L.y=G*.5*_+.5,d.push(L.x,L.y),v++}for(let Z=0;Z<s;Z++){let J=H+Z,g=N+Z;w===!0?u.push(g,g+1,J):u.push(g+1,g,J),I+=3}c.addGroup(p,I,w===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class i extends Gs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},za=class i extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let S=new B,w=new B,H=new B;for(let L=0;L<e.length;L+=3)d(e[L+0],S),d(e[L+1],w),d(e[L+2],H),l(S,w,H,T)}function l(T,S,w,H){let L=H+1,z=[];for(let I=0;I<=L;I++){z[I]=[];let M=T.clone().lerp(w,I/L),_=S.clone().lerp(w,I/L),N=L-I;for(let Z=0;Z<=N;Z++)Z===0&&I===L?z[I][Z]=M:z[I][Z]=M.clone().lerp(_,Z/N)}for(let I=0;I<L;I++)for(let M=0;M<2*(L-I)-1;M++){let _=Math.floor(M/2);M%2===0?(f(z[I][_+1]),f(z[I+1][_]),f(z[I][_])):(f(z[I][_+1]),f(z[I+1][_+1]),f(z[I+1][_]))}}function c(T){let S=new B;for(let w=0;w<r.length;w+=3)S.x=r[w+0],S.y=r[w+1],S.z=r[w+2],S.normalize().multiplyScalar(T),r[w+0]=S.x,r[w+1]=S.y,r[w+2]=S.z}function u(){let T=new B;for(let S=0;S<r.length;S+=3){T.x=r[S+0],T.y=r[S+1],T.z=r[S+2];let w=m(T)/2/Math.PI+.5,H=p(T)/Math.PI+.5;a.push(w,1-H)}v(),h()}function h(){for(let T=0;T<a.length;T+=6){let S=a[T+0],w=a[T+2],H=a[T+4],L=Math.max(S,w,H),z=Math.min(S,w,H);L>.9&&z<.1&&(S<.2&&(a[T+0]+=1),w<.2&&(a[T+2]+=1),H<.2&&(a[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function d(T,S){let w=T*3;S.x=t[w+0],S.y=t[w+1],S.z=t[w+2]}function v(){let T=new B,S=new B,w=new B,H=new B,L=new Xt,z=new Xt,I=new Xt;for(let M=0,_=0;M<r.length;M+=9,_+=6){T.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),L.set(a[_+0],a[_+1]),z.set(a[_+2],a[_+3]),I.set(a[_+4],a[_+5]),H.copy(T).add(S).add(w).divideScalar(3);let N=m(H);y(L,_+0,T,N),y(z,_+2,S,N),y(I,_+4,w,N)}}function y(T,S,w,H){H<0&&T.x===1&&(a[S]=T.x-1),w.x===0&&w.z===0&&(a[S]=H/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},mn=class i extends za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Oa=class i extends za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ba=class i extends Xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,f=(e-t)/s,d=new B,v=new Xt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,u.push(v.x,v.y)}h+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let T=p+m,S=T,w=T+n+1,H=T+n+2,L=T+1;o.push(S,w,L),o.push(w,H,L)}}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Sn=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new B,f=new B,d=[],v=[],y=[],m=[];for(let p=0;p<=n;p++){let T=[],S=p/n,w=0;p===0&&a===0?w=.5/e:p===n&&l===Math.PI&&(w=-.5/e);for(let H=0;H<=e;H++){let L=H/e;h.x=-t*Math.cos(s+L*r)*Math.sin(a+S*o),h.y=t*Math.cos(a+S*o),h.z=t*Math.sin(s+L*r)*Math.sin(a+S*o),v.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(L+w,1-S),T.push(c++)}u.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){let S=u[p][T+1],w=u[p][T],H=u[p+1][T],L=u[p+1][T+1];(p!==0||a>0)&&d.push(S,w,L),(p!==n-1||l<Math.PI)&&d.push(w,H,L)}this.setIndex(d),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ka=class i extends Xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new B,h=new B,f=new B;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){let y=v/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){let y=(s+1)*d+v-1,m=(s+1)*(d-1)+v-1,p=(s+1)*(d-1)+v,T=(s+1)*d+v;a.push(y,m,T),a.push(m,p,T)}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var is=class extends mi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ra(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ic=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,o=2*e-n;break;case jc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:a=t,l=2*n-e;break;case jc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),y=v*v,m=y*v,p=-f*m+2*f*y-f*v,T=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*v+1,S=(-1-d)*m+(1.5+d)*y+.5*v,w=d*m-d*y;for(let H=0;H!==o;++H)r[H]=p*a[u+H]+T*a[c+H]+S*a[l+H]+w*a[h+H];return r}},sc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},rc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ic(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Lg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let v=0;v!==n;++v){let y=e[h+v];if(y!==e[f+v]||y!==e[d+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Cl;var ss=class extends Jn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=da;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Jn{};ac.prototype.ValueTypeName="color";var oc=class extends Jn{};oc.prototype.ValueTypeName="number";var lc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Va=class extends Jn{InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Jn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=da;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Jn{};cc.prototype.ValueTypeName="vector";var hc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],v=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null}}},Dg=new hc,uc=class{constructor(t){this.manager=t!==void 0?t:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Wa=class extends Ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ho=new Se,Qh=new B,tu=new B,dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fc=class extends dc{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ga=class extends Ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ac="\\[\\]\\.:\\/",Ug=new RegExp("["+Ac+"]","g"),Cc="[^"+Ac+"]",Ng="[^"+Ac.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",Cc),zg=/(WCOD+)?/.source.replace("WCOD",Ng),Og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),kg=new RegExp("^"+Fg+zg+Og+Bg+"$"),Vg=["material","materials","bones","map"],pc=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ug,"")}static parseTrackName(t){let e=kg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=pc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mc);function wu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Xe,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let v=0;v<d.count;++v)h.push(d.getX(v)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Mu(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<a[u].length;++y)d.push(a[u][y][f]);let v=Mu(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function Mu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Ge(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let v=0;v<e;v++){let y=u.getComponent(f,v);o.setComponent(f+h,v,y)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var $n=118,gn=-1.25,He={town:[0,0,"เมืองลูมินาร์"],meadow:[6,62,"ทุ่งลมพลิ้ว"],forest:[-22,-66,"ป่าเรืองแสง"],lake:[-66,14,"ทะเลสาบคราม"],peak:[70,-64,"ยอดเขาเมฆ"],king:[44,82,"ลานราชาปุกปุย"],camp:[-54,66,"ค่ายนักผจญภัย"],ruin:[84,14,"วิหารดาวเก่า"]};function as(i){return()=>(i=i*1664525+1013904223>>>0,i/4294967296)}var Ja=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Pc(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Ja(e,n)*(1-a)+Ja(e+1,n)*a)*(1-o)+(Ja(e,n+1)*(1-a)+Ja(e+1,n+1)*a)*o}var nn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));function Qt(i,t){let e=Math.hypot(i,t),n=nn(22,46,e),s=(Pc(i*.035+9,t*.035)*.7+Pc(i*.09,t*.09+4)*.3-.38)*8.5;s=Math.max(-.5,s)*n;let r=Math.hypot(i-70,t+64);s+=17*Math.exp(-r*r/620);let a=Math.hypot(i-44,t-82);s=s*nn(8,17,a)+.6*(1-nn(8,17,a));let o=Math.hypot(i+54,t-66),l=Math.hypot(i-84,t-14);s=s*nn(8,16,o)+.7*(1-nn(8,16,o)),s=s*nn(14,24,l)+1.2*(1-nn(14,24,l));let c=Math.hypot(i+66,(t-14)*1.15);return s=s*nn(17,33,c)-4.2*(1-nn(12,31,c)),s+nn($n-12,$n+6,e)*15}var Ic=(i,t)=>{let e=Math.abs(i-Math.sin(t*.06)*3*nn(18,40,Math.abs(t))),n=t>8&&t<74?e:99,s=t<-8&&t>-72?Math.abs(i+(t+8)*-.33):99,r=i<-8&&i>-46?Math.abs(t-(i+8)*-.3):99,a=i>8&&i<62&&t<4?Math.abs(t+(i-8)*.98):99;return Math.min(n,s,r,a)},Le={},Su=[];function Tu(){return Le.v=new is({vertexColors:!0}),Le.f=new is({vertexColors:!0,flatShading:!0}),Le.glow=new gi({vertexColors:!0}),Su=[Le.v,Le.f,Le.glow],Su}var Tr=new ae;function R(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1){i=i.index?i.toNonIndexed():i;for(let f of Object.keys(i.attributes))f!=="position"&&f!=="normal"&&i.deleteAttribute(f);let c=Array.isArray(l)?l:[l,l,l];i.applyMatrix4(new Se().compose(new B(e,n,s),new zn().setFromEuler(new bn(r,a,o)),new B(...c))),Tr.set(t);let u=i.attributes.position.count,h=new Float32Array(u*3);for(let f=0;f<u;f++)h[f*3]=Tr.r,h[f*3+1]=Tr.g,h[f*3+2]=Tr.b;return i.setAttribute("color",new Ge(h,3)),i}var xi=i=>{let t=wu(i);return i.forEach(e=>e.dispose()),t},Ve=(i,t=Le.v,e=!0)=>{let n=new Je(xi(i),t);return n.castShadow=e,n},Vt=(i,t=14)=>new Sn(i,t,Math.max(6,t*.7|0)),Ee=(i,t,e)=>new es(i,t,e),ve=(i,t,e,n=10)=>new Gs(i,t,e,n),ue=(i,t,e=8)=>new Fa(i,t,e),$e=(i,t)=>new Na(i,t,5,12),cn=(i,t,e=6.2832)=>new ka(i,t,8,26,e),Me=(i,t=0)=>new Oa(i,t);function Tn(i,t={}){let e=document.createElement("canvas"),n=e.getContext("2d"),s=(t.w||600)+' 40px system-ui,"Noto Sans Thai",sans-serif';n.font=s;let r=t.img,a=Math.ceil(n.measureText(i).width)+44+(r?58:0);e.width=a,e.height=68,n.font=s,n.fillStyle=t.bg||"rgba(20,22,27,.72)",n.beginPath(),n.roundRect(2,2,a-4,64,32),n.fill(),n.strokeStyle="rgba(255,255,255,.28)",n.lineWidth=2,n.stroke();let o=22;if(r){n.save(),n.beginPath(),n.arc(34,34,27,0,7),n.clip();try{n.drawImage(r,7,7,54,54)}catch{}n.restore(),o=72}n.fillStyle=t.c||"#fff",n.textBaseline="middle",n.fillText(i,o,36);let l=new Ws(e);l.colorSpace=Mn;let c=new Ia(new _r({map:l,depthWrite:!1,fog:!1})),u=t.s||.0085;return c.scale.set(a*u,68*u,1),c.center.set(.5,0),c.renderOrder=5,c}function Eu(i,t){let e={solid:new Map,up:[],nodes:[],lamps:[],npc:[],U:{t:{value:0}}},n=as(20261),s=new Se,r=new zn,a=new bn,o=new B,l=new B,c=(U,D)=>(Math.floor(U/8)+40)*100+Math.floor(D/8)+40;e.add=(U,D,st,rt=99)=>{for(let ut=-1;ut<2;ut++)for(let A=-1;A<2;A++){let Mt=c(U+ut*8,D+A*8);e.solid.has(Mt)||e.solid.set(Mt,[]),e.solid.get(Mt).push([U,D,st,rt])}},e.near=(U,D)=>e.solid.get(c(U,D))||[];{let st=new Vs(300,300,150,150);st.rotateX(-Math.PI/2);let rt=st.attributes.position,ut=new Float32Array(rt.count*3),A=new ae,Mt=new ae;for(let mt=0;mt<rt.count;mt++){let ft=rt.getX(mt),Jt=rt.getZ(mt),Nt=Qt(ft,Jt),C=Math.hypot(ft,Jt),b=Pc(ft*.12,Jt*.12);rt.setY(mt,Nt),A.set("#6fbf5a").lerp(Mt.set("#93d46a"),b);let W=1-nn(20,46,Math.hypot(ft+22,Jt+66));if(A.lerp(Mt.set("#3f8a62"),W*.85),Nt>6&&A.lerp(Mt.set("#9a94a6"),nn(6,10,Nt)),Nt>12&&A.lerp(Mt.set("#d9e2f4"),nn(12,14.5,Nt)),Nt<-.25&&A.lerp(Mt.set("#ecd9a4"),nn(-.25,-.95,- -Nt)||nn(.25,.95,-Nt)),C>21){let K=Ic(ft,Jt);K<3&&A.lerp(Mt.set("#dcc08d"),1-nn(1.3,3,K))}else A.set(Math.floor(ft/2)+Math.floor(Jt/2)&1?"#cfc6d9":"#c3b9d1").lerp(Mt.set("#e9d9b8"),nn(16,21,C)*.8);ut[mt*3]=A.r,ut[mt*3+1]=A.g,ut[mt*3+2]=A.b}st.setAttribute("color",new Ge(ut,3)),st.computeVertexNormals();let bt=new Je(st,Le.f);bt.receiveShadow=!0,i.add(bt)}{let U=new wr(36,40);U.rotateX(-Math.PI/2);let D=new is({color:"#4fb7e8",transparent:!0,opacity:.8,emissive:"#0d4f7a",emissiveIntensity:.35});D.onBeforeCompile=rt=>{rt.uniforms.uT=e.U.t,rt.vertexShader=`uniform float uT;
`+rt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=sin(position.x*.5+uT*1.4)*.07+cos(position.z*.6+uT)*.06;`)};let st=new Je(U,D);st.position.set(-66,gn,14),i.add(st)}let u=(U,D,st)=>{let rt=Math.hypot(U,D);return!(rt<27||rt>$n+2||Ic(U,D)<2.6+st||Qt(U,D)<-.4||Math.hypot(U-44,D-82)<17||Math.hypot(U+54,D-66)<10||Math.hypot(U-84,D-14)<16)};function h(U,D,st,rt,ut={}){let A=new br(U,D,st),Mt=0;for(let bt=0;Mt<st&&bt<st*14;bt++){let mt=rt();if(!mt||!u(mt[0],mt[1],ut.r||0))continue;let ft=(ut.s0||.8)+n()*(ut.s1||.6),Jt=Qt(mt[0],mt[1]);a.set(0,n()*6.28,(n()-.5)*(ut.tilt||.08)),s.compose(o.set(mt[0],Jt-(ut.sink||.05),mt[1]),r.setFromEuler(a),l.set(ft,ft*(.9+n()*.25),ft)),A.setMatrixAt(Mt,s),ut.tint&&A.setColorAt(Mt,Tr.set(ut.tint[n()*ut.tint.length|0])),ut.r&&e.add(mt[0],mt[1],ut.r*ft,ut.top?ut.top*ft:99),Mt++}return A.count=Mt,A.castShadow=!!ut.sh,A.instanceMatrix.needsUpdate=!0,A.computeBoundingSphere(),i.add(A),A}let f=()=>{let U=n()*6.283,D=28+Math.sqrt(n())*($n-26);return[Math.cos(U)*D,Math.sin(U)*D]},d=(U,D)=>()=>{let st=n()*6.283,rt=Math.sqrt(n())*D;return[He[U][0]+Math.cos(st)*rt,He[U][1]+Math.sin(st)*rt]},v=xi([R(ve(.16,.26,1.7,7),"#8a5a3c",0,.85),R(Me(1.05,1),"#5fbf62",0,2.5,0,0,0,0,[1,.92,1]),R(Me(.72,1),"#7ad672",.55,3.1,.2),R(Me(.66,1),"#4fae58",-.55,2.9,-.25)]),y=xi([R(ve(.14,.24,1.2,7),"#7a4f38",0,.6),R(ue(1.15,1.7),"#2f8f6b",0,1.8),R(ue(.92,1.5),"#3aa57a",0,2.7),R(ue(.62,1.3),"#4dbb8c",0,3.6)]),m=xi([R(ve(.15,.24,1.6,7),"#7b5360",0,.8),R(Me(1.05,1),"#ffb3d1",0,2.4),R(Me(.7,1),"#ffcfe2",.5,3,.2),R(Me(.62,1),"#ff9cc4",-.5,2.8,-.2)]),p=t.lv,T=()=>{let U=f();return Math.hypot(U[0]+22,U[1]+66)>40&&Qt(U[0],U[1])<7?U:null};h(v,Le.f,120,T,{r:.45,sh:1}),h(m,Le.f,46,T,{r:.42,sh:1}),h(y,Le.f,170,()=>n()<.75?d("forest",40)():d("peak",34)(),{r:.42,sh:1,s0:.9,s1:.9});let S=xi([R(ve(.13,.2,.9,8),"#f5ecd8",0,.45),R(new Sn(.62,14,8,0,6.2832,0,1.6),"#66e6ff",0,.82,0,0,0,0,[1,.8,1]),R(Vt(.09,6),"#eaffff",.3,1.2,.25),R(Vt(.07,6),"#eaffff",-.32,1.14,.2)]);h(S,Le.glow,46,d("forest",38),{r:.3,s0:.6,s1:1.6}),h(xi([R(new mn(.7,0),"#9f9aad",0,.3,0,.3,.2,0,[1.2,.8,1])]),Le.f,70,f,{r:.75,s0:.5,s1:1.1,sh:1,top:.95}),h(xi([R(ve(.015,.02,.34,4),"#4d9b4a",0,.17),R(Me(.1,0),"#ffffff",0,.38),R(Me(.045,0),"#ffd84d",0,.44)]),Le.v,[150,260,420,520][p],T,{tint:["#ffd1dc","#ffe9a8","#cfe3ff","#e4d1ff","#ffffff"],s0:.8,s1:.8});{let U=new Xe,D=[];for(let ut=0;ut<5;ut++){let A=ut*1.26,Mt=Math.cos(A)*.1,bt=Math.sin(A)*.1,mt=.28+ut%3*.09,ft=Math.cos(A+1)*.035,Jt=Math.sin(A+1)*.035;D.push(Mt-ft,0,bt-Jt,Mt+ft,0,bt+Jt,Mt*1.9,mt,bt*1.9)}U.setAttribute("position",new Te(D,3));let st=new Float32Array(D.length);for(let ut=1;ut<st.length;ut+=3)st[ut]=1;U.setAttribute("normal",new Ge(st,3));let rt=new is({color:"#7fce5e",side:yn});rt.onBeforeCompile=ut=>{ut.uniforms.uT=e.U.t,ut.vertexShader=`uniform float uT;
`+ut.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float wv=sin(uT*1.8+instanceMatrix[3][0]*.35+instanceMatrix[3][2]*.3)*.16*position.y*3.;transformed.x+=wv;transformed.z+=wv*.5;`)},h(U,rt,[0,1600,3600,5200][p],()=>{let ut=f();return Qt(ut[0],ut[1])<6?ut:null},{s0:.9,s1:1,tint:["#ffffff","#e8ffd0","#cfeebb"]})}let w=[],H=[];w.push(R(ve(3.3,3.5,.5,26),"#e9e3f2",0,.25),R(ve(.45,.7,1.6,12),"#e9e3f2",0,1),R(ve(1.35,.5,.3,18),"#d9d0ea",0,1.8),R(Me(.42,0),"#a78bfa",0,2.6)),H.push(R(ve(2.9,2.9,.06,26),"#78d6ff",0,.5),R(ve(1.15,1.15,.05,18),"#a8ecff",0,1.97)),e.add(0,0,3.55,1);function L(U,D,st,rt){let ut=new Se().makeRotationY(st).setPosition(U,0,D),A=[],Mt=[],bt=rt.w||6,mt=rt.h||3.6,ft=rt.d||5;A.push(R(Ee(bt+.5,.35,ft+.5),"#bdb3cc",0,.17),R(Ee(bt,mt,ft),rt.wall,0,mt/2+.3));for(let W of[-1,1])for(let K of[-1,1])A.push(R(Ee(.28,mt+.1,.28),"#8b6a55",W*bt/2,mt/2+.3,K*ft/2));let Jt=new Gs(.01,1,1,4,1);A.push(R(Jt,rt.roof,0,mt+.3+(rt.rh||2.1)/2,0,0,Math.PI/4,0,[bt*.82,rt.rh||2.1,bt*.82].map((W,K)=>K===1?W:W*1.02))),A.push(R(Ee(1.25,2.1,.16),"#7c5340",0,1.35,ft/2+.02),R(Ee(1.6,.22,.9),rt.roof,0,2.65,ft/2+.4)),A.push(R(ve(.18,.22,1,6),"#9a8fa8",bt*.28,mt+1.7,-ft*.2)),Mt.push(R(Vt(.06,6),"#ffe08a",.42,1.35,ft/2+.14));for(let W of[-1,1])A.push(R(Ee(1.15,1.15,.1),"#fff7ea",W*bt*.32,2,ft/2+.02)),Mt.push(R(Ee(.9,.9,.12),"#ffdf8f",W*bt*.32,2,ft/2+.04)),Mt.push(R(Ee(.12,.9,.9),"#ffdf8f",W*bt/2+W*.02,2,0)),A.push(R(Ee(1.2,.28,.34),"#8b6a55",W*bt*.32,1.28,ft/2+.2),R(Me(.16,0),"#ff8fb8",W*bt*.32-.3,1.5,ft/2+.24),R(Me(.16,0),"#ffd166",W*bt*.32+.1,1.52,ft/2+.24),R(Me(.15,0),"#8be28b",W*bt*.32+.4,1.48,ft/2+.24));rt.tower&&A.push(R(ve(1.25,1.4,mt+3.4,10),rt.wall,-bt/2,(mt+3.4)/2,-ft/4),R(ue(1.8,2.8,10),rt.roof,-bt/2,mt+4.8,-ft/4)),A.forEach(W=>W.applyMatrix4(ut)),Mt.forEach(W=>W.applyMatrix4(ut)),w.push(...A),H.push(...Mt);for(let W of[-bt/4,bt/4]){let K=o.set(W,0,0).applyMatrix4(ut);e.add(K.x,K.z,Math.max(ft,bt/2)*.56)}if(rt.tower){let W=o.set(-bt/2,0,-ft/4).applyMatrix4(ut);e.add(W.x,W.z,1.5)}let Nt=Tn(rt.name,{s:.013,w:700}),C=o.set(0,mt+2.9+(rt.tower?.4:0),ft/2).applyMatrix4(ut);Nt.position.copy(C),i.add(Nt);let b=o.set(0,0,ft/2+1.7).applyMatrix4(ut);e.npc.push({id:rt.id,x:b.x,z:b.z,ry:st})}let z=(U,D)=>{let st=U*Math.PI/180;return[Math.sin(st)*D,-Math.cos(st)*D,-st+Math.PI*0]};[[-38,{id:"guild",name:"หอนักผจญภัย",wall:"#f3e6d3",roof:"#5b6fd6",w:7.4,h:4.4,rh:2.6,tower:1}],[38,{id:"smith",name:"โรงตีเหล็กลุงค้อน",wall:"#e2d5cd",roof:"#c4574b"}],[-72,{id:"witch",name:"ร้านยาแม่มดน้อย",wall:"#eadcf5",roof:"#8a4fc7"}],[90,{id:"wear",name:"ห้องเสื้อดาวตก",wall:"#ffe3ef",roof:"#e2659c"}],[145,{id:"pet",name:"บ้านสัตว์เลี้ยง",wall:"#e4f5df",roof:"#3fa27a"}]].forEach(([U,D])=>{let[st,rt]=z(U,17.5);L(st,rt,Math.atan2(-st,-rt),D)});for(let U=0;U<10;U++){let D=U/10*6.283+.31,st=Math.cos(D)*10.6,rt=Math.sin(D)*10.6;w.push(R(ve(.07,.11,2.6,6),"#5c5470",st,1.3,rt),R(ve(.24,.06,.16,6),"#5c5470",st,2.62,rt),R(ue(.3,.28,6),"#5c5470",st,3.12,rt)),H.push(R(Vt(.2,8),"#ffe29a",st,2.85,rt)),e.add(st,rt,.2)}for(let U=0;U<6;U++){let D=U/6*6.283,st=Math.cos(D)*6.2,rt=Math.sin(D)*6.2,ut=new Se().makeRotationY(-D).setPosition(st,0,rt),A=[R(Ee(.55,.1,1.7),"#a8734e",0,.5),R(Ee(.1,.5,1.7),"#a8734e",.28,.8),R(Ee(.4,.5,.12),"#6d6480",0,.25,.6),R(Ee(.4,.5,.12),"#6d6480",0,.25,-.6)];A.forEach(Mt=>Mt.applyMatrix4(ut)),w.push(...A),e.add(st,rt,.75,.9)}for(let[U,D,st]of[[0,24,0],[-5.3,-24,0],[-24,4.8,1.57]]){let rt=new Se().makeRotationY(st).setPosition(U,Qt(U,D),D),ut=[R(ve(.5,.6,4.6,8),"#cfc4dd",-3,2.3),R(ve(.5,.6,4.6,8),"#cfc4dd",3,2.3),R(Ee(7.4,.7,.8),"#5b6fd6",0,4.8),R(ue(.75,1.2,8),"#5b6fd6",-3,5.7),R(ue(.75,1.2,8),"#5b6fd6",3,5.7),R(Me(.4,0),"#ffd166",0,5.6)];ut.forEach(A=>A.applyMatrix4(rt)),w.push(...ut);for(let A of[-3,3]){let Mt=o.set(A,0,0).applyMatrix4(rt);e.add(Mt.x,Mt.z,.7)}}let I=Ve(w,Le.v);I.receiveShadow=!0,i.add(I),i.add(Ve(H,Le.glow,!1));{let U=new on,D=Ve([R(cn(1.75,.2),"#c4b5fd"),R(cn(1.98,.06),"#7dd3fc"),R(Me(.24,0),"#fde68a",0,1.98)],Le.glow,!1),st=new Je(new wr(1.62,32),new On({transparent:!0,side:yn,uniforms:{uT:e.U.t},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float uT;void main(){float r=length(p)/1.62,a=atan(p.y,p.x),s=sin(a*3.+r*9.-uT*3.)*.5+.5;vec3 c=mix(vec3(.45,.3,1.),vec3(.35,.9,1.),s);c=mix(c,vec3(1.),pow(1.-r,3.));gl_FragColor=vec4(c,.55+.35*s);}"}));U.add(D,st);let[rt,ut]=z(-143,15.5);U.position.set(rt,2.15,ut),U.rotation.y=Math.atan2(-rt,-ut),i.add(U);let A=Ve([R(ve(2.3,2.6,.3,18),"#d9d0ea",rt,.15,ut)]);i.add(A);let Mt=Tn("ประตูมิติ",{s:.012});Mt.position.set(rt,4.5,ut),i.add(Mt),e.gate={x:rt,z:ut},e.up.push(bt=>{D.rotation.z=bt*.5,U.position.y=2.15+Math.sin(bt*1.3)*.08})}[["meadow",0,27],["forest",-5.5,-27.5],["lake",-27,7.8],["peak",19,-15]].forEach(([U,D,st])=>{let rt=Qt(D+2.4,st),ut=Ve([R(ve(.07,.09,1.5,6),"#7c5340",D+2.4,rt+.75,st)]);i.add(ut);let A=Tn(He[U][2],{s:.0075});A.position.set(D+2.4,rt+1.5,st),i.add(A)});{let U=[];for(let D=0;D<12;D++){let st=D/12*6.283,rt=44+Math.cos(st)*13.5,ut=82+Math.sin(st)*13.5;D%3!==2&&(U.push(R(new mn(.9,0),"#b9adc9",rt,Qt(rt,ut)+.6,ut,st,st,0,[1,1.9,1])),e.add(rt,ut,1,2.6))}i.add(Ve(U,Le.f))}let M=(U,D,st,rt,ut)=>{let A=new Se().makeRotationY(ut).setPosition(D,st,rt);return U.forEach(Mt=>Mt.applyMatrix4(A)),U},_=[],N=[];function Z(U,D,st,rt,ut,A){let Mt=Qt(U,D),bt=[R(Ee(2.7,.9,.8),"#a8734e",0,.45,.1),R(Ee(2.9,.1,1),"#8b5e3f",0,.93,.1)];for(let mt of[-1.3,1.3])for(let ft of[-.5,.55])bt.push(R(ve(.05,.06,2.3,6),"#8b5e3f",mt,1.15,ft));for(let mt=0;mt<6;mt++)bt.push(R(Ee(.5,.07,1.75),mt%2?rt:ut,-1.25+mt*.5,2.36,.08,.22));A.forEach((mt,ft)=>bt.push(R(Me(.15,1),mt,-.95+ft*.38,1.1,.22+ft%2*.12))),_.push(...M(bt,U,Mt,D,st)),e.add(U,D,1.35,2.2)}let J=(U,D,st,rt,ut,A,Mt)=>{let[bt,mt]=z(U,D),ft=Math.atan2(-bt,-mt),Jt=(D-1.7)/D;if(Z(bt,mt,ft,rt,ut,A),st&&e.npc.push({id:st,x:bt*Jt+Math.cos(ft)*.9,z:mt*Jt-Math.sin(ft)*.9,ry:ft}),Mt){let Nt=Tn(Mt,{s:.0105,w:700});Nt.position.set(bt,Qt(bt,mt)+2.75,mt),i.add(Nt)}return[bt,mt]};J(64,14.4,"cook","#ff9d6b","#fff1dd",["#e8b06a","#ffd166","#ff7b7b","#e8b06a","#8be28b"],"ครัวอุ่นใจ"),J(117,14.6,"box","#9a87ff","#efe9ff",["#8ff3ff","#c4b5fd","#ffd166","#8ff3ff","#c4b5fd"],"คลังเมจิก"),J(13,15.2,"trade","#4fc8a4","#e9fff5",["#ff8fb8","#8be9ff","#ffd166","#a78bfa","#8be28b"],"พ่อค้าเร่"),e.stalls=[J(163,15.4,"mart","#5ea6ff","#eaf4ff",["#ffd166","#ff8fb8","#8be28b","#8be9ff","#ffd166"],"ตลาดผู้เล่น"),J(-163,15.4,"","#f06fba","#ffeaf5",["#8be9ff","#ffd166","#a78bfa","#ff8fb8","#8be28b"]),J(-120,15.6,"","#f4bb4e","#fff6df",["#ff8fb8","#8be28b","#8be9ff","#ffd166","#a78bfa"])];let g=-36;for(;g>-62&&Qt(g,14)>gn+.12;)g-=.25;let Y=gn+.72;e.deck={x0:g-11,x1:g+2.4,z0:12.6,z1:15.4,y:Y},e.gy=(U,D)=>{let st=e.deck,rt=Qt(U,D);return U>st.x0&&U<st.x1&&D>st.z0&&D<st.z1?Math.max(rt,st.y):rt};for(let U=0;U<27;U++)_.push(R(Ee(.46,.1,2.7),U%2?"#a8734e":"#b98258",g+2.2-U*.5,Y-.05,14));for(let U=0;U<5;U++)for(let D of[-1.25,1.25])_.push(R(ve(.1,.12,3.4,7),"#7c5340",g+1.6-U*3.05,Y-1.1,14+D));_.push(R(ve(.3,.34,.6,10),"#8b6a55",g-10.2,Y+.3,13.2),R(Ee(.8,.5,.6),"#a8734e",g-8.6,Y+.25,14.9)),e.npc.push({id:"fish",x:g+4.2,z:16.4,ry:-1.9});{let U=Tn("ท่าตกปลา",{s:.0095});U.position.set(g+3,Qt(g+3,12)+2,11.8),i.add(U)}{let[U,D]=He.camp,st=Qt(U,D);for(let[A,Mt]of[[.4,"#ff9d6b"],[2.2,"#5ea6ff"],[4.3,"#8be28b"]]){let bt=U+Math.cos(A)*6,mt=D+Math.sin(A)*6;_.push(R(ue(2,2.5,4),Mt,bt,Qt(bt,mt)+1.25,mt,0,A),R(ue(.75,1.5,3),"#4a3a52",bt-Math.cos(A)*1.1,Qt(bt,mt)+.72,mt-Math.sin(A)*1.1,0,-A)),e.add(bt,mt,1.6,2.5)}for(let A=0;A<8;A++)_.push(R(new mn(.2,0),"#9f9aad",U+Math.cos(A*.785)*.85,st+.1,D+Math.sin(A*.785)*.85));for(let A=0;A<4;A++)_.push(R(ve(.09,.1,1,6),"#7c5340",U,st+.2,D,1.3,A*.785));for(let A of[1.3,3.2,5.2])_.push(R($e(.22,1.3),"#8b5e3f",U+Math.cos(A)*2.6,st+.24,D+Math.sin(A)*2.6,0,-A,1.57));_.push(R(new Sn(.42,12,8,0,6.2832,1.4,1.75),"#3a3f55",U,st+1.02,D),R(ve(.03,.03,1.9,5),"#5c5470",U-.7,st+.95,D,0,0,-.3),R(ve(.03,.03,1.9,5),"#5c5470",U+.7,st+.95,D,0,0,.3)),e.add(U,D,.95,1.4);let rt=Ve([R(ue(.3,.8,7),"#ffb347",0,.4),R(ue(.18,.55,6),"#fff1a8",.05,.32,.06)],Le.glow,!1);rt.position.set(U,st+.12,D),i.add(rt),e.up.push(A=>{rt.scale.set(1+Math.sin(A*11)*.12,1+Math.sin(A*8.3)*.2,1),rt.rotation.y=A*2}),e.fire={x:U,z:D};let ut=[U+2.2,D-2.6];e.npc.push({id:"camp",x:ut[0],z:ut[1],ry:Math.atan2(U-ut[0],D-ut[1])})}{let[U,D]=He.ruin;for(let st=0;st<12;st++){let rt=st/12*6.283,ut=U+Math.cos(rt)*11.5,A=D+Math.sin(rt)*11.5,Mt=[4.4,1.6,3.4,4.4,.9,2.6][st%6];st!==6&&(_.push(R(ve(.62,.7,Mt,8),"#cfc6dc",ut,Qt(ut,A)+Mt/2,A,0,0,st%5===2?.09:0),R(Ee(1.7,.3,1.7),"#bdb3cc",ut,Qt(ut,A)+.15,A)),Mt>4&&_.push(R(Ee(1.6,.35,1.6),"#bdb3cc",ut,Qt(ut,A)+Mt+.1,A)),e.add(ut,A,.85,Mt))}_.push(R(ve(4.4,4.7,.35,24),"#d9d0ea",U,Qt(U,D)+.1,D)),N.push(R(cn(3.4,.07),"#8ff3ff",U,Qt(U,D)+.32,D,1.57),R(cn(2.2,.05),"#c4b5fd",U,Qt(U,D)+.32,D,1.57));for(let st=0;st<5;st++)N.push(R(Me(.16,0),"#ffe08a",U+Math.cos(st*1.257+.3)*3.4,Qt(U,D)+.36,D+Math.sin(st*1.257+.3)*3.4));e.npc.push({id:"lost",x:U-14,z:D+3,ry:-1.6})}e.npc.push({id:"sage",x:-13,z:-44,ry:.5},{id:"bee",x:5.5,z:41,ry:2.6});for(let[U,D]of[[9,43.5],[10.6,42.2],[8.2,45.4]])_.push(R(Ee(.8,.7,.8),"#ffd98a",U,Qt(U,D)+.5,D),R(Ee(.95,.14,.95),"#e2a94a",U,Qt(U,D)+.92,D),R(Ee(.3,.08,.05),"#5a3d28",U,Qt(U,D)+.4,D-.41)),e.add(U,D,.6,1.1);{let U=Ve(_,Le.v);U.receiveShadow=!0,i.add(U),i.add(Ve(N,Le.glow,!1))}for(let[U,D,st]of[["camp",-30,34],["ruin",40,2]]){let rt=Qt(D,st);i.add(Ve([R(ve(.07,.09,1.5,6),"#7c5340",D,rt+.75,st)]));let ut=Tn(He[U][2],{s:.0075});ut.position.set(D,rt+1.5,st),i.add(ut)}let G={flower:[22,"meadow",34,[R(ve(.03,.04,.5,5),"#4d9b4a",0,.25),R(Me(.2,0),"#ff7eb6",0,.56),R(Me(.1,0),"#ffe066",0,.7)]],mush:[18,"forest",34,[R(ve(.09,.12,.36,7),"#fff4df",0,.18),R(new Sn(.28,12,7,0,6.2832,0,1.6),"#ff6b6b",0,.32),R(Vt(.05,5),"#fff",.12,.54,.12),R(Vt(.05,5),"#fff",-.12,.52,.08)]],berry:[16,"lake",44,[R(Me(.42,0),"#4fae58",0,.34),R(Vt(.08,6),"#6c7bff",.25,.5,.22),R(Vt(.08,6),"#6c7bff",-.2,.55,.25),R(Vt(.08,6),"#6c7bff",.05,.7,-.1)]],ore:[14,"peak",30,[R(new mn(.42,0),"#8f889e",0,.25),R(ue(.14,.6,5),"#7dd3fc",.1,.7,0,0,0,-.2),R(ue(.11,.45,5),"#a78bfa",-.18,.58,.1,0,0,.35)]]};for(let U in G){let[D,st,rt,ut]=G[U],A=xi(ut);for(let Mt=0;Mt<D;Mt++){let bt,mt,ft=0;do[bt,mt]=d(st,rt)(),ft++;while(ft<60&&(Math.hypot(bt,mt)<27||Math.hypot(bt,mt)>$n-12||Qt(bt,mt)<-.7||Ic(bt,mt)<1.4||e.near(bt,mt).some(Nt=>Math.hypot(Nt[0]-bt,Nt[1]-mt)<Nt[2]+.5)));let Jt=new Je(A,Le.v);Jt.position.set(bt,Qt(bt,mt),mt),Jt.rotation.y=n()*6,Jt.castShadow=!0,i.add(Jt),e.nodes.push({k:U,x:bt,z:mt,o:Jt,at:0,sd:n()*6})}}let gt=new Je(new Sn(330,20,12),new On({side:pn,depthWrite:!1,fog:!1,uniforms:{a:{value:new ae},b:{value:new ae},s:{value:new B},sc:{value:new ae}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,s,sc;void main(){vec3 n=normalize(d);float h=clamp(n.y*1.5+.08,0.,1.);vec3 c=mix(b,a,pow(h,.7));float k=max(dot(n,normalize(s)),0.);c+=sc*(pow(k,350.)*1.6+pow(k,14.)*.22);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));gt.frustumCulled=!1,i.add(gt);let et=new Xe,Ft=[];for(let U=0;U<420;U++){let D=n()*6.283,st=.08+n()*.9,rt=Math.sqrt(1-st*st);Ft.push(Math.cos(D)*rt*300,st*300,Math.sin(D)*rt*300)}et.setAttribute("position",new Te(Ft,3));let Ut=new Hs(et,new ns({color:"#fff",size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));i.add(Ut);let qt=xi([R(Me(4,1),"#fff",0,0,0,0,0,0,[1.4,.7,1]),R(Me(3,1),"#fff",4.6,-.4,.6,0,0,0,[1.2,.7,1]),R(Me(2.6,1),"#fff",-4.6,-.5,-.4,0,0,0,[1.2,.7,1])]),jt=new br(qt,new gi({vertexColors:!0,transparent:!0,opacity:.8,fog:!1}),16),le=[];for(let U=0;U<16;U++)le.push([n()*400-200,48+n()*30,n()*400-200,.7+n()*1.1]);jt.frustumCulled=!1,i.add(jt);let ct=new Wa("#fff","#c4b8b0",1),St=new Ga("#fff",2);if(i.add(ct,St,St.target),t.sh){St.castShadow=!0;let U=St.shadow.camera;U.left=U.bottom=-26,U.right=U.top=26,U.near=1,U.far=130,St.shadow.mapSize.set(p>1?2048:1024,p>1?2048:1024),St.shadow.bias=-8e-4,St.shadow.normalBias=.04}i.fog=new Aa("#cfe8ff",[38,55,70,85][p],[110,150,190,220][p]);let Q=[[0,"#0d1440","#3a3f86","#a9b8ff",1,1.5],[.2,"#141d54","#54529a","#a9b8ff",1,1.5],[.27,"#6b7fd6","#ffc2a3","#ffc79a",1.5,1.9],[.36,"#3f97ea","#cdeaff","#fff3d8",1.75,2.25],[.64,"#3f97ea","#cdeaff","#fff3d8",1.75,2.25],[.73,"#5a4fb0","#ff9f8a","#ff9d6b",1.6,1.9],[.8,"#141d54","#4a4a92","#a9b8ff",1,1.5],[1,"#0d1440","#3a3f86","#a9b8ff",1,1.5]].map(U=>[U[0],new ae(U[1]),new ae(U[2]),new ae(U[3]),U[4],U[5]]),it=new ae,Tt=new ae("#fff");return e.sky=(U,D,st,rt,ut)=>{let A=0;for(;A<Q.length-2&&U>=Q[A+1][0];)A++;let Mt=Q[A],bt=Q[A+1],mt=(U-Mt[0])/(bt[0]-Mt[0]),ft=gt.material.uniforms;ft.a.value.copy(Mt[1]).lerp(bt[1],mt),ft.b.value.copy(Mt[2]).lerp(bt[2],mt),it.copy(Mt[3]).lerp(bt[3],mt),ft.sc.value.copy(it),i.fog.color.copy(ft.b.value),St.color.copy(it),St.intensity=Mt[4]+(bt[4]-Mt[4])*mt,ct.intensity=Mt[5]+(bt[5]-Mt[5])*mt,ct.color.copy(ft.b.value).lerp(it,.4).lerp(Tt,e.night?.1:.5);let Jt=U>.23&&U<.77,Nt=Jt?(U-.23)/.54*Math.PI:(U+(U<.5?1:0)-.77)/.46*Math.PI,C=Math.cos(Nt),b=Math.max(.25,Math.sin(Nt));ft.s.value.set(C,b,.35),St.position.set(st+C*60,b*60+6,rt+21),St.target.position.set(st,0,rt),e.night=U<.25||U>.76,Ut.material.opacity+=((e.night?.95:0)-Ut.material.opacity)*Math.min(1,D*2),gt.position.copy(ut),Ut.position.copy(ut);for(let W=0;W<16;W++){let K=le[W];K[0]+=D*.9,K[0]>220&&(K[0]=-220),s.makeScale(K[3],K[3],K[3]).setPosition(K[0],K[1],K[2]),jt.setMatrixAt(W,s)}jt.instanceMatrix.needsUpdate=!0,jt.material.opacity=e.night?.18:.8},e}var $a="#241f3a",En=(i,t,e,n=.06,s=$a)=>[R(Vt(n,8),s,-i,t,e,0,0,0,[.8,1.15,.5]),R(Vt(n,8),s,i,t,e,0,0,0,[.8,1.15,.5]),R(Vt(n*.36,6),"#fff",-i+n*.3,t+n*.45,e+n*.42),R(Vt(n*.36,6),"#fff",i+n*.3,t+n*.45,e+n*.42)],vi=(i,t,e,n=.06)=>[R(Vt(n,7),"#ff9fb8",-i,t,e,0,0,0,[1.2,.6,.4]),R(Vt(n,7),"#ff9fb8",i,t,e,0,0,0,[1.2,.6,.4])],Au=(...i)=>{let t=new on;return i.forEach(e=>e&&t.add(e)),t},Er=(i,t,e,n)=>{let s=new on;return s.position.set(i,t,e),s.add(n),s};function Zs(i){let t=i.skin||"#ffd9bf",e=Ve([R($e(.2,.22),i.cloth,0,.62,0,0,0,0,[1.05,1,.85]),R(ue(.34,.34,14),i.cloth,0,.44),R(cn(.17,.045),i.cloth2||"#fff",0,.82,0,1.57),R(Me(.06,0),"#ffd166",0,.78,.19)]),n=[R(Vt(.34,18),t,0,1.16),...En(.13,1.13,.305,.062),...vi(.21,1.03,.275,.055),R(cn(.045,.012,3.1),"#b35a66",0,1.035,.325,0,0,3.18),R(new Sn(.375,18,12,0,6.2832,0,1.55),i.hair,0,1.2,-.035,-.22),R(Vt(.13,10),i.hair,-.2,1.34,.22,0,0,0,[1.2,.8,.6]),R(Vt(.13,10),i.hair,.06,1.38,.25,0,0,0,[1.4,.7,.6]),R(Vt(.1,10),i.hair,.25,1.33,.19,0,0,0,[1,.9,.7])];i.long&&n.push(R($e(.2,.34),i.hair,0,.98,-.24,.12,0,0,[1.3,1,.6])),i.tie&&n.push(R(Vt(.14,10),i.hair,-.38,1.28,-.08),R(Vt(.14,10),i.hair,.38,1.28,-.08),R($e(.08,.2),i.hair,-.44,1.06,-.08),R($e(.08,.2),i.hair,.44,1.06,-.08)),i.hat==="witch"&&n.push(R(ve(.56,.58,.05,18),i.cloth,0,1.4),R(ue(.33,.62,14),i.cloth,0,1.72,-.03,-.12),R(cn(.31,.035),"#ffd166",0,1.45,0,1.57)),i.hat==="cap"&&n.push(R(new Sn(.39,16,8,0,6.2832,0,1.35),i.cloth,0,1.24,-.02),R(ve(.2,.22,.04,12),i.cloth,0,1.34,.32,.15)),i.beard&&n.push(R(Vt(.2,12),i.hair,0,.99,.2,0,0,0,[1.25,.9,.7])),i.ears&&n.push(R(ue(.1,.24,8),i.hair,-.22,1.55,0,0,0,.25),R(ue(.1,.24,8),i.hair,.22,1.55,0,0,0,-.25));let s=Ve(n),r=u=>Er(u*.24,.8,0,Ve([R($e(.065,.2),i.cloth,u*.03,-.13,0,0,0,u*.16),R(Vt(.075,9),t,u*.06,-.3,0)])),a=u=>Er(u*.1,.36,0,Ve([R($e(.075,.16),i.pants||"#4a4668",0,-.14),R(Vt(.1,9),i.shoe||"#6b4a3a",0,-.29,.03,0,0,0,[.95,.7,1.25])])),o=[r(-1),r(1),a(-1),a(1)],l=Au(e,s,o[0],o[1]),c=Au(l,o[2],o[3]);if(i.wand){let u=Ve([R(ve(.025,.035,.62,6),"#8a5a3c",0,.1),R(Me(i.wg||.1,0),i.wc||"#8be9ff",0,.48),R(cn(.13,.018),"#ffd166",0,.46)]);u.position.set(.08,-.3,.06),u.rotation.x=.9,o[1].add(u),c.userData.wand=u}return c.userData.pose=(u,h,f,d,v)=>{let y=Math.sin(u*11)*Math.min(1,h/4),m=o;m[2].rotation.x=f?.5:y*.9,m[3].rotation.x=f?-.35:-y*.9,m[0].rotation.x=v?Math.sin(u*6)*1.4-.6:f?-2.2:-y*.8,m[1].rotation.x=d>0?-2.6+(1-d)*3.6:v?-Math.sin(u*6)*1.4-.6:f?-2.2:y*.8,m[0].rotation.z=-.08-(f?.4:0),m[1].rotation.z=.08+(f?.4:0),l.position.y=h>.3?Math.abs(Math.cos(u*11))*.045:Math.sin(u*2.2)*.012,l.rotation.x=v?.55:Math.min(.16,h*.018),s.rotation.z=Math.sin(u*1.3)*.03,s.rotation.x=-l.rotation.x*.6},c.userData.head=s,c}var Cu={k_:"ghost",slime:"slime",moonbun:"bun",hamster:"ham",owl:"owl",wolf:"dog",fox9:"fox",raccoon:"cat",fennec:"fen",husky:"dog",parrot:"bird",mole:"ham",trex:"dino",tricera:"tri",anky:"turt",ptera:"bird",stego:"steg",raptor:"dino",icedrag:"drag",griffin:"grif",unicorn:"uni",shadowcat:"cat",bear:"bear",panda:"bear",sprout:"spr",phoenix:"bird",octo:"octo",golem:"gol",moth:"moth",turtle:"turt",alpaca:"alp"};function Ar(i,t){let e=Cu[i.replace(/^s_/,"")]||Cu.k_,n="#fff6ea",s=t||"#c9b8ff",r="#"+new ae(s).multiplyScalar(.62).getHexString(),a="#"+new ae(s).lerp(new ae("#fff"),.55).getHexString(),o=[],l=[],c=[],u=[],h=.42,f=.34,d=0,v=(I=s,M=1,_=1,N=1)=>o.push(R(Vt(f,18),I,0,h,0,0,0,0,[M,_,N])),y=(I=.06,M=.13,_=f*.9,N=.058)=>o.push(...En(M,h+I,_,N),...vi(M+.09,h+I-.09,_-.045,.045)),m=()=>{for(let[I,M]of[[-.16,.14],[.16,.14],[-.16,-.16],[.16,-.16]])u.push(R(Vt(.1,9),r,I,.1,M,0,0,0,[.9,.8,1.1]))},p=(I,M,_,N,Z)=>o.push(R(I(),Z,-M,h+_,0,0,0,N),R(I(),Z,M,h+_,0,0,0,-N)),T=()=>o.push(R(Vt(f*.72,14),n,0,h-.06,f*.42,0,0,0,[1,.9,.7]));if(e==="ghost"){d=.28,h=.5,v(s,1,1.12,1);for(let I=0;I<6;I++)o.push(R(Vt(.12,9),s,Math.cos(I*1.047)*.22,.2,Math.sin(I*1.047)*.22));y(.05),o.push(R(ue(.08,.24,8),"#ffb35c",0,h+.5,0),R(Vt(.08,8),"#fff",-.36,h-.05,.1),R(Vt(.08,8),"#fff",.36,h-.05,.1))}else if(e==="slime")h=.3,v(s,1.18,.88,1.18),y(.03,.13,.38),o.push(R(Vt(.07,8),"#fff",-.15,h+.2,.2));else if(e==="spr")h=.32,v(s,1.05,.95,1.05),y(),T(),o.push(R(ve(.025,.03,.2,5),"#4d9b4a",0,h+.4),R(Vt(.13,8),"#5fd35f",-.13,h+.53,0,0,0,.5,[1.3,.35,.8]),R(Vt(.13,8),"#5fd35f",.13,h+.53,0,0,0,-.5,[1.3,.35,.8])),m();else if(e==="gol")h=.46,o.push(R(new mn(.36,0),s,0,h,0),R(new mn(.13,0),r,-.42,h-.05,.05),R(new mn(.13,0),r,.42,h-.05,.05),R(Me(.09,0),"#7ee787",-.1,h+.36,0)),o.push(...En(.12,h+.05,.32,.06,"#8df5ff")),m();else if(e==="octo"){d=.24,h=.52,v(s,1.05,1.05,1),y(.02);for(let I=0;I<8;I++){let M=I*.785;o.push(R($e(.055,.16),I%2?s:a,Math.cos(M)*.23,.2,Math.sin(M)*.23,Math.sin(M)*.5,0,-Math.cos(M)*.5))}}else if(e==="moth")d=.5,f=.26,v(n,1,1.05,1),y(.03,.1,.22,.05),o.push(R($e(.015,.16),r,-.08,h+.32,.05,.3,0,.4),R($e(.015,.16),r,.08,h+.32,.05,.3,0,-.4)),l.push(R(Vt(.3,10),s,.34,.14,0,0,0,.3,[1,1.1,.12]),R(Vt(.2,10),a,.3,-.16,0,0,0,-.3,[1,1,.12]));else if(e==="turt"){h=.34,o.push(R(new Sn(.4,16,9,0,6.2832,0,1.65),s,0,.2,-.05),R(cn(.39,.05),r,0,.2,-.05,1.57),R(Vt(.21,14),a,0,.42,.42));for(let I=0;I<5;I++)o.push(R(ue(.07,i==="s_anky"?.22:.09,6),r,Math.cos(I*1.26)*.2,.54,Math.sin(I*1.26)*.2-.05));o.push(...En(.09,.46,.605,.042),...vi(.14,.39,.58,.035)),m()}else if(/^(uni|alp)$/.test(e)){h=.5,o.push(R($e(.2,.3),s,0,.46,-.08,1.57),R($e(.12,e==="alp"?.3:.16),s,0,.7,.2,.3),R(Vt(.21,14),s,0,.95,.27),R(Vt(.12,10),a,0,.88,.45)),o.push(...En(.12,.98,.43,.048),...vi(.15,.9,.41,.035)),e==="uni"?(o.push(R(ue(.05,.3,8),"#ffd166",0,1.26,.34,.35)),["#ff9ccf","#c4a1ff","#8fd3ff"].forEach((I,M)=>o.push(R(Vt(.11,9),I,0,1.1-M*.16,.08-M*.04))),c.push(R($e(.07,.24),"#ff9ccf",0,-.12,-.1,.6))):o.push(R(Me(.2,1),s,0,1.12,.22),R(Me(.27,1),s,0,.52,-.12)),o.push(R(ue(.05,.16,6),s,-.12,1.16,.2),R(ue(.05,.16,6),s,.12,1.16,.2));for(let[I,M]of[[-.12,.16],[.12,.16],[-.12,-.28],[.12,-.28]])u.push(R($e(.055,.22),s,I,.18,M),R(Vt(.065,7),r,I,.06,M))}else{if(v(s,1,.95,1),/^(tri|steg)$/.test(e)||T(),y(/^(bird|grif|owl)$/.test(e)?.1:.07),m(),e==="bun"&&(p(()=>$e(.07,.3),.13,.48,.12,s),p(()=>$e(.04,.22),.13,.48,.12,"#ffb8cf"),c.push(R(Vt(.11,9),"#fff",0,0,-.04))),/^(ham|bear)$/.test(e)){let I=i==="s_panda"?"#22253a":r;if(i==="s_panda"){o.length=0,o.push(R(Vt(f,18),"#fbfbff",0,h,0),R(Vt(.1,9),"#22253a",-.13,h+.06,.27,0,0,.4,[.8,1.1,.5]),R(Vt(.1,9),"#22253a",.13,h+.06,.27,0,0,-.4,[.8,1.1,.5]),...En(.13,h+.07,.325,.045,"#fff")),u.length=0;for(let[M,_]of[[-.16,.14],[.16,.14],[-.16,-.16],[.16,-.16]])u.push(R(Vt(.1,9),"#22253a",M,.1,_))}if(p(()=>Vt(.1,9),.23,.28,0,I),e==="ham"&&o.push(R(Vt(.12,9),n,-.18,h-.06,.24),R(Vt(.12,9),n,.18,h-.06,.24)),i==="s_mole")for(let M=0;M<6;M++)o.push(R(Vt(.035,6),"#ff8fa8",Math.cos(M*1.05)*.06,h-.02+Math.sin(M*1.05)*.06,.36));i==="s_bear"&&o.push(R(ve(.04,.05,.12,7),"#fff",.02,h+.38),R(new Sn(.12,10,6,0,6.28,0,1.6),"#ff6b6b",.02,h+.42)),c.push(R(Vt(.07,8),I,0,0,0))}if(/^(dog|fox|fen|cat)$/.test(e)){let I=e==="fen"?.42:.24;p(()=>ue(e==="fen"?.14:.11,I,7),.19,.3+I*.25,e==="fen"?.45:.22,s),p(()=>ue(.06,I*.62,7),.19,.3+I*.23,e==="fen"?.45:.22,"#ffc4d3"),e!=="cat"&&o.push(R(Vt(.13,10),n,0,h-.03,.3)),o.push(R(Vt(.035,7),$a,0,h+(e==="cat"?-.02:0),e==="cat"?.345:.43)),i==="s_raccoon"&&o.push(R(Ee(.44,.11,.05),"#2f3342",0,h+.07,.28));let M=e==="fox"?9:1;for(let _=0;_<M;_++){let N=M>1?(_-4)*.3:0;c.push(R($e(e==="cat"?.05:.09,.32),s,Math.sin(N)*.26,Math.cos(N)*.26,-.08,-.35,0,-N),R(Vt(.085,8),M>1?"#fff":i==="s_raccoon"?"#2f3342":a,Math.sin(N)*.46,Math.cos(N)*.46,-.16))}}if(/^(bird|owl|grif)$/.test(e)&&(o.push(R(ue(.07,.16,6),"#ffb02e",0,h+.02,.4,1.57)),e==="owl"?(p(()=>ue(.07,.18,6),.17,.36,.3,r),o.push(R(cn(.1,.018),"#ffe29a",-.13,h+.1,.31),R(cn(.1,.018),"#ffe29a",.13,h+.1,.31))):o.push(R(ue(.06,.22,6),i==="s_ptera"?r:"#ffd166",0,h+.42,-.08,-.6),R(ue(.05,.18,6),s,.07,h+.4,-.04,-.4,0,-.4)),l.push(R(Vt(.22,10),s,.2,0,0,0,0,-.35,[1.35,.8,.2]),R(Vt(.14,9),a,.36,-.06,-.02,0,0,-.5,[1.2,.7,.2])),c.push(R($e(.06,.22),i==="s_phoenix"?"#ffd166":r,-.07,0,-.08,-1),R($e(.06,.22),i==="s_phoenix"?"#ff5b5b":s,.07,0,-.08,-1)),d=e==="owl"?0:.3),/^(dino|tri|steg|drag)$/.test(e)){if(c.push(R(ue(.15,.5,9),s,0,-.02,-.16,-1.75)),o.push(R(Vt(.17,11),a,0,h-.06,.27,0,0,0,[1.15,.75,.8])),e==="tri")o.push(R(ve(.36,.3,.07,14),r,0,h+.2,-.08,1.2),R(ue(.05,.24,7),"#fff",-.14,h+.36,.2,.5),R(ue(.05,.24,7),"#fff",.14,h+.36,.2,.5),R(ue(.045,.14,7),"#fff",0,h+.06,.42,1));else for(let I=0;I<4;I++)o.push(R(ue(e==="steg"?.12:.06,e==="steg"?.24:.14,4),e==="steg"?"#ffd166":r,0,h+.36-I*.13+(I===0?.02:0),-.05-I*.1,-.5-I*.25));e==="drag"&&(o.push(R(ue(.045,.2,7),"#fff",-.14,h+.38,0,0,0,.3),R(ue(.045,.2,7),"#fff",.14,h+.38,0,0,0,-.3)),l.push(R(Vt(.22,9),a,.24,.08,0,0,0,.5,[1.3,.75,.12])),d=.3)}}let S=new on,w=new on;S.add(w),w.add(Ve(o));let H=null,L=null,z=null;if(l.length){let I=Ve(l),M=I.clone();H=[Er(.2,h,-.1,I),Er(-.2,h,-.1,M)],H[1].scale.x=-1,w.add(...H),M.material=Le.w||(Le.w=Le.v.clone()),M.material.side=yn}return c.length&&(L=Er(0,h-.02,-f*.9,Ve(c)),/^(uni|alp)$/.test(e)&&L.position.set(0,.55,-.4),w.add(L)),u.length&&(z=Ve(u),S.add(z)),S.userData.fly=d,S.userData.h=h+.75+d,S.userData.pose=(I,M,_,N)=>{let Z=Math.min(1,M/3),J=Math.abs(Math.sin(I*9));w.position.y=d?d+Math.sin(I*2.6)*.07:J*.13*Z+_,z&&(z.position.y=d?d+Math.sin(I*2.6)*.07:_,z.rotation.x=Math.sin(I*9)*.22*Z);let g=1+(d?0:(J-.5)*.1*Z)+Math.sin(I*2.4)*.015;if(w.scale.set(2-g,g,2-g),w.rotation.x=N>0?Math.sin(N*3.14)*.7:0,H){let Y=Math.sin(I*(d?13:5))*(d?.7:.2);H[0].rotation.z=Y,H[1].rotation.z=-Y}L&&(L.rotation.y=Math.sin(I*7)*.35)},S}var Cr={puff:{n:"ปุกปุย",hp:34,dmg:5,sp:2.4,xp:9,d:"fluff",pl:"meadow",r:34,c:9,lv:1},sprite:{n:"เห็ดงอน",hp:60,dmg:8,sp:2.6,xp:16,d:"spore",pl:"forest",r:34,c:8,lv:3,mad:5},thorn:{n:"หนามจ๋า",hp:95,dmg:12,sp:2.1,xp:26,d:"glass",pl:"peak",r:27,c:6,lv:5,mad:6},wisp:{n:"โคมซน",hp:55,dmg:9,sp:3.4,xp:22,d:"light",pl:"lake",r:44,c:6,lv:4,night:1},king:{n:"ราชาปุกปุย",hp:620,dmg:16,sp:2.2,xp:150,d:"crown",pl:"king",r:3,c:1,lv:8,big:2.9,mad:9,wait:480,boss:15},bee:{n:"ผึ้งขนปุย",hp:42,dmg:6,sp:3.6,xp:12,d:"honey",pl:"meadow",r:36,c:7,lv:2},crab:{n:"ปูก้ามโต",hp:70,dmg:9,sp:2.2,xp:18,d:"shell",pl:"lake",r:40,c:7,lv:3},shade:{n:"เงาขี้เล่น",hp:85,dmg:11,sp:3.2,xp:27,d:"dust",pl:"forest",r:36,c:6,lv:6,night:1,mad:6},golem:{n:"โกเลมหิน",hp:170,dmg:16,sp:1.8,xp:42,d:"core",pl:"ruin",r:20,c:6,lv:8,mad:6},warden:{n:"ผู้พิทักษ์วิหาร",hp:1500,dmg:24,sp:2.1,xp:320,d:"relic",pl:"ruin",r:1,c:1,lv:12,big:2.5,mad:9,wait:900,boss:20}};function Ru(i){let t=[];if(i==="puff"||i==="king"){let s=i==="king"?"#c9a2ff":"#ffc2dc";t.push(R(Me(.42,2),s,0,.42));for(let r=0;r<16;r++){let a=r*2.4,o=1-r/8,l=Math.sqrt(Math.max(0,1-o*o));t.push(R(Me(.13,1),r%2?s:"#ffe3f0",Math.cos(a)*l*.36,.42+o*.36,Math.sin(a)*l*.36-.05))}if(t.push(...En(.14,.46,.43,.06),...vi(.24,.37,.4,.05),R(Vt(.09,8),"#ff8fb8",-.17,.05,.1),R(Vt(.09,8),"#ff8fb8",.17,.05,.1)),i==="king"){t.push(R(ve(.24,.2,.14,10),"#ffd166",0,.92));for(let r=0;r<5;r++)t.push(R(ue(.055,.18,5),"#ffd166",Math.cos(r*1.257)*.2,1.06,Math.sin(r*1.257)*.2),R(Vt(.03,6),"#ff5f8f",Math.cos(r*1.257)*.23,.93,Math.sin(r*1.257)*.23))}}else if(i==="sprite")t.push(R($e(.2,.16),"#fff1dc",0,.3),R(new Sn(.46,18,9,0,6.2832,0,1.6),"#8f7bff",0,.46,0,0,0,0,[1,.85,1]),R(Vt(.08,7),"#fff",.2,.78,.18),R(Vt(.07,7),"#fff",-.22,.74,.2),R(Vt(.06,7),"#fff",.02,.84,-.05),...En(.09,.33,.19,.05),R(Ee(.12,.025,.02),$a,-.09,.42,.21,0,0,-.4),R(Ee(.12,.025,.02),$a,.09,.42,.21,0,0,.4),R(Vt(.08,8),"#ffdcb8",-.1,.06,.05),R(Vt(.08,8),"#ffdcb8",.1,.06,.05));else if(i==="thorn"){t.push(R(Vt(.4,14),"#57c98f",0,.42));for(let s=0;s<22;s++){let r=s*2.4,a=1-s/11,o=Math.sqrt(Math.max(0,1-a*a)),l=new B(Math.cos(r)*o,a,Math.sin(r)*o);if(l.z>.55&&Math.abs(l.y)<.5)continue;let c=new bn().setFromQuaternion(new zn().setFromUnitVectors(new B(0,1,0),l));t.push(R(ue(.045,.22,5),"#c8fff0",l.x*.46,.42+l.y*.46,l.z*.46,c.x,c.y,c.z))}t.push(...En(.13,.46,.375,.06),...vi(.21,.36,.35,.05),R(Me(.11,0),"#ff8fb8",0,.9))}else if(i==="bee")t.push(R(Vt(.32,14),"#ffd45e",0,.75,0,0,0,0,[1,.95,1.15]),R(cn(.31,.055),"#4a3527",0,.75,-.06),R(cn(.25,.055),"#4a3527",0,.75,-.24),R(Me(.17,1),"#fff6dd",0,.82,.2),R(Vt(.2,9),"#e6f7ff",.28,1.08,-.08,0,0,.5,[1.2,.16,.7]),R(Vt(.2,9),"#e6f7ff",-.28,1.08,-.08,0,0,-.5,[1.2,.16,.7]),R(ue(.05,.16,6),"#4a3527",0,.72,-.42,-1.57),...En(.12,.8,.33,.055),...vi(.2,.71,.28,.045));else if(i==="crab"){t.push(R(Vt(.36,14),"#ff8a6b",0,.36,0,0,0,0,[1.25,.72,1]));for(let s of[-1,1]){t.push(R(Vt(.17,10),"#ff6f55",s*.55,.42,.2,0,0,0,[1,1.1,.7]),R(ue(.09,.24,6),"#ff6f55",s*.6,.64,.2,0,0,-s*.35),R(ve(.03,.03,.22,5),"#ff8a6b",s*.14,.68,.14));for(let r=0;r<3;r++)t.push(R($e(.04,.16),"#e85f48",s*.42,.13,.16-r*.18,0,0,s*.7))}t.push(...En(.14,.82,.16,.075),...vi(.24,.36,.31,.05))}else if(i==="golem"||i==="warden"){let s=i==="warden",r=s?"#8d86c9":"#a39db3",a=s?"#8ff3ff":"#a8f0a0";if(t.push(R(new mn(.42,0),r,0,.62,0,.2,.3),R(new mn(.2,0),r,-.52,.5,.06,.4),R(new mn(.2,0),r,.52,.5,.06,.1,.5),R(new mn(.16,0),r,-.2,.14,.04),R(new mn(.16,0),r,.2,.14,.04),R(Me(.1,0),a,0,.5,.4),...En(.15,.74,.36,.06,s?"#2b2168":"#3a3f55")),s){for(let o=0;o<6;o++){let l=o*1.047;t.push(R(Me(.09,0),"#ffe08a",Math.cos(l)*.42,1.2,Math.sin(l)*.42-.05))}t.push(R(cn(.42,.03),"#ffe08a",0,1.2,-.05,1.57),R(ue(.12,.42,5),a,-.3,1.02,-.1,0,0,.4),R(ue(.12,.42,5),a,.3,1.02,-.1,0,0,-.4))}else t.push(R(Vt(.13,7),"#6fbf5a",-.12,1,.04,0,0,0,[1.3,.5,1]),R(Me(.06,0),"#ff8fb8",.1,1.05,.02))}else if(i==="shade"){t.push(R(Vt(.32,14),"#4b3f86",0,.55,0,0,0,0,[1,1.1,1]));for(let s=0;s<6;s++)t.push(R(ue(.11,.34,6),"#3a3070",Math.cos(s*1.047)*.19,.18,Math.sin(s*1.047)*.19,3.14));t.push(R(ue(.1,.3,6),"#4b3f86",-.17,.94,0,0,0,.3),R(ue(.1,.3,6),"#4b3f86",.17,.94,0,0,0,-.3),...En(.12,.6,.3,.07,"#ffe36b"),R(cn(.07,.014,3.1),"#ffe36b",0,.47,.31,0,0,3.14))}else t.push(R(Vt(.26,14),"#ffe9a3",0,.8),R(ue(.16,.4,9),"#ffd166",0,.5,0,3.14),R(ve(.12,.2,.08,10),"#7a5cff",0,1.06),R(cn(.09,.015),"#7a5cff",0,1.16),...En(.1,.82,.235,.05),...vi(.16,.73,.21,.04));let e=Ve(t,i==="wisp"?Le.glow:Le.v),n=new on;return n.add(e),n.userData.m=e,n}function Lc(i="#ffd166"){let t=new Je(new Ba(.62,.74,30),new gi({color:i,transparent:!0,opacity:.85,depthWrite:!1,side:yn}));return t.rotation.x=-Math.PI/2,t.renderOrder=3,t}var Dc=["#b9c2d0","#7fd4ff","#c4a1ff","#ffd166"],Js=20,re={w0:{n:"คทาไม้",i:"wand",k:"w",r:0,atk:0,lv:1,c:"#8be9ff",d:"คทาเล่มแรกของนักผจญภัย"},w1:{n:"คทาใบลม",i:"wand",k:"w",r:0,atk:6,lv:2,p:120,c:"#8be28b",d:"เบา เหวี่ยงสบาย"},w2:{n:"คทาเห็ดเรืองแสง",i:"wand",k:"w",r:1,atk:13,lv:5,p:340,c:"#a99bff",d:"ส่องทางในป่าได้ด้วย"},w3:{n:"คทาแก้วหนาม",i:"wand",k:"w",r:2,atk:21,lv:9,p:780,c:"#8ff0d8",d:"คมใสเหมือนน้ำแข็ง"},w4:{n:"คทาดาวตก",i:"wand",k:"w",r:3,atk:32,lv:14,p:1700,c:"#ffd166",d:"หัวคทาทำจากดาวจริง"},a1:{n:"ผ้าคลุมเดินทาง",i:"shirt",k:"a",r:0,hp:25,lv:1,p:90,c:"#ff9d6b",d:"กันลมกันฝน"},a2:{n:"เกราะหนังเห็ด",i:"shield",k:"a",r:1,hp:60,lv:5,p:300,c:"#a99bff",d:"นุ่มแต่ทน"},a3:{n:"เกราะแก้วใส",i:"shield",k:"a",r:2,hp:110,lv:9,p:720,c:"#8ff0d8",d:"แวววาวทุกก้าว"},a4:{n:"เกราะแห่งดวงดาว",i:"shield",k:"a",r:3,hp:180,lv:14,p:1600,c:"#ffd166",d:"ของขวัญจากวิหารเก่า"},r1:{n:"คันเบ็ดไม้",i:"fish-symbol",k:"r",r:0,luck:0,lv:1,p:50,c:"#c79a6b",d:"คันแรกที่ตาไม้เหลาเอง"},r2:{n:"คันเบ็ดเงิน",i:"fish-symbol",k:"r",r:1,luck:1,lv:4,p:380,c:"#cfd9ea",d:"แถบกว้างขึ้น ปลาหายากขึ้นบ่อยขึ้น"},r3:{n:"คันเบ็ดคริสตัล",i:"fish-symbol",k:"r",r:2,luck:2,lv:9,p:1200,c:"#8be9ff",d:"ได้ยินเสียงปลาจากใต้น้ำ"},bread:{n:"ขนมปังป้าแป้ง",i:"croissant",k:"f",r:0,heal:45,p:10,c:"#ffcf8f",d:"ฟื้นพลังชีวิต 45"},soup:{n:"ซุปเห็ด",i:"soup",k:"f",r:0,heal:95,p:26,c:"#ffb089",d:"ฟื้นพลังชีวิต 95"},grill:{n:"ปลาย่างค่าย",i:"flame",k:"f",r:1,heal:140,p:40,no:1,c:"#ff9d6b",d:"ฟื้นพลังชีวิต 140 ทำเองที่ค่าย"},stew:{n:"สตูว์ทะเลสาบ",i:"cooking-pot",k:"f",r:2,heal:220,buff:["atk",1.15,120],p:90,no:1,c:"#7fd4ff",d:"ฟื้น 220 และโจมตีแรงขึ้น 2 นาที"},juice:{n:"น้ำเบอร์รี่",i:"cup-soda",k:"f",r:1,buff:["atk",1.2,90],p:34,c:"#8d9bff",d:"โจมตีแรงขึ้น 20% นาน 90 วินาที"},tea:{n:"ชาดอกลม",i:"coffee",k:"f",r:0,st:1,buff:["spd",1.18,90],p:22,c:"#ff8fbf",d:"หายเหนื่อย เดินเร็วขึ้น 90 วินาที"},bomb:{n:"พลุดอกไม้",i:"bomb",k:"u",r:1,p:28,c:"#ff8fb8",d:"ระเบิดเป็นวงรอบตัว"},warp:{n:"ใบวาร์ปกลับเมือง",i:"scroll",k:"u",r:0,p:14,c:"#c4b5fd",d:"กลับลานน้ำพุทันที"},charm:{n:"เครื่องรางกันล้ม",i:"heart",k:"u",r:2,p:120,auto:1,c:"#ffd166",d:"พลังหมดแล้วลุกเอง 1 ครั้ง ใช้เองอัตโนมัติ"},f1:{n:"ปลาซิวฟ้า",i:"fish",k:"s",r:0,v:7,c:"#8fd0ff",cm:[4,11]},f2:{n:"ปลาคราฟส้ม",i:"fish",k:"s",r:0,v:11,c:"#ffa56b",cm:[18,42]},f3:{n:"ปลาใบไม้",i:"fish",k:"s",r:0,v:9,c:"#8be28b",cm:[8,20]},f4:{n:"ปลาปักเป้าลูกโป่ง",i:"fish",k:"s",r:1,v:20,c:"#ffd98a",cm:[10,26]},f5:{n:"ปลาพระจันทร์",i:"fish",k:"s",r:1,v:32,night:1,c:"#e9ecff",cm:[20,48]},f6:{n:"ปลาแก้วคริสตัล",i:"fish",k:"s",r:2,v:55,c:"#8ff0d8",cm:[24,55]},f7:{n:"ปลาทองราชวงศ์",i:"fish",k:"s",r:2,v:90,c:"#ffc24d",cm:[30,70]},f8:{n:"ปลาดาวตก",i:"fish",k:"s",r:3,v:180,c:"#c4a1ff",cm:[50,120]}},Iu=[["grill",{fish:1}],["stew",{fish:1,mush:3}],["soup",{mush:3}],["tea",{flower:3}],["juice",{berry:4}]],Hg=[[{fluff:8},"soup",3],[{spore:6},"bomb",3],[{honey:6},"juice",4],[{shell:5},"tea",5],[{glass:4},"gl",95],[{core:4},"gl",150],[{dust:5},"charm",1],[{ore:6},"gl",80],[{light:4},"warp",6]],Wg={smith:["w1","w2","w3","w4","a1","a2","a3","a4"],cook:["bread","soup","juice","tea"],trade:["bomb","warp","charm"],fish:["r1","r2","r3","bread"]},Uc=[0,200,500,1e3,2e3],Rr={bee:[["kill","bee",5,"ผึ้งของฉันตื่นตกใจกันใหญ่ ช่วยไปปลอบให้สงบสัก 5 ตัวได้ไหม","เงียบลงแล้ว ขอบคุณนะ น้ำผึ้งรอบนี้หวานแน่",80,"juice",2],["get","flower",8,"ผึ้งต้องการดอกไม้เพิ่ม เก็บดอกลมพลิ้วมา 8 ดอกนะ","ทุ่งกลับมาคึกคักเลย เอานี่ไปเป็นของขอบคุณ",120,"tea",3]],sage:[["get","mush",6,"ฉันกำลังบันทึกเห็ดทุกชนิด ช่วยหาเห็ดแดงหวาน 6 ดอกที","บันทึกหน้านี้มีชื่อคุณอยู่ด้วยนะ",90,"soup",3],["kill","shade",3,"กลางคืนมีเงาขี้เล่นมาขโมยปากกาฉัน ไล่ไปสัก 3 ตัวนะ","ปากกาครบทุกด้าม ป่าคืนนี้เงียบสงบ",160,"charm",1]],camp:[["fish","any",3,"เย็นนี้จะย่างปลาเลี้ยงทั้งค่าย ขอปลาสัก 3 ตัวจากท่าทะเลสาบ","หอมไปทั้งค่ายเลย มากินด้วยกันสิ",100,"grill",2],["cook","any",2,"ลองทำอาหารที่กองไฟเองสัก 2 จานสิ วัตถุดิบหาได้รอบโลกนี้","ฝีมือใช้ได้เลยนะ เปิดร้านแข่งกับป้าแป้งได้",140,"stew",1]],lost:[["kill","golem",4,"โกเลมขวางทางเข้าวิหาร ช่วยเปิดทางสัก 4 ตัว","ทางโล่งแล้ว แต่ข้างในมีบางอย่างตื่นขึ้นมา",200,"soup",4],["kill","warden",1,"ผู้พิทักษ์วิหารกำลังทดสอบเรา ถ้าชนะได้ ความลับของดวงดาวจะเป็นของคุณ","คุณคือคนแรกที่ผ่านบททดสอบ รับเกราะนี้ไปเถอะ",400,"a3",1]],fish:[["fish","any",1,"ลองหย่อนเบ็ดดูสักครั้งสิ เอาคันเบ็ดนี่ไปเลย ไม่คิดตังค์","มือขึ้นนี่ ตัวแรกจำไปตลอดชีวิตนะ",60,"bread",3],["fish","r2",1,"ในทะเลสาบมีปลาหายากซ่อนอยู่ จับตัวสีม่วงหรือทองมาให้ดูหน่อย","โอ้โห ตาไม้รอดูมาทั้งชีวิต",260,"r2",1]]};function Pu(i){let{S:t,A:e,el:n,$:s,p:r,W:a,MATS:o,sfx:l,tip:c,big:u,burst:h,float:f,save:d,hud:v,xp:y,say:m,bye:p,setTalk:T,near:S,hurtAll:w,tele:H,ic:L,Q:z}=i;t.gl=t.gl==null?60:t.gl,t.inv=Array.isArray(t.inv)?t.inv:[{i:"bread",n:3},{i:"warp",n:2}],t.pg=Math.max(1,Math.min(5,t.pg||1)),t.bx=Array.isArray(t.bx)?t.bx:[],t.bp=Math.max(1,Math.min(5,t.bp||1)),t.eq=Object.assign({w:"w0",a:"",r:""},t.eq),t.hb=(Array.isArray(t.hb)?t.hb:["bread","warp","","",""]).slice(0,5),t.fs=t.fs||{},t.sq=t.sq||{};let I={},M=O=>String(O??"").replace(/[&<>"]/g,ot=>"&#"+ot.charCodeAt(0)+";"),_=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),N=()=>t.pg*Js,Z=O=>t.inv.reduce((ot,j)=>ot+(j&&j.i===O?j.n:0),0),J=O=>/[war]/.test(re[O].k),g=O=>Z(O)>0||t.eq.w===O||t.eq.a===O||t.eq.r===O;function Y(O,ot,j,pt){let dt=J(j);if(!dt){for(let Rt of O)if(Rt&&Rt.i===j&&Rt.n<99){let Et=Math.min(pt,99-Rt.n);if(Rt.n+=Et,pt-=Et,!pt)return 0}}for(;pt>0;){let Rt=0;for(;Rt<ot&&O[Rt];)Rt++;if(Rt>=ot)return pt;let Et=dt?1:Math.min(99,pt);O[Rt]={i:j,n:Et},pt-=Et}return 0}function G(O,ot=1,j){let pt=Y(t.inv,N(),O,ot);return pt&&c("กระเป๋าเต็ม ฝากของที่คลังเมจิกหรือขยายช่องก่อน"),pt<ot&&!j&&(f("+"+(ot-pt)+" "+re[O].n,r.x,r.y+2,r.z,"it"),l("pick")),Tt(),d(),pt}function gt(O,ot=1){for(let j=t.inv.length-1;j>=0&&ot>0;j--){let pt=t.inv[j];if(!pt||pt.i!==O)continue;let dt=Math.min(ot,pt.n);pt.n-=dt,ot-=dt,pt.n||(t.inv[j]=null)}return Tt(),d(),ot===0}let et=(O,ot)=>{t.gl=Math.max(0,t.gl+O),O>0&&!ot&&(f("+"+O+" ลูมิ",r.x,r.y+2.3,r.z,"rw"),l("coin")),d()},Ft=()=>(re[t.eq.w]||re.w0).atk||0,Ut=()=>t.eq.a&&re[t.eq.a]?re[t.eq.a].hp:0,qt=O=>I[O]&&I[O].t>0?I[O].v:1,jt=(O,ot)=>{let j=re[O];return'<i class="ii" style="--c:'+j.c+";--r:"+Dc[j.r]+'">'+L(j.i)+"</i>"};function le(O){let ot=re[O];if(!ot||!Z(O)||r.ko)return!1;if(ot.k==="f")return ot.heal&&r.hp>=i.mhp()&&!ot.buff&&!ot.st?(c("พลังชีวิตเต็มอยู่แล้ว"),!1):(gt(O),ot.heal&&(r.hp=Math.min(i.mhp(),r.hp+ot.heal),f("+"+ot.heal,r.x,r.y+2,r.z,"hl")),ot.st&&(r.st=100),ot.buff&&(I[ot.buff[0]]={v:ot.buff[1],t:ot.buff[2]},c(ot.d)),h(r.x,r.y+1,r.z,ot.c,18,3),l("ok"),v(),!0);if(O==="bomb"){gt(O),u("พลุดอกไม้!","");for(let j=0;j<3;j++)h(r.x,r.y+1,r.z,["#ff8fb8","#ffd166","#8be9ff"][j],30,7);return w(r.x,r.z,6.5,45+t.lv*6),l("boom"),!0}return O==="warp"?(gt(O),i.warp(0,7),!0):ot.k==="w"||ot.k==="a"||ot.k==="r"?ct(O):(ot.auto?c(ot.d):ot.k==="s"&&c("ปลาเอาไปย่างที่ค่ายหรือขายได้"),!1)}function ct(O){let ot=re[O];if(t.lv<ot.lv)return c("ต้องเลเวล "+ot.lv+" ก่อน"),!1;let j=t.eq[ot.k];return gt(O),t.eq[ot.k]=O,j&&j!=="w0"&&Y(t.inv,N(),j,1),ot.k==="w"&&i.dress(),r.hp=Math.min(r.hp,i.mhp()),v(),l("up"),c("สวม"+ot.n+"แล้ว"),Tt(),d(),!0}function St(O){let ot=t.eq[O];if(!(!ot||ot==="w0")){if(Y(t.inv,N(),ot,1)){c("กระเป๋าเต็ม ถอดไม่ได้");return}t.eq[O]=O==="w"?"w0":"",O==="w"&&i.dress(),r.hp=Math.min(r.hp,i.mhp()),v(),d()}}let Q=s(".hb"),it="";function Tt(){let O=t.hb.map((ot,j)=>{let pt=re[ot],dt=pt?Z(ot):0;return'<button type="button" data-hb="'+j+'" class="'+(pt?dt?"":"mt":"em")+'" aria-label="'+(pt?M(pt.n):"ช่องว่าง")+'">'+(pt?jt(ot)+"<b>"+dt+"</b>":L("plus"))+"<u>"+(j+1)+"</u></button>"}).join("");O!==it&&(it=O,Q.innerHTML=O)}function U(O){let ot=t.hb[O];if(!ot)return K("all",O);if(!Z(ot))return c(re[ot].n+" หมดแล้ว");le(ot)}let D=s(".pan"),st=null,rt=(O,ot)=>'<div class="rw">'+O+"<span>"+ot+"</span></div>",ut=()=>'<em class="gl">'+L("gem")+t.gl.toLocaleString("th-TH")+"</em>";function A(O){st=O,T({id:"pan"}),b(),D.classList.add("on"),n.classList.add("tk"),l("tap")}function Mt(){st=null,D.classList.remove("on"),p()}let bt=(O,ot,j)=>'<button type="button" data-s="'+ot+'" class="cl'+(O?"":" em")+(j===ot?" on":"")+'"'+(O?' style="--r:'+Dc[re[O.i].r]+'" aria-label="'+M(re[O.i].n)+'"':' aria-label="ช่องว่าง"')+">"+(O?jt(O.i)+(O.n>1?"<b>"+O.n+"</b>":""):"")+"</button>",mt=(O,ot,j)=>'<div class="pg">'+Array.from({length:5},(pt,dt)=>'<button type="button" data-'+j+'="'+dt+'" class="'+(dt===ot?"on":dt>=O?"lk":"")+'" aria-label="หน้า '+(dt+1)+'">'+(dt>=O?L("lock"):dt+1)+"</button>").join("")+"</div>",ft=()=>Object.keys(o).filter(O=>t.m[O]),Jt=(O,ot)=>{let j=t.eq[O],pt=re[j];return'<div class="eq">'+(pt?jt(j):'<i class="ii em">'+L({w:"wand",a:"shirt",r:"fish-symbol"}[O])+"</i>")+"<div><small>"+ot+"</small><b>"+(pt?M(pt.n)+(O==="w"&&t.wp?" +"+t.wp:""):"ยังไม่ได้สวม")+"</b></div>"+(pt&&j!=="w0"?'<button type="button" data-off="'+O+'">ถอด</button>':"")+"</div>"};function Nt(O,ot){if(!O)return'<div class="dt em">แตะของเพื่อดูรายละเอียด</div>';let j=re[O.i],pt=j.atk!=null&&j.k==="w"?"โจมตี +"+j.atk:j.hp?"พลังชีวิต +"+j.hp:j.luck!=null?"โชคตกปลา "+(j.luck?"+"+j.luck:"ปกติ"):j.v?"ขายได้ "+j.v+" ลูมิ"+(t.fs[O.i]?" • ตัวใหญ่สุด "+t.fs[O.i]+" ซม.":""):"";return'<div class="dt">'+jt(O.i)+"<div><b>"+M(j.n)+"</b><small>"+M([pt,j.d,j.lv>1?"เลเวล "+j.lv+" ขึ้นไป":""].filter(Boolean).join(" • "))+'</small></div><div class="bs2">'+ot+"</div></div>"}let C=O=>Math.max(1,re[O].v||Math.floor((re[O].p||4)*.4));function b(){if(!st)return;let O=st,ot=D.querySelector(".sc"),j=ot&&O.t===D.dataset.t?ot.scrollTop:0,pt="",dt="";if(O.t==="bag")if(pt="กระเป๋า",dt='<div class="tb">'+[["all","ของ"],["mat","วัตถุดิบ"],["eq","สวมใส่"],["log","สมุดปลา"]].map(Et=>'<button type="button" data-t="'+Et[0]+'" aria-selected="'+(O.b===Et[0])+'">'+Et[1]+"</button>").join("")+"</div>",O.b==="all"){let Et=O.pg*Js,Pt=t.inv[O.s];dt+='<div class="gd">'+Array.from({length:Js},(Dt,be)=>bt(t.inv[Et+be],Et+be,O.s)).join("")+"</div>"+mt(t.pg,O.pg,"pg")+Nt(Pt,Pt?(/[fuwar]/.test(re[Pt.i].k)&&!re[Pt.i].auto?'<button type="button" class="p" data-use>'+(/[war]/.test(re[Pt.i].k)?"สวม":"ใช้")+"</button>":"")+(/[fu]/.test(re[Pt.i].k)?'<button type="button" data-pin>ใส่แถบ</button>':""):"")+(O.pin!=null?'<p class="ht">เลือกของใส่แถบช่องที่ '+(O.pin+1)+"</p>":"")}else if(O.b==="mat"){let Et=ft();dt+=Et.length?'<div class="ls">'+Et.map(Pt=>rt('<i class="dtc" style="background:'+o[Pt][2]+'"></i><b>'+o[Pt][0]+"</b>","×"+t.m[Pt])).join("")+"</div>":'<p class="ht">ยังไม่มีวัตถุดิบ เก็บได้จากดอกไม้ เห็ด แร่ และมอนสเตอร์</p>'}else if(O.b==="eq")dt+='<div class="ls">'+Jt("w","อาวุธ")+Jt("a","ชุดเกราะ")+Jt("r","คันเบ็ด")+'</div><div class="sts"><span>พลังชีวิต<b>'+i.mhp()+"</b></span><span>โจมตี<b>"+Math.round(i.dmg())+"</b></span><span>เลเวล<b>"+t.lv+"</b></span></div>";else{let Et=Object.keys(re).filter(Pt=>re[Pt].k==="s");dt+='<div class="gd fsh2">'+Et.map(Pt=>'<div class="cl'+(t.fs[Pt]?"":" un")+'" style="--r:'+Dc[re[Pt].r]+'">'+jt(Pt)+"<small>"+(t.fs[Pt]?M(re[Pt].n)+"<br>"+t.fs[Pt]+" ซม.":"???")+"</small></div>").join("")+'</div><p class="ht">จับได้แล้ว '+Et.filter(Pt=>t.fs[Pt]).length+"/"+Et.length+" ชนิด</p>"}if(O.t==="shop")if(pt=O.n,dt='<div class="tb"><button type="button" data-t="buy" aria-selected="'+(O.b==="buy")+'">ซื้อ</button><button type="button" data-t="sell" aria-selected="'+(O.b==="sell")+'">ขาย</button></div>',O.b==="buy")dt+='<div class="ls">'+Wg[O.k].map(Rt=>{let Et=re[Rt],Pt=J(Rt)&&g(Rt),Dt=t.lv<Et.lv,be=t.gl<Et.p;return'<div class="it">'+jt(Rt)+"<div><b>"+M(Et.n)+"</b><small>"+M([Et.atk?"โจมตี +"+Et.atk:Et.hp?"พลังชีวิต +"+Et.hp:"",Et.d].filter(Boolean).join(" • "))+'</small></div><button type="button" data-buy="'+Rt+'"'+(Pt||Dt||be?" disabled":"")+">"+(Pt?"มีแล้ว":Dt?"เลเวล "+Et.lv:L("gem")+Et.p)+"</button></div>"}).join("")+"</div>";else{let Rt={};t.inv.forEach(Dt=>{Dt&&(Rt[Dt.i]=(Rt[Dt.i]||0)+Dt.n)});let Et=Object.keys(Rt),Pt=ft();dt+=Et.length+Pt.length?'<div class="ls">'+Et.map(Dt=>'<div class="it">'+jt(Dt)+"<div><b>"+M(re[Dt].n)+"</b><small>มี "+Rt[Dt]+'</small></div><button type="button" data-sell="'+Dt+'">'+L("gem")+C(Dt)+"</button>"+(Rt[Dt]>1&&!J(Dt)?'<button type="button" class="q" data-sell="'+Dt+'" data-all>หมด</button>':"")+"</div>").join("")+Pt.map(Dt=>'<div class="it"><i class="dtc" style="background:'+o[Dt][2]+'"></i><div><b>'+o[Dt][0]+"</b><small>มี "+t.m[Dt]+'</small></div><button type="button" data-sm="'+Dt+'">'+L("gem")+o[Dt][1]*2+'</button><button type="button" class="q" data-sm="'+Dt+'" data-all>หมด</button></div>').join("")+"</div>":'<p class="ht">ยังไม่มีของขาย</p>'}if(O.t==="box"){pt="คลังเมจิก";let Rt=O.b==="in",Et=Rt?t.inv:t.bx,Pt=Rt?t.pg:t.bp,Dt=O.pg*Js,be=Et[O.s];dt='<div class="tb"><button type="button" data-t="in" aria-selected="'+Rt+'">กระเป๋า</button><button type="button" data-t="out" aria-selected="'+!Rt+'">กล่องเมจิก</button></div><div class="gd">'+Array.from({length:Js},(Ue,Rn)=>bt(Et[Dt+Rn],Dt+Rn,O.s)).join("")+"</div>"+mt(Pt,O.pg,"pg")+Nt(be,be?'<button type="button" class="p" data-mv>'+(Rt?"ฝากในกล่อง":"หยิบเข้ากระเป๋า")+"</button>":"")+(Pt<5?'<button type="button" class="big" data-exp'+(t.gl<Uc[Pt]?" disabled":"")+">"+L("plus")+"เพิ่มหน้า "+(Rt?"กระเป๋า":"กล่อง")+" (+20 ช่อง) "+L("gem")+Uc[Pt]+"</button>":'<p class="ht">ขยายครบ 5 หน้าแล้ว</p>')}if(O.t==="cook"){pt="ครัวกองไฟ";let Rt=Object.keys(re).filter(Et=>re[Et].k==="s"&&Z(Et)).sort((Et,Pt)=>re[Et].v-re[Pt].v);dt='<div class="ls">'+Iu.map(([Et,Pt],Dt)=>{let be=Object.keys(Pt).every(Ue=>Ue==="fish"?Rt.length:(t.m[Ue]||0)>=Pt[Ue]);return'<div class="it">'+jt(Et)+"<div><b>"+re[Et].n+"</b><small>"+Object.keys(Pt).map(Ue=>Ue==="fish"?"ปลา "+(Rt.length?re[Rt[0]].n:"ยังไม่มี"):o[Ue][0]+" "+(t.m[Ue]||0)+"/"+Pt[Ue]).join(" • ")+'</small></div><button type="button" data-ck="'+Dt+'"'+(be?"":" disabled")+">ทำ</button></div>"}).join("")+'</div><p class="ht">ปลาจะใช้ตัวที่ถูกที่สุดก่อน</p>'}O.t==="trade"&&(pt="แลกของวันนี้",dt='<div class="ls">'+W().map(([Rt,Et,Pt],Dt)=>{let be=Object.keys(Rt)[0],Ue=(t.m[be]||0)>=Rt[be],Rn=t.td&&t.td.d===_()&&t.td.o.includes(Dt);return'<div class="it"><i class="dtc" style="background:'+o[be][2]+'"></i><div><b>'+o[be][0]+" "+(t.m[be]||0)+"/"+Rt[be]+"</b><small>แลก "+(Et==="gl"?Pt+" ลูมิ":re[Et].n+" ×"+Pt)+'</small></div><button type="button" data-td="'+Dt+'"'+(Ue&&!Rn?"":" disabled")+">"+(Rn?"แลกแล้ว":"แลก")+"</button></div>"}).join("")+'</div><p class="ht">เปลี่ยนรายการทุกวัน</p>'),(O.t==="quest"||O.t==="set")&&(pt=O.n||"ภารกิจ",dt=O.html),D.dataset.t=O.t,D.innerHTML='<div class="px"><header><b>'+M(pt)+"</b>"+ut()+'<button type="button" data-x aria-label="ปิด">'+L("x")+'</button></header><div class="sc">'+dt+"</div></div>",D.querySelector(".sc").scrollTop=j}D.addEventListener("click",O=>{if(O.target===D)return Mt();let ot=O.target.closest("button");if(!ot||!st)return;let j=ot.dataset,pt=st;if("x"in j)return Mt();if(!j.g){if(l("tap"),j.t)pt.b=j.t,pt.pg=0,pt.s=-1;else if(j.pg){let dt=pt.t==="box"&&pt.b==="out"?t.bp:t.pg;if(+j.pg>=dt){c(pt.t==="box"?"กดเพิ่มหน้าด้านล่างก่อน":"ขยายได้ที่คลังเมจิกของลูน่า");return}pt.pg=+j.pg,pt.s=-1}else if(j.s){if(pt.s=+j.s,pt.pin!=null){let dt=t.inv[pt.s];if(dt&&/[fu]/.test(re[dt.i].k))return t.hb[pt.pin]=dt.i,Tt(),d(),Mt()}}else if("use"in j){let dt=t.inv[pt.s];if(dt&&le(dt.i),dt&&dt.i==="warp")return Mt()}else if("pin"in j){let dt=t.inv[pt.s].i,Rt=t.hb.indexOf(dt),Et=Rt>=0?Rt:t.hb.findIndex(Pt=>!Pt||!Z(Pt));Et<0&&(Et=4),t.hb[Et]=dt,Tt(),d(),c("ใส่ช่อง "+(Et+1)+" แล้ว")}else if(j.off)St(j.off);else if(j.buy){let dt=re[j.buy];t.gl<dt.p||Y(t.inv,N(),j.buy,1)?c(t.gl<dt.p?"ลูมิไม่พอ":"กระเป๋าเต็ม"):(et(-dt.p,1),l("coin"),Tt(),J(j.buy)&&t.lv>=dt.lv&&(!t.eq[dt.k]||t.eq[dt.k]==="w0"||re[t.eq[dt.k]].r<dt.r)&&ct(j.buy))}else if(j.sell){let dt="all"in j?Z(j.sell):1;gt(j.sell,dt)&&et(C(j.sell)*dt)}else if(j.sm){let dt="all"in j?t.m[j.sm]:1;t.m[j.sm]-=dt,et(o[j.sm][1]*2*dt)}else if("mv"in j){let dt=pt.b==="in",Rt=dt?t.inv:t.bx,Et=dt?t.bx:t.inv,Pt=Rt[pt.s];if(Pt){let Dt=Y(Et,(dt?t.bp:t.pg)*Js,Pt.i,Pt.n);Dt?(Pt.n=Dt,c("ปลายทางเต็ม ย้ายได้บางส่วน")):(Rt[pt.s]=null,pt.s=-1),Tt(),d()}}else if("exp"in j){let dt=pt.b==="in"?"pg":"bp",Rt=Uc[t[dt]];t[dt]<5&&t.gl>=Rt&&(et(-Rt,1),t[dt]++,pt.pg=t[dt]-1,l("up"),c("เพิ่มช่องแล้ว"))}else if(j.ck){let[dt,Rt]=Iu[+j.ck],Et=Object.keys(re).filter(Pt=>re[Pt].k==="s"&&Z(Pt)).sort((Pt,Dt)=>re[Pt].v-re[Dt].v)[0];if(Y(t.inv.map(Pt=>Pt&&{...Pt}),N(),dt,1))return c("กระเป๋าเต็ม");for(let Pt in Rt)Pt==="fish"?gt(Et):t.m[Pt]-=Rt[Pt];G(dt),i.ev("cook","any"),y(8),h(a.fire.x,Qt(a.fire.x,a.fire.z)+1.2,a.fire.z,"#ffb347",20,3)}else if(j.td){let[dt,Rt,Et]=W()[+j.td],Pt=Object.keys(dt)[0];t.m[Pt]>=dt[Pt]&&(t.m[Pt]-=dt[Pt],(!t.td||t.td.d!==_())&&(t.td={d:_(),o:[]}),t.td.o.push(+j.td),Rt==="gl"?et(Et):G(Rt,Et))}b()}});let W=()=>{let O=as([..._()].reduce((pt,dt)=>pt*31+dt.charCodeAt(0)|0,5)),ot=Hg.slice(),j=[];for(;j.length<4;)j.push(ot.splice(O()*ot.length|0,1)[0]);return j},K=(O,ot)=>A({t:"bag",b:O||"all",pg:0,s:-1,pin:ot}),wt=(O,ot)=>A({t:"shop",k:O,n:ot,b:"buy",s:-1}),lt=[];function Kt(O){let ot=as([..._()].reduce((pt,dt)=>pt*31+dt.charCodeAt(0)|0,11)),j=["meadow","forest","lake","peak","camp","ruin"];(!t.ch||t.ch.d!==_())&&(t.ch={d:_(),o:[]}),j.forEach((pt,dt)=>{let Rt,Et,Pt=0;do{let be=ot()*6.283,Ue=6+ot()*20;Rt=He[pt][0]+Math.cos(be)*Ue,Et=He[pt][1]+Math.sin(be)*Ue}while(++Pt<60&&(Qt(Rt,Et)<-.6||Math.hypot(Rt,Et)>104||Math.hypot(Rt,Et)<28||a.near(Rt,Et).some(be=>Math.hypot(be[0]-Rt,be[1]-Et)<be[2]+.9)));let Dt=O(t.ch.o.includes(dt));Dt.position.set(Rt,Qt(Rt,Et),Et),Dt.rotation.y=ot()*6,lt.push({i:dt,x:Rt,z:Et,g:Dt,op:t.ch.o.includes(dt)})})}function Ot(O){if(O.op)return;O.op=1,t.ch.o.push(O.i),O.g.userData.open(),h(O.x,Qt(O.x,O.z)+.8,O.z,"#ffd166",40,5),l("up"),et(25+t.lv*4+(Math.random()*25|0)),G(["soup","bomb","juice","tea","charm"][Math.random()*(t.ch.o.length>4?5:4)|0],1),t.ch.o.length===6&&(u("เปิดหีบครบทุกใบ","พรุ่งนี้มีหีบใหม่"),et(120)),d()}let Ht=O=>{let ot=t.sq[O]||{s:0,n:0,on:0},j=Rr[O];return j&&ot.s<j.length?{q:ot,d:j[ot.s]}:null};function fe(O,ot){let j=Ht(O.id);if(!j)return null;let{q:pt,d:dt}=j;return t.sq[O.id]=pt,pt.on?pt.n>=dt[2]?[dt[4],["รับรางวัล "+dt[5]+" ลูมิ",()=>{p(),pt.s++,pt.n=0,pt.on=0,et(dt[5]),G(dt[6],dt[7]),y(60),h(r.x,r.y+1.5,r.z,"#ffd166",30,5),i.quests(),d(1)},"p"]]:["ยังเหลืออีก "+(dt[2]-pt.n)+" นะ ค่อยๆ ทำก็ได้ ฉันรออยู่ตรงนี้",["นำทางให้หน่อย",()=>{p(),c("ตามลูกศรไปได้เลย")},"p"]]:[ot+dt[3],["รับภารกิจ",()=>{pt.on=1,pt.n=0,p(),O.id==="fish"&&!g("r1")&&!g("r2")&&!g("r3")?(t.eq.r="r1",c("ได้คันเบ็ดไม้แล้ว ไปยืนที่ท่าน้ำแล้วกดตกปลา")):c("ตามลูกศรไปได้เลย"),i.quests(),d()},"p"]]}function Ct(O,ot){let j=0;for(let pt in Rr){let dt=Ht(pt);!dt||!dt.q.on||dt.q.n>=dt.d[2]||dt.d[0]!==O||dt.d[1]!==ot&&dt.d[1]!=="any"&&!(dt.d[1]==="r2"&&re[ot]&&re[ot].r>=2)||(dt.q.n++,j=1,dt.q.n>=dt.d[2]&&(c("ทำครบแล้ว กลับไปหา"+i.name(pt),3600),l("ok")))}j&&i.quests()}let Yt=()=>Object.keys(Rr).map(O=>({id:O,c:Ht(O)})).filter(O=>O.c&&O.c.q.on),$t=s(".fsh"),ht={st:"",t:0,y:.3,v:0,z:.5,zv:0,pr:.35,hold:0,id:""},Gt=(O,ot)=>{for(let j=0;j<6.3;j+=.785)if(Qt(O+Math.cos(j)*3.4,ot+Math.sin(j)*3.4)<gn-.7)return j;return-1},_e=()=>!r.swim&&!r.air&&!r.ko&&Math.hypot(r.x+66,r.z-14)<42&&Gt(r.x,r.z)>=0;function te(){if(!t.eq.r){c("ต้องมีคันเบ็ดก่อน คุยกับตาไม้ที่ท่าน้ำ");return}let O=Gt(r.x,r.z);r.ry=Math.PI/2-O,ht.bx=r.x+Math.cos(O)*3.6,ht.bz=r.z+Math.sin(O)*3.6,ht.st="wait",ht.t=1.6+Math.random()*3.6,T({id:"fish"}),n.classList.add("tk"),$t.className="fsh on wait",$t.querySelector("p").textContent="รอปลากินเบ็ด…",h(ht.bx,gn+.1,ht.bz,"#d8f4ff",10,2),r.atk=1,l("swing")}function ye(O){ht.st="",ht.hold=0,$t.className="fsh",p(),O&&c(O)}function k(){let O=re[t.eq.r].luck,ot=Object.keys(re).filter(pt=>re[pt].k==="s"&&!(re[pt].night&&!a.night)).map(pt=>[pt,[30,11+O*4,3.2+O*2,.8+O*.8][re[pt].r]]),j=ot.reduce((pt,dt)=>pt+dt[1],0)*Math.random();for(let pt of ot)if((j-=pt[1])<=0)return pt[0];return ot[0][0]}let vt=O=>{if(O&&(O.preventDefault(),O.stopPropagation()),ht.st==="wait")return ye("ดึงเร็วไป ปลาตกใจหนีแล้ว");ht.st==="bite"&&(ht.st="reel",ht.id=k(),ht.y=.35,ht.v=0,ht.pr=.35,ht.z=.5,ht.zt=0,$t.className="fsh on reel",$t.querySelector("p").textContent="กดค้างให้แถบอยู่ตรงปลา"),ht.hold=1},at=()=>{ht.hold=0};$t.addEventListener("pointerdown",O=>{if(O.target.closest("[data-fx]"))return O.stopPropagation(),ye();vt(O);try{$t.setPointerCapture(O.pointerId)}catch{}}),$t.addEventListener("pointerup",at),$t.addEventListener("pointercancel",at);let yt=$t.querySelector(".zn"),zt=$t.querySelector(".mk2"),Bt=$t.querySelector(".pr i");function ce(O,ot){if(!ht.st)return;let j=ht.st==="bite"?-.25:0;if(Math.random()<O*(ht.st==="wait"?1.5:9)&&h(ht.bx,gn+.08+j,ht.bz,"#d8f4ff",1,ht.st==="wait"?.6:1.8),ht.st==="wait"){if((ht.t-=O)<=0){ht.st="bite",ht.t=1.35,$t.className="fsh on bite",$t.querySelector("p").textContent="กินเบ็ดแล้ว แตะเลย!",l("ok");try{navigator.vibrate&&navigator.vibrate([30,40,30])}catch{}}return}if(ht.st==="bite"){(ht.t-=O)<=0&&ye("ช้าไปนิดเดียว ปลาหลุดไปแล้ว");return}let pt=re[ht.id],dt=1+pt.r*.42,Rt=Math.max(.17,.33-pt.r*.035+re[t.eq.r].luck*.035);(ht.zt-=O)<=0&&(ht.zt=.5+Math.random()*1.1/dt,ht.zv=(Math.random()-.5)*.95*dt),ht.z+=ht.zv*O,(ht.z<.06||ht.z>.94)&&(ht.zv*=-1,ht.z=Math.max(.06,Math.min(.94,ht.z))),ht.v+=(ht.hold?2.5:-2.1)*O,ht.v*=1-Math.min(1,O*1.6),ht.y+=ht.v*O,ht.y<Rt/2&&(ht.y=Rt/2,ht.v=Math.max(0,ht.v*-.3)),ht.y>1-Rt/2&&(ht.y=1-Rt/2,ht.v=Math.min(0,ht.v*-.3));let Et=Math.abs(ht.y-ht.z)<Rt/2;if(ht.pr+=(Et?.3:-.2*(1+pt.r*.12))*O,yt.style.cssText="height:"+Rt*100+"%;bottom:"+(ht.y-Rt/2)*100+"%",yt.classList.toggle("ok",Et),zt.style.bottom=ht.z*100+"%",Bt.style.height=Math.max(0,Math.min(1,ht.pr))*100+"%",ht.pr>=1){let Pt=Math.round(pt.cm[0]+Math.random()*(pt.cm[1]-pt.cm[0])),Dt=!t.fs[ht.id],be=Pt>(t.fs[ht.id]||0);be&&(t.fs[ht.id]=Pt);let Ue=ht.id;ye(),G(Ue,1),y(8+pt.r*12),h(r.x,r.y+1.6,r.z,pt.c,34,5),u(pt.n,Pt+" ซม."+(Dt?" • ชนิดใหม่!":be?" • สถิติใหม่!":"")),l("up"),i.ev("fish",Ue),d()}else ht.pr<=0&&ye("ปลาหลุดไปแล้ว ลองใหม่นะ")}return Tt(),{IT:re,cnt:Z,add:G,take:gt,gold:et,atk:Ft,hp:Ut,mul:qt,use:le,slot:U,bar:Tt,bag:K,shop:wt,show:A,shut:Mt,draw:b,isPan:()=>!!st,chests:Kt,CH:lt,openCh:Ot,story:fe,sev:Ct,active:Yt,sNow:Ht,can:_e,cast:te,F:ht,stepF:ce,press:vt,rel:at,stopF:ye,cook:()=>A({t:"cook"}),box:()=>A({t:"box",b:"in",pg:0,s:-1}),trade:()=>A({t:"trade"}),step(O){for(let ot in I)I[ot].t>0&&(I[ot].t-=O)},buf:I,revive(){return Z("charm")?(gt("charm"),!0):!1}}}function Lu(i){let{A:t,S:e,el:n,$:s,p:r,scene:a,label:o,cam:l,max:c,far:u}=i,h=new Map,f=null,d=0,v=0,y=0,m=0,p=!1,T=0,S="",w=0,H=1,L=t.net!==void 0&&t.netOn!==!1,z=s(".jn"),I=s(".ol"),M=Q=>String(Q||"").slice(0,24),_=[],N=0;function Z(Q,it,Tt){t.netTell&&!t.netTell()||(_.push([Q,it,Tt]),J())}function J(){if(N||!_.length||p)return;let Q=_[0][1],it=_.filter(D=>D[1]===Q),Tt=it[0];_=it.length>2?_.filter(D=>D[1]!==Q):(_.shift(),_);let U=document.createElement("div");U.className=Q?"in":"out",U.innerHTML="<i></i><b></b><span></span>",U.children[1].textContent=Tt[2]||M(Tt[0]),U.children[2].textContent=Tt[2]?"":(it.length>2?"กับอีก "+(it.length-1)+" คน ":"")+(Q?"เข้ามาในโลก":"ออกจากโลกแล้ว"),z.appendChild(U),N=1,Q&&t.sfx2&&t.sfx2("join"),setTimeout(()=>U.classList.add("bye"),2900),setTimeout(()=>{U.remove(),N=0,J()},3250)}let g=()=>{let Q=f&&d?h.size+1:0;I.textContent=Q?Q+" คนออนไลน์":"",I.classList.toggle("on",!!Q)};function Y(Q,it,Tt){!Q||Q.i===d||(gt(Q.i,1),h.set(Q.i,{f:Q,x:it[0]/10,z:it[1]/10,y:it[2]/10,r:it[3]/100,s:it[4]|0,sp:0,g:null,t:Math.random()*9,at:0}),Tt||Z(Q.n,1),g())}let G=Q=>{Q&&(a.remove(Q),Q.traverse(it=>{it.geometry&&it.geometry.dispose(),it.isSprite&&(it.material.map&&it.material.map.dispose(),it.material.dispose())}))};function gt(Q,it){let Tt=h.get(Q);Tt&&(G(Tt.g),G(Tt.q),h.delete(Q),it||Z(Tt.f.n,0),g())}function et(Q){Q.g=Zs({hair:Q.f.h,cloth:Q.f.c,cloth2:"#fff",wand:1});let it=o(Q.f.n+"  "+Q.f.l,{s:.0052,c:"#bfe6ff"});it.position.y=1.82,Q.g.add(it);try{Q.q=Ar(Q.f.p,Q.f.pc)}catch{Q.q=Ar("k_ghost",Q.f.pc)}for(let Tt of[Q.g,Q.q])Tt.traverse(U=>{U.isMesh&&(U.castShadow=!1)});a.add(Q.g,Q.q),Q.gx=Q.x,Q.gy=Q.y,Q.gz=Q.z,Q.gr=Q.r,Q.qx=Q.x+1,Q.qz=Q.z+1}function Ft(Q){let it;try{it=JSON.parse(Q.data)}catch{return}if(!Array.isArray(it))return;let Tt=it[0];if(Tt===1){let U=h.get(it[1]);U&&(U.x=it[2]/10,U.z=it[3]/10,U.y=it[4]/10,U.r=it[5]/100,U.s=it[6]|0)}else Tt===2?(d=it[1],[...h.keys()].forEach(U=>gt(U,1)),(it[2]||[]).forEach(U=>Y(U[0],U[1],1)),g(),H&&(H=0,h.size&&Z("",1,"มีผู้เล่นอื่นอยู่ในโลก "+h.size+" คน"))):Tt===3?Y(it[1],it[2]):Tt===4&&gt(it[1])}async function Ut(){if(clearTimeout(y),p||f||!L||document.hidden)return;f=0;let Q=null;try{Q=await t.net()}catch{}if(!Q||p)return f=null,Q===!1?0:qt();let it;try{it=new WebSocket(Q[0],Q[1])}catch{return f=null,qt()}f=it,it.onopen=()=>{v=0,S="",it.send(JSON.stringify([0,{n:t.me.name,l:e.lv,h:t.me.hair,c:t.me.cloth,p:t.pet.id,pc:t.pet.col,pn:t.pet.name,x:Math.round(r.x*10),z:Math.round(r.z*10)}])),clearInterval(m),m=setInterval(()=>{it.readyState===1&&it.send("p")},4e4)},it.onmessage=Ft,it.onclose=Tt=>{if(f===it){if(f=null,d=0,clearInterval(m),[...h.keys()].forEach(U=>gt(U,1)),g(),Tt.code===4001){L=!1,i.tip("เปิดโลกนี้จากอีกเครื่องแล้ว เครื่องนี้เล่นคนเดียวต่อ");return}qt()}}}function qt(){p||!L||(y=setTimeout(Ut,[3e3,7e3,15e3,4e4,9e4][Math.min(4,v++)]))}let jt=()=>{clearInterval(m),clearTimeout(y);let Q=f;if(f=null,d=0,Q)try{Q.close()}catch{}[...h.keys()].forEach(it=>gt(it,1)),g()},le=0,ct=()=>{clearTimeout(le),document.hidden?le=setTimeout(jt,25e3):f||(v=0,Ut())};document.addEventListener("visibilitychange",ct);function St(Q,it){if(f&&f.readyState===1&&d&&(T-=Q)<=0){let D=JSON.stringify([1,Math.round(r.x*10),Math.round(r.z*10),Math.round(r.y*10),Math.round(Math.atan2(Math.sin(r.ry),Math.cos(r.ry))*100),(r.swim?1:0)|(r.air?2:0)|(r.atk>0?8:0)]);(D!==S||(w+=.125)>6)&&(f.send(D),S=D,w=0),T=.125}if(!h.size)return;let Tt=[...h.values()];for(let D of Tt)D.d=Math.hypot(D.x-r.x,D.z-r.z);Tt.length>c()&&Tt.sort((D,st)=>D.d-st.d);let U=1;Tt.forEach((D,st)=>{if(!(st<c()&&D.d<u())){D.g&&(D.g.visible=D.q.visible=!1);return}if(!D.g){if(!U)return;U=0,et(D)}D.g.visible=!0,D.q.visible=st<c()/2;let ut=Math.min(1,Q*9),A=Math.hypot(D.x-D.gx,D.z-D.gz)>14,Mt=D.gx,bt=D.gz;A?(D.gx=D.x,D.gz=D.z,D.gy=D.y,D.qx=D.x+1,D.qz=D.z+1):(D.gx+=(D.x-D.gx)*ut,D.gz+=(D.z-D.gz)*ut,D.gy+=(D.y-D.gy)*ut);let mt=A?0:Math.hypot(D.gx-Mt,D.gz-bt)/Math.max(.001,Q);if(D.sp+=(mt-D.sp)*Math.min(1,Q*8),D.gr+=Math.atan2(Math.sin(D.r-D.gr),Math.cos(D.r-D.gr))*ut,D.at=D.s&8?Math.max(.05,D.at>0?D.at-Q*3:1):0,D.g.position.set(D.gx,D.gy,D.gz),D.g.rotation.y=D.gr,D.g.userData.pose(it+D.t,D.sp,D.s&2,D.at,D.s&1),D.q.visible){let ft=Math.atan2(D.gx-D.qx,D.gz-D.qz),Jt=Math.hypot(D.gx-D.qx,D.gz-D.qz),Nt=Jt>1.7?Math.min(1,Q*3.2)*(Jt-1.5):0;D.qx+=Math.sin(ft)*Nt,D.qz+=Math.cos(ft)*Nt,D.q.position.set(D.qx,Math.max(i.H(D.qx,D.qz),-1.9),D.qz),D.q.rotation.y=ft,D.q.userData.pose(it+D.t,Nt/Math.max(.001,Q),0,0)}})}return setTimeout(Ut,900),{step:St,P:h,set(Q){L=Q&&!!t.net,v=0,L?Ut():jt()},on:()=>L,live:()=>!!d,stop(){p=!0,document.removeEventListener("visibilitychange",ct),clearTimeout(le),jt()}}}function Du(i,t,e){let n=String(i||""),s=a=>{let o=a.exec(n);return o?+o[1]:0},r=s(/Adreno[^0-9]{0,8}(\d{3})/i);if(r)return r>=800||r>=740&&r<800||r===730||r===660||r===690?[2,0]:r>=640&&r<700||r>=720?[1,0]:r>=616?[1,1]:[0,r<512?3:1];if(/Immortalis|Xclipse/i.test(n))return[2,0];if(r=s(/Mali-G(\d{2,3})/i),r)return r>=710&&r!==715&&r<1e3||r===715?[2,0]:r>=610||r===78||r===77?[1,0]:r===76||r===68||r===72?[1,1]:r===57||r===71?[0,0]:[0,2];if(/Mali-[T4]/i.test(n))return[0,3];if(/PowerVR|IMG/i.test(n))return/(BXM|BXT|CXT|DXT)/i.test(n)?[1,1]:[0,2];if(/Apple/i.test(n)&&e){let a=Math.max(...t);return Math.min(...t)>=744?[a>=1180?2:1,0]:a<=736?[0,0]:[852,932,874,956,912].includes(a)?[2,0]:[1,0]}return/SwiftShader|llvmpipe|Software/i.test(n)?[0,0]:e?[1,0]:/Intel|HD Graphics|UHD/i.test(n)?[1,0]:[2,0]}var Bn={fluff:["ปุยนุ่ม",2,"#ffc2dc"],spore:["สปอร์เรืองแสง",3,"#a99bff"],glass:["หนามแก้ว",5,"#8ff0d8"],light:["แสงโคม",4,"#ffe08a"],crown:["มงกุฎราชา",25,"#ffd166"],flower:["ดอกลมพลิ้ว",1,"#ff8fbf"],mush:["เห็ดแดงหวาน",2,"#ff7b7b"],berry:["เบอร์รี่ทะเลสาบ",1,"#8d9bff"],ore:["แร่คริสตัล",3,"#86dcff"],honey:["น้ำผึ้งลมพลิ้ว",3,"#ffcf5e"],shell:["เปลือกปูเงา",3,"#ff9a80"],dust:["ผงเงา",4,"#8a7be0"],core:["แก่นหินโบราณ",6,"#a8f0a0"],relic:["เศษดวงดาว",30,"#ffe08a"]},An=[["kill","puff",5,"ชวนปุกปุยกลับบ้าน"],["kill","sprite",4,"ปลอบเห็ดงอนให้หายงอน"],["kill","thorn",3,"ปราบหนามจ๋าบนเขา"],["get","flower",5,"เก็บดอกลมพลิ้วให้เมือง"],["get","mush",4,"หาเห็ดแดงหวานในป่า"],["get","berry",4,"เก็บเบอร์รี่ริมทะเลสาบ"],["get","ore",3,"ขุดแร่คริสตัลบนเขา"],["go","peak",1,"ปีนขึ้นยอดเขาเมฆ"],["go","lake",1,"ไปสูดอากาศที่ทะเลสาบคราม"],["go","forest",1,"สำรวจป่าเรืองแสง"],["kill","bee",4,"ปลอบผึ้งขนปุยให้ใจเย็น"],["kill","crab",4,"ไล่ปูก้ามโตริมทะเลสาบ"],["kill","golem",3,"ปลุกโกเลมหินที่วิหารเก่า"],["fish","any",2,"ตกปลาที่ทะเลสาบคราม"],["cook","any",1,"ทำอาหารที่กองไฟค่าย"],["go","ruin",1,"สำรวจวิหารดาวเก่า"],["go","camp",1,"แวะค่ายนักผจญภัย"]],Uu={puff:"meadow",sprite:"forest",thorn:"peak",king:"king",flower:"meadow",mush:"forest",berry:"lake",ore:"peak",bee:"meadow",crab:"lake",golem:"ruin",warden:"ruin",shade:"forest"},Nc=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),Nu=i=>40+i*i*14,ei=(i,t,e)=>Math.max(t,Math.min(e,i)),Cn=null;function gx(i){if(Cn)return Cn;let e=Object.assign({lv:1,xp:0,m:{},wp:0,q:[],qd:"",seen:{},tut:0,k:0},i.load()||{});if(e.m=Object.assign({},e.m),e.seen=Object.assign({},e.seen),e.qd!==Nc()){e.qd=Nc();let x=as([...e.qd].reduce((V,$)=>V*31+$.charCodeAt(0)|0,7)),P=An.map((V,$)=>$).filter(V=>!(An[V][1]==="thorn"&&e.lv<4)&&!(An[V][1]==="golem"&&e.lv<7));for(e.q=[];e.q.length<3;){let V=P.splice(x()*P.length|0,1)[0];e.q.some($=>An[$.i][1]===An[V][1]&&An[V][1]!=="any")||e.q.push({i:V,n:0,d:0})}}let n=matchMedia("(pointer:coarse)").matches,s=i.tier==="low",r=i.gfx||{},a=Du(i.gpu,[screen.width,screen.height],n),o={lv:r.safe?0:r.lv!=null?r.lv:s?0:Math.min(a[0],n?2:3)},l=r.shadow!=null?r.shadow:o.lv>0,c=document.createElement("div");c.id="rwWld",c.dataset.rwBusy="กำลังเล่นแดนพเนจร",c.innerHTML='<canvas></canvas><div class="fx"></div><div class="top"><button class="ib" data-a="exit" aria-label="ออก">'+hn("x")+'</button><div class="me"><i class="lv"></i><div><b class="nm"></b><u class="ol"></u><div class="br hp"><i></i><em></em></div><div class="br st"><i></i></div></div></div><div class="rt"><canvas class="map" width="200" height="200"></canvas></div></div><div class="qs"></div><div class="arw">'+hn("navigation")+'<span></span></div><div class="boss"><b></b><div class="br"><i></i></div></div><div class="zone"></div><div class="cmb"></div><div class="joy"><i></i></div><div class="btns"><button class="ab sk" data-a="skill" aria-label="ท่าไม้ตายน้อง">'+hn("paw-print")+'<s></s></button><button class="ab dg" data-a="dash" aria-label="หลบ">'+hn("wind")+'<s></s></button><button class="ab jp" data-a="jump" aria-label="กระโดด">'+hn("chevrons-up")+'</button><button class="ab at" data-a="act" aria-label="โจมตี">'+hn("wand-sparkles")+'<span></span></button></div><div class="side"><button class="ib" data-a="bag" aria-label="กระเป๋า">'+hn("backpack")+'</button><button class="ib" data-a="quest" aria-label="ภารกิจ">'+hn("scroll-text")+'</button><button class="ib" data-a="photo" aria-label="ถ่ายรูป">'+hn("camera")+'</button><button class="ib" data-a="gfx" aria-label="ตั้งค่า">'+hn("settings")+'</button></div><div class="hb"></div><div class="jn" role="status"></div><div class="dlg"></div><div class="pan"></div><div class="fsh"><button type="button" data-fx aria-label="เลิกตก">'+hn("x")+'</button><p></p><div class="gg"><div class="zn"></div><div class="mk2">'+hn("fish")+'</div><div class="pr"><i></i></div></div></div><div class="tips"></div><div class="fade on"><div class="ld"><u></u><b>แดนพเนจร</b><span>กำลังปลุกเมืองลูมินาร์…</span></div></div>';let u=document.createElement("style");u.textContent=qg,c.prepend(u),document.body.appendChild(c);let h=x=>c.querySelector(x),f=h("canvas");c.classList.toggle("pc",!n);let d;try{d=new Ea({canvas:f,antialias:o.lv>0&&devicePixelRatio<3,powerPreference:"high-performance"})}catch(x){throw c.remove(),x}let v=0;d.shadowMap.enabled=l,d.shadowMap.autoUpdate=!1,d.shadowMap.needsUpdate=!0,d.shadowMap.type=n?Xa:gc;let y=Math.min(devicePixelRatio||1,[.8,1.5,1.75,2][o.lv]),m=y,p=new Ca,T=new _n(58,1,.1,420);Tu(),o.sh=l;let S=Eu(p,o),w=0,H=0,L=()=>{let x=c.clientWidth||innerWidth,P=c.clientHeight||innerHeight;w=x,H=P,c.classList.toggle("ls",x>P),d.setPixelRatio(y),d.setSize(x,P,!1),T.aspect=x/P,T.fov=x<P?66:55,T.updateProjectionMatrix()};L(),addEventListener("resize",L);let z=()=>{c.clientWidth&&(Math.abs(c.clientWidth-w)>1||Math.abs(c.clientHeight-H)>1)&&L()},I=window.ResizeObserver?new ResizeObserver(z):null;I&&I.observe(c);let M=Zs({hair:i.me.hair||"#5b4a8a",cloth:i.me.cloth||"#5f8bff",cloth2:"#fff",wand:1,wc:(re[(e.eq||{}).w]||re.w0).c}),_=Ar(i.pet.id,i.pet.col);p.add(M,_);let N=(x,P)=>(x.userData.b=[x.scale.x,x.scale.y],x),Z=N(Tn(i.me.name,{s:.0048}));Z.position.y=1.82,M.add(Z);let J=N(Tn(i.pet.name,{s:.0044,c:"#ffe9a8"}));if(J.position.y=_.userData.h,_.add(J),i.me.avatar){let x=new Image;x.crossOrigin="anonymous",x.onload=()=>{if(Cn)try{let P=N(Tn(i.me.name,{s:.0048,img:x})),V=Z.parent||M;P.position.y=1.82,V.remove(Z),V.add(P),Z.material.map.dispose(),Z.material.dispose(),Z=P}catch{}},x.src=i.me.avatar}let g={x:0,z:7,y:0,vy:0,ry:Math.PI,sp:0,hp:1,st:100,atk:0,inv:0,dash:0,dx:0,dz:0,cdS:0,cdD:0,tr:0,air:0,swim:0},Y={x:1.4,z:8,y:0,ry:0,sp:0,atk:0,cd:0},G=null,gt=()=>80+e.lv*20+(G?G.hp():0),et=()=>(9+e.lv*2+e.wp*3+(G?G.atk():0))*(G?G.mul("atk"):1);g.hp=gt();let Ft=i.cast||{},Ut={guild:["เอลิน","หัวหน้าศูนย์บัญชาการกิลด์",{hair:"#f2c879",cloth:"#4f6bd8",long:1}],smith:["ลุงค้อน","ช่างตีเหล็ก",{hair:"#d9d4d0",cloth:"#a1523f",skin:"#f0bd97",beard:1}],witch:["มินต์","แม่มดน้อยปรุงยา",{hair:"#6fd6bd",cloth:"#6b3fa8",hat:"witch",tie:1}],wear:["ดาว","ช่างเสื้อ",{hair:"#ff9ac8",cloth:"#ffd166",long:1}],pet:["โมโม","พี่เลี้ยงสัตว์",{hair:"#8a5a3c",cloth:"#57b98a",ears:1}],cook:["ป้าแป้ง","ครัวอุ่นใจ",{hair:"#c98b5a",cloth:"#ff9d6b",tie:1}],box:["ลูน่า","ผู้ดูแลคลังเมจิก",{hair:"#b9a6ff",cloth:"#5b4a9e",hat:"witch",long:1}],trade:["รันรัน","พ่อค้าเร่",{hair:"#3d3348",cloth:"#4fc8a4",skin:"#eab58c"}],mart:["โอโซน","ผู้ดูแลตลาดผู้เล่น",{hair:"#4b6fb0",cloth:"#f4bb4e"}],fish:["ตาไม้","นักตกปลาแห่งทะเลสาบ",{hair:"#e9e6e0",cloth:"#4b7fa8",skin:"#e8b48f",beard:1}],camp:["พลอย","หัวหน้าค่ายนักผจญภัย",{hair:"#7a3f2e",cloth:"#57985a",long:1}],sage:["โอ๊ค","นักบันทึกแห่งป่า",{hair:"#5d7a4a",cloth:"#7a5a43",beard:1}],bee:["เมย","คนเลี้ยงผึ้ง",{hair:"#ffd98a",cloth:"#ffcf5e",tie:1}],lost:["ไลลา","นักสำรวจวิหารเก่า",{hair:"#ff8f6b",cloth:"#8a7be0",long:1}]},qt=S.npc.map(x=>{let P=Ut[x.id],V=Zs(P[2]);V.position.set(x.x,S.gy(x.x,x.z),x.z),V.rotation.y=x.ry,V.traverse(xt=>{xt.isMesh&&(xt.castShadow=o.lv>1)}),p.add(V);let $=Tn(P[0],{s:.0066,c:"#bff5dd"});return $.position.y=P[2].hat==="witch"?2.2:1.75,V.add($),S.add(x.x,x.z,.4,1.6),{id:x.id,g:V,x:x.x,z:x.z,ry:x.ry,n:P[0],r:P[1],t:Math.random()*9}}),jt=(()=>{let x=Tn("!",{s:.013,c:"#1c1303",bg:"#ffd166",w:900});return p.add(x),x})(),le=[];{let x=as(Nc().length+Date.now()/6e4|0);for(let P in Cr)for(let V=0;V<Cr[P].c;V++){let $=Cr[P],xt=Ru(P),_t={k:P,d:$,g:xt,x:0,z:0,hx:0,hz:0,hp:$.hp,t:x()*5,st:"idle",ry:x()*6,w:0,hit:0,dead:0,sc:$.big||.85+x()*.3,vx:0,vz:0,r:x};for(let At=0;At<40;At++){let pe=x()*6.283,We=Math.sqrt(x())*$.r;if(_t.hx=He[$.pl][0]+Math.cos(pe)*We,_t.hz=He[$.pl][1]+Math.sin(pe)*We,Math.hypot(_t.hx,_t.hz)>34&&Math.hypot(_t.hx,_t.hz)<$n-14&&Qt(_t.hx,_t.hz)>-.9)break}_t.x=_t.hx,_t.z=_t.hz,xt.position.set(_t.x,Qt(_t.x,_t.z),_t.z),xt.scale.setScalar(_t.sc),xt.castShadow=!0,p.add(xt),le.push(_t)}}let ct=Lc();p.add(ct),ct.visible=!1;let St=[0,1,2].map(()=>{let x=Lc("#ff5f7f");return x.visible=!1,p.add(x),x}),Q=220,it=new Xe,Tt=new Float32Array(Q*3).fill(-99),U=new Float32Array(Q*3),D=Array.from({length:Q},()=>({l:0,x:0,y:0,z:0}));it.setAttribute("position",new Ge(Tt,3)),it.setAttribute("color",new Ge(U,3));let st=(()=>{let x=document.createElement("canvas");x.width=x.height=32;let P=x.getContext("2d"),V=P.createRadialGradient(16,16,0,16,16,16);return V.addColorStop(0,"#fff"),V.addColorStop(.4,"rgba(255,255,255,.8)"),V.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=V,P.fillRect(0,0,32,32),new Ws(x)})(),rt=new Hs(it,new ns({size:.22,map:st,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ua}));rt.frustumCulled=!1,p.add(rt);let ut=0,A=new ae,Mt=(x,P,V,$,xt=12,_t=3)=>{A.set($);for(let At=0;At<xt;At++){let pe=ut++%Q,We=Math.random()*6.283,rn=Math.random();Tt[pe*3]=x,Tt[pe*3+1]=P,Tt[pe*3+2]=V,U[pe*3]=A.r,U[pe*3+1]=A.g,U[pe*3+2]=A.b,D[pe]={l:.5+Math.random()*.5,x:Math.cos(We)*_t*rn,y:_t*(.4+Math.random()),z:Math.sin(We)*_t*rn}}},bt=h(".fx"),mt=new B,ft=[],Jt=(x,P,V,$,xt="")=>{let _t=document.createElement("span");_t.textContent=x,_t.className=xt,bt.appendChild(_t),ft.push({s:_t,x:P,y:V,z:$,t:0}),ft.length>14&&ft.shift().s.remove()},Nt=0,C=(x,P=2600)=>{let V=h(".tips");V.textContent=x,V.classList.add("on"),clearTimeout(Nt),Nt=setTimeout(()=>V.classList.remove("on"),P)},b=Xg(),W=e.mus!==!1&&i.music!==!1,K=x=>{try{i.sfx(x)}catch{}b.fx(x)},wt=0,lt=x=>{clearTimeout(wt),x?i.save(JSON.parse(JSON.stringify(e))):wt=setTimeout(()=>lt(1),1500)},Kt=x=>{e.xp+=x,Jt("+"+x+" EXP",g.x,g.y+2,g.z,"xp");let P=0;for(;e.xp>=Nu(e.lv)&&e.lv<60;)e.xp-=Nu(e.lv),e.lv++,P=1;P&&(g.hp=gt(),Mt(g.x,g.y+1,g.z,"#ffd166",40,6),fe("เลเวล "+e.lv,"พลังชีวิตและพลังโจมตีเพิ่มขึ้น"),K("up")),ht(),lt()},Ot=(x,P,V,$,xt)=>{e.m[x]=Math.min(999,(e.m[x]||0)+P),Jt("+"+P+" "+Bn[x][0],V,$,xt,"it"),K("pick"),Ht("get",x);try{i.quest("wd")}catch{}lt()},Ht=(x,P)=>{G&&G.sev(x,P);let V=0;e.q.forEach($=>{let xt=An[$.i];$.d||xt[0]!==x||xt[1]!==P&&xt[1]!=="any"||$.n>=xt[2]||($.n++,V=1,$.n>=xt[2]&&(C("ทำครบแล้ว กลับไปหาเอลินที่ศูนย์บัญชาการกิลด์",3600),K("ok")))}),V&&(Yt(),lt())},fe=(x,P)=>{let V=h(".zone");V.innerHTML="";let $=document.createElement("b"),xt=document.createElement("span");$.textContent=x,xt.textContent=P||"",V.append($,xt),V.classList.remove("on"),V.offsetWidth,V.classList.add("on")},Ct=x=>{let P=i.rw(x)||0;return Jt(P?"+"+P+" RW":"วันนี้รับ RW ครบแล้ว",g.x,g.y+2.3,g.z,"rw"),K("coin"),P};function Yt(){let x=h(".qs");x.innerHTML="",G&&G.active().slice(0,2).forEach(({id:P,c:V})=>{let $=document.createElement("div"),xt=V.q.n>=V.d[2];$.className=xt?"ok":"st2",$.innerHTML=hn(xt?"circle-check":"star");let _t=document.createElement("span");_t.textContent=Ut[P][0]+(xt?": กลับไปรับรางวัล":": "+$t(V.d)+"  "+V.q.n+"/"+V.d[2]),$.appendChild(_t),x.appendChild($)}),e.q.forEach(P=>{if(P.d)return;let V=An[P.i],$=document.createElement("div");$.className=P.n>=V[2]?"ok":"",$.innerHTML=hn(P.n>=V[2]?"circle-check":V[0]==="kill"?"swords":V[0]==="go"?"map-pin":V[0]==="fish"?"fish":V[0]==="cook"?"cooking-pot":"flower-2");let xt=document.createElement("span");xt.textContent=V[3]+(V[2]>1?"  "+P.n+"/"+V[2]:""),$.appendChild(xt),x.appendChild($)})}let $t=x=>x[0]==="kill"?"ปราบ"+Cr[x[1]].n:x[0]==="get"?"เก็บ"+Bn[x[1]][0]:x[0]==="fish"?x[1]==="r2"?"ตกปลาหายาก":"ตกปลา":"ทำอาหาร";function ht(){h(".lv").textContent=e.lv,h(".nm").textContent=i.me.name,h(".hp i").style.width=ei(g.hp/gt()*100,0,100)+"%",h(".hp em").textContent=Math.max(0,Math.ceil(g.hp))+"/"+gt()}let Gt={fish:()=>[S.deck.x0+3,14,"ท่าตกปลา"],cook:()=>[S.fire.x,S.fire.z,"ค่ายนักผจญภัย"]},_e=()=>{if(G)for(let{id:x,c:P}of G.active()){if(P.q.n>=P.d[2]){let At=qt.find(pe=>pe.id===x);return[At.x,At.z,At.n]}if(Gt[P.d[0]])return Gt[P.d[0]]();let V=P.d[0]==="kill"?le.filter(At=>At.k===P.d[1]&&!At.dead&&(!At.d.night||S.night)):S.nodes.filter(At=>At.k===P.d[1]&&!At.at),$=null,xt=1e9;V.forEach(At=>{let pe=Math.hypot(At.x-g.x,At.z-g.z);pe<xt&&(xt=pe,$=At)});let _t=Uu[P.d[1]];return $?[$.x,$.z,He[_t][2]]:[He[_t][0],He[_t][1],He[_t][2]]}for(let x of e.q){if(x.d)continue;let P=An[x.i];if(x.n>=P[2]){let V=qt[0];return[V.x,V.z,"เอลิน"]}}for(let x of e.q){if(x.d)continue;let P=An[x.i];if(Gt[P[0]])return Gt[P[0]]();let V=P[0]==="go"?P[1]:Uu[P[1]],$=null,xt=1e9;return P[0]==="kill"&&le.forEach(_t=>{if(_t.k===P[1]&&!_t.dead){let At=Math.hypot(_t.x-g.x,_t.z-g.z);At<xt&&(xt=At,$=_t)}}),P[0]==="get"&&S.nodes.forEach(_t=>{if(_t.k===P[1]&&!_t.at){let At=Math.hypot(_t.x-g.x,_t.z-g.z);At<xt&&(xt=At,$=_t)}}),$?[$.x,$.z,He[V][2]]:[He[V][0],He[V][1],He[V][2]]}return null},te=null,ye=h(".dlg");function k(x,P,V){te=x,x.hi&&(P=x.hi+`
`+P,x.hi=""),x.g&&i.actor&&i.actor()&&(V=V.filter(Boolean),V.splice(Math.max(0,V.length-1),0,["พากย์เสียงตัวนี้",()=>{vt(),yi(bi=>i.studio("npc_"+x.id,bi))}])),ye.innerHTML="";let $=document.createElement("div");$.className="bx";let xt=document.createElement("div");xt.className="wh";let _t=document.createElement("b"),At=document.createElement("small"),pe=document.createElement("p"),We=document.createElement("div");We.className="op",_t.textContent=x.n,At.textContent=x.r,xt.append(_t,At),$.append(xt,pe,We),ye.appendChild($),ye.classList.add("on"),c.classList.add("tk");let rn=0,qe=()=>{pe.isConnected&&(rn+=2,pe.textContent=P.slice(0,rn),rn<P.length&&setTimeout(qe,18))};qe(),$.addEventListener("click",bi=>{bi.target.closest("button")||(rn=P.length,pe.textContent=P)}),V.forEach(([bi,Qs,tr])=>{let Vi=document.createElement("button");Vi.type="button",Vi.textContent=bi,tr&&(Vi.className=tr),Vi.addEventListener("click",()=>{K("tap"),Qs()}),We.appendChild(Vi)}),K("talk")}let vt=()=>{if(te=null,G&&G.isPan()){G.shut();return}ye.classList.remove("on"),c.classList.remove("tk")},at=x=>x[Math.random()*x.length|0],yt={guild(x){let P=e.q.filter($=>!$.d&&$.n>=An[$.i][2]),V=e.q.filter($=>!$.d&&$.n<An[$.i][2]);if(P.length)return k(x,"เก่งมากเลย! นี่ค่าตอบแทนของคุณ พักดื่มน้ำก่อนไหม",[["รับรางวัล "+P.length+" ภารกิจ",()=>{P.forEach($=>{$.d=1}),Yt(),vt(),Ct(P.length*6),G.gold(P.length*40),Kt(P.length*30),Mt(g.x,g.y+1.5,g.z,"#ffd166",30,5),lt(1)},"p"],["เดี๋ยวมา",vt]]);if(V.length)return k(x,at(["วันนี้มีงานให้ช่วย ","เมืองกำลังต้องการคุณ "])+V.length+" อย่าง: "+V.map($=>An[$.i][3]).join(" • "),[["นำทางให้หน่อย",()=>{vt(),C("ตามลูกศรไปได้เลย")},"p"],["รวมปาร์ตี้",Bt],["ไปละ",vt]]);k(x,"วันนี้ครบทุกงานแล้ว พรุ่งนี้มีงานใหม่นะ ถ้ายังมีแรง ลองไปทักราชาปุกปุย หรือผู้พิทักษ์วิหารดูสิ",[["รวมปาร์ตี้",Bt,"p"],["รับทราบ",vt]])},witch(x){let P=Object.keys(e.m).filter($=>e.m[$]>0&&Bn[$]),V=P.reduce(($,xt)=>$+e.m[xt]*Bn[xt][1],0);k(x,V?"โอ้ วัตถุดิบดีๆ ทั้งนั้น ฉันรับซื้อหมดเลย รวม "+V+" RW (รับได้วันละจำกัดนะ ที่เหลือเก็บไว้ก่อนได้)":"ยังไม่มีของมาขายเหรอ ลองเก็บดอกไม้ในทุ่งหรือเห็ดในป่ามาสิ",[V?["ขายเท่าที่รับได้",()=>{vt();let $=0,xt=i.room(),_t=P.sort((At,pe)=>Bn[At][1]-Bn[pe][1]);for(let At of _t)for(;e.m[At]>0&&$+Bn[At][1]<=xt;)e.m[At]--,$+=Bn[At][1];$?Ct($):C("วันนี้รับซื้อครบแล้ว พรุ่งนี้มาใหม่นะ"),lt(1)},"p"]:0,g.hp<gt()?["ขอยาฟื้นพลัง (ฟรี)",()=>{vt(),g.hp=gt(),ht(),Mt(g.x,g.y+1,g.z,"#8bffb0",26,4),K("ok")}]:0,["ไว้คราวหน้า",vt]].filter(Boolean))},smith(x){let P=e.wp+1,V={ore:2+e.wp*2,fluff:e.wp>1?e.wp*2:0,glass:e.wp>3?e.wp-2:0},$=Object.keys(V).filter(At=>V[At]),xt=$.every(At=>(e.m[At]||0)>=V[At]),_t=["ร้านอาวุธและเกราะ",()=>{vt(),G.shop("smith","ร้านลุงค้อน")},"p"];if(e.wp>=10)return k(x,"คทาเล่มนี้ตีบวกสุดฝีมือลุงแล้ว ภูมิใจกับมันเถอะ",[_t,["ขอบคุณครับลุง",vt]]);k(x,"ตีบวกคทาเป็น +"+P+" ไหม สำเร็จแน่นอน ไม่มีของแตก ใช้ "+$.map(At=>Bn[At][0]+" "+(e.m[At]||0)+"/"+V[At]).join(" • "),[xt?["ตีบวก +"+P,()=>{vt(),$.forEach(At=>{e.m[At]-=V[At]}),e.wp=P,Mt(g.x,g.y+1.2,g.z,"#8be9ff",36,5),fe("คทา +"+P,"พลังโจมตี +"+e.wp*3),K("up"),lt(1)},"p"]:0,_t,["ไว้ก่อน",vt]].filter(Boolean))},wear(x){k(x,"อยากแต่งตัวน้องใหม่ไหม ชุดในกระเป๋าหยิบมาใส่ได้เลยนะ",[["เปิดกระเป๋าน้อง",()=>{vt(),yi(i.bag)},"p"],["เปลี่ยนสีชุดของฉัน",()=>{vt(),e.cl=((e.cl||0)+1)%ce.length,ot(),lt()}],["แค่แวะมาดู",vt]])},pet(x){k(x,"น้อง"+i.pet.name+"น่ารักจัง! มีของกินของเล่นเพียบเลย ไปดูไหม",[["ไปตลาดสัตว์เลี้ยง",()=>{vt(),yi(i.market)},"p"],["ลูบหัวน้อง",()=>{vt(),Y.love=2,Mt(Y.x,Y.y+1,Y.z,"#ff8fb8",18,2.5),K("ok");try{i.pat()}catch{}}],["ไว้คราวหน้า",vt]])},cook(x){k(x,"ของกินพกไปเยอะๆ นะลูก กดที่แถบด้านล่างก็กินได้เลย",[["ดูเมนู",()=>{vt(),G.shop("cook","ครัวอุ่นใจ")},"p"],["ไว้คราวหน้า",vt]])},box(x){k(x,"ฝากของกับกล่องเมจิก หรือเพิ่มช่องเก็บของได้ถึง 5 หน้าเลยนะ",[["เปิดคลังเมจิก",()=>{vt(),G.box()},"p"],["ไว้คราวหน้า",vt]])},trade(x){k(x,"วันนี้มีของแลกสี่อย่าง พรุ่งนี้เปลี่ยนใหม่หมดนะ",[["แลกของ",()=>{vt(),G.trade()},"p"],["ซื้อขาย",()=>{vt(),G.shop("trade","ร้านรันรัน")}],["ไว้คราวหน้า",vt]])},mart(x){k(x,"ตั้งแผงขายของหรือการ์ดน้องของคุณเองได้ ขายเป็นเหรียญ RW ให้ผู้เล่นคนอื่นซื้อได้จริง",[["ตั้งแผงขาย",()=>{vt(),yi(P=>i.mart("sell",P))},"p"],["เดินดูแผง",()=>{vt(),yi(P=>i.mart("buy",P))}],["ไว้คราวหน้า",vt]])},fish(x){zt(x,"อากาศดีแบบนี้ต้องตกปลา คันเบ็ดดีขึ้น ปลาหายากก็มาบ่อยขึ้น",[["ร้านคันเบ็ด",()=>{vt(),G.shop("fish","ร้านตาไม้")}],["สมุดปลา",()=>{vt(),G.bag("log")}]])},camp(x){zt(x,"กองไฟว่างอยู่ เอาวัตถุดิบมาทำอาหารได้เลย",[["ทำอาหาร",()=>{vt(),G.cook()}]])},sage(x){zt(x,"ทุกอย่างในป่ามีเรื่องเล่า ค่อยๆ เดิน ค่อยๆ ฟังนะ",[])},bee(x){zt(x,"แวะมาดมดอกไม้ได้ทุกวันเลยนะ",[])},lost(x){zt(x,"วิหารนี้ยังมีอะไรให้ค้นหาอีกเยอะ ระวังผู้พิทักษ์ตัวใหญ่ด้วย",[])}};function zt(x,P,V){let $=G.story(x,"");k(x,$?$[0]:P,[].concat($?[$[1]]:[],V,[["ไว้คราวหน้า",vt,$||V.length?"":"p"]]))}function Bt(){vt(),i.party&&yi(i.party)}let ce=["#5f8bff","#ff7fae","#4fc79a","#f2a94a","#9b7bff","#3a3f55","#f4f1ea"],O=M;function ot(){let x=Zs({hair:i.me.hair||"#5b4a8a",cloth:e.cl?ce[e.cl]:i.me.cloth||ce[0],cloth2:"#fff",wand:1,wc:re[e.eq.w].c,wg:.1+re[e.eq.w].r*.02});x.position.copy(O.position),x.rotation.copy(O.rotation),O.children.filter(P=>P.isSprite).forEach(P=>x.add(P)),p.remove(O),O.traverse(P=>P.geometry&&!P.isSprite&&P.geometry.dispose()),p.add(x),O=x,Mt(g.x,g.y+1,g.z,ce[e.cl||0],20,3)}function j(){let x=(V,$,xt,_t)=>"<h4>"+$+'</h4><div class="tb sg" role="radiogroup" aria-label="'+$+'">'+_t.map(At=>'<button type="button" data-g="'+V+'" data-v="'+At[0]+'" role="radio" aria-checked="'+(String(xt)===String(At[0]))+'" aria-selected="'+(String(xt)===String(At[0]))+'">'+At[1]+"</button>").join("")+"</div>",P=["ต่ำ","กลาง","สูง","สูงสุด"];G.show({t:"set",n:"ตั้งค่าโลก",html:'<div class="fpz"><b>'+Math.round(ki)+"</b><span>เฟรมต่อวินาที<small>"+(xe()?"อัตโนมัติ เลือกระดับ"+P[o.lv]+"ให้เครื่องนี้"+(de?" และลดภาระเพิ่มให้ลื่น":""):"ตั้งเองที่ระดับ"+P[o.lv])+"</small></span></div>"+x("lv","ภาพ",xe()?"auto":o.lv,[["auto","อัตโนมัติ"],[0,"ต่ำ"],[1,"กลาง"],[2,"สูง"],[3,"สูงสุด"]])+x("res","ความคม",r.res||"auto",[["auto","อัตโนมัติ"],[.5,"เบา"],[.75,"พอดี"],[1,"คมชัด"]])+x("shadow","เงา",r.shadow==null?"auto":r.shadow?1:0,[["auto","อัตโนมัติ"],[0,"ปิด"],[1,"เปิด"]])+x("fps","เฟรมเรต",r.fps||0,[[0,"ลื่นสุด"],[60,"60"],[30,"ประหยัดแบต"]])+x("far","ระยะมองเห็น",r.far||"auto",[["auto","อัตโนมัติ"],[48,"ใกล้"],[84,"กลาง"],[130,"ไกล"]])+x("mus","เพลง",W?1:0,[[1,"เปิด"],[0,"ปิด"]])+(i.net?x("net","เล่นออนไลน์",Be&&Be.on()?1:0,[[1,"เห็นผู้เล่นอื่น"],[0,"เล่นคนเดียว"]])+x("tell","แจ้งคนเข้าออก",i.netTell&&i.netTell()?1:0,[[1,"เปิด"],[0,"ปิด"]]):"")+'<p class="ht">'+(pt?"รายละเอียดต้นไม้และหญ้าจะเปลี่ยนเมื่อเข้าโลกครั้งถัดไป":"ตั้งแยกแต่ละเครื่อง เปลี่ยนแล้วเห็นผลทันที")+"</p>"})}let pt=0;h(".pan").addEventListener("click",x=>{let P=x.target.closest("[data-g]");if(!P)return;let V=P.dataset.g,$=P.dataset.v,xt=$==="auto"?null:+$;K("tap"),V==="mus"?(W=!!xt,e.mus=W,b.on(W),lt()):V==="net"?(Be.set(!!xt),i.gset&&i.gset("net",xt)):V==="tell"?i.gset&&i.gset("tell",xt):(V==="lv"?(r.lv=xt,xt!=null&&(o.lv=xt,pt=1),Pn(Ae,0),io=0):r[V]=V==="fps"||V==="res"||V==="far"?xt||0:xt==null?null:!!xt,i.gset&&i.gset(V,$),V==="shadow"&&xt&&!o.sh&&(pt=1),sn(xe()&&+se(Ae)||0),eo=1),j()});function dt(x){if(x==="bag")return G.bag();let P=_t=>String(_t).replace(/[&<>"]/g,At=>"&#"+At.charCodeAt(0)+";"),V=(_t,At,pe,We,rn)=>'<div class="rw'+(rn?" dn":"")+'"><i class="ii" style="--c:'+At+";--r:"+At+'">'+hn(_t)+"</i><b>"+P(pe)+"</b><span>"+P(We)+"</span></div>",$=G.active(),xt=Object.keys(Rr).filter(_t=>{let At=G.sNow(_t);return At&&!At.q.on});G.show({t:"quest",html:'<h4>งานกิลด์วันนี้</h4><div class="ls">'+e.q.map(_t=>{let At=An[_t.i];return V(_t.d?"circle-check":At[0]==="kill"?"swords":At[0]==="go"?"map-pin":At[0]==="fish"?"fish":At[0]==="cook"?"cooking-pot":"flower-2",_t.d?"#5fd6b3":"#f7c765",At[3],_t.d?"รับแล้ว":_t.n+"/"+At[2],_t.d)}).join("")+'</div><h4>เรื่องราว</h4><div class="ls">'+($.length?$.map(({id:_t,c:At})=>V("star","#c4a1ff",Ut[_t][0]+": "+$t(At.d),At.q.n+"/"+At.d[2])).join(""):"")+xt.map(_t=>V("message-circle","#7fd4ff",Ut[_t][0]+" "+Ut[_t][1],"มีเรื่องให้ช่วย")).join("")+($.length+xt.length?"":'<p class="ht">ช่วยครบทุกคนแล้ว</p>')+'</div><p class="ht">หีบสมบัติวันนี้ '+e.ch.o.length+"/6 ใบ</p>"})}let Rt={},Et={id:-1,x:0,y:0,ox:0,oy:0},Pt={id:-1,x:0,y:0,t:0},Dt={yaw:0,pit:.32,pp:.32,d:n?6.6:7.2,dd:7,man:0},be=new Map,Ue=h(".joy"),Rn=x=>{if(tn||/INPUT|TEXTAREA/.test(x.target.tagName))return;let P=x.key.toLowerCase();if(P==="escape"){x.preventDefault(),x.stopPropagation(),G.F.st?G.stopF():te?vt():ls();return}if(G.F.st){x.preventDefault(),x.stopPropagation(),x.repeat||G.press();return}tn||(x.stopPropagation(),[" ","arrowup","arrowdown","arrowleft","arrowright","tab"].includes(P)&&x.preventDefault(),x.repeat||(P===" "&&In("jump"),(P==="e"||P==="enter")&&In(kn?"act":"atk"),P==="j"&&In("atk"),P==="q"&&In("skill"),P==="c"&&In("dash"),P==="b"&&In("bag"),P==="m"&&In("quest"),/^[1-5]$/.test(P)&&!te&&G.slot(P-1)),Rt[P]=1)},$s=x=>{G.rel(),delete Rt[x.key.toLowerCase()]};addEventListener("keydown",Rn,!0),addEventListener("keyup",$s,!0);let Oi=()=>{for(let x in Rt)delete Rt[x]};addEventListener("blur",Oi),c.addEventListener("contextmenu",x=>x.preventDefault()),c.addEventListener("pointerdown",x=>{b.wake();let P=x.target.closest("button,.bx,.pan.on");if(P){P.dataset.a&&/act|jump|dash|skill/.test(P.dataset.a)&&(x.preventDefault(),In(P.dataset.a),P.classList.add("dn"),setTimeout(()=>P.classList.remove("dn"),130));return}if(te)return;let V=c.getBoundingClientRect();try{c.setPointerCapture(x.pointerId)}catch{}x.pointerType!=="mouse"&&Et.id<0&&x.clientX-V.left<V.width*.46?(Et.id=x.pointerId,Et.ox=x.clientX,Et.oy=x.clientY,Et.x=Et.y=0,Ue.style.cssText="left:"+(x.clientX-V.left)+"px;top:"+(x.clientY-V.top)+"px;bottom:auto",Ue.classList.add("on")):(be.set(x.pointerId,[x.clientX,x.clientY]),Pt.id=x.pointerId,Pt.t=performance.now(),Pt.m=0)}),c.addEventListener("pointermove",x=>{if(x.pointerId===Et.id){let xt=x.clientX-Et.ox,_t=x.clientY-Et.oy,At=Math.hypot(xt,_t),pe=52;At>pe&&(xt*=pe/At,_t*=pe/At),Et.x=xt/pe,Et.y=_t/pe,Ue.firstChild.style.transform="translate("+xt+"px,"+_t+"px)";return}let P=be.get(x.pointerId);if(!P)return;let V=x.clientX-P[0],$=x.clientY-P[1];if(be.size>1){let xt=[...be].find(pe=>pe[0]!==x.pointerId)[1],_t=Math.hypot(P[0]-xt[0],P[1]-xt[1]),At=Math.hypot(x.clientX-xt[0],x.clientY-xt[1]);Dt.d=ei(Dt.d*_t/Math.max(20,At),3.2,13)}else Dt.yaw-=V*.0062,Dt.pit=ei(Dt.pit+$*.0045,-.12,1.25),Dt.man=2.2,Pt.m=(Pt.m||0)+Math.abs(V)+Math.abs($);be.set(x.pointerId,[x.clientX,x.clientY])});let Ks=x=>{x.pointerId===Et.id&&(Et.id=-1,Et.x=Et.y=0,Ue.classList.remove("on"),Ue.style.cssText="",Ue.firstChild.style.transform=""),be.delete(x.pointerId)&&x.pointerType==="mouse"&&(Pt.m||0)<6&&!te&&In(kn?"act":"atk")};c.addEventListener("pointerup",Ks),c.addEventListener("pointercancel",Ks),c.addEventListener("wheel",x=>{x.preventDefault(),Dt.d=ei(Dt.d*(1+x.deltaY*.001),3.2,13)},{passive:!1}),c.addEventListener("click",x=>{let P=x.target.closest("[data-hb]");if(P){te||G.slot(+P.dataset.hb);return}let V=x.target.closest("[data-a]");!V||/act|jump|dash|skill/.test(V.dataset.a)||In(V.dataset.a)});let kn=null,De=null,Ir=null;function In(x){if(x==="exit")return ls();if(x==="snd"){W=!W,b.on(W),h("[data-a=snd]").classList.toggle("off",!W);return}if(x==="gfx")return te?0:j();if(x==="photo")return ee();if(te&&(x==="act"||(vt(),x==="bag"||x==="quest")))return;if(x==="bag"||x==="quest")return K("tap"),dt(x);if(g.ko)return;if(x==="jump"){if(g.swim){g.vy=3.2;return}g.air<2&&g.st>6&&(g.vy=g.air?6.6:7.4,g.air&&Mt(g.x,g.y,g.z,"#cfe8ff",8,2),g.air++,g.st-=6,K("jump"));return}if(x==="dash"){if(g.cdD>0||g.st<15)return;g.dash=.24,g.inv=.4,g.cdD=1,g.st-=15,Mt(g.x,g.y+.6,g.z,"#bfe3ff",10,2),K("dash");return}if(x==="skill"){if(g.cdS>0)return;let V=De&&!De.dead?De:X(9);if(!V){C("ยังไม่มีใครอยู่ใกล้พอให้น้องโชว์ท่า");return}g.cdS=12,Y.x=V.x+1,Y.z=V.z+1,Y.atk=1,fe("ท่าไม้ตาย!",i.pet.name+" จัดเต็ม"),Mt(V.x,Qt(V.x,V.z)+1,V.z,i.pet.col||"#c9b8ff",60,8),le.forEach($=>{!$.dead&&Math.hypot($.x-V.x,$.z-V.z)<5&&It($,et()*2.4+(i.pet.atk||0)*2,1)}),q=.3,K("boom");return}if(x==="act"&&kn)return kn.f();if(g.atk>0||g.swim)return;g.atk=1,K("swing");let P=X(3.1+(De&&De.d.boss?1.6:0));P&&(g.ry=Math.atan2(P.x-g.x,P.z-g.z),setTimeout(()=>{Cn&&!P.dead&&Math.hypot(P.x-g.x,P.z-g.z)<4.6+(P.d.big||0)&&It(P,et()*(.85+Math.random()*.3)*(Math.random()<.12?1.8:1))},150))}let E=(x,P,V,$)=>le.forEach(xt=>{!xt.dead&&xt.g.visible&&Math.hypot(xt.x-x,xt.z-P)<V&&It(xt,$,1)}),X=x=>{let P=null,V=x;return le.forEach($=>{if($.dead||!$.g.visible)return;let xt=Math.hypot($.x-g.x,$.z-g.z)-($.sc-1)*.5;xt<V&&(V=xt,P=$)}),P},tt=0,nt=(x,P)=>{if(!i.voice||we<tt)return;let V=i.voice("mon_"+x.k,P);tt=we+5,V&&Jt(V,x.x,Qt(x.x,x.z)+1.9*x.sc,x.z,"cry")},q=0;function It(x,P,V){if(P=Math.round(P),x.hp-=P,x.hit=.22,x.st="chase",x.t=0,!x.d.big){let xt=Math.atan2(x.x-g.x,x.z-g.z);x.vx=Math.sin(xt)*5,x.vz=Math.cos(xt)*5}let $=Qt(x.x,x.z)+1.1*x.sc;if(Jt(P,x.x,$+.4,x.z,V?"pet":""),Mt(x.x,$-.4,x.z,"#fff3c4",7,2.6),K("hit"),De=x,x.hp<=0){if(x.dead=(x.d.wait||22)+Math.random()*8,x.pop=.35,Mt(x.x,$-.3,x.z,Bn[x.d.d][2],26,4),e.k++,Ht("kill",x.k),Kt(x.d.xp),Ot(x.d.d,1+(Math.random()<.25?1:0),x.x,$,x.z),nt(x,"ko"),G.gold(x.d.boss?180:2+x.d.lv+(Math.random()*3|0),!x.d.boss),Math.random()<.12||x.d.boss){let xt=i.item();xt&&Jt((xt.ic||"")+" "+xt.n,x.x,$+.7,x.z,"rw")}x.d.boss&&(Ct(x.d.boss),fe(x.d.n+"ยอมแพ้!","ได้"+Bn[x.d.d][0]+"เป็นที่ระลึก")),De=null}}function Wt(x,P){if(g.inv>0||g.ko||te)return;if(g.hp-=x,g.hp<=0&&G.revive()){g.hp=gt()*.6,g.inv=2,Mt(g.x,g.y+1,g.z,"#ffd166",40,5),C("เครื่องรางช่วยไว้ ลุกขึ้นสู้ต่อ"),ht();return}g.inv=.7,q=.18,Jt("-"+x,g.x,g.y+1.9,g.z,"bad"),K("ouch"),c.classList.add("ow"),setTimeout(()=>c.classList.remove("ow"),160);let V=Math.atan2(g.x-P.x,g.z-P.z);g.dx=Math.sin(V)*6,g.dz=Math.cos(V)*6,g.hp<=0&&(g.ko=1,h(".fade").classList.add("on"),h(".ld").innerHTML="<b>พักก่อนนะ</b><span></span>",h(".ld span").textContent=i.pet.name+" พากลับมาที่ลานน้ำพุ ของไม่หายสักชิ้น",setTimeout(()=>{Cn&&(g.ko=0,g.x=0,g.z=7,g.y=0,g.hp=gt(),Y.x=1,Y.z=8,De=null,le.forEach($=>{$.st="idle"}),ht(),h(".fade").classList.remove("on"))},2100)),ht()}function ee(){c.classList.add("ph"),d.render(p,T),f.toBlob(async x=>{if(c.classList.remove("ph"),!x)return;K("ok");let P=new File([x],"realworld-photo.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[P]})&&n){await navigator.share({files:[P]});return}}catch($){if($&&$.name==="AbortError")return}let V=document.createElement("a");V.href=URL.createObjectURL(x),V.download=P.name,V.click(),setTimeout(()=>URL.revokeObjectURL(V.href),5e3),C("บันทึกรูปแล้ว")},"image/jpeg",.92)}let ne=h(".map"),Zt=ne.getContext("2d"),he=document.createElement("canvas");{he.width=he.height=260;let x=he.getContext("2d"),P=x.createImageData(260,260);for(let V=0;V<67600;V++){let $=V%260-130,xt=(V/260|0)-130,_t=Qt($,xt),At=Math.hypot($,xt),pe=At<21?[214,203,226]:_t<-.9?[86,178,226]:_t<-.3?[236,217,164]:_t>12?[240,243,255]:_t>6.5?[150,146,164]:Math.hypot($+22,xt+66)<34?[58,128,92]:[112,184,88];P.data.set([...pe,At>$n?90:255],V*4)}x.putImageData(P,0,0)}function ie(){Zt.clearRect(0,0,200,200),Zt.save(),Zt.beginPath(),Zt.arc(100,100,98,0,7),Zt.clip(),Zt.fillStyle="#1b2430",Zt.fillRect(0,0,200,200),Zt.translate(100,100),Zt.scale(1.9,1.9),Zt.rotate(Dt.yaw),Zt.drawImage(he,-g.x-130,-g.z-130);let x=(P,V,$,xt)=>{Zt.fillStyle=$,Zt.beginPath(),Zt.arc(P-g.x,V-g.z,xt,0,7),Zt.fill()};qt.forEach(P=>x(P.x,P.z,"#bff5dd",2.2)),x(S.gate.x,S.gate.z,"#c4b5fd",2.6),le.forEach(P=>{!P.dead&&P.g.visible&&Math.hypot(P.x-g.x,P.z-g.z)<55&&x(P.x,P.z,P.d.boss?"#ffd166":"#ff7f99",P.d.boss?3:1.7)}),G.CH.forEach(P=>{!P.op&&Math.hypot(P.x-g.x,P.z-g.z)<55&&x(P.x,P.z,"#ffd166",2.2)}),Zt.rotate(-Dt.yaw),Zt.rotate(-(g.ry-Dt.yaw)+Math.PI),Zt.fillStyle="#fff",Zt.beginPath(),Zt.moveTo(0,-6),Zt.lineTo(4,5),Zt.lineTo(0,2.6),Zt.lineTo(-4,5),Zt.fill(),Zt.restore()}let xe=()=>r.lv==null,Ae="rw_w3_st",Re=92,Be=null,de=0,se=x=>{try{return localStorage.getItem(x)}catch{return null}},Pn=(x,P)=>{try{localStorage.setItem(x,P)}catch{}};function Ie(x){d.shadowMap.enabled!==x&&(d.shadowMap.enabled=x,d.shadowMap.needsUpdate=!0,p.traverse(P=>{P.material&&[].concat(P.material).forEach(V=>{V.needsUpdate=!0})}))}function sn(x){de=ei(x,0,4);let P=r.res?Math.min(devicePixelRatio||1,2)*r.res:[.8,1.5,1.75,2][o.lv];y=Math.min(devicePixelRatio||1,Math.max(.6,P*[1,.82,.82,.72,.58][de]));let V=r.shadow!=null?!!r.shadow:o.lv>0&&de<2;Ie(V&&o.sh),Re=r.far||[46,72,92,120][o.lv]*[1,1,1,.72,.58][de],T.far=Math.max(150,Re*3.4),Gn=r.fps||(de>3?30:0),L(),_i=0}let Gn=0,un=!1;function Bi(){qt.forEach(_t=>{_t.g.visible=Math.hypot(_t.x-g.x,_t.z-g.z)<Re}),S.nodes.forEach(_t=>{_t.at||(_t.o.visible=Math.hypot(_t.x-g.x,_t.z-g.z)<Re)}),G.CH.forEach(_t=>{_t.g.visible=Math.hypot(_t.x-g.x,_t.z-g.z)<Re});let x=ei(Dt.dd/7,.62,1.25);for(let _t of[Z,J])_t.scale.set(_t.userData.b[0]*x,_t.userData.b[1]*x,1);let P=c.clientWidth,V=c.clientHeight,$=mt.set(g.x,g.y+1.82,g.z).project(T).clone(),xt=mt.set(Y.x,Y.y+J.position.y,Y.z).project(T);J.visible=!(Math.abs($.x-xt.x)*P/2<96&&Math.abs($.y-xt.y)*V/2<30)}let Pe=performance.now(),we=0,ni=0,tn=0,Ln=0,Vn=0,js=0,Fc="",Ka=h(".arw"),ja=h(".boss"),_i=0,ki=60,Qa=new B(0,4,14),os=new B,Fu=()=>i.tod&&i.tod()!==void 0?i.tod():Date.now()/24e5%1,to=(x,P,V,$)=>{for(let _t=0;_t<2;_t++)for(let At of S.near(x,P)){let pe=x-At[0],We=P-At[1],rn=Math.hypot(pe,We),qe=At[2]+V;rn<qe&&rn>1e-4&&$<At[3]&&(x=At[0]+pe/rn*qe,P=At[1]+We/rn*qe)}let xt=Math.hypot(x,P);return xt>$n-5&&(x*=($n-5)/xt,P*=($n-5)/xt),[x,P]};function zc(x){we+=x,G.step(x),G.stepF(x,we),Be&&Be.step(x,we),S.U.t.value=we,S.up.forEach(F=>F(we));let P=Et.x,V=Et.y;!te&&!g.ko?((Rt.a||Rt.arrowleft)&&(P-=1),(Rt.d||Rt.arrowright)&&(P+=1),(Rt.w||Rt.arrowup)&&(V-=1),(Rt.s||Rt.arrowdown)&&(V+=1)):P=V=0;let $=Math.min(1,Math.hypot(P,V)),xt=$>.92&&(Et.id>=0||Rt.shift)&&g.st>1&&!g.tr,_t=(g.swim?2.6:xt?7:4.3)*$*G.mul("spd");if(xt?g.st-=x*7:g.st=Math.min(100,g.st+x*($?12:22)),g.st<1&&(g.tr=1),g.st>25&&(g.tr=0),$>.05){let F=Math.atan2(P,V)+Dt.yaw,Lt=F-g.ry;if(Lt=Math.atan2(Math.sin(Lt),Math.cos(Lt)),g.ry+=Lt*Math.min(1,x*13),g.x+=Math.sin(F)*_t*x,g.z+=Math.cos(F)*_t*x,Dt.man<=0&&Et.id>=0&&V<.3){let oe=F+Math.PI-Dt.yaw;oe=Math.atan2(Math.sin(oe),Math.cos(oe)),Dt.yaw+=oe*x*.55}}Dt.man-=x,g.sp+=(_t-g.sp)*Math.min(1,x*10),g.dash>0&&(g.dash-=x,g.x+=Math.sin(g.ry)*17*x,g.z+=Math.cos(g.ry)*17*x),g.x+=g.dx*x,g.z+=g.dz*x,g.dx*=1-Math.min(1,x*7),g.dz*=1-Math.min(1,x*7),[g.x,g.z]=to(g.x,g.z,.32,g.y);let At=S.gy(g.x,g.z);At>Qt(g.x,g.z)+.3&&g.y<At-1.1&&(At=Qt(g.x,g.z));let pe=At<gn-.75;if(g.swim=pe&&g.y<gn-.3,g.swim){g.air=0;let F=gn-.82;g.vy+=((F-g.y)*14-g.vy*5)*x,g.y+=g.vy*x,Math.random()<x*5*$&&Mt(g.x,gn+.1,g.z,"#d8f4ff",3,1.4)}else g.vy-=20*x,g.y+=g.vy*x,g.y<=At&&!pe?(g.air&&g.vy<-5&&Mt(g.x,At+.1,g.z,"#e8e0c8",6,1.6),g.y=At,g.vy=0,g.air=0):g.y>At+.35&&!g.air&&!pe&&(g.air=1);for(let F of["inv","cdS","cdD"])g[F]>0&&(g[F]-=x);g.atk>0&&(g.atk=Math.max(0,g.atk-x*3.2)),O.position.set(g.x,g.y,g.z),O.rotation.y=g.ry,O.userData.pose(we*(xt?1.15:.95),g.sp,g.air&&!g.swim,g.atk,g.swim),O.visible=!(g.inv>0&&g.dash<=0&&(we*14|0)&1);{let F=De&&!De.dead&&Math.hypot(De.x-g.x,De.z-g.z)<11?De:null,Lt=F?F.x+Math.sin(we)*1.1:g.x-Math.sin(g.ry+.75)*1.7,oe=F?F.z+Math.cos(we)*1.1:g.z-Math.cos(g.ry+.75)*1.7,ze=Math.hypot(Lt-Y.x,oe-Y.z);ze>22&&(Y.x=Lt,Y.z=oe,Mt(Lt,Qt(Lt,oe)+.6,oe,"#ffe9a8",10,2));let Ye=ze>.25?Math.min(ze*3.2,9.5):0;Y.sp+=(Ye-Y.sp)*Math.min(1,x*9),ze>.25&&(Y.x+=(Lt-Y.x)/ze*Y.sp*x,Y.z+=(oe-Y.z)/ze*Y.sp*x,[Y.x,Y.z]=to(Y.x,Y.z,.3,0));let Oe=F||(Y.sp<.4?g:{x:Lt,z:oe}),wi=Math.atan2(Oe.x-Y.x,Oe.z-Y.z)-Y.ry;wi=Math.atan2(Math.sin(wi),Math.cos(wi)),Y.ry+=wi*Math.min(1,x*8),F&&(Y.cd-=x)<=0&&Math.hypot(F.x-Y.x,F.z-Y.z)<2.2+F.sc&&(Y.cd=1.7,Y.atk=1,It(F,et()*.45+(i.pet.atk||0),1)),Y.atk>0&&(Y.atk=Math.max(0,Y.atk-x*3)),Y.y=Math.max(S.gy(Y.x,Y.z),gn-.25),Y.love>0&&(Y.love-=x,Math.random()<x*8&&Mt(Y.x,Y.y+1,Y.z,"#ff8fb8",1,1.2)),_.position.set(Y.x,Y.y,Y.z),_.rotation.y=Y.ry,_.userData.pose(we,Y.sp,Y.love>0?Math.abs(Math.sin(we*7))*.35:0,Y.atk)}let We=null,rn=2.7;qt.forEach(F=>{let Lt=Math.hypot(F.x-g.x,F.z-g.z);if(Lt<40){let oe=Lt<6?Math.atan2(g.x-F.x,g.z-F.z)-F.ry:0;oe=ei(Math.atan2(Math.sin(oe),Math.cos(oe)),-1,1)+F.ry,F.g.rotation.y+=Math.atan2(Math.sin(oe-F.g.rotation.y),Math.cos(oe-F.g.rotation.y))*Math.min(1,x*5),F.g.userData.pose(we+F.t,0,0,0)}Lt<rn&&(rn=Lt,We=F)});{let F=qt[0],Lt=e.q.some(oe=>!oe.d);if(jt.visible=Lt,!Lt||we%6>3){let oe=qt.find(ze=>{let Ye=G.sNow(ze.id);return Ye&&(!Ye.q.on||Ye.q.n>=Ye.d[2])&&Math.hypot(ze.x-g.x,ze.z-g.z)<45});oe&&(jt.visible=!0,jt.position.set(oe.x,S.gy(oe.x,oe.z)+2.4+Math.sin(we*3)*.1,oe.z))}jt.visible&&Lt&&we%6<=3&&jt.position.set(F.x,Qt(F.x,F.z)+2.4+Math.sin(we*3)*.1,F.z)}let qe=null,bi=1.7;S.nodes.forEach(F=>{if(F.at){F.at-=x,F.at<=0&&(F.at=0,F.o.visible=!0,F.o.scale.setScalar(.01));return}let Lt=Math.hypot(F.x-g.x,F.z-g.z);F.o.scale.x<1&&F.o.scale.setScalar(Math.min(1,F.o.scale.x+x*2)),Lt<26&&(F.o.rotation.z=Math.sin(we*1.8+F.sd)*.06),Lt<bi&&(bi=Lt,qe=F)});let Qs=null;G.CH.forEach(F=>{!F.op&&Math.hypot(F.x-g.x,F.z-g.z)<2.1&&(Qs=F)});let tr=!(Ir=X(6))||Ir.st==="idle",Vi=Math.hypot(S.gate.x-g.x,S.gate.z-g.z),Vc=X(4),Dn=null;We?Dn={i:"message-circle",t:"คุย",f:()=>{g.ry=Math.atan2(We.x-g.x,We.z-g.z),We.hi=i.voice&&i.voice("npc_"+We.id,"hi")||"",yt[We.id](We)}}:Qs?Dn={i:"gift",t:"เปิดหีบ",f:()=>G.openCh(Qs)}:qe&&!(Vc&&Vc.st==="chase")?Dn={i:"hand",t:"เก็บ",f:()=>{qe.at||(qe.at=50+Math.random()*40,qe.o.visible=!1,g.atk=.6,Mt(qe.x,Qt(qe.x,qe.z)+.5,qe.z,Bn[qe.k][2],12,2.4),Ot(qe.k,1,qe.x,Qt(qe.x,qe.z)+1,qe.z),Kt(3))}}:Vi<2.8?Dn={i:"log-out",t:"กลับ",f:ls}:tr&&Math.hypot(S.fire.x-g.x,S.fire.z-g.z)<2.6?Dn={i:"cooking-pot",t:"ทำอาหาร",f:()=>G.cook()}:S.stalls.some(F=>Math.hypot(F[0]-g.x,F[1]-g.z)<2.9)?Dn={i:"store",t:"ดูแผง",f:()=>yi(F=>i.mart("buy",F))}:tr&&un&&(Dn={i:"fish",t:"ตกปลา",f:()=>G.cast()});let Hc=Dn?Dn.t:"";if((kn?kn.t:"")!==Hc){let F=h(".at");F.innerHTML=hn(Dn?Dn.i:"wand-sparkles")+"<span>"+Hc+"</span>",F.classList.toggle("cx",!!Dn)}kn=Dn;let er=0,Wc=null;for(le.forEach(F=>{let Lt=F.d;if(F.dead){F.dead-=x,F.pop>0?(F.pop-=x,F.g.scale.setScalar(F.sc*Math.max(.01,F.pop/.35))):F.g.visible=!1,F.dead<=0&&(F.dead=0,F.hp=Lt.hp,F.x=F.hx,F.z=F.hz,F.st="idle",F.g.visible=!0,F.g.scale.setScalar(F.sc));return}if(Lt.night){let Hi=!!S.night;if(F.g.visible!==Hi&&(F.g.visible=Hi),!Hi)return}let oe=Math.hypot(F.x-g.x,F.z-g.z);if(oe>60){F.g.visible=!Lt.night&&oe<110;return}F.g.visible=!0,F.t+=x,F.hit>0&&(F.hit-=x),F.x+=F.vx*x,F.z+=F.vz*x,F.vx*=1-Math.min(1,x*6),F.vz*=1-Math.min(1,x*6);let ze=Math.hypot(F.x-F.hx,F.z-F.hz),Ye=1.15+F.sc*.45,Oe=0;if(F.st==="idle")Lt.mad&&oe<Lt.mad+(F.sc-1)*2&&!g.ko&&e.lv+6>Lt.lv&&(F.st="chase",Jt("!",F.x,Qt(F.x,F.z)+1.4*F.sc,F.z,"bad"),nt(F,"mad")),F.t>2.4&&(F.t=0,F.ry=ze>7?Math.atan2(F.hx-F.x,F.hz-F.z):Math.random()*6.28,F.w=Math.random()<.65?1:0),Oe=F.w*.7;else if(F.st==="chase")F.ry=Math.atan2(g.x-F.x,g.z-F.z),ze>24||g.ko||Math.hypot(g.x,g.z)<23?F.st="back":oe<Ye?(F.st="wind",F.t=0):Oe=Lt.sp;else if(F.st==="back")F.ry=Math.atan2(F.hx-F.x,F.hz-F.z),Oe=Lt.sp*1.4,F.hp=Math.min(Lt.hp,F.hp+Lt.hp*x*.3),ze<1.5&&(F.st="idle",F.t=0);else if(F.st==="wind"){if(er<3){let Hi=St[er++];Hi.visible=!0,Hi.position.set(F.x,Qt(F.x,F.z)+.08,F.z),Hi.scale.setScalar((Ye+.5)*Math.min(1,.4+F.t))}F.t>.7&&(F.st="rest",F.t=0,Mt(F.x,Qt(F.x,F.z)+.3,F.z,"#ffb3c4",10,3),oe<Ye+.55&&Math.abs(g.y-Qt(g.x,g.z))<1&&Wt(Lt.dmg,F))}else F.t>.9&&(F.st="chase");Oe&&(F.x+=Math.sin(F.ry)*Oe*x,F.z+=Math.cos(F.ry)*Oe*x,[F.x,F.z]=to(F.x,F.z,.35*F.sc,0));let ao=/wisp|shade|bee/.test(F.k)?Math.sin(we*(F.k==="bee"?5:2)+F.hx)*.15:Oe?Math.abs(Math.sin(we*6+F.hx))*.28:0,wi=F.st==="wind"?1-Math.sin(Math.min(1,F.t/.7)*3.14)*.3:F.hit>0?.78:1+Math.sin(we*3+F.hx)*.03+ao*.25;F.g.position.set(F.x,Math.max(Qt(F.x,F.z),F.k==="wisp"?gn:-99)+ao*F.sc,F.z),F.g.rotation.y+=Math.atan2(Math.sin(F.ry-F.g.rotation.y),Math.cos(F.ry-F.g.rotation.y))*Math.min(1,x*7),F.g.scale.set(F.sc*(2-wi),F.sc*wi,F.sc*(2-wi)),Lt.boss&&oe<24&&(Wc=F)});er<3;er++)St[er].visible=!1;De&&(De.dead||Math.hypot(De.x-g.x,De.z-g.z)>14)&&(De=null),ct.visible=!!De,De&&(ct.position.set(De.x,Qt(De.x,De.z)+.06,De.z),ct.scale.setScalar(De.sc*1.05+Math.sin(we*6)*.05));let cs=Wc||De;if(ja.classList.toggle("on",!!cs),cs&&(ja.firstChild.textContent=cs.d.n+"  Lv "+cs.d.lv,ja.querySelector("i").style.width=ei(cs.hp/cs.d.hp*100,0,100)+"%"),S.night&&Math.random()<x*9&&o.lv){let F=Math.random()*6.28,Lt=3+Math.random()*10;Mt(g.x+Math.cos(F)*Lt,Qt(g.x+Math.cos(F)*Lt,g.z+Math.sin(F)*Lt)+.4,g.z+Math.sin(F)*Lt,"#d8ff8f",1,.7)}Math.hypot(g.x,g.z)<26&&Math.random()<x*34&&Mt(0,2.9,0,"#a8ecff",1,2.2);for(let F=0;F<Q;F++){let Lt=D[F];Lt.l<=0||(Lt.l-=x,Lt.y-=6*x,Tt[F*3]+=Lt.x*x,Tt[F*3+1]+=Lt.y*x,Tt[F*3+2]+=Lt.z*x,Lt.l<=0&&(Tt[F*3+1]=-99))}it.attributes.position.needsUpdate=!0,it.attributes.color.needsUpdate=!0,Dt.dd+=((te&&te.g?4.4:Dt.d)-Dt.dd)*Math.min(1,x*6);let hs=Dt.dd,Mi=Dt.pit,so=g.y+1.35,ro=Dt.dd*Math.cos(Mi);for(let F=1;F<=10;F++){let Lt=ro*F/10,oe=g.x+Math.sin(Dt.yaw)*Lt,ze=g.z+Math.cos(Dt.yaw)*Lt,Ye=Math.max(Qt(oe,ze),g.swim?gn:-99);Lt>2&&S.near(oe,ze).some(Oe=>Oe[2]<.6&&Oe[3]>5&&Math.hypot(oe-Oe[0],ze-Oe[1])<.75)&&(hs=Math.min(hs,Math.max(2.4,Lt-1)));for(let Oe of S.near(oe,ze))Lt>1.8&&Oe[2]>.6&&Oe[3]<4&&Math.hypot(oe-Oe[0],ze-Oe[1])<Oe[2]+.3&&(Ye=Math.max(Ye,Qt(Oe[0],Oe[1])+Oe[3]));Mi=Math.max(Mi,Math.min(.85,Math.atan2((Ye-g.y-.3)*ro/Lt-.85,ro)))}Dt.pp+=(Math.min(1.3,Mi)-Dt.pp)*Math.min(1,x*9),Mi=Dt.pp;let Gc=Math.cos(Mi),Xc=Math.sin(Dt.yaw)*Gc,qc=Math.cos(Dt.yaw)*Gc;for(let F=1;F<=8;F++){let Lt=Dt.dd*F/8,oe=g.x+Xc*Lt,ze=g.z+qc*Lt;if(S.near(oe,ze).some(Ye=>Ye[2]>1.4&&Ye[3]>5&&Math.hypot(oe-Ye[0],ze-Ye[1])<Ye[2]+.15&&so+Math.sin(Mi)*Lt<6.5)){hs=Math.max(2.4,Lt-Dt.dd/8);break}}os.set(g.x+Xc*hs,so+Math.sin(Mi)*hs,g.z+qc*hs),os.y=Math.max(os.y,Qt(os.x,os.z)+.45,gn+.4),Qa.lerp(os,Math.min(1,x*11)),T.position.copy(Qa),q>0&&(q-=x,T.position.x+=(Math.random()-.5)*q*.7,T.position.y+=(Math.random()-.5)*q*.7),T.lookAt(g.x,so,g.z),S.sky(Fu(),x,g.x,g.z,T.position),h(".st i").style.width=g.st+"%",h(".sk s").style.transform="scaleY("+ei(g.cdS/12,0,1)+")",h(".dg s").style.transform="scaleY("+ei(g.cdD,0,1)+")",g.hp<gt()&&!De&&!g.ko&&(g.hp=Math.min(gt(),g.hp+x*(Math.hypot(g.x,g.z)<23?14:2.5)),ht());let zu=c.clientWidth,Ou=c.clientHeight;for(let F=ft.length-1;F>=0;F--){let Lt=ft[F];if(Lt.t+=x,Lt.t>1.25){Lt.s.remove(),ft.splice(F,1);continue}mt.set(Lt.x,Lt.y+Lt.t*1.1,Lt.z).project(T),Lt.s.style.cssText="transform:translate(-50%,-50%) translate("+((mt.x*.5+.5)*zu).toFixed(1)+"px,"+((-mt.y*.5+.5)*Ou).toFixed(1)+"px) scale("+Math.min(1,.5+Lt.t*4)+");opacity:"+(mt.z>1?0:Lt.t>.9?(1.25-Lt.t)/.35:1)}if((js-=x)<0){js=.1,ie(),un=G.can(),Bi();let F=_e();if(Ka.classList.toggle("on",!!F&&!te),F){let oe=F[0]-g.x,ze=F[1]-g.z,Ye=Math.hypot(oe,ze),Oe=Math.atan2(oe,ze)-Dt.yaw;Ka.firstChild.style.transform="rotate("+(Math.PI-Oe-Math.PI/4)+"rad)",Ka.lastChild.textContent=F[2]+" "+Math.round(Ye)+" ม."}let Lt="";for(let oe in He)if(Math.hypot(g.x-He[oe][0],g.z-He[oe][1])<{town:22,king:14,peak:17,lake:34,forest:30,meadow:24,camp:12,ruin:15}[oe]&&(Lt=oe,oe==="king"))break;Lt&&Lt!==Fc&&(fe(He[Lt][2],Lt==="town"?"เขตปลอดภัย":Lt==="king"?"ระวัง ราชาหลับไม่ลึก":Lt==="ruin"?"ผู้พิทักษ์เฝ้าอยู่ตรงกลาง":Lt==="camp"?"พักกองไฟ ทำอาหารได้":""),Ht("go",Lt),e.seen[Lt]=1),Lt&&(Fc=Lt)}}function Oc(x){if(!Cn)return;if(ni=requestAnimationFrame(Oc),tn||document.hidden){Pe=x;return}if(Gn&&x-Pe<1e3/Gn-3)return;let P=(x-Pe)/1e3;Pe=x;let V=Math.min(.1,P);for(;V>0;){let $=Math.min(.034,V);zc($),V-=$}if(d.shadowMap.enabled&&(v++,(o.lv>1||v%2===0)&&(d.shadowMap.needsUpdate=!0)),v%30===0&&z(),d.render(p,T),Ln+=P,Vn++,Ln>2.5){if(ki=Vn/Ln,Ln=Vn=0,P>1)return;if(eo<2){eo++;return}Bc+=ki,no++;let $=Gn||60;ki<$*.74?_i=Math.max(0,_i)+(ki<$*.45?2:1):ki>$*.92?_i=Math.min(0,_i)-1:_i=0,xe()&&_i>=2&&de<4?(sn(de+1),io++,Pn(Ae,de)):xe()&&_i<=-14&&de>0&&io<3&&(sn(de-1),Pn(Ae,de))}}let eo=0,Bc=0,no=0,io=0,kc=()=>{Pe=performance.now(),document.hidden?(lt(1),b.on(!1)):b.on(W)};document.addEventListener("visibilitychange",kc),f.addEventListener("webglcontextlost",x=>{if(!(!Cn||Cn.exit!==ls)){x.preventDefault();try{i.toast("การแสดงผล 3 มิติหยุดชั่วคราว ลองเข้าประตูใหม่หรือเลือกฉาก 2 มิติ")}catch{}ls(1)}});function yi(x){lt(1);for(let P in Rt)delete Rt[P];Et.id=-1,Et.x=Et.y=0,be.clear(),Ue.classList.remove("on"),tn=1,c.classList.add("hid"),b.on(!1),x(()=>{Cn&&(tn=0,Pe=performance.now(),c.classList.remove("hid"),b.on(W))})}function ls(x){Cn&&(Cn=null,Be&&Be.stop(),no&&i.perf&&i.perf({fps:Math.round(Bc/no),lv:o.lv,st:de,pr:+y.toFixed(2),sh:d.shadowMap.enabled?1:0,at:Date.now()}),lt(1),cancelAnimationFrame(ni),b.stop(),removeEventListener("resize",L),I&&I.disconnect(),i.hush&&i.hush(),removeEventListener("keydown",Rn,!0),removeEventListener("keyup",$s,!0),removeEventListener("blur",Oi),document.removeEventListener("visibilitychange",kc),c.classList.add("out"),setTimeout(()=>{c.remove();try{i.onExit()}catch{}try{p.traverse(P=>{P.geometry&&P.geometry.dispose(),P.material&&[].concat(P.material).forEach(V=>{V.map&&V.map.dispose(),V.dispose()})});for(let P in Le)Le[P].dispose(),delete Le[P];d.dispose(),d.forceContextLoss()}catch{}},x===1?0:380))}return Cn={exit:ls,pauseFor:yi,st:()=>({x:g.x,z:g.z,y:g.y,hp:g.hp,lv:e.lv,xp:e.xp,fps:ki,pr:y,tri:d.info.render.triangles,call:d.info.render.calls,talk:te&&te.id,ctx:kn&&kn.t,asp:[T.aspect,c.clientWidth/c.clientHeight,f.width/f.height],q:e.q,m:e.m,wp:e.wp,mon:le.map(x=>({k:x.k,x:x.x,z:x.z,hp:x.hp,dead:x.dead,st:x.st})),npc:qt.map(x=>({id:x.id,x:x.x,z:x.z})),nodes:S.nodes.map(x=>({k:x.k,x:x.x,z:x.z,at:x.at}))}),go:(x,P)=>{g.x=x,g.z=P,g.y=Qt(x,P)+.1,Y.x=x+1,Y.z=P+1,Qa.set(x,g.y+4,P+7)},act:In,get L(){return G},get N(){return Be},tune:sn,stage:()=>de,night:()=>S.night,cam:(x,P,V)=>{Dt.yaw=x,P!==void 0&&(Dt.pit=P),V&&(Dt.d=V),Dt.man=99},S:e,step:zc},G=Pu({S:e,A:i,el:c,$:h,p:g,W:S,MATS:Bn,sfx:K,tip:C,big:fe,burst:Mt,float:Jt,save:lt,hud:ht,xp:Kt,say:k,bye:vt,setTalk:x=>{te=x},near:X,hurtAll:E,warp:(x,P)=>{g.x=x,g.z=P,g.y=Qt(x,P),g.vy=0,Y.x=x+1,Y.z=P+1,De=null,Mt(x,g.y+1,P,"#c4b5fd",40,5),K("up")},mhp:gt,dmg:et,ic:hn,Q:o,ev:Ht,quests:Yt,name:x=>Ut[x][0],dress:()=>ot()}),G.chests(x=>{let P=new on,V=Ve([R(Ee(.9,.5,.6),"#a8734e",0,.27),R(Ee(.96,.1,.66),"#ffd166",0,.5),R(Ee(.16,.2,.06),"#ffd166",0,.42,.32)]),$=Ve([R(Ee(.92,.22,.62),"#b98258",0,.11,.31),R(Ee(.98,.07,.66),"#ffd166",0,.23,.31)]),xt=new on;return xt.position.set(0,.54,-.31),xt.add($),P.add(V,xt),P.userData.open=()=>{xt.rotation.x=-1.25},x&&P.userData.open(),p.add(P),P}),(e.eq.w!=="w0"||e.cl)&&ot(),g.hp=gt(),i.listings&&i.listings().then(x=>{Cn&&(x||[]).slice(0,S.stalls.length).forEach((P,V)=>{let $=Tn(P,{s:.0078,c:"#ffe9a8"});$.position.set(S.stalls[V][0],Qt(S.stalls[V][0],S.stalls[V][1])+(V?2.7:3.4),S.stalls[V][1]),p.add($)})}).catch(()=>{}),sn(r.safe?4:xe()?Math.min(4,se(Ae)==null?a[1]:+se(Ae)||0):0),Be=Lu({A:i,S:e,el:c,$:h,p:g,scene:p,label:Tn,cam:T,H:Qt,tip:C,max:()=>[6,10,16,23][o.lv],far:()=>Re}),ht(),Yt(),b.on(W),ni=requestAnimationFrame(Oc),setTimeout(()=>{h(".fade").classList.remove("on"),fe("เมืองลูมินาร์","แดนพเนจร"),e.tut||(e.tut=1,lt(),setTimeout(()=>C(n?"ลากฝั่งซ้ายเพื่อเดิน ลากฝั่งขวาเพื่อหมุนกล้อง":"WASD เดิน • Shift วิ่ง • Space กระโดด • ลากเมาส์หมุนกล้อง • E คุย/เก็บ",6e3),1500),setTimeout(()=>C("ไปคุยกับเอลินที่มีเครื่องหมาย ! เพื่อรับงานวันนี้",5e3),8200))},700),Cn}function hn(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(Gg[i]||"")+"</svg>"}var Gg={backpack:"<path d='M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z'/> <path d='M8 10h8'/> <path d='M8 18h8'/> <path d='M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6'/> <path d='M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2'/>",bomb:"<circle cx='11' cy='13' r='9'/> <path d='M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95'/> <path d='m22 2-1.5 1.5'/>",camera:"<path d='M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z'/> <circle cx='12' cy='13' r='3'/>","chevrons-up":"<path d='m17 11-5-5-5 5'/> <path d='m17 18-5-5-5 5'/>","circle-check":"<circle cx='12' cy='12' r='10'/> <path d='m9 12 2 2 4-4'/>",coffee:"<path d='M10 2v2'/> <path d='M14 2v2'/> <path d='M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1'/> <path d='M6 2v2'/>","cooking-pot":"<path d='M2 12h20'/> <path d='M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8'/> <path d='m4 8 16-4'/> <path d='m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8'/>",croissant:"<path d='m4.6 13.11 5.79-3.21c1.89-1.05 4.79 1.78 3.71 3.71l-3.22 5.81C8.8 23.16.79 15.23 4.6 13.11Z'/> <path d='m10.5 9.5-1-2.29C9.2 6.48 8.8 6 8 6H4.5C2.79 6 2 6.5 2 8.5a7.71 7.71 0 0 0 2 4.83'/> <path d='M8 6c0-1.55.24-4-2-4-2 0-2.5 2.17-2.5 4'/> <path d='m14.5 13.5 2.29 1c.73.3 1.21.7 1.21 1.5v3.5c0 1.71-.5 2.5-2.5 2.5a7.71 7.71 0 0 1-4.83-2'/> <path d='M18 16c1.55 0 4-.24 4 2 0 2-2.17 2.5-4 2.5'/>","cup-soda":"<path d='m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8'/> <path d='M5 8h14'/> <path d='M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0'/> <path d='m12 8 1-6h2'/>",fish:"<path d='M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z'/> <path d='M18 12v.5'/> <path d='M16 17.93a9.77 9.77 0 0 1 0-11.86'/> <path d='M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33'/> <path d='M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4'/> <path d='m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98'/>","fish-symbol":"<path d='M2 16s9-15 20-4C11 23 2 8 2 8'/>",flame:"<path d='M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z'/>","flower-2":"<path d='M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1'/> <circle cx='12' cy='8' r='2'/> <path d='M12 10v12'/> <path d='M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z'/> <path d='M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z'/>",gem:"<path d='M6 3h12l4 6-10 13L2 9Z'/> <path d='M11 3 8 9l4 13 4-13-3-6'/> <path d='M2 9h20'/>",gift:"<rect x='3' y='8' width='18' height='4' rx='1'/> <path d='M12 8v13'/> <path d='M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7'/> <path d='M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5'/>",hand:"<path d='M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2'/> <path d='M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2'/> <path d='M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8'/> <path d='M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'/>",heart:"<path d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'/>",lock:"<rect width='18' height='11' x='3' y='11' rx='2' ry='2'/> <path d='M7 11V7a5 5 0 0 1 10 0v4'/>","log-out":"<path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'/> <polyline points='16 17 21 12 16 7'/> <line x1='21' x2='9' y1='12' y2='12'/>","map-pin":"<path d='M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0'/> <circle cx='12' cy='10' r='3'/>","message-circle":"<path d='M7.9 20A9 9 0 1 0 4 16.1L2 22Z'/>",navigation:"<polygon points='3 11 22 2 13 21 11 13 3 11'/>","paw-print":"<circle cx='11' cy='4' r='2'/> <circle cx='18' cy='8' r='2'/> <circle cx='20' cy='16' r='2'/> <path d='M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z'/>",plus:"<path d='M5 12h14'/> <path d='M12 5v14'/>",scroll:"<path d='M19 17V5a2 2 0 0 0-2-2H4'/> <path d='M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3'/>","scroll-text":"<path d='M15 12h-5'/> <path d='M15 8h-5'/> <path d='M19 17V5a2 2 0 0 0-2-2H4'/> <path d='M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3'/>",settings:"<path d='M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'/> <circle cx='12' cy='12' r='3'/>",shield:"<path d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'/>",shirt:"<path d='M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z'/>",soup:"<path d='M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z'/> <path d='M7 21h10'/> <path d='M19.5 12 22 6'/> <path d='M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62'/> <path d='M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62'/> <path d='M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62'/>",star:"<path d='M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z'/>",store:"<path d='m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7'/> <path d='M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8'/> <path d='M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4'/> <path d='M2 7h20'/> <path d='M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7'/>",swords:"<polyline points='14.5 17.5 3 6 3 3 6 3 17.5 14.5'/> <line x1='13' x2='19' y1='19' y2='13'/> <line x1='16' x2='20' y1='16' y2='20'/> <line x1='19' x2='21' y1='21' y2='19'/> <polyline points='14.5 6.5 18 3 21 3 21 6 17.5 9.5'/> <line x1='5' x2='9' y1='14' y2='18'/> <line x1='7' x2='4' y1='17' y2='20'/> <line x1='3' x2='5' y1='19' y2='21'/>",wand:"<path d='M15 4V2'/> <path d='M15 16v-2'/> <path d='M8 9h2'/> <path d='M20 9h2'/> <path d='M17.8 11.8 19 13'/> <path d='M15 9h.01'/> <path d='M17.8 6.2 19 5'/> <path d='m3 21 9-9'/> <path d='M12.2 6.2 11 5'/>","wand-sparkles":"<path d='m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72'/> <path d='m14 7 3 3'/> <path d='M5 6v4'/> <path d='M19 14v4'/> <path d='M10 2v2'/> <path d='M7 8H3'/> <path d='M21 16h-4'/> <path d='M11 3H9'/>",wind:"<path d='M12.8 19.6A2 2 0 1 0 14 16H2'/> <path d='M17.5 8a2.5 2.5 0 1 1 2 4H2'/> <path d='M9.8 4.4A2 2 0 1 1 11 8H2'/>",x:"<path d='M18 6 6 18'/> <path d='m6 6 12 12'/>"};function Xg(){let i=null,t=null,e=0,n=!0,s=0,r=[0,2,4,7,9,12,14,16],a=[0,-3,5,7],o=()=>{if(i)return i;try{i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=0,t.connect(i.destination)}catch{}return i},l=(u,h,f,d,v="sine",y=t)=>{let m=i.createOscillator(),p=i.createGain();return m.type=v,m.frequency.value=u,p.gain.setValueAtTime(0,h),p.gain.linearRampToValueAtTime(d,h+.012),p.gain.exponentialRampToValueAtTime(1e-4,h+f),m.connect(p),p.connect(y),m.start(h),m.stop(h+f+.05),m},c=()=>{if(!i||!n||i.state!=="running")return;let u=i.currentTime+.05,h=a[(s/8|0)%4],f=d=>261.6*Math.pow(2,d/12);if(s%8===0&&(l(f(h-12),u,3.4,.1),l(f(h-5),u,3.4,.05)),s%2===0||Math.random()<.35){let d=h+r[Math.random()*r.length|0];l(f(d+12),u,1.3,.075,"triangle"),l(f(d+24),u,.7,.018)}s++};return{wake(){o()&&i.state!=="running"&&i.resume().catch(()=>{}),e||(e=setInterval(c,430)),t&&t.gain.setTargetAtTime(n?.5:0,i.currentTime,.4)},on(u){n=u,t&&t.gain.setTargetAtTime(u?.5:0,i.currentTime,.2),i&&!u?setTimeout(()=>{!n&&i&&i.suspend().catch(()=>{})},700):i&&u&&i.resume().catch(()=>{})},stop(){clearInterval(e),n=!1,i&&i.close().catch(()=>{}),i=null},fx(u){if(!i||i.state!=="running")return;let h=i.currentTime,f=i.destination,d=(v,y,m,p,T)=>{l(v,h,m,p,T,f).frequency.exponentialRampToValueAtTime(y,h+m)};u==="jump"?d(300,620,.16,.05,"sine"):u==="swing"?d(900,260,.12,.035,"triangle"):u==="hit"?d(420,130,.12,.08,"square"):u==="dash"?d(700,1500,.14,.035,"sine"):u==="ouch"?d(260,110,.25,.09,"sawtooth"):u==="boom"?(d(160,50,.5,.16,"sine"),d(1200,300,.35,.05,"triangle")):u==="pick"?[0,4,7].forEach((v,y)=>l(784*Math.pow(2,v/12),h+y*.05,.2,.045,"triangle",f)):u==="coin"?[0,5].forEach((v,y)=>l(988*Math.pow(2,v/12),h+y*.07,.3,.05,"triangle",f)):u==="ok"?[0,4,7,12].forEach((v,y)=>l(523*Math.pow(2,v/12),h+y*.07,.35,.05,"triangle",f)):u==="up"?[0,4,7,12,16,19].forEach((v,y)=>l(523*Math.pow(2,v/12),h+y*.08,.6,.06,"triangle",f)):u==="talk"?[0,3,1].forEach((v,y)=>l(520+v*60,h+y*.07,.08,.03,"sine",f)):u==="tap"&&l(660,h,.07,.035,"sine",f)}}}var qg=`body:has(#rwWld:not(.hid)) :is(main,#rwPet,#rwPetBub,#rwWcOrb,#rwQOrb,#rwEvBub,#rwFanD,.fb-floating-nav,#mobileHeader){visibility:hidden!important}#rwWld{position:fixed;inset:0;z-index:9900;background:#0e0f12;color:#fff;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:inherit;--gl:rgba(24,26,31,.62);--ed:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.2);transition:opacity .35s;--t:env(safe-area-inset-top);--b:env(safe-area-inset-bottom);--l:env(safe-area-inset-left);--r:env(safe-area-inset-right)}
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
#rwWld .tips{position:absolute;left:50%;bottom:calc(228px + var(--b));translate:-50% 0;width:max-content;max-width:86vw;padding:9px 18px;border-radius:24px;font-size:15px;line-height:1.4;text-align:center;background:rgba(24,26,31,.84);box-shadow:var(--ed);opacity:0;transform:translateY(8px);transition:.25s;pointer-events:none}#rwWld .tips.on{opacity:1;transform:none}#rwWld.pc .tips{bottom:60px}
#rwWld .fx{position:absolute;inset:0;pointer-events:none;overflow:hidden}#rwWld .fx span{position:absolute;left:0;top:0;font-weight:800;font-size:19px;white-space:nowrap;text-shadow:0 0 4px #000,0 2px 3px rgba(0,0,0,.8)}#rwWld .fx .pet{color:#ffe08a}#rwWld .fx .bad{color:#ff8b9f}#rwWld .fx .xp{color:#a9d2ff;font-size:14px}#rwWld .fx .it{color:#b9ffd9;font-size:15px}#rwWld .fx .rw{color:#ffd166;font-size:17px}
#rwWld .fade{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(circle at 50% 42%,#2a2e3b,#0e0f12 72%);opacity:0;pointer-events:none;transition:opacity .6s}#rwWld .fade.on{opacity:1;pointer-events:auto}#rwWld .ld{text-align:center;padding:0 24px}#rwWld .ld u{display:block;width:74px;height:74px;margin:0 auto 18px;border-radius:50%;background:conic-gradient(#c4b5fd,#7dd3fc,#ffd166,#c4b5fd);-webkit-mask:radial-gradient(circle,transparent 54%,#000 56%);mask:radial-gradient(circle,transparent 54%,#000 56%);animation:rwWs 1.1s linear infinite}@keyframes rwWs{to{rotate:360deg}}#rwWld .ld b{display:block;font-size:26px}#rwWld .ld span{font-size:15px;color:#d5dae4}#rwWld.ow::after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 90px rgba(255,60,90,.65)}#rwWld.ph>*:not(canvas){visibility:hidden}
@media(max-height:480px){#rwWld .map{width:78px;height:78px}#rwWld .side{top:calc(10px + var(--t));right:calc(100px + var(--r));flex-direction:row}#rwWld .arw{top:calc(66px + var(--t))}#rwWld .boss{top:calc(100px + var(--t))}#rwWld .tips{bottom:24px}#rwWld .zone{top:20%}}
@media(min-width:760px) and (min-height:481px){#rwWld .map{width:140px;height:140px}#rwWld .side{top:calc(164px + var(--t))}#rwWld .arw{top:calc(20px + var(--t))}#rwWld .boss{top:calc(66px + var(--t))}#rwWld .br{width:170px}#rwWld .nm{max-width:170px}}
@media(prefers-reduced-motion:reduce){#rwWld .zone.on{animation-duration:2.8s}#rwWld .dlg{transition:opacity .2s}}`;export{gx as start};
