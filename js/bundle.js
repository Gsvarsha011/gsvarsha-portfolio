(()=>{var va="169";var Sl=1,vn=2,un=3,Dn=0,wt=1;var Kn=100;var _a=204,ya=205;var bl=0,wc=1,Sc=2,Rn=0,bc=1,Ec=2,Tc=3,Pc=4,Rc=5,Cc=6,_n=7;var El=300,Ei=301,Ti=302,xa=303,Ma=304,ys=306,wa=1e3,Qi=1001,Sa=1002,Nt=1003,Dc=1004;var mr=1005;var $t=1006,Os=1007;var Mi=1008;var fn=1009,Tl=1010,Pl=1011,er=1012,jo=1013,ei=1014,pn=1015,lr=1016,qo=1017,Yo=1018,Pi=1020,Rl=35902,Cl=1021,Dl=1022,qt=1023,Il=1024,Ll=1025,tr=1026,Ri=1027,Ul=1028,Zo=1029,Nl=1030,Jo=1031;var Ko=1033,Wr=33776,Xr=33777,jr=33778,qr=33779,ba=35840,Ea=35841,Ta=35842,Pa=35843,Ra=36196,Ca=37492,Da=37496,Ia=37808,La=37809,Ua=37810,Na=37811,Oa=37812,Ba=37813,Fa=37814,za=37815,Ha=37816,ka=37817,Ga=37818,Va=37819,Wa=37820,Xa=37821,Yr=36492,ja=36494,qa=36495,Ol=36283,Ya=36284,Za=36285,Ja=36286;var Kr=2300,Ka=2301,Bs=2302,bA=2400,EA=2401,TA=2402;var xi="",at="srgb",Fn="srgb-linear",$o="display-p3",xs="display-p3-linear",$r="linear",Ze="srgb",Qr="rec709",es="p3";var Ai=7680;var Bl=515;var PA=35044;var RA="300 es",Ci=2e3,ts=2001,In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zr=Math.PI/180,$a=180/Math.PI;function Bi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(mt[255&r]+mt[r>>8&255]+mt[r>>16&255]+mt[r>>24&255]+"-"+mt[255&e]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[63&t|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[255&n]+mt[n>>8&255]+mt[n>>16&255]+mt[n>>24&255]).toLowerCase()}function pt(r,e,t){return Math.max(e,Math.min(t,r))}function Ic(r,e){return(r%e+e)%e}function Fs(r,e,t){return(1-t)*r+t*e}function Gi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Ae=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class r{constructor(e,t,n,i,s,a,o,A,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,A,l)}set(e,t,n,i,s,a,o,A,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=A,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],f=n[8],_=i[0],m=i[3],p=i[6],y=i[1],v=i[4],g=i[7],w=i[2],S=i[5],E=i[8];return s[0]=a*_+o*y+A*w,s[3]=a*m+o*v+A*S,s[6]=a*p+o*g+A*E,s[1]=l*_+c*y+u*w,s[4]=l*m+c*v+u*S,s[7]=l*p+c*g+u*E,s[2]=h*_+d*y+f*w,s[5]=h*m+d*v+f*S,s[8]=h*p+d*g+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*s*c+n*o*A+i*s*l-i*a*A}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=c*a-o*l,h=o*A-c*s,d=l*s-a*A,f=t*u+n*h+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(i*l-c*n)*_,e[2]=(o*n-i*a)*_,e[3]=h*_,e[4]=(c*t-i*A)*_,e[5]=(i*s-o*t)*_,e[6]=d*_,e[7]=(n*A-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let A=Math.cos(s),l=Math.sin(s);return this.set(n*A,n*l,-n*(A*a+l*o)+a+e,-i*l,i*A,-i*(-l*a+A*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zs.makeScale(e,t)),this}rotate(e){return this.premultiply(zs.makeRotation(-e)),this}translate(e,t){return this.premultiply(zs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zs=new Le;function Fl(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ns(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Lc(){let r=ns("canvas");return r.style.display="block",r}var CA={};function Jr(r){r in CA||(CA[r]=!0,console.warn(r))}var DA=new Le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),IA=new Le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Vi={[Fn]:{transfer:$r,primaries:Qr,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[at]:{transfer:Ze,primaries:Qr,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[xs]:{transfer:$r,primaries:es,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(IA),fromReference:r=>r.applyMatrix3(DA)},[$o]:{transfer:Ze,primaries:es,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(IA),fromReference:r=>r.applyMatrix3(DA).convertLinearToSRGB()}},Uc=new Set([Fn,xs]),We={enabled:!0,_workingColorSpace:Fn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Uc.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Vi[e].toReference;return(0,Vi[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Vi[r].primaries},getTransfer:function(r){return r===xi?$r:Vi[r].transfer},getLuminanceCoefficients:function(r,e=this._workingColorSpace){return r.fromArray(Vi[e].luminanceCoefficients)}};function Si(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Hs(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var li,Qa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{li===void 0&&(li=ns("canvas")),li.width=e.width,li.height=e.height;let n=li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Si(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Si(t[n]/255)):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nc=0,is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nc++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ks(i[a].image)):s.push(ks(i[a]))}else s=ks(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ks(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Qa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Oc=0,Pt=class r extends In{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=qt,A=fn,l=r.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oc++}),this.uuid=Bi(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=A,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wa:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case wa:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null,Pt.DEFAULT_MAPPING=El,Pt.DEFAULT_ANISOTROPY=1;var je=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],d=A[5],f=A[9],_=A[2],m=A[6],p=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+_)<.1&&Math.abs(f+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,g=(d+1)/2,w=(p+1)/2,S=(c+h)/4,E=(u+_)/4,U=(f+m)/4;return v>g&&v>w?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=S/n,s=E/n):g>w?g<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(g),n=S/i,s=U/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=E/s,i=U/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-f)*(m-f)+(u-_)*(u-_)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(u-_)/y,this.z=(h-c)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends In{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Pt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new is(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rs=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let A=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[a+0],d=s[a+1],f=s[a+2],_=s[a+3];if(o===0)return e[t+0]=A,e[t+1]=l,e[t+2]=c,void(e[t+3]=u);if(o===1)return e[t+0]=h,e[t+1]=d,e[t+2]=f,void(e[t+3]=_);if(u!==_||A!==h||l!==d||c!==f){let m=1-o,p=A*h+l*d+c*f+u*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),S=Math.atan2(w,p*y);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w}let g=o*y;if(A=A*m+h*g,l=l*m+d*g,c=c*m+f*g,u=u*m+_*g,m===1-o){let w=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=w,l*=w,c*=w,u*=w}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],A=n[i+1],l=n[i+2],c=n[i+3],u=s[a],h=s[a+1],d=s[a+2],f=s[a+3];return e[t]=o*f+c*u+A*d-l*h,e[t+1]=A*f+c*h+l*u-o*d,e[t+2]=l*f+c*d+o*h-A*u,e[t+3]=c*f-o*u-A*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,A=Math.sin,l=o(n/2),c=o(i/2),u=o(s/2),h=A(n/2),d=A(i/2),f=A(s/2);switch(a){case"XYZ":this._x=h*c*u+l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u-h*d*f;break;case"YXZ":this._x=h*c*u+l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u+h*d*f;break;case"ZXY":this._x=h*c*u-l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u-h*d*f;break;case"ZYX":this._x=h*c*u-l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u+h*d*f;break;case"YZX":this._x=h*c*u+l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u-h*d*f;break;case"XZY":this._x=h*c*u-l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u+h*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-A)*d,this._y=(s-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-A)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(A+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+l)/d,this._y=(A+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+i*l-s*A,this._y=i*c+a*A+s*o-n*l,this._z=s*c+a*l+n*A-i*o,this._w=a*c-n*o-i*A-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let A=1-o*o;if(A<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(A),c=Math.atan2(l,o),u=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(LA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(LA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,A=e.w,l=2*(a*i-o*n),c=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+A*l+a*u-o*c,this.y=n+A*c+o*l-s*u,this.z=i+A*u+s*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,A=t.z;return this.x=i*A-s*o,this.y=s*a-n*A,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gs.copy(this).projectOnVector(e),this.sub(Gs)}reflect(e){return this.sub(Gs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gs=new T,LA=new Bt,Qt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wt):Wt.fromBufferAttribute(s,a),Wt.applyMatrix4(e.matrixWorld),this.expandByPoint(Wt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(e.matrixWorld),this.union(gr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wt),Wt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wi),vr.subVectors(this.max,Wi),ci.subVectors(e.a,Wi),hi.subVectors(e.b,Wi),ui.subVectors(e.c,Wi),Mn.subVectors(hi,ci),wn.subVectors(ui,hi),Wn.subVectors(ci,ui);let t=[0,-Mn.z,Mn.y,0,-wn.z,wn.y,0,-Wn.z,Wn.y,Mn.z,0,-Mn.x,wn.z,0,-wn.x,Wn.z,0,-Wn.x,-Mn.y,Mn.x,0,-wn.y,wn.x,0,-Wn.y,Wn.x,0];return!!Vs(t,ci,hi,ui,vr)&&(t=[1,0,0,0,1,0,0,0,1],!!Vs(t,ci,hi,ui,vr)&&(_r.crossVectors(Mn,wn),t=[_r.x,_r.y,_r.z],Vs(t,ci,hi,ui,vr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Wt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(on)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},on=[new T,new T,new T,new T,new T,new T,new T,new T],Wt=new T,gr=new Qt,ci=new T,hi=new T,ui=new T,Mn=new T,wn=new T,Wn=new T,Wi=new T,vr=new T,_r=new T,Xn=new T;function Vs(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Xn.fromArray(r,s);let o=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),A=e.dot(Xn),l=t.dot(Xn),c=n.dot(Xn);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>o)return!1}return!0}var Bc=new Qt,Xi=new T,Ws=new T,en=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bc.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xi.subVectors(e,this.center);let t=Xi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Xi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ws.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xi.copy(e.center).add(Ws)),this.expandByPoint(Xi.copy(e.center).sub(Ws))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},An=new T,Xs=new T,yr=new T,Sn=new T,js=new T,xr=new T,qs=new T,Di=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xs.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),Sn.copy(this.origin).sub(Xs);let s=.5*e.distanceTo(t),a=-this.direction.dot(yr),o=Sn.dot(this.direction),A=-Sn.dot(yr),l=Sn.lengthSq(),c=Math.abs(1-a*a),u,h,d,f;if(c>0)if(u=a*A-o,h=a*o-A,f=s*c,u>=0)if(h>=-f)if(h<=f){let _=1/c;u*=_,h*=_,d=u*(u+a*h+2*o)+h*(a*u+h+2*A)+l}else h=s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+l;else h=-s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+l;else h<=-f?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-A),s),d=-u*u+h*(h+2*A)+l):h<=f?(u=0,h=Math.min(Math.max(-s,-A),s),d=h*(h+2*A)+l):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-A),s),d=-u*u+h*(h+2*A)+l);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xs).addScaledVector(yr,h),d}intersectSphere(e,t){An.subVectors(e.center,this.origin);let n=An.dot(this.direction),i=An.dot(An)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,A=n+a;return A<0?null:o<0?this.at(A,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),c>=0?(s=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||o>i?null:((o>n||n!=n)&&(n=o),(A<i||i!=i)&&(i=A),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,i,s){js.subVectors(t,e),xr.subVectors(n,e),qs.crossVectors(js,xr);let a,o=this.direction.dot(qs);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Sn.subVectors(this.origin,e);let A=a*this.direction.dot(xr.crossVectors(Sn,xr));if(A<0)return null;let l=a*this.direction.dot(js.cross(Sn));if(l<0||A+l>o)return null;let c=-a*Sn.dot(qs);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class r{constructor(e,t,n,i,s,a,o,A,l,c,u,h,d,f,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,A,l,c,u,h,d,f,_,m)}set(e,t,n,i,s,a,o,A,l,c,u,h,d,f,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=A,p[2]=l,p[6]=c,p[10]=u,p[14]=h,p[3]=d,p[7]=f,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/di.setFromMatrixColumn(e,0).length(),s=1/di.setFromMatrixColumn(e,1).length(),a=1/di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),A=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*c,d=a*u,f=o*c,_=o*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=d+f*l,t[5]=h-_*l,t[9]=-o*A,t[2]=_-h*l,t[6]=f+d*l,t[10]=a*A}else if(e.order==="YXZ"){let h=A*c,d=A*u,f=l*c,_=l*u;t[0]=h+_*o,t[4]=f*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=d*o-f,t[6]=_+h*o,t[10]=a*A}else if(e.order==="ZXY"){let h=A*c,d=A*u,f=l*c,_=l*u;t[0]=h-_*o,t[4]=-a*u,t[8]=f+d*o,t[1]=d+f*o,t[5]=a*c,t[9]=_-h*o,t[2]=-a*l,t[6]=o,t[10]=a*A}else if(e.order==="ZYX"){let h=a*c,d=a*u,f=o*c,_=o*u;t[0]=A*c,t[4]=f*l-d,t[8]=h*l+_,t[1]=A*u,t[5]=_*l+h,t[9]=d*l-f,t[2]=-l,t[6]=o*A,t[10]=a*A}else if(e.order==="YZX"){let h=a*A,d=a*l,f=o*A,_=o*l;t[0]=A*c,t[4]=_-h*u,t[8]=f*u+d,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*u+f,t[10]=h-_*u}else if(e.order==="XZY"){let h=a*A,d=a*l,f=o*A,_=o*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+_,t[5]=a*c,t[9]=d*u-f,t[2]=f*u-d,t[6]=o*c,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fc,e,zc)}lookAt(e,t,n){let i=this.elements;return Et.subVectors(e,t),Et.lengthSq()===0&&(Et.z=1),Et.normalize(),bn.crossVectors(n,Et),bn.lengthSq()===0&&(Math.abs(n.z)===1?Et.x+=1e-4:Et.z+=1e-4,Et.normalize(),bn.crossVectors(n,Et)),bn.normalize(),Mr.crossVectors(Et,bn),i[0]=bn.x,i[4]=Mr.x,i[8]=Et.x,i[1]=bn.y,i[5]=Mr.y,i[9]=Et.y,i[2]=bn.z,i[6]=Mr.z,i[10]=Et.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],f=n[2],_=n[6],m=n[10],p=n[14],y=n[3],v=n[7],g=n[11],w=n[15],S=i[0],E=i[4],U=i[8],L=i[12],O=i[1],X=i[5],G=i[9],q=i[13],B=i[2],F=i[6],Y=i[10],ne=i[14],te=i[3],oe=i[7],le=i[11],ie=i[15];return s[0]=a*S+o*O+A*B+l*te,s[4]=a*E+o*X+A*F+l*oe,s[8]=a*U+o*G+A*Y+l*le,s[12]=a*L+o*q+A*ne+l*ie,s[1]=c*S+u*O+h*B+d*te,s[5]=c*E+u*X+h*F+d*oe,s[9]=c*U+u*G+h*Y+d*le,s[13]=c*L+u*q+h*ne+d*ie,s[2]=f*S+_*O+m*B+p*te,s[6]=f*E+_*X+m*F+p*oe,s[10]=f*U+_*G+m*Y+p*le,s[14]=f*L+_*q+m*ne+p*ie,s[3]=y*S+v*O+g*B+w*te,s[7]=y*E+v*X+g*F+w*oe,s[11]=y*U+v*G+g*Y+w*le,s[15]=y*L+v*q+g*ne+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],d=e[14];return e[3]*(+s*A*u-i*l*u-s*o*h+n*l*h+i*o*d-n*A*d)+e[7]*(+t*A*d-t*l*h+s*a*h-i*a*d+i*l*c-s*A*c)+e[11]*(+t*l*u-t*o*d-s*a*u+n*a*d+s*o*c-n*l*c)+e[15]*(-i*o*c-t*A*u+t*o*h+i*a*u-n*a*h+n*A*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],d=e[11],f=e[12],_=e[13],m=e[14],p=e[15],y=u*m*l-_*h*l+_*A*d-o*m*d-u*A*p+o*h*p,v=f*h*l-c*m*l-f*A*d+a*m*d+c*A*p-a*h*p,g=c*_*l-f*u*l+f*o*d-a*_*d-c*o*p+a*u*p,w=f*u*A-c*_*A-f*o*h+a*_*h+c*o*m-a*u*m,S=t*y+n*v+i*g+s*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=y*E,e[1]=(_*h*s-u*m*s-_*i*d+n*m*d+u*i*p-n*h*p)*E,e[2]=(o*m*s-_*A*s+_*i*l-n*m*l-o*i*p+n*A*p)*E,e[3]=(u*A*s-o*h*s-u*i*l+n*h*l+o*i*d-n*A*d)*E,e[4]=v*E,e[5]=(c*m*s-f*h*s+f*i*d-t*m*d-c*i*p+t*h*p)*E,e[6]=(f*A*s-a*m*s-f*i*l+t*m*l+a*i*p-t*A*p)*E,e[7]=(a*h*s-c*A*s+c*i*l-t*h*l-a*i*d+t*A*d)*E,e[8]=g*E,e[9]=(f*u*s-c*_*s-f*n*d+t*_*d+c*n*p-t*u*p)*E,e[10]=(a*_*s-f*o*s+f*n*l-t*_*l-a*n*p+t*o*p)*E,e[11]=(c*o*s-a*u*s-c*n*l+t*u*l+a*n*d-t*o*d)*E,e[12]=w*E,e[13]=(c*_*i-f*u*i+f*n*h-t*_*h-c*n*m+t*u*m)*E,e[14]=(f*o*i-a*_*i-f*n*A+t*_*A+a*n*m-t*o*m)*E,e[15]=(a*u*i-c*o*i+c*n*A-t*u*A-a*n*h+t*o*h)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,A=e.z,l=s*a,c=s*o;return this.set(l*a+n,l*o-i*A,l*A+i*o,0,l*o+i*A,c*o+n,c*A-i*a,0,l*A-i*o,c*A+i*a,s*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,A=t._w,l=s+s,c=a+a,u=o+o,h=s*l,d=s*c,f=s*u,_=a*c,m=a*u,p=o*u,y=A*l,v=A*c,g=A*u,w=n.x,S=n.y,E=n.z;return i[0]=(1-(_+p))*w,i[1]=(d+g)*w,i[2]=(f-v)*w,i[3]=0,i[4]=(d-g)*S,i[5]=(1-(h+p))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(f+v)*E,i[9]=(m-y)*E,i[10]=(1-(h+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=di.set(i[0],i[1],i[2]).length(),a=di.set(i[4],i[5],i[6]).length(),o=di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Xt.copy(this);let A=1/s,l=1/a,c=1/o;return Xt.elements[0]*=A,Xt.elements[1]*=A,Xt.elements[2]*=A,Xt.elements[4]*=l,Xt.elements[5]*=l,Xt.elements[6]*=l,Xt.elements[8]*=c,Xt.elements[9]*=c,Xt.elements[10]*=c,t.setFromRotationMatrix(Xt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let A=this.elements,l=2*s/(t-e),c=2*s/(n-i),u=(t+e)/(t-e),h=(n+i)/(n-i),d,f;if(o===Ci)d=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==ts)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-s),f=-a*s/(a-s)}return A[0]=l,A[4]=0,A[8]=u,A[12]=0,A[1]=0,A[5]=c,A[9]=h,A[13]=0,A[2]=0,A[6]=0,A[10]=d,A[14]=f,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let A=this.elements,l=1/(t-e),c=1/(n-i),u=1/(a-s),h=(t+e)*l,d=(n+i)*c,f,_;if(o===Ci)f=(a+s)*u,_=-2*u;else{if(o!==ts)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,_=-1*u}return A[0]=2*l,A[4]=0,A[8]=0,A[12]=-h,A[1]=0,A[5]=2*c,A[9]=0,A[13]=-d,A[2]=0,A[6]=0,A[10]=_,A[14]=-f,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},di=new T,Xt=new De,Fc=new T(0,0,0),zc=new T(1,1,1),bn=new T,Mr=new T,Et=new T,UA=new De,NA=new Bt,tn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],A=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(A,s));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(A,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return UA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(UA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return NA.setFromEuler(this),this.setFromQuaternion(NA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Hc=0,OA=new T,pi=new Bt,ln=new De,wr=new T,ji=new T,kc=new T,Gc=new Bt,BA=new T(1,0,0),FA=new T(0,1,0),zA=new T(0,0,1),HA={type:"added"},Vc={type:"removed"},fi={type:"childadded",child:null},Ys={type:"childremoved",child:null},yt=class r extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new T,t=new tn,n=new Bt,i=new T(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Le}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.multiply(pi),this}rotateOnWorldAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.premultiply(pi),this}rotateX(e){return this.rotateOnAxis(BA,e)}rotateY(e){return this.rotateOnAxis(FA,e)}rotateZ(e){return this.rotateOnAxis(zA,e)}translateOnAxis(e,t){return OA.copy(e).applyQuaternion(this.quaternion),this.position.add(OA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(BA,e)}translateY(e){return this.translateOnAxis(FA,e)}translateZ(e){return this.translateOnAxis(zA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(ji,wr,this.up):ln.lookAt(wr,ji,this.up),this.quaternion.setFromRotationMatrix(ln),i&&(ln.extractRotation(i.matrixWorld),pi.setFromRotationMatrix(ln),this.quaternion.premultiply(pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(HA),fi.child=e,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vc),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(HA),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,kc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Gc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(e)),A.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];s(e.shapes,u)}else s(e.shapes,A)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,l=this.material.length;A<l;A++)o.push(s(e.materials,this.material[A]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];i.animations.push(s(e.animations,A))}}if(t){let o=a(e.geometries),A=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let A=[];for(let l in o){let c=o[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new T(0,1,0),yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=new T,cn=new T,Zs=new T,hn=new T,mi=new T,gi=new T,kA=new T,Js=new T,Ks=new T,$s=new T,Qs=new je,ea=new je,ta=new je,Pn=class r{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),jt.subVectors(e,t),i.cross(jt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){jt.subVectors(i,t),cn.subVectors(n,t),Zs.subVectors(e,t);let a=jt.dot(jt),o=jt.dot(cn),A=jt.dot(Zs),l=cn.dot(cn),c=cn.dot(Zs),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*A-o*c)*h,f=(a*c-o*A)*h;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hn)!==null&&hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,t,n,i,s,a,o,A){return this.getBarycoord(e,t,n,i,hn)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(s,hn.x),A.addScaledVector(a,hn.y),A.addScaledVector(o,hn.z),A)}static getInterpolatedAttribute(e,t,n,i,s,a){return Qs.setScalar(0),ea.setScalar(0),ta.setScalar(0),Qs.fromBufferAttribute(e,t),ea.fromBufferAttribute(e,n),ta.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Qs,s.x),a.addScaledVector(ea,s.y),a.addScaledVector(ta,s.z),a}static isFrontFacing(e,t,n,i){return jt.subVectors(n,t),cn.subVectors(e,t),jt.cross(cn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),.5*jt.cross(cn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;mi.subVectors(i,n),gi.subVectors(s,n),Js.subVectors(e,n);let A=mi.dot(Js),l=gi.dot(Js);if(A<=0&&l<=0)return t.copy(n);Ks.subVectors(e,i);let c=mi.dot(Ks),u=gi.dot(Ks);if(c>=0&&u<=c)return t.copy(i);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0)return a=A/(A-c),t.copy(n).addScaledVector(mi,a);$s.subVectors(e,s);let d=mi.dot($s),f=gi.dot($s);if(f>=0&&d<=f)return t.copy(s);let _=d*l-A*f;if(_<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(gi,o);let m=c*f-d*u;if(m<=0&&u-c>=0&&d-f>=0)return kA.subVectors(s,i),o=(u-c)/(u-c+(d-f)),t.copy(i).addScaledVector(kA,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(n).addScaledVector(mi,a).addScaledVector(gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function na(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=We.workingColorSpace){if(e=Ic(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=na(a,s,e+1/3),this.g=na(a,s,e),this.b=na(a,s,e-1/3)}return We.toWorkingColorSpace(this,i),this}setStyle(e,t=at){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=zl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return We.fromWorkingColorSpace(gt.copy(this),e),65536*Math.round(pt(255*gt.r,0,255))+256*Math.round(pt(255*gt.g,0,255))+Math.round(pt(255*gt.b,0,255))}getHexString(e=at){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(gt.copy(this),t);let n=gt.r,i=gt.g,s=gt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),A,l,c=(o+a)/2;if(o===a)A=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:A=(i-s)/u+(i<s?6:0);break;case i:A=(s-n)/u+2;break;case s:A=(n-i)/u+4}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(gt.copy(this),t),e.r=gt.r,e.g=gt.g,e.b=gt.b,e}getStyle(e=at){We.fromWorkingColorSpace(gt.copy(this),e);let t=gt.r,n=gt.g,i=gt.b;return e!==at?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Sr);let n=Fs(En.h,Sr.h,t),i=Fs(En.s,Sr.s,t),s=Fs(En.l,Sr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gt=new Oe;Oe.NAMES=zl;var Wc=0,Ln=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=1,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=ya,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let A=s[o];delete A.metadata,a.push(A)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==ya&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ii=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Td=Xc();function Xc(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let A=0;A<256;++A){let l=A-127;l<-27?(n[A]=0,n[256|A]=32768,i[A]=24,i[256|A]=24):l<-14?(n[A]=1024>>-l-14,n[256|A]=1024>>-l-14|32768,i[A]=-l-1,i[256|A]=-l-1):l<=15?(n[A]=l+15<<10,n[256|A]=l+15<<10|32768,i[A]=13,i[256|A]=13):l<128?(n[A]=31744,n[256|A]=64512,i[A]=24,i[256|A]=24):(n[A]=31744,n[256|A]=64512,i[A]=13,i[256|A]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let A=1;A<1024;++A){let l=A<<13,c=0;for(;!(8388608&l);)l<<=1,c-=8388608;l&=-8388609,c+=947912704,s[A]=l|c}for(let A=1024;A<2048;++A)s[A]=939524096+(A-1024<<13);for(let A=1;A<31;++A)a[A]=A<<23;a[31]=1199570944,a[32]=2147483648;for(let A=33;A<63;++A)a[A]=2147483648+(A-32<<23);a[63]=3347054592;for(let A=1;A<64;++A)A!==32&&(o[A]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var ot=new T,br=new Ae,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=PA,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix3(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix4(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyNormalMatrix(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.transformDirection(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==PA&&(e.usage=this.usage),e}};var as=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Se=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},jc=0,Ut=new De,ia=new yt,vi=new T,Tt=new Qt,qi=new Qt,ut=new T,Qe=class r extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fl(e)?os:as)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Le().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ut.makeRotationFromQuaternion(e),this.applyMatrix4(Ut),this}rotateX(e){return Ut.makeRotationX(e),this.applyMatrix4(Ut),this}rotateY(e){return Ut.makeRotationY(e),this.applyMatrix4(Ut),this}rotateZ(e){return Ut.makeRotationZ(e),this.applyMatrix4(Ut),this}translate(e,t,n){return Ut.makeTranslation(e,t,n),this.applyMatrix4(Ut),this}scale(e,t,n){return Ut.makeScale(e,t,n),this.applyMatrix4(Ut),this}lookAt(e){return ia.lookAt(e),ia.updateMatrix(),this.applyMatrix4(ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Se(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Tt.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Tt.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Tt.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Tt.min),this.boundingBox.expandByPoint(Tt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let n=this.boundingSphere.center;if(Tt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];qi.setFromBufferAttribute(o),this.morphTargetsRelative?(ut.addVectors(Tt.min,qi.min),Tt.expandByPoint(ut),ut.addVectors(Tt.max,qi.max),Tt.expandByPoint(ut)):(Tt.expandByPoint(qi.min),Tt.expandByPoint(qi.max))}Tt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ut));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],A=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)ut.fromBufferAttribute(o,l),A&&(vi.fromBufferAttribute(e,l),ut.add(vi)),i=Math.max(i,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],A=[];for(let U=0;U<n.count;U++)o[U]=new T,A[U]=new T;let l=new T,c=new T,u=new T,h=new Ae,d=new Ae,f=new Ae,_=new T,m=new T;function p(U,L,O){l.fromBufferAttribute(n,U),c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,O),h.fromBufferAttribute(s,U),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,O),c.sub(l),u.sub(l),d.sub(h),f.sub(h);let X=1/(d.x*f.y-f.x*d.y);isFinite(X)&&(_.copy(c).multiplyScalar(f.y).addScaledVector(u,-d.y).multiplyScalar(X),m.copy(u).multiplyScalar(d.x).addScaledVector(c,-f.x).multiplyScalar(X),o[U].add(_),o[L].add(_),o[O].add(_),A[U].add(m),A[L].add(m),A[O].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,L=y.length;U<L;++U){let O=y[U],X=O.start;for(let G=X,q=X+O.count;G<q;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let v=new T,g=new T,w=new T,S=new T;function E(U){w.fromBufferAttribute(i,U),S.copy(w);let L=o[U];v.copy(L),v.sub(w.multiplyScalar(w.dot(L))).normalize(),g.crossVectors(S,L);let O=g.dot(A[U])<0?-1:1;a.setXYZW(U,v.x,v.y,v.z,O)}for(let U=0,L=y.length;U<L;++U){let O=y[U],X=O.start;for(let G=X,q=X+O.count;G<q;G+=3)E(e.getX(G+0)),E(e.getX(G+1)),E(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new T,s=new T,a=new T,o=new T,A=new T,l=new T,c=new T,u=new T;if(e)for(let h=0,d=e.count;h<d;h+=3){let f=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),c.subVectors(a,s),u.subVectors(i,s),c.cross(u),o.fromBufferAttribute(n,f),A.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(c),A.add(c),l.add(c),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(_,A.x,A.y,A.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(o,A){let l=o.array,c=o.itemSize,u=o.normalized,h=new l.constructor(A.length*c),d=0,f=0;for(let _=0,m=A.length;_<m;_++){d=o.isInterleavedBufferAttribute?A[_]*o.data.stride+o.offset:A[_]*c;for(let p=0;p<c;p++)h[f++]=l[d++]}return new Ot(h,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let A=e(i[o],n);t.setAttribute(o,A)}let s=this.morphAttributes;for(let o in s){let A=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let h=e(l[c],n);A.push(h)}t.morphAttributes[o]=A}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let i={},s=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(e.data))}c.length>0&&(i[A]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},GA=new De,jn=new Di,Er=new en,VA=new T,Tr=new T,Pr=new T,Rr=new T,ra=new T,Cr=new T,WA=new T,Dr=new T,Be=class extends yt{constructor(e=new Qe,t=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Cr.set(0,0,0);for(let A=0,l=s.length;A<l;A++){let c=o[A],u=s[A];c!==0&&(ra.fromBufferAttribute(u,e),a?Cr.addScaledVector(ra,c):Cr.addScaledVector(ra.sub(t),c))}t.add(Cr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),jn.copy(e.ray).recast(e.near),Er.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Er,VA)===null||jn.origin.distanceToSquared(VA)>(e.far-e.near)**2))return;GA.copy(s).invert(),jn.copy(e.ray).applyMatrix4(GA),n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,jn)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,A=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=h.length;f<_;f++){let m=h[f],p=a[m.materialIndex];for(let y=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));y<v;y+=3)i=Ir(this,p,e,n,l,c,u,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);f<_;f+=3)i=Ir(this,a,e,n,l,c,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(A!==void 0)if(Array.isArray(a))for(let f=0,_=h.length;f<_;f++){let m=h[f],p=a[m.materialIndex];for(let y=Math.max(m.start,d.start),v=Math.min(A.count,Math.min(m.start+m.count,d.start+d.count));y<v;y+=3)i=Ir(this,p,e,n,l,c,u,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,d.start),_=Math.min(A.count,d.start+d.count);f<_;f+=3)i=Ir(this,a,e,n,l,c,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Ir(r,e,t,n,i,s,a,o,A,l){r.getVertexPosition(o,Tr),r.getVertexPosition(A,Pr),r.getVertexPosition(l,Rr);let c=function(u,h,d,f,_,m,p,y){let v;if(v=h.side===wt?f.intersectTriangle(p,m,_,!0,y):f.intersectTriangle(_,m,p,h.side===Dn,y),v===null)return null;Dr.copy(y),Dr.applyMatrix4(u.matrixWorld);let g=d.ray.origin.distanceTo(Dr);return g<d.near||g>d.far?null:{distance:g,point:Dr.clone(),object:u}}(r,e,t,n,Tr,Pr,Rr,WA);if(c){let u=new T;Pn.getBarycoord(WA,Tr,Pr,Rr,u),i&&(c.uv=Pn.getInterpolatedAttribute(i,o,A,l,u,new Ae)),s&&(c.uv1=Pn.getInterpolatedAttribute(s,o,A,l,u,new Ae)),a&&(c.normal=Pn.getInterpolatedAttribute(a,o,A,l,u,new T),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:A,c:l,normal:new T,materialIndex:0};Pn.getNormal(Tr,Pr,Rr,h.normal),c.face=h,c.barycoord=u}return c}var Un=class r extends Qe{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let A=[],l=[],c=[],u=[],h=0,d=0;function f(_,m,p,y,v,g,w,S,E,U,L){let O=g/E,X=w/U,G=g/2,q=w/2,B=S/2,F=E+1,Y=U+1,ne=0,te=0,oe=new T;for(let le=0;le<Y;le++){let ie=le*X-q;for(let re=0;re<F;re++){let me=re*O-G;oe[_]=me*y,oe[m]=ie*v,oe[p]=B,l.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[p]=S>0?1:-1,c.push(oe.x,oe.y,oe.z),u.push(re/E),u.push(1-le/U),ne+=1}}for(let le=0;le<U;le++)for(let ie=0;ie<E;ie++){let re=h+ie+F*le,me=h+ie+F*(le+1),ue=h+(ie+1)+F*(le+1),R=h+(ie+1)+F*le;A.push(re,me,R),A.push(me,ue,R),te+=6}o.addGroup(d,te,L),d+=te,h+=ne}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(A),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Li(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function _t(r){let e={};for(let t=0;t<r.length;t++){let n=Li(r[t]);for(let i in n)e[i]=n[i]}return e}function Hl(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var qc={clone:Li,merge:_t},St=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gn=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tn=new T,XA=new Ae,jA=new Ae,it=class extends gn{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*$a*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Zr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*$a*Math.atan(Math.tan(.5*Zr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z)}getViewSize(e,t){return this.getViewBounds(e,XA,jA),t.subVectors(jA,XA)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Zr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/A,t-=a.offsetY*n/l,i*=a.width/A,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_i=-90,no=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new it(_i,1,e,t);i.layers=this.layers,this.add(i);let s=new it(_i,1,e,t);s.layers=this.layers,this.add(s);let a=new it(_i,1,e,t);a.layers=this.layers,this.add(a);let o=new it(_i,1,e,t);o.layers=this.layers,this.add(o);let A=new it(_i,1,e,t);A.layers=this.layers,this.add(A);let l=new it(_i,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,A]=t;for(let l of t)this.remove(l);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else{if(e!==ts)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,A),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},As=class extends Pt{constructor(e,t,n,i,s,a,o,A,l,c){super(e=e!==void 0?e:[],t=t!==void 0?t:Ei,n,i,s,a,o,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},io=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new As(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Un(5,5,5),s=new St({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:0});s.uniforms.tEquirect.value=t;let a=new Be(i,s),o=t.minFilter;return t.minFilter===Mi&&(t.minFilter=$t),new no(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},sa=new T,Yc=new T,Zc=new Le,dn=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sa.subVectors(n,t).cross(Yc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zc.getNormalMatrix(e),i=this.coplanarPoint(sa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qn=new en,Lr=new T,Ui=class{constructor(e=new dn,t=new dn,n=new dn,i=new dn,s=new dn,a=new dn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],A=i[3],l=i[4],c=i[5],u=i[6],h=i[7],d=i[8],f=i[9],_=i[10],m=i[11],p=i[12],y=i[13],v=i[14],g=i[15];if(n[0].setComponents(A-s,h-l,m-d,g-p).normalize(),n[1].setComponents(A+s,h+l,m+d,g+p).normalize(),n[2].setComponents(A+a,h+c,m+f,g+y).normalize(),n[3].setComponents(A-a,h-c,m-f,g-y).normalize(),n[4].setComponents(A-o,h-u,m-_,g-v).normalize(),t===Ci)n[5].setComponents(A+o,h+u,m+_,g+v).normalize();else{if(t!==ts)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,_,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Lr.x=i.normal.x>0?e.max.x:e.min.x,Lr.y=i.normal.y>0?e.max.y:e.min.y,Lr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kl(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Jc(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,function(s,a){let o=s.array,A=s.usage,l=o.byteLength,c=r.createBuffer(),u;if(r.bindBuffer(a,c),r.bufferData(a,o,A),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:c,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}}(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let A=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,A);else{l.sort((u,h)=>u.start-h.start);let c=0;for(let u=1;u<l.length;u++){let h=l[c],d=l[u];d.start<=h.start+h.count+1?h.count=Math.max(h.count,d.start+d.count-h.start):(++c,l[c]=d)}l.length=c+1;for(let u=0,h=l.length;u<h;u++){let d=l[u];r.bufferSubData(o,d.start*A.BYTES_PER_ELEMENT,A,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var vt=class r extends Qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),A=Math.floor(i),l=o+1,c=A+1,u=e/o,h=t/A,d=[],f=[],_=[],m=[];for(let p=0;p<c;p++){let y=p*h-a;for(let v=0;v<l;v++){let g=v*u-s;f.push(g,-y,0),_.push(0,0,1),m.push(v/o),m.push(1-p/A)}}for(let p=0;p<A;p++)for(let y=0;y<o;y++){let v=y+l*p,g=y+l*(p+1),w=y+1+l*(p+1),S=y+1+l*p;d.push(v,g,S),d.push(g,w,S)}this.setIndex(d),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ie={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},pe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Kt={basic:{uniforms:_t([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:_t([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:_t([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:_t([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:_t([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:_t([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:_t([pe.points,pe.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:_t([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:_t([pe.common,pe.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:_t([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:_t([pe.sprite,pe.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:_t([pe.common,pe.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:_t([pe.lights,pe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Kt.physical={uniforms:_t([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Ur={r:0,b:0,g:0},Yn=new tn,Kc=new De;function $c(r,e,t,n,i,s,a){let o=new Oe(0),A,l,c=s===!0?0:1,u=null,h=0,d=null;function f(m){let p=m.isScene===!0?m.background:null;return p&&p.isTexture&&(p=(m.backgroundBlurriness>0?t:e).get(p)),p}function _(m,p){m.getRGB(Ur,Hl(r)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(o,c)},render:function(m){let p=!1,y=f(m);y===null?_(o,c):y&&y.isColor&&(_(y,1),p=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||p)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,p){let y=f(p);y&&(y.isCubeTexture||y.mapping===ys)?(l===void 0&&(l=new Be(new Un(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Li(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,g,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Yn.copy(p.backgroundRotation),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kc.makeRotationFromEuler(Yn)),l.material.toneMapped=We.getTransfer(y.colorSpace)!==Ze,u===y&&h===y.version&&d===r.toneMapping||(l.material.needsUpdate=!0,u=y,h=y.version,d=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(A===void 0&&(A=new Be(new vt(2,2),new St({name:"BackgroundMaterial",uniforms:Li(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(A)),A.material.uniforms.t2D.value=y,A.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,A.material.toneMapped=We.getTransfer(y.colorSpace)!==Ze,y.matrixAutoUpdate===!0&&y.updateMatrix(),A.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&h===y.version&&d===r.toneMapping||(A.material.needsUpdate=!0,u=y,h=y.version,d=r.toneMapping),A.layers.enableAll(),m.unshift(A,A.geometry,A.material,0,0,null))}}}function Qc(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(p){return r.bindVertexArray(p)}function A(p){return r.deleteVertexArray(p)}function l(p){let y=[],v=[],g=[];for(let w=0;w<t;w++)y[w]=0,v[w]=0,g[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:v,attributeDivisors:g,object:p,attributes:{},index:null}}function c(){let p=s.newAttributes;for(let y=0,v=p.length;y<v;y++)p[y]=0}function u(p){h(p,0)}function h(p,y){let v=s.newAttributes,g=s.enabledAttributes,w=s.attributeDivisors;v[p]=1,g[p]===0&&(r.enableVertexAttribArray(p),g[p]=1),w[p]!==y&&(r.vertexAttribDivisor(p,y),w[p]=y)}function d(){let p=s.newAttributes,y=s.enabledAttributes;for(let v=0,g=y.length;v<g;v++)y[v]!==p[v]&&(r.disableVertexAttribArray(v),y[v]=0)}function f(p,y,v,g,w,S,E){E===!0?r.vertexAttribIPointer(p,y,v,w,S):r.vertexAttribPointer(p,y,v,g,w,S)}function _(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(p,y,v,g,w){let S=!1,E=function(U,L,O){let X=O.wireframe===!0,G=n[U.id];G===void 0&&(G={},n[U.id]=G);let q=G[L.id];q===void 0&&(q={},G[L.id]=q);let B=q[X];return B===void 0&&(B=l(r.createVertexArray()),q[X]=B),B}(g,v,y);s!==E&&(s=E,o(s.object)),S=function(U,L,O,X){let G=s.attributes,q=L.attributes,B=0,F=O.getAttributes();for(let Y in F)if(F[Y].location>=0){let ne=G[Y],te=q[Y];if(te===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),ne===void 0||ne.attribute!==te||te&&ne.data!==te.data)return!0;B++}return s.attributesNum!==B||s.index!==X}(p,g,v,w),S&&function(U,L,O,X){let G={},q=L.attributes,B=0,F=O.getAttributes();for(let Y in F)if(F[Y].location>=0){let ne=q[Y];ne===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));let te={};te.attribute=ne,ne&&ne.data&&(te.data=ne.data),G[Y]=te,B++}s.attributes=G,s.attributesNum=B,s.index=X}(p,g,v,w),w!==null&&e.update(w,r.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,function(U,L,O,X){c();let G=X.attributes,q=O.getAttributes(),B=L.defaultAttributeValues;for(let F in q){let Y=q[F];if(Y.location>=0){let ne=G[F];if(ne===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor)),ne!==void 0){let te=ne.normalized,oe=ne.itemSize,le=e.get(ne);if(le===void 0)continue;let ie=le.buffer,re=le.type,me=le.bytesPerElement,ue=re===r.INT||re===r.UNSIGNED_INT||ne.gpuType===jo;if(ne.isInterleavedBufferAttribute){let R=ne.data,M=R.stride,k=ne.offset;if(R.isInstancedInterleavedBuffer){for(let N=0;N<Y.locationSize;N++)h(Y.location+N,R.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let N=0;N<Y.locationSize;N++)u(Y.location+N);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let N=0;N<Y.locationSize;N++)f(Y.location+N,oe/Y.locationSize,re,te,M*me,(k+oe/Y.locationSize*N)*me,ue)}else{if(ne.isInstancedBufferAttribute){for(let R=0;R<Y.locationSize;R++)h(Y.location+R,ne.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let R=0;R<Y.locationSize;R++)u(Y.location+R);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let R=0;R<Y.locationSize;R++)f(Y.location+R,oe/Y.locationSize,re,te,oe*me,oe/Y.locationSize*R*me,ue)}}else if(B!==void 0){let te=B[F];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(Y.location,te);break;case 3:r.vertexAttrib3fv(Y.location,te);break;case 4:r.vertexAttrib4fv(Y.location,te);break;default:r.vertexAttrib1fv(Y.location,te)}}}}d()}(p,y,v,g),w!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))},reset:_,resetDefaultState:m,dispose:function(){_();for(let p in n){let y=n[p];for(let v in y){let g=y[v];for(let w in g)A(g[w].object),delete g[w];delete y[v]}delete n[p]}},releaseStatesOfGeometry:function(p){if(n[p.id]===void 0)return;let y=n[p.id];for(let v in y){let g=y[v];for(let w in g)A(g[w].object),delete g[w];delete y[v]}delete n[p.id]},releaseStatesOfProgram:function(p){for(let y in n){let v=n[y];if(v[p.id]===void 0)continue;let g=v[p.id];for(let w in g)A(g[w].object),delete g[w];delete v[p.id]}},initAttributes:c,enableAttribute:u,disableUnusedAttributes:d}}function eh(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let A=0;for(let l=0;l<o;l++)A+=a[l];t.update(A,n,1)},this.renderMultiDrawInstances=function(s,a,o,A){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let c=0;c<s.length;c++)i(s[c],a[c],A[c]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,A,0,o);let c=0;for(let u=0;u<o;u++)c+=a[u];for(let u=0;u<A.length;u++)t.update(c,n,A[u])}}}function th(r,e,t,n){let i;function s(h){if(h==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let A=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(l===!0){let h=e.get("EXT_clip_control");h.clipControlEXT(h.LOWER_LEFT_EXT,h.ZERO_TO_ONE_EXT)}let c=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(h){return h===qt||n.convert(h)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let d=h===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==fn&&n.convert(h)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&h!==pn&&!d)},precision:a,logarithmicDepthBuffer:A,reverseDepthBuffer:l,maxTextures:c,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function nh(r){let e=this,t=null,n=0,i=!1,s=!1,a=new dn,o=new Le,A={value:null,needsUpdate:!1};function l(c,u,h,d){let f=c!==null?c.length:0,_=null;if(f!==0){if(_=A.value,d!==!0||_===null){let m=h+4*f,p=u.matrixWorldInverse;o.getNormalMatrix(p),(_===null||_.length<m)&&(_=new Float32Array(m));for(let y=0,v=h;y!==f;++y,v+=4)a.copy(c[y]).applyMatrix4(p,o),a.normal.toArray(_,v),_[v+3]=a.constant}A.value=_,A.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,_}this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let h=c.length!==0||u||n!==0||i;return i=u,n=c.length,h},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,u){t=l(c,u,0)},this.setState=function(c,u,h){let d=c.clippingPlanes,f=c.clipIntersection,_=c.clipShadows,m=r.get(c);if(!i||d===null||d.length===0||s&&!_)s?l(null):function(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let p=s?0:n,y=4*p,v=m.clippingState||null;A.value=v,v=l(d,u,y,h);for(let g=0;g!==y;++g)v[g]=t[g];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=p}}}function ih(r){let e=new WeakMap;function t(i,s){return s===xa?i.mapping=Ei:s===Ma&&(i.mapping=Ti),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===xa||s===Ma){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new io(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var ls=class extends gn{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,A=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=c*this.view.offsetY,A=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,A,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qA=[.125,.215,.35,.446,.526,.582],Yi=20,aa=new ls,YA=new Oe,oa=null,Aa=0,la=0,ca=!1,Jn=(1+Math.sqrt(5))/2,yi=1/Jn,ZA=[new T(-Jn,yi,0),new T(Jn,yi,0),new T(-yi,0,Jn),new T(yi,0,Jn),new T(0,Jn,-yi),new T(0,Jn,yi),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],cs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){oa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$A(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=KA(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oa,Aa,la),this._renderer.xr.enabled=ca,e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ei||e.mapping===Ti?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:lr,format:qt,colorSpace:Fn,depthBuffer:!1},i=JA(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=JA(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],A=[],l=[],c=a,u=a-4+1+qA.length;for(let h=0;h<u;h++){let d=Math.pow(2,c);A.push(d);let f=1/d;h>a-4?f=qA[h-a+4-1]:h===0&&(f=0),l.push(f);let _=1/(d-2),m=-_,p=1+_,y=[m,m,p,m,p,p,m,m,p,p,m,p],v=6,g=6,w=3,S=2,E=1,U=new Float32Array(w*g*v),L=new Float32Array(S*g*v),O=new Float32Array(E*g*v);for(let G=0;G<v;G++){let q=G%3*2/3-1,B=G>2?0:-1,F=[q,B,0,q+2/3,B,0,q+2/3,B+1,0,q,B,0,q+2/3,B+1,0,q,B+1,0];U.set(F,w*g*G),L.set(y,S*g*G);let Y=[G,G,G,G,G,G];O.set(Y,E*g*G)}let X=new Qe;X.setAttribute("position",new Ot(U,w)),X.setAttribute("uv",new Ot(L,S)),X.setAttribute("faceIndex",new Ot(O,E)),o.push(X),c>4&&c--}return{lodPlanes:o,sizeLods:A,sigmas:l}}(s)),this._blurMaterial=function(a,o,A){let l=new Float32Array(Yi),c=new T(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/A,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,e,t)}return i}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,aa)}_sceneToCubeUV(e,t,n,i){let s=new it(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],A=this._renderer,l=A.autoClear,c=A.toneMapping;A.getClearColor(YA),A.toneMapping=Rn,A.autoClear=!1;let u=new Ii({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),h=new Be(new Un,u),d=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,d=!0):(u.color.copy(YA),d=!0);for(let _=0;_<6;_++){let m=_%3;m===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):m===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let p=this._cubeSize;Nr(i,m*p,_>2?p:0,p,p),A.setRenderTarget(i),d&&A.render(h,s),A.render(e,s)}h.geometry.dispose(),h.material.dispose(),A.toneMapping=c,A.autoClear=l,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ei||e.mapping===Ti;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$A()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=KA());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Nr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,aa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ZA[(i-s-1)%ZA.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let A=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new Be(this._lodPlanes[i],l),u=l.uniforms,h=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*h):2*Math.PI/39,f=s/d,_=isFinite(s)?1+Math.floor(3*f):Yi;_>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let m=[],p=0;for(let g=0;g<Yi;++g){let w=g/f,S=Math.exp(-w*w/2);m.push(S),g===0?p+=S:g<_&&(p+=2*S)}for(let g=0;g<m.length;g++)m[g]=m[g]/p;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=d,u.mipInt.value=y-n;let v=this._sizeLods[i];Nr(t,3*v*(i>y-4?i-y+4:0),4*(this._cubeSize-v),3*v,2*v),A.setRenderTarget(t),A.render(c,aa)}};function JA(r,e,t){let n=new mn(r,e,t);return n.texture.mapping=ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function KA(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $A(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function rh(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===xa||s===Ma,o=s===Ei||s===Ti;if(a||o){let A=e.get(i),l=A!==void 0?A.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new cs(r)),A=a?t.fromEquirectangular(i,A):t.fromCubemap(i,A),A.texture.pmremVersion=i.pmremVersion,e.set(i,A),A.texture;if(A!==void 0)return A.texture;{let c=i.image;return a&&c&&c.height>0||o&&c&&function(u){let h=0,d=6;for(let f=0;f<d;f++)u[f]!==void 0&&h++;return h===d}(c)?(t===null&&(t=new cs(r)),A=a?t.fromEquirectangular(i):t.fromCubemap(i),A.texture.pmremVersion=i.pmremVersion,e.set(i,A),i.addEventListener("dispose",n),A.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function sh(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Jr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ah(r,e,t,n){let i={},s=new WeakMap;function a(A){let l=A.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);for(let u in l.morphAttributes){let h=l.morphAttributes[u];for(let d=0,f=h.length;d<f;d++)e.remove(h[d])}l.removeEventListener("dispose",a),delete i[l.id];let c=s.get(l);c&&(e.remove(c),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(A){let l=[],c=A.index,u=A.attributes.position,h=0;if(c!==null){let _=c.array;h=c.version;for(let m=0,p=_.length;m<p;m+=3){let y=_[m+0],v=_[m+1],g=_[m+2];l.push(y,v,v,g,g,y)}}else{if(u===void 0)return;{let _=u.array;h=u.version;for(let m=0,p=_.length/3-1;m<p;m+=3){let y=m+0,v=m+1,g=m+2;l.push(y,v,v,g,g,y)}}}let d=new(Fl(l)?os:as)(l,1);d.version=h;let f=s.get(A);f&&e.remove(f),s.set(A,d)}return{get:function(A,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(A){let l=A.attributes;for(let u in l)e.update(l[u],r.ARRAY_BUFFER);let c=A.morphAttributes;for(let u in c){let h=c[u];for(let d=0,f=h.length;d<f;d++)e.update(h[d],r.ARRAY_BUFFER)}},getWireframeAttribute:function(A){let l=s.get(A);if(l){let c=A.index;c!==null&&l.version<c.version&&o(A)}else o(A);return s.get(A)}}}function oh(r,e,t){let n,i,s;function a(o,A,l){l!==0&&(r.drawElementsInstanced(n,A,i,o*s,l),t.update(A,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,A){r.drawElements(n,A,i,o*s),t.update(A,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,A,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,i,o,0,l);let c=0;for(let u=0;u<l;u++)c+=A[u];t.update(c,n,1)},this.renderMultiDrawInstances=function(o,A,l,c){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let h=0;h<o.length;h++)a(o[h]/s,A[h],c[h]);else{u.multiDrawElementsInstancedWEBGL(n,A,0,i,o,0,c,0,l);let h=0;for(let d=0;d<l;d++)h+=A[d];for(let d=0;d<c.length;d++)t.update(h,n,c[d])}}}function Ah(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function lh(r,e,t){let n=new WeakMap,i=new je;return{update:function(s,a,o){let A=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==c){let U=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],p=a.morphAttributes.color||[],y=0;h===!0&&(y=1),d===!0&&(y=2),f===!0&&(y=3);let v=a.attributes.position.count*y,g=1;v>e.maxTextureSize&&(g=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*g*4*c),S=new rs(w,v,g,c);S.type=pn,S.needsUpdate=!0;let E=4*y;for(let L=0;L<c;L++){let O=_[L],X=m[L],G=p[L],q=v*g*4*L;for(let B=0;B<O.count;B++){let F=B*E;h===!0&&(i.fromBufferAttribute(O,B),w[q+F+0]=i.x,w[q+F+1]=i.y,w[q+F+2]=i.z,w[q+F+3]=0),d===!0&&(i.fromBufferAttribute(X,B),w[q+F+4]=i.x,w[q+F+5]=i.y,w[q+F+6]=i.z,w[q+F+7]=0),f===!0&&(i.fromBufferAttribute(G,B),w[q+F+8]=i.x,w[q+F+9]=i.y,w[q+F+10]=i.z,w[q+F+11]=G.itemSize===4?i.w:1)}}u={count:c,texture:S,size:new Ae(v,g)},n.set(a,u),a.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let h=0;for(let f=0;f<A.length;f++)h+=A[f];let d=a.morphTargetsRelative?1:1-h;o.getUniforms().setValue(r,"morphTargetBaseInfluence",d),o.getUniforms().setValue(r,"morphTargetInfluences",A)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function ch(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,A=a.geometry,l=e.get(a,A);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let c=a.skeleton;i.get(c)!==o&&(c.update(),i.set(c,o))}return l},dispose:function(){i=new WeakMap}}}var hs=class extends Pt{constructor(e,t,n,i,s,a,o,A,l,c=1026){if(c!==tr&&c!==Ri)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===tr&&(n=ei),n===void 0&&c===Ri&&(n=Pi),super(null,i,s,a,o,A,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Nt,this.minFilter=A!==void 0?A:Nt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gl=new Pt,QA=new hs(1,1),Vl=new rs,Wl=new to,Xl=new As,el=[],tl=[],nl=new Float32Array(16),il=new Float32Array(9),rl=new Float32Array(4);function Fi(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=el[i];if(s===void 0&&(s=new Float32Array(i),el[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function At(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function lt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ms(r,e){let t=tl[e];t===void 0&&(t=new Int32Array(e),tl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function hh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function uh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;r.uniform2fv(this.addr,e),lt(t,e)}}function dh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;r.uniform3fv(this.addr,e),lt(t,e)}}function ph(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;r.uniform4fv(this.addr,e),lt(t,e)}}function fh(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),lt(t,e)}else{if(At(t,n))return;rl.set(n),r.uniformMatrix2fv(this.addr,!1,rl),lt(t,n)}}function mh(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),lt(t,e)}else{if(At(t,n))return;il.set(n),r.uniformMatrix3fv(this.addr,!1,il),lt(t,n)}}function gh(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),lt(t,e)}else{if(At(t,n))return;nl.set(n),r.uniformMatrix4fv(this.addr,!1,nl),lt(t,n)}}function vh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function _h(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;r.uniform2iv(this.addr,e),lt(t,e)}}function yh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;r.uniform3iv(this.addr,e),lt(t,e)}}function xh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;r.uniform4iv(this.addr,e),lt(t,e)}}function Mh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function wh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;r.uniform2uiv(this.addr,e),lt(t,e)}}function Sh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;r.uniform3uiv(this.addr,e),lt(t,e)}}function bh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;r.uniform4uiv(this.addr,e),lt(t,e)}}function Eh(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(QA.compareFunction=Bl,s=QA):s=Gl,t.setTexture2D(e||s,i)}function Th(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Wl,i)}function Ph(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Xl,i)}function Rh(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vl,i)}function Ch(r,e){r.uniform1fv(this.addr,e)}function Dh(r,e){let t=Fi(e,this.size,2);r.uniform2fv(this.addr,t)}function Ih(r,e){let t=Fi(e,this.size,3);r.uniform3fv(this.addr,t)}function Lh(r,e){let t=Fi(e,this.size,4);r.uniform4fv(this.addr,t)}function Uh(r,e){let t=Fi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Nh(r,e){let t=Fi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Oh(r,e){let t=Fi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Bh(r,e){r.uniform1iv(this.addr,e)}function Fh(r,e){r.uniform2iv(this.addr,e)}function zh(r,e){r.uniform3iv(this.addr,e)}function Hh(r,e){r.uniform4iv(this.addr,e)}function kh(r,e){r.uniform1uiv(this.addr,e)}function Gh(r,e){r.uniform2uiv(this.addr,e)}function Vh(r,e){r.uniform3uiv(this.addr,e)}function Wh(r,e){r.uniform4uiv(this.addr,e)}function Xh(r,e,t){let n=this.cache,i=e.length,s=Ms(t,i);At(n,s)||(r.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Gl,s[a])}function jh(r,e,t){let n=this.cache,i=e.length,s=Ms(t,i);At(n,s)||(r.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Wl,s[a])}function qh(r,e,t){let n=this.cache,i=e.length,s=Ms(t,i);At(n,s)||(r.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Xl,s[a])}function Yh(r,e,t){let n=this.cache,i=e.length,s=Ms(t,i);At(n,s)||(r.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Vl,s[a])}var ro=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return hh;case 35664:return uh;case 35665:return dh;case 35666:return ph;case 35674:return fh;case 35675:return mh;case 35676:return gh;case 5124:case 35670:return vh;case 35667:case 35671:return _h;case 35668:case 35672:return yh;case 35669:case 35673:return xh;case 5125:return Mh;case 36294:return wh;case 36295:return Sh;case 36296:return bh;case 35678:case 36198:case 36298:case 36306:case 35682:return Eh;case 35679:case 36299:case 36307:return Th;case 35680:case 36300:case 36308:case 36293:return Ph;case 36289:case 36303:case 36311:case 36292:return Rh}}(t.type)}},so=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return Ch;case 35664:return Dh;case 35665:return Ih;case 35666:return Lh;case 35674:return Uh;case 35675:return Nh;case 35676:return Oh;case 5124:case 35670:return Bh;case 35667:case 35671:return Fh;case 35668:case 35672:return zh;case 35669:case 35673:return Hh;case 5125:return kh;case 36294:return Gh;case 36295:return Vh;case 36296:return Wh;case 35678:case 36198:case 36298:case 36306:case 35682:return Xh;case 35679:case 36299:case 36307:return jh;case 35680:case 36300:case 36308:case 36293:return qh;case 36289:case 36303:case 36311:case 36292:return Yh}}(t.type)}},ao=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},ha=/(\w+)(\])?(\[|\.)?/g;function sl(r,e){r.seq.push(e),r.map[e.id]=e}function Zh(r,e,t){let n=r.name,i=n.length;for(ha.lastIndex=0;;){let s=ha.exec(n),a=ha.lastIndex,o=s[1],A=s[2]==="]",l=s[3];if(A&&(o|=0),l===void 0||l==="["&&a+2===i){sl(t,l===void 0?new ro(o,r,e):new so(o,r,e));break}{let c=t.map[o];c===void 0&&(c=new ao(o),sl(t,c)),t=c}}}var bi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Zh(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],A=n[o.id];A.needsUpdate!==!1&&o.setValue(e,A.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function al(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Jh=37297,Kh=0;function ol(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+function(o,A){let l=o.split(`
`),c=[],u=Math.max(A-6,0),h=Math.min(A+6,l.length);for(let d=u;d<h;d++){let f=d+1;c.push(`${f===A?">":" "} ${f}: ${l[d]}`)}return c.join(`
`)}(r.getShaderSource(e),a)}return i}function $h(r,e){let t=function(n){let i=We.getPrimaries(We.workingColorSpace),s=We.getPrimaries(n),a;switch(i===s?a="":i===es&&s===Qr?a="LinearDisplayP3ToLinearSRGB":i===Qr&&s===es&&(a="LinearSRGBToLinearDisplayP3"),n){case Fn:case xs:return[a,"LinearTransferOETF"];case at:case $o:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}}(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Qh(r,e){let t;switch(e){case bc:t="Linear";break;case Ec:t="Reinhard";break;case Tc:t="Cineon";break;case Pc:t="ACESFilmic";break;case Cc:t="AgX";break;case _n:t="Neutral";break;case Rc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Or=new T;function eu(){return We.getLuminanceCoefficients(Or),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Or.x.toFixed(4)}, ${Or.y.toFixed(4)}, ${Or.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zi(r){return r!==""}function Al(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ll(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tu=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(r){return r.replace(tu,iu)}var nu=new Map;function iu(r,e){let t=Ie[e];if(t===void 0){let n=nu.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return oo(t)}var ru=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(r){return r.replace(ru,su)}function su(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hl(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function au(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,A=function(X){let G="SHADOWMAP_TYPE_BASIC";return X.shadowMapType===Sl?G="SHADOWMAP_TYPE_PCF":X.shadowMapType===vn?G="SHADOWMAP_TYPE_PCF_SOFT":X.shadowMapType===un&&(G="SHADOWMAP_TYPE_VSM"),G}(t),l=function(X){let G="ENVMAP_TYPE_CUBE";if(X.envMap)switch(X.envMapMode){case Ei:case Ti:G="ENVMAP_TYPE_CUBE";break;case ys:G="ENVMAP_TYPE_CUBE_UV"}return G}(t),c=function(X){let G="ENVMAP_MODE_REFLECTION";return X.envMap&&X.envMapMode===Ti&&(G="ENVMAP_MODE_REFRACTION"),G}(t),u=function(X){let G="ENVMAP_BLENDING_NONE";if(X.envMap)switch(X.combine){case bl:G="ENVMAP_BLENDING_MULTIPLY";break;case wc:G="ENVMAP_BLENDING_MIX";break;case Sc:G="ENVMAP_BLENDING_ADD"}return G}(t),h=function(X){let G=X.envMapCubeUVHeight;if(G===null)return null;let q=Math.log2(G)-2,B=1/G;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:B,maxMip:q}}(t),d=function(X){return[X.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",X.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}(t),f=function(X){let G=[];for(let q in X){let B=X[q];B!==!1&&G.push("#define "+q+" "+B)}return G.join(`
`)}(s),_=i.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zi).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zi).join(`
`),p.length>0&&(p+=`
`)):(m=[hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),p=[hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Rn?Qh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,$h("linearToOutputTexel",t.outputColorSpace),eu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zi).join(`
`)),a=oo(a),a=Al(a,t),a=ll(a,t),o=oo(o),o=Al(o,t),o=ll(o,t),a=cl(a),o=cl(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===RA?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===RA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,g=y+p+o,w=al(i,i.VERTEX_SHADER,v),S=al(i,i.FRAGMENT_SHADER,g);function E(X){if(r.debug.checkShaderErrors){let G=i.getProgramInfoLog(_).trim(),q=i.getShaderInfoLog(w).trim(),B=i.getShaderInfoLog(S).trim(),F=!0,Y=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,w,S);else{let ne=ol(i,w,"vertex"),te=ol(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+G+`
`+ne+`
`+te)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):q!==""&&B!==""||(Y=!1);Y&&(X.diagnostics={runnable:F,programLog:G,vertexShader:{log:q,prefix:m},fragmentShader:{log:B,prefix:p}})}i.deleteShader(w),i.deleteShader(S),U=new bi(i,_),L=function(G,q){let B={},F=G.getProgramParameter(q,G.ACTIVE_ATTRIBUTES);for(let Y=0;Y<F;Y++){let ne=G.getActiveAttrib(q,Y),te=ne.name,oe=1;ne.type===G.FLOAT_MAT2&&(oe=2),ne.type===G.FLOAT_MAT3&&(oe=3),ne.type===G.FLOAT_MAT4&&(oe=4),B[te]={type:ne.type,location:G.getAttribLocation(q,te),locationSize:oe}}return B}(i,_)}let U,L;i.attachShader(_,w),i.attachShader(_,S),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_),this.getUniforms=function(){return U===void 0&&E(this),U},this.getAttributes=function(){return L===void 0&&E(this),L};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(_,Jh)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kh++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=S,this}var ou=0,Ao=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lo(e),t.set(e,n)),n}},lo=class{constructor(e){this.id=ou++,this.code=e,this.usedTimes=0}};function Au(r,e,t,n,i,s,a){let o=new ss,A=new Ao,l=new Set,c=[],u=i.logarithmicDepthBuffer,h=i.reverseDepthBuffer,d=i.vertexTextures,f=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,y,v,g,w){let S=g.fog,E=w.geometry,U=p.isMeshStandardMaterial?g.environment:null,L=(p.isMeshStandardMaterial?t:e).get(p.envMap||U),O=L&&L.mapping===ys?L.image.height:null,X=_[p.type];p.precision!==null&&(f=i.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let G=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,q=G!==void 0?G.length:0,B,F,Y,ne,te=0;if(E.morphAttributes.position!==void 0&&(te=1),E.morphAttributes.normal!==void 0&&(te=2),E.morphAttributes.color!==void 0&&(te=3),X){let Hi=Kt[X];B=Hi.vertexShader,F=Hi.fragmentShader}else B=p.vertexShader,F=p.fragmentShader,A.update(p),Y=A.getVertexShaderID(p),ne=A.getFragmentShaderID(p);let oe=r.getRenderTarget(),le=w.isInstancedMesh===!0,ie=w.isBatchedMesh===!0,re=!!p.map,me=!!p.matcap,ue=!!L,R=!!p.aoMap,M=!!p.lightMap,k=!!p.bumpMap,N=!!p.normalMap,P=!!p.displacementMap,C=!!p.emissiveMap,x=!!p.metalnessMap,I=!!p.roughnessMap,D=p.anisotropy>0,Q=p.clearcoat>0,V=p.dispersion>0,ee=p.iridescence>0,ae=p.sheen>0,H=p.transmission>0,z=D&&!!p.anisotropyMap,j=Q&&!!p.clearcoatMap,J=Q&&!!p.clearcoatNormalMap,ce=Q&&!!p.clearcoatRoughnessMap,_e=ee&&!!p.iridescenceMap,xe=ee&&!!p.iridescenceThicknessMap,ge=ae&&!!p.sheenColorMap,be=ae&&!!p.sheenRoughnessMap,ke=!!p.specularMap,Ge=!!p.specularColorMap,de=!!p.specularIntensityMap,we=H&&!!p.transmissionMap,Ue=H&&!!p.thicknessMap,yn=!!p.gradientMap,Ht=!!p.alphaMap,ft=p.alphaTest>0,an=!!p.alphaHash,zn=!!p.extensions,W=Rn;p.toneMapped&&(oe!==null&&oe.isXRRenderTarget!==!0||(W=r.toneMapping));let Hn={shaderID:X,shaderType:p.type,shaderName:p.name,vertexShader:B,fragmentShader:F,defines:p.defines,customVertexShaderID:Y,customFragmentShaderID:ne,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:ie,batchingColor:ie&&w._colorsTexture!==null,instancing:le,instancingColor:le&&w.instanceColor!==null,instancingMorph:le&&w.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?r.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Fn,alphaToCoverage:!!p.alphaToCoverage,map:re,matcap:me,envMap:ue,envMapMode:ue&&L.mapping,envMapCubeUVHeight:O,aoMap:R,lightMap:M,bumpMap:k,normalMap:N,displacementMap:d&&P,emissiveMap:C,normalMapObjectSpace:N&&p.normalMapType===1,normalMapTangentSpace:N&&p.normalMapType===0,metalnessMap:x,roughnessMap:I,anisotropy:D,anisotropyMap:z,clearcoat:Q,clearcoatMap:j,clearcoatNormalMap:J,clearcoatRoughnessMap:ce,dispersion:V,iridescence:ee,iridescenceMap:_e,iridescenceThicknessMap:xe,sheen:ae,sheenColorMap:ge,sheenRoughnessMap:be,specularMap:ke,specularColorMap:Ge,specularIntensityMap:de,transmission:H,transmissionMap:we,thicknessMap:Ue,gradientMap:yn,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:Ht,alphaTest:ft,alphaHash:an,combine:p.combine,mapUv:re&&m(p.map.channel),aoMapUv:R&&m(p.aoMap.channel),lightMapUv:M&&m(p.lightMap.channel),bumpMapUv:k&&m(p.bumpMap.channel),normalMapUv:N&&m(p.normalMap.channel),displacementMapUv:P&&m(p.displacementMap.channel),emissiveMapUv:C&&m(p.emissiveMap.channel),metalnessMapUv:x&&m(p.metalnessMap.channel),roughnessMapUv:I&&m(p.roughnessMap.channel),anisotropyMapUv:z&&m(p.anisotropyMap.channel),clearcoatMapUv:j&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:J&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&m(p.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:be&&m(p.sheenRoughnessMap.channel),specularMapUv:ke&&m(p.specularMap.channel),specularColorMapUv:Ge&&m(p.specularColorMap.channel),specularIntensityMapUv:de&&m(p.specularIntensityMap.channel),transmissionMapUv:we&&m(p.transmissionMap.channel),thicknessMapUv:Ue&&m(p.thicknessMap.channel),alphaMapUv:Ht&&m(p.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(N||D),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!E.attributes.uv&&(re||Ht),fog:!!S,useFog:p.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:w.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:W,decodeVideoTexture:re&&p.map.isVideoTexture===!0&&We.getTransfer(p.map.colorSpace)===Ze,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===wt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:zn&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zn&&p.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Hn.vertexUv1s=l.has(1),Hn.vertexUv2s=l.has(2),Hn.vertexUv3s=l.has(3),l.clear(),Hn},getProgramCacheKey:function(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let v in p.defines)y.push(v),y.push(p.defines[v]);return p.isRawShaderMaterial===!1&&(function(v,g){v.push(g.precision),v.push(g.outputColorSpace),v.push(g.envMapMode),v.push(g.envMapCubeUVHeight),v.push(g.mapUv),v.push(g.alphaMapUv),v.push(g.lightMapUv),v.push(g.aoMapUv),v.push(g.bumpMapUv),v.push(g.normalMapUv),v.push(g.displacementMapUv),v.push(g.emissiveMapUv),v.push(g.metalnessMapUv),v.push(g.roughnessMapUv),v.push(g.anisotropyMapUv),v.push(g.clearcoatMapUv),v.push(g.clearcoatNormalMapUv),v.push(g.clearcoatRoughnessMapUv),v.push(g.iridescenceMapUv),v.push(g.iridescenceThicknessMapUv),v.push(g.sheenColorMapUv),v.push(g.sheenRoughnessMapUv),v.push(g.specularMapUv),v.push(g.specularColorMapUv),v.push(g.specularIntensityMapUv),v.push(g.transmissionMapUv),v.push(g.thicknessMapUv),v.push(g.combine),v.push(g.fogExp2),v.push(g.sizeAttenuation),v.push(g.morphTargetsCount),v.push(g.morphAttributeCount),v.push(g.numDirLights),v.push(g.numPointLights),v.push(g.numSpotLights),v.push(g.numSpotLightMaps),v.push(g.numHemiLights),v.push(g.numRectAreaLights),v.push(g.numDirLightShadows),v.push(g.numPointLightShadows),v.push(g.numSpotLightShadows),v.push(g.numSpotLightShadowsWithMaps),v.push(g.numLightProbes),v.push(g.shadowMapType),v.push(g.toneMapping),v.push(g.numClippingPlanes),v.push(g.numClipIntersection),v.push(g.depthPacking)}(y,p),function(v,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.alphaToCoverage&&o.enable(20),v.push(o.mask)}(y,p),y.push(r.outputColorSpace)),y.push(p.customProgramCacheKey),y.join()},getUniforms:function(p){let y=_[p.type],v;if(y){let g=Kt[y];v=qc.clone(g.uniforms)}else v=p.uniforms;return v},acquireProgram:function(p,y){let v;for(let g=0,w=c.length;g<w;g++){let S=c[g];if(S.cacheKey===y){v=S,++v.usedTimes;break}}return v===void 0&&(v=new au(r,y,p,s),c.push(v)),v},releaseProgram:function(p){if(--p.usedTimes==0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),p.destroy()}},releaseShaderCache:function(p){A.remove(p)},programs:c,dispose:function(){A.dispose()}}}function lu(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function cu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ul(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dl(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,A,l,c,u){let h=r[e];return h===void 0?(h={id:a.id,object:a,geometry:o,material:A,groupOrder:l,renderOrder:a.renderOrder,z:c,group:u},r[e]=h):(h.id=a.id,h.object=a,h.geometry=o,h.material=A,h.groupOrder=l,h.renderOrder=a.renderOrder,h.z=c,h.group=u),e++,h}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,A,l,c,u){let h=s(a,o,A,l,c,u);A.transmission>0?n.push(h):A.transparent===!0?i.push(h):t.push(h)},unshift:function(a,o,A,l,c,u){let h=s(a,o,A,l,c,u);A.transmission>0?n.unshift(h):A.transparent===!0?i.unshift(h):t.unshift(h)},finish:function(){for(let a=e,o=r.length;a<o;a++){let A=r[a];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}},sort:function(a,o){t.length>1&&t.sort(a||cu),n.length>1&&n.sort(o||ul),i.length>1&&i.sort(o||ul)}}}function hu(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new dl,r.set(e,[i])):t>=n.length?(i=new dl,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function uu(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Oe};break;case"SpotLight":t={position:new T,direction:new T,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new T,halfWidth:new T,halfHeight:new T}}return r[e.id]=t,t}}}var du=0;function pu(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function fu(r){let e=new uu,t=function(){let o={};return{get:function(A){if(o[A.id]!==void 0)return o[A.id];let l;switch(A.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3}}return o[A.id]=l,l}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new T);let i=new T,s=new De,a=new De;return{setup:function(o){let A=0,l=0,c=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let u=0,h=0,d=0,f=0,_=0,m=0,p=0,y=0,v=0,g=0,w=0;o.sort(pu);for(let E=0,U=o.length;E<U;E++){let L=o[E],O=L.color,X=L.intensity,G=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)A+=O.r*X,l+=O.g*X,c+=O.b*X;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],X);w++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,Y=t.get(L);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize=F.mapSize,n.directionalShadow[u]=Y,n.directionalShadowMap[u]=q,n.directionalShadowMatrix[u]=L.shadow.matrix,m++}n.directional[u]=B,u++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(O).multiplyScalar(X),B.distance=G,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[d]=B;let F=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,F.updateMatrices(L),L.castShadow&&g++),n.spotLightMatrix[d]=F.matrix,L.castShadow){let Y=t.get(L);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize=F.mapSize,n.spotShadow[d]=Y,n.spotShadowMap[d]=q,y++}d++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(O).multiplyScalar(X),B.halfWidth.set(.5*L.width,0,0),B.halfHeight.set(0,.5*L.height,0),n.rectArea[f]=B,f++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let F=L.shadow,Y=t.get(L);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize=F.mapSize,Y.shadowCameraNear=F.camera.near,Y.shadowCameraFar=F.camera.far,n.pointShadow[h]=Y,n.pointShadowMap[h]=q,n.pointShadowMatrix[h]=L.shadow.matrix,p++}n.point[h]=B,h++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(X),B.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[_]=B,_++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=l,n.ambient[2]=c;let S=n.hash;S.directionalLength===u&&S.pointLength===h&&S.spotLength===d&&S.rectAreaLength===f&&S.hemiLength===_&&S.numDirectionalShadows===m&&S.numPointShadows===p&&S.numSpotShadows===y&&S.numSpotMaps===v&&S.numLightProbes===w||(n.directional.length=u,n.spot.length=d,n.rectArea.length=f,n.point.length=h,n.hemi.length=_,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=p,n.pointShadowMap.length=p,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=p,n.spotLightMatrix.length=y+v-g,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=g,n.numLightProbes=w,S.directionalLength=u,S.pointLength=h,S.spotLength=d,S.rectAreaLength=f,S.hemiLength=_,S.numDirectionalShadows=m,S.numPointShadows=p,S.numSpotShadows=y,S.numSpotMaps=v,S.numLightProbes=w,n.version=du++)},setupView:function(o,A){let l=0,c=0,u=0,h=0,d=0,f=A.matrixWorldInverse;for(let _=0,m=o.length;_<m;_++){let p=o[_];if(p.isDirectionalLight){let y=n.directional[l];y.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),l++}else if(p.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),u++}else if(p.isRectAreaLight){let y=n.rectArea[h];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(f),a.identity(),s.copy(p.matrixWorld),s.premultiply(f),a.extractRotation(s),y.halfWidth.set(.5*p.width,0,0),y.halfHeight.set(0,.5*p.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),h++}else if(p.isPointLight){let y=n.point[c];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let y=n.hemi[d];y.direction.setFromMatrixPosition(p.matrixWorld),y.direction.transformDirection(f),d++}}},state:n}}function pl(r){let e=new fu(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function mu(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new pl(r),e.set(t,[s])):n>=i.length?(s=new pl(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var co=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gu(r,e,t){let n=new Ui,i=new Ae,s=new Ae,a=new je,o=new co({depthPacking:3201}),A=new ho,l={},c=t.maxTextureSize,u={[Dn]:wt,[wt]:Dn,2:2},h=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let f=new Qe;f.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Be(f,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let p=this.type;function y(S,E){let U=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new mn(i.x,i.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(E,null,U,h,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(E,null,U,d,_,null)}function v(S,E,U,L){let O=null,X=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(X!==void 0)O=X;else if(O=U.isPointLight===!0?A:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=O.uuid,q=E.uuid,B=l[G];B===void 0&&(B={},l[G]=B);let F=B[q];F===void 0&&(F=O.clone(),B[q]=F,E.addEventListener("dispose",w)),O=F}return O.visible=E.visible,O.wireframe=E.wireframe,O.side=L===un?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:u[E.side],O.alphaMap=E.alphaMap,O.alphaTest=E.alphaTest,O.map=E.map,O.clipShadows=E.clipShadows,O.clippingPlanes=E.clippingPlanes,O.clipIntersection=E.clipIntersection,O.displacementMap=E.displacementMap,O.displacementScale=E.displacementScale,O.displacementBias=E.displacementBias,O.wireframeLinewidth=E.wireframeLinewidth,O.linewidth=E.linewidth,U.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=U),O}function g(S,E,U,L,O){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===un)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let G=e.update(S),q=S.material;if(Array.isArray(q)){let B=G.groups;for(let F=0,Y=B.length;F<Y;F++){let ne=B[F],te=q[ne.materialIndex];if(te&&te.visible){let oe=v(S,te,L,O);S.onBeforeShadow(r,S,E,U,G,oe,ne),r.renderBufferDirect(U,null,G,oe,S,ne),S.onAfterShadow(r,S,E,U,G,oe,ne)}}}else if(q.visible){let B=v(S,q,L,O);S.onBeforeShadow(r,S,E,U,G,B,null),r.renderBufferDirect(U,null,G,B,S,null),S.onAfterShadow(r,S,E,U,G,B,null)}}let X=S.children;for(let G=0,q=X.length;G<q;G++)g(X[G],E,U,L,O)}function w(S){S.target.removeEventListener("dispose",w);for(let E in l){let U=l[E],L=S.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}this.render=function(S,E,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let L=r.getRenderTarget(),O=r.getActiveCubeFace(),X=r.getActiveMipmapLevel(),G=r.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let q=p!==un&&this.type===un,B=p===un&&this.type!==un;for(let F=0,Y=S.length;F<Y;F++){let ne=S[F],te=ne.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;i.copy(te.mapSize);let oe=te.getFrameExtents();if(i.multiply(oe),s.copy(te.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/oe.x),i.x=s.x*oe.x,te.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/oe.y),i.y=s.y*oe.y,te.mapSize.y=s.y)),te.map===null||q===!0||B===!0){let ie=this.type!==un?{minFilter:Nt,magFilter:Nt}:{};te.map!==null&&te.map.dispose(),te.map=new mn(i.x,i.y,ie),te.map.texture.name=ne.name+".shadowMap",te.camera.updateProjectionMatrix()}r.setRenderTarget(te.map),r.clear();let le=te.getViewportCount();for(let ie=0;ie<le;ie++){let re=te.getViewport(ie);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),G.viewport(a),te.updateMatrices(ne,ie),n=te.getFrustum(),g(E,U,te.camera,ne,this.type)}te.isPointLightShadow!==!0&&this.type===un&&y(te,U),te.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(L,O,X)}}var vu={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function _u(r){let e=new function(){let x=!1,I=new je,D=null,Q=new je(0,0,0,0);return{setMask:function(V){D===V||x||(r.colorMask(V,V,V,V),D=V)},setLocked:function(V){x=V},setClear:function(V,ee,ae,H,z){z===!0&&(V*=H,ee*=H,ae*=H),I.set(V,ee,ae,H),Q.equals(I)===!1&&(r.clearColor(V,ee,ae,H),Q.copy(I))},reset:function(){x=!1,D=null,Q.set(-1,0,0,0)}}},t=new function(){let x=!1,I=!1,D=null,Q=null,V=null;return{setReversed:function(ee){I=ee},setTest:function(ee){ee?me(r.DEPTH_TEST):ue(r.DEPTH_TEST)},setMask:function(ee){D===ee||x||(r.depthMask(ee),D=ee)},setFunc:function(ee){if(I&&(ee=vu[ee]),Q!==ee){switch(ee){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Q=ee}},setLocked:function(ee){x=ee},setClear:function(ee){V!==ee&&(r.clearDepth(ee),V=ee)},reset:function(){x=!1,D=null,Q=null,V=null}}},n=new function(){let x=!1,I=null,D=null,Q=null,V=null,ee=null,ae=null,H=null,z=null;return{setTest:function(j){x||(j?me(r.STENCIL_TEST):ue(r.STENCIL_TEST))},setMask:function(j){I===j||x||(r.stencilMask(j),I=j)},setFunc:function(j,J,ce){D===j&&Q===J&&V===ce||(r.stencilFunc(j,J,ce),D=j,Q=J,V=ce)},setOp:function(j,J,ce){ee===j&&ae===J&&H===ce||(r.stencilOp(j,J,ce),ee=j,ae=J,H=ce)},setLocked:function(j){x=j},setClear:function(j){z!==j&&(r.clearStencil(j),z=j)},reset:function(){x=!1,I=null,D=null,Q=null,V=null,ee=null,ae=null,H=null,z=null}}},i=new WeakMap,s=new WeakMap,a={},o={},A=new WeakMap,l=[],c=null,u=!1,h=null,d=null,f=null,_=null,m=null,p=null,y=null,v=new Oe(0,0,0),g=0,w=!1,S=null,E=null,U=null,L=null,O=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=q>=2);let F=null,Y={},ne=r.getParameter(r.SCISSOR_BOX),te=r.getParameter(r.VIEWPORT),oe=new je().fromArray(ne),le=new je().fromArray(te);function ie(x,I,D,Q){let V=new Uint8Array(4),ee=r.createTexture();r.bindTexture(x,ee),r.texParameteri(x,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(x,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ae=0;ae<D;ae++)x===r.TEXTURE_3D||x===r.TEXTURE_2D_ARRAY?r.texImage3D(I,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,V):r.texImage2D(I+ae,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,V);return ee}let re={};function me(x){a[x]!==!0&&(r.enable(x),a[x]=!0)}function ue(x){a[x]!==!1&&(r.disable(x),a[x]=!1)}re[r.TEXTURE_2D]=ie(r.TEXTURE_2D,r.TEXTURE_2D,1),re[r.TEXTURE_CUBE_MAP]=ie(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[r.TEXTURE_2D_ARRAY]=ie(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),re[r.TEXTURE_3D]=ie(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),t.setClear(1),n.setClear(0),me(r.DEPTH_TEST),t.setFunc(3),N(!1),P(1),me(r.CULL_FACE),k(0);let R={[Kn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};R[103]=r.MIN,R[104]=r.MAX;let M={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[_a]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[ya]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function k(x,I,D,Q,V,ee,ae,H,z,j){if(x!==0){if(u===!1&&(me(r.BLEND),u=!0),x===5)V=V||I,ee=ee||D,ae=ae||Q,I===d&&V===m||(r.blendEquationSeparate(R[I],R[V]),d=I,m=V),D===f&&Q===_&&ee===p&&ae===y||(r.blendFuncSeparate(M[D],M[Q],M[ee],M[ae]),f=D,_=Q,p=ee,y=ae),H.equals(v)!==!1&&z===g||(r.blendColor(H.r,H.g,H.b,z),v.copy(H),g=z),h=x,w=!1;else if(x!==h||j!==w){if(d===Kn&&m===Kn||(r.blendEquation(r.FUNC_ADD),d=Kn,m=Kn),j)switch(x){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",x)}else switch(x){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",x)}f=null,_=null,p=null,y=null,v.set(0,0,0),g=0,h=x,w=j}}else u===!0&&(ue(r.BLEND),u=!1)}function N(x){S!==x&&(x?r.frontFace(r.CW):r.frontFace(r.CCW),S=x)}function P(x){x!==0?(me(r.CULL_FACE),x!==E&&(x===1?r.cullFace(r.BACK):x===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ue(r.CULL_FACE),E=x}function C(x,I,D){x?(me(r.POLYGON_OFFSET_FILL),L===I&&O===D||(r.polygonOffset(I,D),L=I,O=D)):ue(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:t,stencil:n},enable:me,disable:ue,bindFramebuffer:function(x,I){return o[x]!==I&&(r.bindFramebuffer(x,I),o[x]=I,x===r.DRAW_FRAMEBUFFER&&(o[r.FRAMEBUFFER]=I),x===r.FRAMEBUFFER&&(o[r.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(x,I){let D=l,Q=!1;if(x){D=A.get(I),D===void 0&&(D=[],A.set(I,D));let V=x.textures;if(D.length!==V.length||D[0]!==r.COLOR_ATTACHMENT0){for(let ee=0,ae=V.length;ee<ae;ee++)D[ee]=r.COLOR_ATTACHMENT0+ee;D.length=V.length,Q=!0}}else D[0]!==r.BACK&&(D[0]=r.BACK,Q=!0);Q&&r.drawBuffers(D)},useProgram:function(x){return c!==x&&(r.useProgram(x),c=x,!0)},setBlending:k,setMaterial:function(x,I){x.side===2?ue(r.CULL_FACE):me(r.CULL_FACE);let D=x.side===wt;I&&(D=!D),N(D),x.blending===1&&x.transparent===!1?k(0):k(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),t.setFunc(x.depthFunc),t.setTest(x.depthTest),t.setMask(x.depthWrite),e.setMask(x.colorWrite);let Q=x.stencilWrite;n.setTest(Q),Q&&(n.setMask(x.stencilWriteMask),n.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),n.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),C(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?me(r.SAMPLE_ALPHA_TO_COVERAGE):ue(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:P,setLineWidth:function(x){x!==U&&(G&&r.lineWidth(x),U=x)},setPolygonOffset:C,setScissorTest:function(x){x?me(r.SCISSOR_TEST):ue(r.SCISSOR_TEST)},activeTexture:function(x){x===void 0&&(x=r.TEXTURE0+X-1),F!==x&&(r.activeTexture(x),F=x)},bindTexture:function(x,I,D){D===void 0&&(D=F===null?r.TEXTURE0+X-1:F);let Q=Y[D];Q===void 0&&(Q={type:void 0,texture:void 0},Y[D]=Q),Q.type===x&&Q.texture===I||(F!==D&&(r.activeTexture(D),F=D),r.bindTexture(x,I||re[x]),Q.type=x,Q.texture=I)},unbindTexture:function(){let x=Y[F];x!==void 0&&x.type!==void 0&&(r.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},updateUBOMapping:function(x,I){let D=s.get(I);D===void 0&&(D=new WeakMap,s.set(I,D));let Q=D.get(x);Q===void 0&&(Q=r.getUniformBlockIndex(I,x.name),D.set(x,Q))},uniformBlockBinding:function(x,I){let D=s.get(I).get(x);i.get(I)!==D&&(r.uniformBlockBinding(I,D,x.__bindingPointIndex),i.set(I,D))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},scissor:function(x){oe.equals(x)===!1&&(r.scissor(x.x,x.y,x.z,x.w),oe.copy(x))},viewport:function(x){le.equals(x)===!1&&(r.viewport(x.x,x.y,x.z,x.w),le.copy(x))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),a={},F=null,Y={},o={},A=new WeakMap,l=[],c=null,u=!1,h=null,d=null,f=null,_=null,m=null,p=null,y=null,v=new Oe(0,0,0),g=0,w=!1,S=null,E=null,U=null,L=null,O=null,oe.set(0,0,r.canvas.width,r.canvas.height),le.set(0,0,r.canvas.width,r.canvas.height),e.reset(),t.reset(),n.reset()}}}function fl(r,e,t,n){let i=function(s){switch(s){case fn:case Tl:return{byteLength:1,components:1};case er:case Pl:case lr:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case ei:case jo:case pn:return{byteLength:4,components:1};case Rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}(n);switch(t){case Cl:case Il:return r*e;case Ll:return r*e*2;case Ul:case Zo:return r*e/i.components*i.byteLength;case Nl:case Jo:return r*e*2/i.components*i.byteLength;case Dl:return r*e*3/i.components*i.byteLength;case qt:case Ko:return r*e*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case jr:case qr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Pa:return Math.max(r,16)*Math.max(e,8)/4;case ba:case Ta:return Math.max(r,8)*Math.max(e,8)/2;case Ra:case Ca:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Da:case Ia:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case za:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ka:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Yr:case ja:case qa:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ol:case Ya:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Za:case Ja:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yu(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new Ae,c=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,M){return d?new OffscreenCanvas(R,M):ns("canvas")}function _(R,M,k){let N=1,P=ue(R);if((P.width>k||P.height>k)&&(N=k/Math.max(P.width,P.height)),N<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let C=Math.floor(N*P.width),x=Math.floor(N*P.height);u===void 0&&(u=f(C,x));let I=M?f(C,x):u;return I.width=C,I.height=x,I.getContext("2d").drawImage(R,0,0,C,x),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+C+"x"+x+")."),I}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),R}return R}function m(R){return R.generateMipmaps&&R.minFilter!==Nt&&R.minFilter!==$t}function p(R){r.generateMipmap(R)}function y(R,M,k,N,P=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let C=M;if(M===r.RED&&(k===r.FLOAT&&(C=r.R32F),k===r.HALF_FLOAT&&(C=r.R16F),k===r.UNSIGNED_BYTE&&(C=r.R8)),M===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(C=r.R8UI),k===r.UNSIGNED_SHORT&&(C=r.R16UI),k===r.UNSIGNED_INT&&(C=r.R32UI),k===r.BYTE&&(C=r.R8I),k===r.SHORT&&(C=r.R16I),k===r.INT&&(C=r.R32I)),M===r.RG&&(k===r.FLOAT&&(C=r.RG32F),k===r.HALF_FLOAT&&(C=r.RG16F),k===r.UNSIGNED_BYTE&&(C=r.RG8)),M===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(C=r.RG8UI),k===r.UNSIGNED_SHORT&&(C=r.RG16UI),k===r.UNSIGNED_INT&&(C=r.RG32UI),k===r.BYTE&&(C=r.RG8I),k===r.SHORT&&(C=r.RG16I),k===r.INT&&(C=r.RG32I)),M===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(C=r.RGB8UI),k===r.UNSIGNED_SHORT&&(C=r.RGB16UI),k===r.UNSIGNED_INT&&(C=r.RGB32UI),k===r.BYTE&&(C=r.RGB8I),k===r.SHORT&&(C=r.RGB16I),k===r.INT&&(C=r.RGB32I)),M===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(C=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(C=r.RGBA16UI),k===r.UNSIGNED_INT&&(C=r.RGBA32UI),k===r.BYTE&&(C=r.RGBA8I),k===r.SHORT&&(C=r.RGBA16I),k===r.INT&&(C=r.RGBA32I)),M===r.RGB&&k===r.UNSIGNED_INT_5_9_9_9_REV&&(C=r.RGB9_E5),M===r.RGBA){let x=P?$r:We.getTransfer(N);k===r.FLOAT&&(C=r.RGBA32F),k===r.HALF_FLOAT&&(C=r.RGBA16F),k===r.UNSIGNED_BYTE&&(C=x===Ze?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(C=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(C=r.RGB5_A1)}return C!==r.R16F&&C!==r.R32F&&C!==r.RG16F&&C!==r.RG32F&&C!==r.RGBA16F&&C!==r.RGBA32F||e.get("EXT_color_buffer_float"),C}function v(R,M){let k;return R?M===null||M===ei||M===Pi?k=r.DEPTH24_STENCIL8:M===pn?k=r.DEPTH32F_STENCIL8:M===er&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ei||M===Pi?k=r.DEPTH_COMPONENT24:M===pn?k=r.DEPTH_COMPONENT32F:M===er&&(k=r.DEPTH_COMPONENT16),k}function g(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nt&&R.minFilter!==$t?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function w(R){let M=R.target;M.removeEventListener("dispose",w),function(k){let N=n.get(k);if(N.__webglInit===void 0)return;let P=k.source,C=h.get(P);if(C){let x=C[N.__cacheKey];x.usedTimes--,x.usedTimes===0&&E(k),Object.keys(C).length===0&&h.delete(P)}n.remove(k)}(M),M.isVideoTexture&&c.delete(M)}function S(R){let M=R.target;M.removeEventListener("dispose",S),function(k){let N=n.get(k);if(k.depthTexture&&k.depthTexture.dispose(),k.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(N.__webglFramebuffer[C]))for(let x=0;x<N.__webglFramebuffer[C].length;x++)r.deleteFramebuffer(N.__webglFramebuffer[C][x]);else r.deleteFramebuffer(N.__webglFramebuffer[C]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[C])}else{if(Array.isArray(N.__webglFramebuffer))for(let C=0;C<N.__webglFramebuffer.length;C++)r.deleteFramebuffer(N.__webglFramebuffer[C]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let C=0;C<N.__webglColorRenderbuffer.length;C++)N.__webglColorRenderbuffer[C]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[C]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let P=k.textures;for(let C=0,x=P.length;C<x;C++){let I=n.get(P[C]);I.__webglTexture&&(r.deleteTexture(I.__webglTexture),a.memory.textures--),n.remove(P[C])}n.remove(k)}(M)}function E(R){let M=n.get(R);r.deleteTexture(M.__webglTexture);let k=R.source;delete h.get(k)[M.__cacheKey],a.memory.textures--}let U=0;function L(R,M){let k=n.get(R);if(R.isVideoTexture&&function(N){let P=a.render.frame;c.get(N)!==P&&(c.set(N,P),N.update())}(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let N=R.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void F(k,R,M);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+M)}let O={[wa]:r.REPEAT,[Qi]:r.CLAMP_TO_EDGE,[Sa]:r.MIRRORED_REPEAT},X={[Nt]:r.NEAREST,[Dc]:r.NEAREST_MIPMAP_NEAREST,[mr]:r.NEAREST_MIPMAP_LINEAR,[$t]:r.LINEAR,[Os]:r.LINEAR_MIPMAP_NEAREST,[Mi]:r.LINEAR_MIPMAP_LINEAR},G={512:r.NEVER,519:r.ALWAYS,513:r.LESS,[Bl]:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function q(R,M){if(M.type!==pn||e.has("OES_texture_float_linear")!==!1||M.magFilter!==$t&&M.magFilter!==Os&&M.magFilter!==mr&&M.magFilter!==Mi&&M.minFilter!==$t&&M.minFilter!==Os&&M.minFilter!==mr&&M.minFilter!==Mi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,O[M.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,O[M.wrapT]),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,O[M.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,X[M.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,X[M.minFilter]),M.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,G[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Nt||M.minFilter!==mr&&M.minFilter!==Mi||M.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function B(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",w));let N=M.source,P=h.get(N);P===void 0&&(P={},h.set(N,P));let C=function(x){let I=[];return I.push(x.wrapS),I.push(x.wrapT),I.push(x.wrapR||0),I.push(x.magFilter),I.push(x.minFilter),I.push(x.anisotropy),I.push(x.internalFormat),I.push(x.format),I.push(x.type),I.push(x.generateMipmaps),I.push(x.premultiplyAlpha),I.push(x.flipY),I.push(x.unpackAlignment),I.push(x.colorSpace),I.join()}(M);if(C!==R.__cacheKey){P[C]===void 0&&(P[C]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),P[C].usedTimes++;let x=P[R.__cacheKey];x!==void 0&&(P[R.__cacheKey].usedTimes--,x.usedTimes===0&&E(M)),R.__cacheKey=C,R.__webglTexture=P[C].texture}return k}function F(R,M,k){let N=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(N=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(N=r.TEXTURE_3D);let P=B(R,M),C=M.source;t.bindTexture(N,R.__webglTexture,r.TEXTURE0+k);let x=n.get(C);if(C.version!==x.__version||P===!0){t.activeTexture(r.TEXTURE0+k);let I=We.getPrimaries(We.workingColorSpace),D=M.colorSpace===xi?null:We.getPrimaries(M.colorSpace),Q=M.colorSpace===xi||I===D?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let V=_(M.image,!1,i.maxTextureSize);V=me(M,V);let ee=s.convert(M.format,M.colorSpace),ae=s.convert(M.type),H,z=y(M.internalFormat,ee,ae,M.colorSpace,M.isVideoTexture);q(N,M);let j=M.mipmaps,J=M.isVideoTexture!==!0,ce=x.__version===void 0||P===!0,_e=C.dataReady,xe=g(M,V);if(M.isDepthTexture)z=v(M.format===Ri,M.type),ce&&(J?t.texStorage2D(r.TEXTURE_2D,1,z,V.width,V.height):t.texImage2D(r.TEXTURE_2D,0,z,V.width,V.height,0,ee,ae,null));else if(M.isDataTexture)if(j.length>0){J&&ce&&t.texStorage2D(r.TEXTURE_2D,xe,z,j[0].width,j[0].height);for(let ge=0,be=j.length;ge<be;ge++)H=j[ge],J?_e&&t.texSubImage2D(r.TEXTURE_2D,ge,0,0,H.width,H.height,ee,ae,H.data):t.texImage2D(r.TEXTURE_2D,ge,z,H.width,H.height,0,ee,ae,H.data);M.generateMipmaps=!1}else J?(ce&&t.texStorage2D(r.TEXTURE_2D,xe,z,V.width,V.height),_e&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,V.width,V.height,ee,ae,V.data)):t.texImage2D(r.TEXTURE_2D,0,z,V.width,V.height,0,ee,ae,V.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){J&&ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,z,j[0].width,j[0].height,V.depth);for(let ge=0,be=j.length;ge<be;ge++)if(H=j[ge],M.format!==qt)if(ee!==null)if(J){if(_e)if(M.layerUpdates.size>0){let ke=fl(H.width,H.height,M.format,M.type);for(let Ge of M.layerUpdates){let de=H.data.subarray(Ge*ke/H.data.BYTES_PER_ELEMENT,(Ge+1)*ke/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,Ge,H.width,H.height,1,ee,de,0,0)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,H.width,H.height,V.depth,ee,H.data,0,0)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ge,z,H.width,H.height,V.depth,0,H.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?_e&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,H.width,H.height,V.depth,ee,ae,H.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ge,z,H.width,H.height,V.depth,0,ee,ae,H.data)}else{J&&ce&&t.texStorage2D(r.TEXTURE_2D,xe,z,j[0].width,j[0].height);for(let ge=0,be=j.length;ge<be;ge++)H=j[ge],M.format!==qt?ee!==null?J?_e&&t.compressedTexSubImage2D(r.TEXTURE_2D,ge,0,0,H.width,H.height,ee,H.data):t.compressedTexImage2D(r.TEXTURE_2D,ge,z,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?_e&&t.texSubImage2D(r.TEXTURE_2D,ge,0,0,H.width,H.height,ee,ae,H.data):t.texImage2D(r.TEXTURE_2D,ge,z,H.width,H.height,0,ee,ae,H.data)}else if(M.isDataArrayTexture)if(J){if(ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,z,V.width,V.height,V.depth),_e)if(M.layerUpdates.size>0){let ge=fl(V.width,V.height,M.format,M.type);for(let be of M.layerUpdates){let ke=V.data.subarray(be*ge/V.data.BYTES_PER_ELEMENT,(be+1)*ge/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,be,V.width,V.height,1,ee,ae,ke)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ee,ae,V.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,z,V.width,V.height,V.depth,0,ee,ae,V.data);else if(M.isData3DTexture)J?(ce&&t.texStorage3D(r.TEXTURE_3D,xe,z,V.width,V.height,V.depth),_e&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ee,ae,V.data)):t.texImage3D(r.TEXTURE_3D,0,z,V.width,V.height,V.depth,0,ee,ae,V.data);else if(M.isFramebufferTexture){if(ce)if(J)t.texStorage2D(r.TEXTURE_2D,xe,z,V.width,V.height);else{let ge=V.width,be=V.height;for(let ke=0;ke<xe;ke++)t.texImage2D(r.TEXTURE_2D,ke,z,ge,be,0,ee,ae,null),ge>>=1,be>>=1}}else if(j.length>0){if(J&&ce){let ge=ue(j[0]);t.texStorage2D(r.TEXTURE_2D,xe,z,ge.width,ge.height)}for(let ge=0,be=j.length;ge<be;ge++)H=j[ge],J?_e&&t.texSubImage2D(r.TEXTURE_2D,ge,0,0,ee,ae,H):t.texImage2D(r.TEXTURE_2D,ge,z,ee,ae,H);M.generateMipmaps=!1}else if(J){if(ce){let ge=ue(V);t.texStorage2D(r.TEXTURE_2D,xe,z,ge.width,ge.height)}_e&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee,ae,V)}else t.texImage2D(r.TEXTURE_2D,0,z,ee,ae,V);m(M)&&p(N),x.__version=C.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Y(R,M,k,N,P,C){let x=s.convert(k.format,k.colorSpace),I=s.convert(k.type),D=y(k.internalFormat,x,I,k.colorSpace);if(!n.get(M).__hasExternalTextures){let Q=Math.max(1,M.width>>C),V=Math.max(1,M.height>>C);P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?t.texImage3D(P,C,D,Q,V,M.depth,0,x,I,null):t.texImage2D(P,C,D,Q,V,0,x,I,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),re(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,N,P,n.get(k).__webglTexture,0,ie(M)):(P===r.TEXTURE_2D||P>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,N,P,n.get(k).__webglTexture,C),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ne(R,M,k){if(r.bindRenderbuffer(r.RENDERBUFFER,R),M.depthBuffer){let N=M.depthTexture,P=N&&N.isDepthTexture?N.type:null,C=v(M.stencilBuffer,P),x=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=ie(M);re(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,I,C,M.width,M.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,I,C,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,C,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,x,r.RENDERBUFFER,R)}else{let N=M.textures;for(let P=0;P<N.length;P++){let C=N[P],x=s.convert(C.format,C.colorSpace),I=s.convert(C.type),D=y(C.internalFormat,x,I,C.colorSpace),Q=ie(M);k&&re(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,D,M.width,M.height):re(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,D,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,D,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function te(R){let M=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let N=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),N){let P=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,N.removeEventListener("dispose",P)};N.addEventListener("dispose",P),M.__depthDisposeCallback=P}M.__boundDepthTexture=N}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");(function(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(P.depthTexture).__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),L(P.depthTexture,0);let C=n.get(P.depthTexture).__webglTexture,x=ie(P);if(P.depthTexture.format===tr)re(P)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0,x):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0);else{if(P.depthTexture.format!==Ri)throw new Error("Unknown depthTexture format");re(P)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0,x):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0)}})(M.__webglFramebuffer,R)}else if(k){M.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[N]),M.__webglDepthbuffer[N]===void 0)M.__webglDepthbuffer[N]=r.createRenderbuffer(),ne(M.__webglDepthbuffer[N],R,!1);else{let P=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=M.__webglDepthbuffer[N];r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,P,r.RENDERBUFFER,C)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),ne(M.__webglDepthbuffer,R,!1);else{let N=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,P=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,P),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,P)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let oe=[],le=[];function ie(R){return Math.min(i.maxSamples,R.samples)}function re(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function me(R,M){let k=R.colorSpace,N=R.format,P=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Fn&&k!==xi&&(We.getTransfer(k)===Ze?N===qt&&P===fn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=function(){let R=U;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),U+=1,R},this.resetTextureUnits=function(){U=0},this.setTexture2D=L,this.setTexture2DArray=function(R,M){let k=n.get(R);R.version>0&&k.__version!==R.version?F(k,R,M):t.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+M)},this.setTexture3D=function(R,M){let k=n.get(R);R.version>0&&k.__version!==R.version?F(k,R,M):t.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+M)},this.setTextureCube=function(R,M){let k=n.get(R);R.version>0&&k.__version!==R.version?function(N,P,C){if(P.image.length!==6)return;let x=B(N,P),I=P.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+C);let D=n.get(I);if(I.version!==D.__version||x===!0){t.activeTexture(r.TEXTURE0+C);let Q=We.getPrimaries(We.workingColorSpace),V=P.colorSpace===xi?null:We.getPrimaries(P.colorSpace),ee=P.colorSpace===xi||Q===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ae=P.isCompressedTexture||P.image[0].isCompressedTexture,H=P.image[0]&&P.image[0].isDataTexture,z=[];for(let de=0;de<6;de++)z[de]=ae||H?H?P.image[de].image:P.image[de]:_(P.image[de],!0,i.maxCubemapSize),z[de]=me(P,z[de]);let j=z[0],J=s.convert(P.format,P.colorSpace),ce=s.convert(P.type),_e=y(P.internalFormat,J,ce,P.colorSpace),xe=P.isVideoTexture!==!0,ge=D.__version===void 0||x===!0,be=I.dataReady,ke,Ge=g(P,j);if(q(r.TEXTURE_CUBE_MAP,P),ae){xe&&ge&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ge,_e,j.width,j.height);for(let de=0;de<6;de++){ke=z[de].mipmaps;for(let we=0;we<ke.length;we++){let Ue=ke[we];P.format!==qt?J!==null?xe?be&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,0,0,Ue.width,Ue.height,J,Ue.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,_e,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,0,0,Ue.width,Ue.height,J,ce,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,_e,Ue.width,Ue.height,0,J,ce,Ue.data)}}}else{if(ke=P.mipmaps,xe&&ge){ke.length>0&&Ge++;let de=ue(z[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ge,_e,de.width,de.height)}for(let de=0;de<6;de++)if(H){xe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,z[de].width,z[de].height,J,ce,z[de].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,_e,z[de].width,z[de].height,0,J,ce,z[de].data);for(let we=0;we<ke.length;we++){let Ue=ke[we].image[de].image;xe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,0,0,Ue.width,Ue.height,J,ce,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,_e,Ue.width,Ue.height,0,J,ce,Ue.data)}}else{xe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,J,ce,z[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,_e,J,ce,z[de]);for(let we=0;we<ke.length;we++){let Ue=ke[we];xe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,0,0,J,ce,Ue.image[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,_e,J,ce,Ue.image[de])}}}m(P)&&p(r.TEXTURE_CUBE_MAP),D.__version=I.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}(k,R,M):t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+M)},this.rebindTextures=function(R,M,k){let N=n.get(R);M!==void 0&&Y(N.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&te(R)},this.setupRenderTarget=function(R){let M=R.texture,k=n.get(R),N=n.get(M);R.addEventListener("dispose",S);let P=R.textures,C=R.isWebGLCubeRenderTarget===!0,x=P.length>1;if(x||(N.__webglTexture===void 0&&(N.__webglTexture=r.createTexture()),N.__version=M.version,a.memory.textures++),C){k.__webglFramebuffer=[];for(let I=0;I<6;I++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[I]=[];for(let D=0;D<M.mipmaps.length;D++)k.__webglFramebuffer[I][D]=r.createFramebuffer()}else k.__webglFramebuffer[I]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let I=0;I<M.mipmaps.length;I++)k.__webglFramebuffer[I]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(x)for(let I=0,D=P.length;I<D;I++){let Q=n.get(P[I]);Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&re(R)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let I=0;I<P.length;I++){let D=P[I];k.__webglColorRenderbuffer[I]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[I]);let Q=s.convert(D.format,D.colorSpace),V=s.convert(D.type),ee=y(D.internalFormat,Q,V,D.colorSpace,R.isXRRenderTarget===!0),ae=ie(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,ee,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,k.__webglColorRenderbuffer[I])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),ne(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(C){t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture),q(r.TEXTURE_CUBE_MAP,M);for(let I=0;I<6;I++)if(M.mipmaps&&M.mipmaps.length>0)for(let D=0;D<M.mipmaps.length;D++)Y(k.__webglFramebuffer[I][D],R,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,D);else Y(k.__webglFramebuffer[I],R,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(M)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(x){for(let I=0,D=P.length;I<D;I++){let Q=P[I],V=n.get(Q);t.bindTexture(r.TEXTURE_2D,V.__webglTexture),q(r.TEXTURE_2D,Q),Y(k.__webglFramebuffer,R,Q,r.COLOR_ATTACHMENT0+I,r.TEXTURE_2D,0),m(Q)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let I=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,N.__webglTexture),q(I,M),M.mipmaps&&M.mipmaps.length>0)for(let D=0;D<M.mipmaps.length;D++)Y(k.__webglFramebuffer[D],R,M,r.COLOR_ATTACHMENT0,I,D);else Y(k.__webglFramebuffer,R,M,r.COLOR_ATTACHMENT0,I,0);m(M)&&p(I),t.unbindTexture()}R.depthBuffer&&te(R)},this.updateRenderTargetMipmap=function(R){let M=R.textures;for(let k=0,N=M.length;k<N;k++){let P=M[k];if(m(P)){let C=R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,x=n.get(P).__webglTexture;t.bindTexture(C,x),p(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(re(R)===!1){let M=R.textures,k=R.width,N=R.height,P=r.COLOR_BUFFER_BIT,C=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,x=n.get(R),I=M.length>1;if(I)for(let D=0;D<M.length;D++)t.bindFramebuffer(r.FRAMEBUFFER,x.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,x.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,x.__webglFramebuffer);for(let D=0;D<M.length;D++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(P|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(P|=r.STENCIL_BUFFER_BIT)),I){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,x.__webglColorRenderbuffer[D]);let Q=n.get(M[D]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Q,0)}r.blitFramebuffer(0,0,k,N,0,0,k,N,P,r.NEAREST),A===!0&&(oe.length=0,le.length=0,oe.push(r.COLOR_ATTACHMENT0+D),R.depthBuffer&&R.resolveDepthBuffer===!1&&(oe.push(C),le.push(C),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,le)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I)for(let D=0;D<M.length;D++){t.bindFramebuffer(r.FRAMEBUFFER,x.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,x.__webglColorRenderbuffer[D]);let Q=n.get(M[D]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,Q,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,x.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&A){let M=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=re}function xu(r,e){return{convert:function(t,n=""){let i,s=We.getTransfer(n);if(t===fn)return r.UNSIGNED_BYTE;if(t===qo)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Yo)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Rl)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Tl)return r.BYTE;if(t===Pl)return r.SHORT;if(t===er)return r.UNSIGNED_SHORT;if(t===jo)return r.INT;if(t===ei)return r.UNSIGNED_INT;if(t===pn)return r.FLOAT;if(t===lr)return r.HALF_FLOAT;if(t===Cl)return r.ALPHA;if(t===Dl)return r.RGB;if(t===qt)return r.RGBA;if(t===Il)return r.LUMINANCE;if(t===Ll)return r.LUMINANCE_ALPHA;if(t===tr)return r.DEPTH_COMPONENT;if(t===Ri)return r.DEPTH_STENCIL;if(t===Ul)return r.RED;if(t===Zo)return r.RED_INTEGER;if(t===Nl)return r.RG;if(t===Jo)return r.RG_INTEGER;if(t===Ko)return r.RGBA_INTEGER;if(t===Wr||t===Xr||t===jr||t===qr)if(s===Ze){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Wr)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Xr)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===jr)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===qr)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Wr)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Xr)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===jr)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===qr)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ba||t===Ea||t===Ta||t===Pa){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===ba)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ea)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ta)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Pa)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ra||t===Ca||t===Da){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Ra||t===Ca)return s===Ze?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Da)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ia||t===La||t===Ua||t===Na||t===Oa||t===Ba||t===Fa||t===za||t===Ha||t===ka||t===Ga||t===Va||t===Wa||t===Xa){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Ia)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===La)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ua)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Na)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Oa)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ba)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Fa)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===za)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ha)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===ka)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ga)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Va)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Wa)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Xa)return s===Ze?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Yr||t===ja||t===qa){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Yr)return s===Ze?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ja)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===qa)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ol||t===Ya||t===Za||t===Ja){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Yr)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Ya)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Za)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ja)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Pi?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var uo=class extends it{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ve=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mu={type:"move"},Ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,f=.005;l.inputState.pinching&&h>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(A.matrix.fromArray(s.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,s.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(s.linearVelocity)):A.hasLinearVelocity=!1,s.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(s.angularVelocity)):A.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mu)))}return o!==null&&(o.visible=i!==null),A!==null&&(A.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},po=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Pt;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fo=class extends In{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",A=1,l=null,c=null,u=null,h=null,d=null,f=null,_=new po,m=t.getContextAttributes(),p=null,y=null,v=[],g=[],w=new Ae,S=null,E=new it;E.layers.enable(1),E.viewport=new je;let U=new it;U.layers.enable(2),U.viewport=new je;let L=[E,U],O=new uo;O.layers.enable(1),O.layers.enable(2);let X=null,G=null;function q(ie){let re=g.indexOf(ie.inputSource);if(re===-1)return;let me=v[re];me!==void 0&&(me.update(ie.inputSource,ie.frame,l||a),me.dispatchEvent({type:ie.type,data:ie.inputSource}))}function B(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",F);for(let ie=0;ie<v.length;ie++){let re=g[ie];re!==null&&(g[ie]=null,v[ie].disconnect(re))}X=null,G=null,_.reset(),e.setRenderTarget(p),d=null,h=null,u=null,i=null,y=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}function F(ie){for(let re=0;re<ie.removed.length;re++){let me=ie.removed[re],ue=g.indexOf(me);ue>=0&&(g[ue]=null,v[ue].disconnect(me))}for(let re=0;re<ie.added.length;re++){let me=ie.added[re],ue=g.indexOf(me);if(ue===-1){for(let M=0;M<v.length;M++){if(M>=g.length){g.push(me),ue=M;break}if(g[M]===null){g[M]=me,ue=M;break}}if(ue===-1)break}let R=v[ue];R&&R.connect(me)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let re=v[ie];return re===void 0&&(re=new Ji,v[ie]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ie){let re=v[ie];return re===void 0&&(re=new Ji,v[ie]=re),re.getGripSpace()},this.getHand=function(ie){let re=v[ie];return re===void 0&&(re=new Ji,v[ie]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function(ie){s=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",B),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),i.renderState.layers===void 0){let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new mn(d.framebufferWidth,d.framebufferHeight,{format:qt,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,me=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?Ri:tr,me=m.stencil?Pi:ei);let R={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=new XRWebGLBinding(i,t),h=u.createProjectionLayer(R),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new mn(h.textureWidth,h.textureHeight,{format:qt,type:fn,depthTexture:new hs(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(A),l=null,a=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};let Y=new T,ne=new T;function te(ie,re){re===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(re.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let re=ie.near,me=ie.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(me=_.depthFar)),O.near=U.near=E.near=re,O.far=U.far=E.far=me,X===O.near&&G===O.far||(i.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,G=O.far);let ue=ie.parent,R=O.cameras;te(O,ue);for(let M=0;M<R.length;M++)te(R[M],ue);R.length===2?function(M,k,N){Y.setFromMatrixPosition(k.matrixWorld),ne.setFromMatrixPosition(N.matrixWorld);let P=Y.distanceTo(ne),C=k.projectionMatrix.elements,x=N.projectionMatrix.elements,I=C[14]/(C[10]-1),D=C[14]/(C[10]+1),Q=(C[9]+1)/C[5],V=(C[9]-1)/C[5],ee=(C[8]-1)/C[0],ae=(x[8]+1)/x[0],H=I*ee,z=I*ae,j=P/(-ee+ae),J=j*-ee;if(k.matrixWorld.decompose(M.position,M.quaternion,M.scale),M.translateX(J),M.translateZ(j),M.matrixWorld.compose(M.position,M.quaternion,M.scale),M.matrixWorldInverse.copy(M.matrixWorld).invert(),C[10]===-1)M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let ce=I+j,_e=D+j,xe=H-J,ge=z+(P-J),be=Q*D/_e*ce,ke=V*D/_e*ce;M.projectionMatrix.makePerspective(xe,ge,be,ke,ce,_e),M.projectionMatrixInverse.copy(M.projectionMatrix).invert()}}(O,E,U):O.projectionMatrix.copy(E.projectionMatrix),function(M,k,N){N===null?M.matrix.copy(k.matrixWorld):(M.matrix.copy(N.matrixWorld),M.matrix.invert(),M.matrix.multiply(k.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=2*$a*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}(ie,O,ue)},this.getCamera=function(){return O},this.getFoveation=function(){if(h!==null||d!==null)return A},this.setFoveation=function(ie){A=ie,h!==null&&(h.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)};let oe=null,le=new kl;le.setAnimationLoop(function(ie,re){if(c=re.getViewerPose(l||a),f=re,c!==null){let me=c.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ue=!1;me.length!==O.cameras.length&&(O.cameras.length=0,ue=!0);for(let M=0;M<me.length;M++){let k=me[M],N=null;if(d!==null)N=d.getViewport(k);else{let C=u.getViewSubImage(h,k);N=C.viewport,M===0&&(e.setRenderTargetTextures(y,C.colorTexture,h.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(y))}let P=L[M];P===void 0&&(P=new it,P.layers.enable(M),P.viewport=new je,L[M]=P),P.matrix.fromArray(k.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(k.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(N.x,N.y,N.width,N.height),M===0&&(O.matrix.copy(P.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ue===!0&&O.cameras.push(P)}let R=i.enabledFeatures;if(R&&R.includes("depth-sensing")){let M=u.getDepthInformation(me[0]);M&&M.isValid&&M.texture&&_.init(e,M,i.renderState)}}for(let me=0;me<v.length;me++){let ue=g[me],R=v[me];ue!==null&&R!==void 0&&R.update(ue,re,l||a)}oe&&oe(ie,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),f=null}),this.setAnimationLoop=function(ie){oe=ie},this.dispose=function(){}}},Zn=new tn,wu=new De;function Su(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===wt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===wt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,A=a.envMapRotation;o&&(i.envMap.value=o,Zn.copy(A),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),i.envMapRotation.value.setFromMatrix4(wu.makeRotationFromEuler(Zn)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Hl(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,A){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),function(l,c){c.gradientMap&&(l.gradientMap.value=c.gradientMap)}(i,s)):s.isMeshPhongMaterial?(n(i,s),function(l,c){l.specular.value.copy(c.specular),l.shininess.value=Math.max(c.shininess,1e-4)}(i,s)):s.isMeshStandardMaterial?(n(i,s),function(l,c){l.metalness.value=c.metalness,c.metalnessMap&&(l.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,l.metalnessMapTransform)),l.roughness.value=c.roughness,c.roughnessMap&&(l.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,l.roughnessMapTransform)),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)}(i,s),s.isMeshPhysicalMaterial&&function(l,c,u){l.ior.value=c.ior,c.sheen>0&&(l.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),l.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(l.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,l.sheenColorMapTransform)),c.sheenRoughnessMap&&(l.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,l.sheenRoughnessMapTransform))),c.clearcoat>0&&(l.clearcoat.value=c.clearcoat,l.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(l.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,l.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(l.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===wt&&l.clearcoatNormalScale.value.negate())),c.dispersion>0&&(l.dispersion.value=c.dispersion),c.iridescence>0&&(l.iridescence.value=c.iridescence,l.iridescenceIOR.value=c.iridescenceIOR,l.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(l.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,l.iridescenceMapTransform)),c.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),c.transmission>0&&(l.transmission.value=c.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),c.transmissionMap&&(l.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,l.transmissionMapTransform)),l.thickness.value=c.thickness,c.thicknessMap&&(l.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=c.attenuationDistance,l.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(l.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(l.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=c.specularIntensity,l.specularColor.value.copy(c.specularColor),c.specularColorMap&&(l.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,l.specularColorMapTransform)),c.specularIntensityMap&&(l.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,l.specularIntensityMapTransform))}(i,s,A)):s.isMeshMatcapMaterial?(n(i,s),function(l,c){c.matcap&&(l.matcap.value=c.matcap)}(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),function(l,c){let u=e.get(c).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far}(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?(function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform))}(i,s),s.isLineDashedMaterial&&function(l,c){l.dashSize.value=c.dashSize,l.totalSize.value=c.dashSize+c.gapSize,l.scale.value=c.scale}(i,s)):s.isPointsMaterial?function(l,c,u,h){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.size.value=c.size*u,l.scale.value=.5*h,c.map&&(l.map.value=c.map,t(c.map,l.uvTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)}(i,s,a,o):s.isSpriteMaterial?function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.rotation.value=c.rotation,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)}(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function bu(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function A(u,h,d,f){let _=u.value,m=h+"_"+d;if(f[m]===void 0)return f[m]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let p=f[m];if(typeof _=="number"||typeof _=="boolean"){if(p!==_)return f[m]=_,!0}else if(p.equals(_)===!1)return p.copy(_),!0}return!1}function l(u){let h={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(h.boundary=4,h.storage=4):u.isVector2?(h.boundary=8,h.storage=8):u.isVector3||u.isColor?(h.boundary=16,h.storage=12):u.isVector4?(h.boundary=16,h.storage=16):u.isMatrix3?(h.boundary=48,h.storage=48):u.isMatrix4?(h.boundary=64,h.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),h}function c(u){let h=u.target;h.removeEventListener("dispose",c);let d=a.indexOf(h.__bindingPointIndex);a.splice(d,1),r.deleteBuffer(i[h.id]),delete i[h.id],delete s[h.id]}return{bind:function(u,h){let d=h.program;n.uniformBlockBinding(u,d)},update:function(u,h){let d=i[u.id];d===void 0&&(function(m){let p=m.uniforms,y=0,v=16;for(let w=0,S=p.length;w<S;w++){let E=Array.isArray(p[w])?p[w]:[p[w]];for(let U=0,L=E.length;U<L;U++){let O=E[U],X=Array.isArray(O.value)?O.value:[O.value];for(let G=0,q=X.length;G<q;G++){let B=l(X[G]),F=y%v,Y=F%B.boundary,ne=F+Y;y+=Y,ne!==0&&v-ne<B.storage&&(y+=v-ne),O.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=B.storage}}}let g=y%v;g>0&&(y+=v-g),m.__size=y,m.__cache={}}(u),d=function(m){let p=function(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=p;let y=r.createBuffer(),v=m.__size,g=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,v,g),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,p,y),y}(u),i[u.id]=d,u.addEventListener("dispose",c));let f=h.program;n.updateUBOMapping(u,f);let _=e.render.frame;s[u.id]!==_&&(function(m){let p=i[m.id],y=m.uniforms,v=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,p);for(let g=0,w=y.length;g<w;g++){let S=Array.isArray(y[g])?y[g]:[y[g]];for(let E=0,U=S.length;E<U;E++){let L=S[E];if(A(L,g,E,v)===!0){let O=L.__offset,X=Array.isArray(L.value)?L.value:[L.value],G=0;for(let q=0;q<X.length;q++){let B=X[q],F=l(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,O+G,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,G),G+=F.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(u),s[u.id]=_)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Rt=class{constructor(e={}){let{canvas:t=Lc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=e,h;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let d=new Uint32Array(4),f=new Int32Array(4),_=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=at,this.toneMapping=Rn,this.toneMappingExposure=1;let v=this,g=!1,w=0,S=0,E=null,U=-1,L=null,O=new je,X=new je,G=null,q=new Oe(0),B=0,F=t.width,Y=t.height,ne=1,te=null,oe=null,le=new je(0,0,F,Y),ie=new je(0,0,F,Y),re=!1,me=new Ui,ue=!1,R=!1,M=new De,k=new De,N=new T,P=new je,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},x=!1;function I(){return E===null?ne:1}let D,Q,V,ee,ae,H,z,j,J,ce,_e,xe,ge,be,ke,Ge,de,we,Ue,yn,Ht,ft,an,zn,W=n;function Hn(b,Z){return t.getContext(b,Z)}try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${va}`),t.addEventListener("webglcontextlost",lA,!1),t.addEventListener("webglcontextrestored",cA,!1),t.addEventListener("webglcontextcreationerror",hA,!1),W===null){let Z="webgl2";if(W=Hn(Z,b),W===null)throw Hn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}function Hi(){D=new sh(W),D.init(),ft=new xu(W,D),Q=new th(W,D,e,ft),V=new _u(W),Q.reverseDepthBuffer&&V.buffers.depth.setReversed(!0),ee=new Ah(W),ae=new lu,H=new yu(W,D,V,ae,Q,ft,ee),z=new ih(v),j=new rh(v),J=new Jc(W),an=new Qc(W,J),ce=new ah(W,J,ee,an),_e=new ch(W,ce,J,ee),Ue=new lh(W,Q,H),Ge=new nh(ae),xe=new Au(v,z,j,D,Q,an,Ge),ge=new Su(v,ae),be=new hu,ke=new mu(D),we=new $c(v,z,j,V,_e,h,A),de=new gu(v,_e,Q),zn=new bu(W,ee,Q,V),yn=new eh(W,D,ee),Ht=new oh(W,D,ee),ee.programs=xe.programs,v.capabilities=Q,v.extensions=D,v.properties=ae,v.renderLists=be,v.shadowMap=de,v.state=V,v.info=ee}Hi();let ct=new fo(v,W);function lA(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function cA(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;let b=ee.autoReset,Z=de.enabled,$=de.autoUpdate,se=de.needsUpdate,K=de.type;Hi(),ee.autoReset=b,de.enabled=Z,de.autoUpdate=$,de.needsUpdate=se,de.type=K}function hA(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function uA(b){let Z=b.target;Z.removeEventListener("dispose",uA),function($){(function(se){let K=ae.get(se).programs;K!==void 0&&(K.forEach(function(he){xe.releaseProgram(he)}),se.isShaderMaterial&&xe.releaseShaderCache(se))})($),ae.remove($)}(Z)}function dA(b,Z,$){b.transparent===!0&&b.side===2&&b.forceSinglePass===!1?(b.side=wt,b.needsUpdate=!0,pr(b,Z,$),b.side=Dn,b.needsUpdate=!0,pr(b,Z,$),b.side=2):pr(b,Z,$)}this.xr=ct,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let b=D.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=D.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(b){b!==void 0&&(ne=b,this.setSize(F,Y,!1))},this.getSize=function(b){return b.set(F,Y)},this.setSize=function(b,Z,$=!0){ct.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(F=b,Y=Z,t.width=Math.floor(b*ne),t.height=Math.floor(Z*ne),$===!0&&(t.style.width=b+"px",t.style.height=Z+"px"),this.setViewport(0,0,b,Z))},this.getDrawingBufferSize=function(b){return b.set(F*ne,Y*ne).floor()},this.setDrawingBufferSize=function(b,Z,$){F=b,Y=Z,ne=$,t.width=Math.floor(b*$),t.height=Math.floor(Z*$),this.setViewport(0,0,b,Z)},this.getCurrentViewport=function(b){return b.copy(O)},this.getViewport=function(b){return b.copy(le)},this.setViewport=function(b,Z,$,se){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,Z,$,se),V.viewport(O.copy(le).multiplyScalar(ne).round())},this.getScissor=function(b){return b.copy(ie)},this.setScissor=function(b,Z,$,se){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,Z,$,se),V.scissor(X.copy(ie).multiplyScalar(ne).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(b){V.setScissorTest(re=b)},this.setOpaqueSort=function(b){te=b},this.setTransparentSort=function(b){oe=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(b=!0,Z=!0,$=!0){let se=0;if(b){let K=!1;if(E!==null){let he=E.texture.format;K=he===Ko||he===Jo||he===Zo}if(K){let he=E.texture.type,ve=he===fn||he===ei||he===er||he===Pi||he===qo||he===Yo,ye=we.getClearColor(),Me=we.getClearAlpha(),Pe=ye.r,Te=ye.g,Ee=ye.b;ve?(d[0]=Pe,d[1]=Te,d[2]=Ee,d[3]=Me,W.clearBufferuiv(W.COLOR,0,d)):(f[0]=Pe,f[1]=Te,f[2]=Ee,f[3]=Me,W.clearBufferiv(W.COLOR,0,f))}else se|=W.COLOR_BUFFER_BIT}Z&&(se|=W.DEPTH_BUFFER_BIT,W.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),$&&(se|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",lA,!1),t.removeEventListener("webglcontextrestored",cA,!1),t.removeEventListener("webglcontextcreationerror",hA,!1),be.dispose(),ke.dispose(),ae.dispose(),z.dispose(),j.dispose(),_e.dispose(),an.dispose(),zn.dispose(),xe.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",pA),ct.removeEventListener("sessionend",fA),kn.stop()},this.renderBufferDirect=function(b,Z,$,se,K,he){Z===null&&(Z=C);let ve=K.isMesh&&K.matrixWorld.determinant()<0,ye=function(He,tt,dt,Ne,Ce){tt.isScene!==!0&&(tt=C),H.resetTextureUnits();let kt=tt.fog,pc=Ne.isMeshStandardMaterial?tt.environment:null,fc=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Fn,fr=(Ne.isMeshStandardMaterial?j:z).get(Ne.envMap||pc),mc=Ne.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,gc=!!dt.attributes.tangent&&(!!Ne.normalMap||Ne.anisotropy>0),vc=!!dt.morphAttributes.position,_c=!!dt.morphAttributes.normal,yc=!!dt.morphAttributes.color,xA=Rn;Ne.toneMapped&&(E!==null&&E.isXRRenderTarget!==!0||(xA=v.toneMapping));let MA=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,xc=MA!==void 0?MA.length:0,Fe=ae.get(Ne),Mc=m.state.lights;if(ue===!0&&(R===!0||He!==L)){let Lt=He===L&&Ne.id===U;Ge.setState(Ne,He,Lt)}let Gt=!1;Ne.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Mc.state.version||Fe.outputColorSpace!==fc||Ce.isBatchedMesh&&Fe.batching===!1?Gt=!0:Ce.isBatchedMesh||Fe.batching!==!0?Ce.isBatchedMesh&&Fe.batchingColor===!0&&Ce.colorTexture===null||Ce.isBatchedMesh&&Fe.batchingColor===!1&&Ce.colorTexture!==null||Ce.isInstancedMesh&&Fe.instancing===!1?Gt=!0:Ce.isInstancedMesh||Fe.instancing!==!0?Ce.isSkinnedMesh&&Fe.skinning===!1?Gt=!0:Ce.isSkinnedMesh||Fe.skinning!==!0?Ce.isInstancedMesh&&Fe.instancingColor===!0&&Ce.instanceColor===null||Ce.isInstancedMesh&&Fe.instancingColor===!1&&Ce.instanceColor!==null||Ce.isInstancedMesh&&Fe.instancingMorph===!0&&Ce.morphTexture===null||Ce.isInstancedMesh&&Fe.instancingMorph===!1&&Ce.morphTexture!==null||Fe.envMap!==fr||Ne.fog===!0&&Fe.fog!==kt?Gt=!0:Fe.numClippingPlanes===void 0||Fe.numClippingPlanes===Ge.numPlanes&&Fe.numIntersection===Ge.numIntersection?(Fe.vertexAlphas!==mc||Fe.vertexTangents!==gc||Fe.morphTargets!==vc||Fe.morphNormals!==_c||Fe.morphColors!==yc||Fe.toneMapping!==xA||Fe.morphTargetsCount!==xc)&&(Gt=!0):Gt=!0:Gt=!0:Gt=!0:Gt=!0:(Gt=!0,Fe.__version=Ne.version);let Gn=Fe.currentProgram;Gt===!0&&(Gn=pr(Ne,tt,Ce));let wA=!1,ki=!1,Us=!1,st=Gn.getUniforms(),xn=Fe.uniforms;if(V.useProgram(Gn.program)&&(wA=!0,ki=!0,Us=!0),Ne.id!==U&&(U=Ne.id,ki=!0),wA||L!==He){Q.reverseDepthBuffer?(M.copy(He.projectionMatrix),function(Vn){let Ke=Vn.elements;Ke[2]=.5*Ke[2]+.5*Ke[3],Ke[6]=.5*Ke[6]+.5*Ke[7],Ke[10]=.5*Ke[10]+.5*Ke[11],Ke[14]=.5*Ke[14]+.5*Ke[15]}(M),function(Vn){let Ke=Vn.elements;Ke[11]===-1?(Ke[10]=-Ke[10]-1,Ke[14]=-Ke[14]):(Ke[10]=-Ke[10],Ke[14]=1-Ke[14])}(M),st.setValue(W,"projectionMatrix",M)):st.setValue(W,"projectionMatrix",He.projectionMatrix),st.setValue(W,"viewMatrix",He.matrixWorldInverse);let Lt=st.map.cameraPosition;Lt!==void 0&&Lt.setValue(W,N.setFromMatrixPosition(He.matrixWorld)),Q.logarithmicDepthBuffer&&st.setValue(W,"logDepthBufFC",2/(Math.log(He.far+1)/Math.LN2)),(Ne.isMeshPhongMaterial||Ne.isMeshToonMaterial||Ne.isMeshLambertMaterial||Ne.isMeshBasicMaterial||Ne.isMeshStandardMaterial||Ne.isShaderMaterial)&&st.setValue(W,"isOrthographic",He.isOrthographicCamera===!0),L!==He&&(L=He,ki=!0,Us=!0)}if(Ce.isSkinnedMesh){st.setOptional(W,Ce,"bindMatrix"),st.setOptional(W,Ce,"bindMatrixInverse");let Lt=Ce.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),st.setValue(W,"boneTexture",Lt.boneTexture,H))}Ce.isBatchedMesh&&(st.setOptional(W,Ce,"batchingTexture"),st.setValue(W,"batchingTexture",Ce._matricesTexture,H),st.setOptional(W,Ce,"batchingIdTexture"),st.setValue(W,"batchingIdTexture",Ce._indirectTexture,H),st.setOptional(W,Ce,"batchingColorTexture"),Ce._colorsTexture!==null&&st.setValue(W,"batchingColorTexture",Ce._colorsTexture,H));let Ns=dt.morphAttributes;Ns.position===void 0&&Ns.normal===void 0&&Ns.color===void 0||Ue.update(Ce,dt,Gn),(ki||Fe.receiveShadow!==Ce.receiveShadow)&&(Fe.receiveShadow=Ce.receiveShadow,st.setValue(W,"receiveShadow",Ce.receiveShadow)),Ne.isMeshGouraudMaterial&&Ne.envMap!==null&&(xn.envMap.value=fr,xn.flipEnvMap.value=fr.isCubeTexture&&fr.isRenderTargetTexture===!1?-1:1),Ne.isMeshStandardMaterial&&Ne.envMap===null&&tt.environment!==null&&(xn.envMapIntensity.value=tt.environmentIntensity),ki&&(st.setValue(W,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&(Vt=Us,(Jt=xn).ambientLightColor.needsUpdate=Vt,Jt.lightProbe.needsUpdate=Vt,Jt.directionalLights.needsUpdate=Vt,Jt.directionalLightShadows.needsUpdate=Vt,Jt.pointLights.needsUpdate=Vt,Jt.pointLightShadows.needsUpdate=Vt,Jt.spotLights.needsUpdate=Vt,Jt.spotLightShadows.needsUpdate=Vt,Jt.rectAreaLights.needsUpdate=Vt,Jt.hemisphereLights.needsUpdate=Vt),kt&&Ne.fog===!0&&ge.refreshFogUniforms(xn,kt),ge.refreshMaterialUniforms(xn,Ne,ne,Y,m.state.transmissionRenderTarget[He.id]),bi.upload(W,_A(Fe),xn,H));var Jt,Vt;if(Ne.isShaderMaterial&&Ne.uniformsNeedUpdate===!0&&(bi.upload(W,_A(Fe),xn,H),Ne.uniformsNeedUpdate=!1),Ne.isSpriteMaterial&&st.setValue(W,"center",Ce.center),st.setValue(W,"modelViewMatrix",Ce.modelViewMatrix),st.setValue(W,"normalMatrix",Ce.normalMatrix),st.setValue(W,"modelMatrix",Ce.matrixWorld),Ne.isShaderMaterial||Ne.isRawShaderMaterial){let Lt=Ne.uniformsGroups;for(let Vn=0,Ke=Lt.length;Vn<Ke;Vn++){let SA=Lt[Vn];zn.update(SA,Gn),zn.bind(SA,Gn)}}return Gn}(b,Z,$,se,K);V.setMaterial(se,ve);let Me=$.index,Pe=1;if(se.wireframe===!0){if(Me=ce.getWireframeAttribute($),Me===void 0)return;Pe=2}let Te=$.drawRange,Ee=$.attributes.position,ze=Te.start*Pe,rt=(Te.start+Te.count)*Pe;he!==null&&(ze=Math.max(ze,he.start*Pe),rt=Math.min(rt,(he.start+he.count)*Pe)),Me!==null?(ze=Math.max(ze,0),rt=Math.min(rt,Me.count)):Ee!=null&&(ze=Math.max(ze,0),rt=Math.min(rt,Ee.count));let et=rt-ze;if(et<0||et===1/0)return;let ht;an.setup(K,se,ye,$,Me);let Ye=yn;if(Me!==null&&(ht=J.get(Me),Ye=Ht,Ye.setIndex(ht)),K.isMesh)se.wireframe===!0?(V.setLineWidth(se.wireframeLinewidth*I()),Ye.setMode(W.LINES)):Ye.setMode(W.TRIANGLES);else if(K.isLine){let He=se.linewidth;He===void 0&&(He=1),V.setLineWidth(He*I()),K.isLineSegments?Ye.setMode(W.LINES):K.isLineLoop?Ye.setMode(W.LINE_LOOP):Ye.setMode(W.LINE_STRIP)}else K.isPoints?Ye.setMode(W.POINTS):K.isSprite&&Ye.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ye.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))Ye.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let He=K._multiDrawStarts,tt=K._multiDrawCounts,dt=K._multiDrawCount,Ne=Me?J.get(Me).bytesPerElement:1,Ce=ae.get(se).currentProgram.getUniforms();for(let kt=0;kt<dt;kt++)Ce.setValue(W,"_gl_DrawID",kt),Ye.render(He[kt]/Ne,tt[kt])}else if(K.isInstancedMesh)Ye.renderInstances(ze,et,K.count);else if($.isInstancedBufferGeometry){let He=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,tt=Math.min($.instanceCount,He);Ye.renderInstances(ze,et,tt)}else Ye.render(ze,et)},this.compile=function(b,Z,$=null){$===null&&($=b),m=ke.get($),m.init(Z),y.push(m),$.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),b!==$&&b.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();let se=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let he=K.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let ye=he[ve];dA(ye,$,K),se.add(ye)}else dA(he,$,K),se.add(he)}),y.pop(),m=null,se},this.compileAsync=function(b,Z,$=null){let se=this.compile(b,Z,$);return new Promise(K=>{function he(){se.forEach(function(ve){ae.get(ve).currentProgram.isReady()&&se.delete(ve)}),se.size!==0?setTimeout(he,10):K(b)}D.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Is=null;function pA(){kn.stop()}function fA(){kn.start()}let kn=new kl;function Ls(b,Z,$,se){if(b.visible===!1)return;if(b.layers.test(Z.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Z);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||me.intersectsSprite(b)){se&&P.setFromMatrixPosition(b.matrixWorld).applyMatrix4(k);let he=_e.update(b),ve=b.material;ve.visible&&_.push(b,he,ve,$,P.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||me.intersectsObject(b))){let he=_e.update(b),ve=b.material;if(se&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),P.copy(b.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),P.copy(he.boundingSphere.center)),P.applyMatrix4(b.matrixWorld).applyMatrix4(k)),Array.isArray(ve)){let ye=he.groups;for(let Me=0,Pe=ye.length;Me<Pe;Me++){let Te=ye[Me],Ee=ve[Te.materialIndex];Ee&&Ee.visible&&_.push(b,he,Ee,$,P.z,Te)}}else ve.visible&&_.push(b,he,ve,$,P.z,null)}}let K=b.children;for(let he=0,ve=K.length;he<ve;he++)Ls(K[he],Z,$,se)}function mA(b,Z,$,se){let K=b.opaque,he=b.transmissive,ve=b.transparent;m.setupLightsView($),ue===!0&&Ge.setGlobalState(v.clippingPlanes,$),se&&V.viewport(O.copy(se)),K.length>0&&dr(K,Z,$),he.length>0&&dr(he,Z,$),ve.length>0&&dr(ve,Z,$),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function gA(b,Z,$,se){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[se.id]===void 0&&(m.state.transmissionRenderTarget[se.id]=new mn(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?lr:fn,minFilter:Mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let K=m.state.transmissionRenderTarget[se.id],he=se.viewport||O;K.setSize(he.z,he.w);let ve=v.getRenderTarget();v.setRenderTarget(K),v.getClearColor(q),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),x&&we.render($);let ye=v.toneMapping;v.toneMapping=Rn;let Me=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),m.setupLightsView(se),ue===!0&&Ge.setGlobalState(v.clippingPlanes,se),dr(b,$,se),H.updateMultisampleRenderTarget(K),H.updateRenderTargetMipmap(K),D.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Te=0,Ee=Z.length;Te<Ee;Te++){let ze=Z[Te],rt=ze.object,et=ze.geometry,ht=ze.material,Ye=ze.group;if(ht.side===2&&rt.layers.test(se.layers)){let He=ht.side;ht.side=wt,ht.needsUpdate=!0,vA(rt,$,se,et,ht,Ye),ht.side=He,ht.needsUpdate=!0,Pe=!0}}Pe===!0&&(H.updateMultisampleRenderTarget(K),H.updateRenderTargetMipmap(K))}v.setRenderTarget(ve),v.setClearColor(q,B),Me!==void 0&&(se.viewport=Me),v.toneMapping=ye}function dr(b,Z,$){let se=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,he=b.length;K<he;K++){let ve=b[K],ye=ve.object,Me=ve.geometry,Pe=se===null?ve.material:se,Te=ve.group;ye.layers.test($.layers)&&vA(ye,Z,$,Me,Pe,Te)}}function vA(b,Z,$,se,K,he){b.onBeforeRender(v,Z,$,se,K,he),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(v,Z,$,se,b,he),K.transparent===!0&&K.side===2&&K.forceSinglePass===!1?(K.side=wt,K.needsUpdate=!0,v.renderBufferDirect($,Z,se,K,b,he),K.side=Dn,K.needsUpdate=!0,v.renderBufferDirect($,Z,se,K,b,he),K.side=2):v.renderBufferDirect($,Z,se,K,b,he),b.onAfterRender(v,Z,$,se,K,he)}function pr(b,Z,$){Z.isScene!==!0&&(Z=C);let se=ae.get(b),K=m.state.lights,he=m.state.shadowsArray,ve=K.state.version,ye=xe.getParameters(b,K.state,he,Z,$),Me=xe.getProgramCacheKey(ye),Pe=se.programs;se.environment=b.isMeshStandardMaterial?Z.environment:null,se.fog=Z.fog,se.envMap=(b.isMeshStandardMaterial?j:z).get(b.envMap||se.environment),se.envMapRotation=se.environment!==null&&b.envMap===null?Z.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",uA),Pe=new Map,se.programs=Pe);let Te=Pe.get(Me);if(Te!==void 0){if(se.currentProgram===Te&&se.lightsStateVersion===ve)return yA(b,ye),Te}else ye.uniforms=xe.getUniforms(b),b.onBeforeCompile(ye,v),Te=xe.acquireProgram(ye,Me),Pe.set(Me,Te),se.uniforms=ye.uniforms;let Ee=se.uniforms;return(b.isShaderMaterial||b.isRawShaderMaterial)&&b.clipping!==!0||(Ee.clippingPlanes=Ge.uniform),yA(b,ye),se.needsLights=function(ze){return ze.isMeshLambertMaterial||ze.isMeshToonMaterial||ze.isMeshPhongMaterial||ze.isMeshStandardMaterial||ze.isShadowMaterial||ze.isShaderMaterial&&ze.lights===!0}(b),se.lightsStateVersion=ve,se.needsLights&&(Ee.ambientLightColor.value=K.state.ambient,Ee.lightProbe.value=K.state.probe,Ee.directionalLights.value=K.state.directional,Ee.directionalLightShadows.value=K.state.directionalShadow,Ee.spotLights.value=K.state.spot,Ee.spotLightShadows.value=K.state.spotShadow,Ee.rectAreaLights.value=K.state.rectArea,Ee.ltc_1.value=K.state.rectAreaLTC1,Ee.ltc_2.value=K.state.rectAreaLTC2,Ee.pointLights.value=K.state.point,Ee.pointLightShadows.value=K.state.pointShadow,Ee.hemisphereLights.value=K.state.hemi,Ee.directionalShadowMap.value=K.state.directionalShadowMap,Ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ee.spotShadowMap.value=K.state.spotShadowMap,Ee.spotLightMatrix.value=K.state.spotLightMatrix,Ee.spotLightMap.value=K.state.spotLightMap,Ee.pointShadowMap.value=K.state.pointShadowMap,Ee.pointShadowMatrix.value=K.state.pointShadowMatrix),se.currentProgram=Te,se.uniformsList=null,Te}function _A(b){if(b.uniformsList===null){let Z=b.currentProgram.getUniforms();b.uniformsList=bi.seqWithValue(Z.seq,b.uniforms)}return b.uniformsList}function yA(b,Z){let $=ae.get(b);$.outputColorSpace=Z.outputColorSpace,$.batching=Z.batching,$.batchingColor=Z.batchingColor,$.instancing=Z.instancing,$.instancingColor=Z.instancingColor,$.instancingMorph=Z.instancingMorph,$.skinning=Z.skinning,$.morphTargets=Z.morphTargets,$.morphNormals=Z.morphNormals,$.morphColors=Z.morphColors,$.morphTargetsCount=Z.morphTargetsCount,$.numClippingPlanes=Z.numClippingPlanes,$.numIntersection=Z.numClipIntersection,$.vertexAlphas=Z.vertexAlphas,$.vertexTangents=Z.vertexTangents,$.toneMapping=Z.toneMapping}kn.setAnimationLoop(function(b){Is&&Is(b)}),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(b){Is=b,ct.setAnimationLoop(b),b===null?kn.stop():kn.start()},ct.addEventListener("sessionstart",pA),ct.addEventListener("sessionend",fA),this.render=function(b,Z){if(Z!==void 0&&Z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(g===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(Z),Z=ct.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,Z,E),m=ke.get(b,y.length),m.init(Z),y.push(m),k.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),me.setFromProjectionMatrix(k),R=this.localClippingEnabled,ue=Ge.init(this.clippingPlanes,R),_=be.get(b,p.length),_.init(),p.push(_),ct.enabled===!0&&ct.isPresenting===!0){let he=v.xr.getDepthSensingMesh();he!==null&&Ls(he,Z,-1/0,v.sortObjects)}Ls(b,Z,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(te,oe),x=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,x&&we.addToRenderList(_,b),this.info.render.frame++,ue===!0&&Ge.beginShadows();let $=m.state.shadowsArray;de.render($,b,Z),ue===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=_.opaque,K=_.transmissive;if(m.setupLights(),Z.isArrayCamera){let he=Z.cameras;if(K.length>0)for(let ve=0,ye=he.length;ve<ye;ve++)gA(se,K,b,he[ve]);x&&we.render(b);for(let ve=0,ye=he.length;ve<ye;ve++){let Me=he[ve];mA(_,b,Me,Me.viewport)}}else K.length>0&&gA(se,K,b,Z),x&&we.render(b),mA(_,b,Z);E!==null&&(H.updateMultisampleRenderTarget(E),H.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(v,b,Z),an.resetDefaultState(),U=-1,L=null,y.pop(),y.length>0?(m=y[y.length-1],ue===!0&&Ge.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,p.pop(),_=p.length>0?p[p.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,Z,$){ae.get(b.texture).__webglTexture=Z,ae.get(b.depthTexture).__webglTexture=$;let se=ae.get(b);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=$===void 0,se.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,Z){let $=ae.get(b);$.__webglFramebuffer=Z,$.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(b,Z=0,$=0){E=b,w=Z,S=$;let se=!0,K=null,he=!1,ve=!1;if(b){let ye=ae.get(b);if(ye.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(W.FRAMEBUFFER,null),se=!1;else if(ye.__webglFramebuffer===void 0)H.setupRenderTarget(b);else if(ye.__hasExternalTextures)H.rebindTextures(b,ae.get(b.texture).__webglTexture,ae.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Te=b.depthTexture;if(ye.__boundDepthTexture!==Te){if(Te!==null&&ae.has(Te)&&(b.width!==Te.image.width||b.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(b)}}let Me=b.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ve=!0);let Pe=ae.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(K=Array.isArray(Pe[Z])?Pe[Z][$]:Pe[Z],he=!0):K=b.samples>0&&H.useMultisampledRTT(b)===!1?ae.get(b).__webglMultisampledFramebuffer:Array.isArray(Pe)?Pe[$]:Pe,O.copy(b.viewport),X.copy(b.scissor),G=b.scissorTest}else O.copy(le).multiplyScalar(ne).floor(),X.copy(ie).multiplyScalar(ne).floor(),G=re;if(V.bindFramebuffer(W.FRAMEBUFFER,K)&&se&&V.drawBuffers(b,K),V.viewport(O),V.scissor(X),V.setScissorTest(G),he){let ye=ae.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ye.__webglTexture,$)}else if(ve){let ye=ae.get(b.texture),Me=Z||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,ye.__webglTexture,$||0,Me)}U=-1},this.readRenderTargetPixels=function(b,Z,$,se,K,he,ve){if(!b||!b.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(ye=ye[ve]),ye){V.bindFramebuffer(W.FRAMEBUFFER,ye);try{let Me=b.texture,Pe=Me.format,Te=Me.type;if(!Q.textureFormatReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Te))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=b.width-se&&$>=0&&$<=b.height-K&&W.readPixels(Z,$,se,K,ft.convert(Pe),ft.convert(Te),he)}finally{let Me=E!==null?ae.get(E).__webglFramebuffer:null;V.bindFramebuffer(W.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(b,Z,$,se,K,he,ve){if(!b||!b.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(ye=ye[ve]),ye){let Me=b.texture,Pe=Me.format,Te=Me.type;if(!Q.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=b.width-se&&$>=0&&$<=b.height-K){V.bindFramebuffer(W.FRAMEBUFFER,ye);let Ee=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ee),W.bufferData(W.PIXEL_PACK_BUFFER,he.byteLength,W.STREAM_READ),W.readPixels(Z,$,se,K,ft.convert(Pe),ft.convert(Te),0);let ze=E!==null?ae.get(E).__webglFramebuffer:null;V.bindFramebuffer(W.FRAMEBUFFER,ze);let rt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await function(et,ht,Ye){return new Promise(function(He,tt){setTimeout(function dt(){switch(et.clientWaitSync(ht,et.SYNC_FLUSH_COMMANDS_BIT,0)){case et.WAIT_FAILED:tt();break;case et.TIMEOUT_EXPIRED:setTimeout(dt,Ye);break;default:He()}},Ye)})}(W,rt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ee),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,he),W.deleteBuffer(Ee),W.deleteSync(rt),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,Z=null,$=0){b.isTexture!==!0&&(Jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1]);let se=Math.pow(2,-$),K=Math.floor(b.image.width*se),he=Math.floor(b.image.height*se),ve=Z!==null?Z.x:0,ye=Z!==null?Z.y:0;H.setTexture2D(b,0),W.copyTexSubImage2D(W.TEXTURE_2D,$,0,0,ve,ye,K,he),V.unbindTexture()},this.copyTextureToTexture=function(b,Z,$=null,se=null,K=0){let he,ve,ye,Me,Pe,Te;b.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,b=arguments[1],Z=arguments[2],K=arguments[3]||0,$=null),$!==null?(he=$.max.x-$.min.x,ve=$.max.y-$.min.y,ye=$.min.x,Me=$.min.y):(he=b.image.width,ve=b.image.height,ye=0,Me=0),se!==null?(Pe=se.x,Te=se.y):(Pe=0,Te=0);let Ee=ft.convert(Z.format),ze=ft.convert(Z.type);H.setTexture2D(Z,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);let rt=W.getParameter(W.UNPACK_ROW_LENGTH),et=W.getParameter(W.UNPACK_IMAGE_HEIGHT),ht=W.getParameter(W.UNPACK_SKIP_PIXELS),Ye=W.getParameter(W.UNPACK_SKIP_ROWS),He=W.getParameter(W.UNPACK_SKIP_IMAGES),tt=b.isCompressedTexture?b.mipmaps[K]:b.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,tt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,tt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,ye),W.pixelStorei(W.UNPACK_SKIP_ROWS,Me),b.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,K,Pe,Te,he,ve,Ee,ze,tt.data):b.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,K,Pe,Te,tt.width,tt.height,Ee,tt.data):W.texSubImage2D(W.TEXTURE_2D,K,Pe,Te,he,ve,Ee,ze,tt),W.pixelStorei(W.UNPACK_ROW_LENGTH,rt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,et),W.pixelStorei(W.UNPACK_SKIP_PIXELS,ht),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ye),W.pixelStorei(W.UNPACK_SKIP_IMAGES,He),K===0&&Z.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),V.unbindTexture()},this.copyTextureToTexture3D=function(b,Z,$=null,se=null,K=0){let he,ve,ye,Me,Pe,Te,Ee,ze,rt;b.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,se=arguments[1]||null,b=arguments[2],Z=arguments[3],K=arguments[4]||0);let et=b.isCompressedTexture?b.mipmaps[K]:b.image;$!==null?(he=$.max.x-$.min.x,ve=$.max.y-$.min.y,ye=$.max.z-$.min.z,Me=$.min.x,Pe=$.min.y,Te=$.min.z):(he=et.width,ve=et.height,ye=et.depth,Me=0,Pe=0,Te=0),se!==null?(Ee=se.x,ze=se.y,rt=se.z):(Ee=0,ze=0,rt=0);let ht=ft.convert(Z.format),Ye=ft.convert(Z.type),He;if(Z.isData3DTexture)H.setTexture3D(Z,0),He=W.TEXTURE_3D;else{if(!Z.isDataArrayTexture&&!Z.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");H.setTexture2DArray(Z,0),He=W.TEXTURE_2D_ARRAY}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);let tt=W.getParameter(W.UNPACK_ROW_LENGTH),dt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Ne=W.getParameter(W.UNPACK_SKIP_PIXELS),Ce=W.getParameter(W.UNPACK_SKIP_ROWS),kt=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,et.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,et.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Me),W.pixelStorei(W.UNPACK_SKIP_ROWS,Pe),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Te),b.isDataTexture||b.isData3DTexture?W.texSubImage3D(He,K,Ee,ze,rt,he,ve,ye,ht,Ye,et.data):Z.isCompressedArrayTexture?W.compressedTexSubImage3D(He,K,Ee,ze,rt,he,ve,ye,ht,et.data):W.texSubImage3D(He,K,Ee,ze,rt,he,ve,ye,ht,Ye,et),W.pixelStorei(W.UNPACK_ROW_LENGTH,tt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,dt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ne),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ce),W.pixelStorei(W.UNPACK_SKIP_IMAGES,kt),K===0&&Z.generateMipmaps&&W.generateMipmap(He),V.unbindTexture()},this.initRenderTarget=function(b){ae.get(b).__webglFramebuffer===void 0&&H.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?H.setTextureCube(b,0):b.isData3DTexture?H.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?H.setTexture2DArray(b,0):H.setTexture2D(b,0),V.unbindTexture()},this.resetState=function(){w=0,S=0,E=null,V.reset(),an.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===$o?"display-p3":"srgb",t.unpackColorSpace=We.workingColorSpace===xs?"display-p3":"srgb"}};var Ct=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pd=new T;var Rd=new T,Cd=new T,Dd=new T,Id=new Ae,Ld=new Ae,Ud=new De,Nd=new T,Od=new T,Bd=new T,Fd=new Ae,zd=new Ae,Hd=new Ae;var kd=new T,Gd=new T;var Vd=new T,Wd=new je,Xd=new je,jd=new T,qd=new De,Yd=new T,Zd=new en,Jd=new De,Kd=new Di;var $d=new De,Qd=new De;var ep=new De,tp=new De;var np=new Qt,ip=new De,rp=new Be,sp=new en;var mo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n){let i=this.pool,s=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let a=i[this.index];s.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t,a.index=n}reset(){this.list.length=0,this.index=0}},ap=new De,op=new De,Ap=new De,lp=new Oe(1,1,1),cp=new De,hp=new Ui,up=new Qt,dp=new en,pp=new T,fp=new T,mp=new T,gp=new mo,vp=new Be;var _p=new T,yp=new T,xp=new De,Mp=new Di,wp=new en,Sp=new T,bp=new T;var Ep=new T,Tp=new T;var Pp=new De,Rp=new Di,Cp=new en,Dp=new T;var ti=class extends Pt{constructor(e,t,n,i,s,a,o,A,l){super(e,t,n,i,s,a,o,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ft=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,A=0,l=s-1;for(;A<=l;)if(i=Math.floor(A+(l-A)/2),o=n[i]-a,o<0)A=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let c=n[i];return(i+(a-c)/(n[i+1]-c))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),A=t||(a.isVector2?new Ae:new T);return A.copy(o).sub(a).normalize(),A}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,i=[],s=[],a=[],o=new T,A=new De;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new T)}s[0]=new T,a[0]=new T;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(pt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(A.makeRotationAxis(o,f))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(pt(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let f=1;f<=e;f++)s[f].applyMatrix4(A.makeRotationAxis(i[f],d*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},nr=class extends Ft{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=A}getPoint(e,t=new Ae){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,A=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=A-this.aX,d=l-this.aY;A=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return n.set(A,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},go=class extends nr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eA(){let r=0,e=0,t=0,n=0;function i(s,a,o,A){r=s,e=o,t=-3*s+3*a-2*o-A,n=2*s-2*a+o+A}return{initCatmullRom:function(s,a,o,A,l){i(a,o,l*(o-s),l*(A-a))},initNonuniformCatmullRom:function(s,a,o,A,l,c,u){let h=(a-s)/l-(o-s)/(l+c)+(o-a)/c,d=(o-a)/c-(A-a)/(c+u)+(A-o)/u;h*=c,d*=c,i(a,o,h,d)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Br=new T,ua=new eA,da=new eA,pa=new eA,Ni=class extends Ft{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,A,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:c===0&&l===s-1&&(l=s-2,c=1),this.closed||l>0?o=i[(l-1)%s]:(Br.subVectors(i[0],i[1]).add(i[0]),o=Br);let u=i[l%s],h=i[(l+1)%s];if(this.closed||l+2<s?A=i[(l+2)%s]:(Br.subVectors(i[s-1],i[s-2]).add(i[s-1]),A=Br),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(A),d);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),ua.initNonuniformCatmullRom(o.x,u.x,h.x,A.x,f,_,m),da.initNonuniformCatmullRom(o.y,u.y,h.y,A.y,f,_,m),pa.initNonuniformCatmullRom(o.z,u.z,h.z,A.z,f,_,m)}else this.curveType==="catmullrom"&&(ua.initCatmullRom(o.x,u.x,h.x,A.x,this.tension),da.initCatmullRom(o.y,u.y,h.y,A.y,this.tension),pa.initCatmullRom(o.z,u.z,h.z,A.z,this.tension));return n.set(ua.calc(c),da.calc(c),pa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ml(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Ki(r,e,t,n){return function(i,s){let a=1-i;return a*a*s}(r,e)+function(i,s){return 2*(1-i)*i*s}(r,t)+function(i,s){return i*i*s}(r,n)}function $i(r,e,t,n,i){return function(s,a){let o=1-s;return o*o*o*a}(r,e)+function(s,a){let o=1-s;return 3*o*o*s*a}(r,t)+function(s,a){return 3*(1-s)*s*s*a}(r,n)+function(s,a){return s*s*s*a}(r,i)}var us=class extends Ft{constructor(e=new Ae,t=new Ae,n=new Ae,i=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ae){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set($i(e,i.x,s.x,a.x,o.x),$i(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vo=class extends Ft{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set($i(e,i.x,s.x,a.x,o.x),$i(e,i.y,s.y,a.y,o.y),$i(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ds=class extends Ft{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Ft{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ps=class extends Ft{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ki(e,i.x,s.x,a.x),Ki(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fs=class extends Ft{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ki(e,i.x,s.x,a.x),Ki(e,i.y,s.y,a.y),Ki(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ms=class extends Ft{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,A=i[a===0?a:a-1],l=i[a],c=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(ml(o,A.x,l.x,c.x,u.x),ml(o,A.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ae().fromArray(i))}return this}},gs=Object.freeze({__proto__:null,ArcCurve:go,CatmullRomCurve3:Ni,CubicBezierCurve:us,CubicBezierCurve3:vo,EllipseCurve:nr,LineCurve:ds,LineCurve3:_o,QuadraticBezierCurve:ps,QuadraticBezierCurve3:fs,SplineCurve:ms}),yo=class extends Ft{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],A=o.getLength(),l=A===0?0:1-a/A;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,A=a.getPoints(o);for(let l=0;l<A.length;l++){let c=A[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new gs[i.type]().fromJSON(i))}return this}},ir=class extends yo{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ds(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ps(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new us(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i),new Ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ms(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(e+o,t+A,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,A){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,a,o,A),this}absellipse(e,t,n,i,s,a,o,A){let l=new nr(e,t,n,i,s,a,o,A);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ni=class r extends Qe{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=pt(i,0,2*Math.PI);let s=[],a=[],o=[],A=[],l=[],c=1/t,u=new T,h=new Ae,d=new T,f=new T,_=new T,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=1*p,d.y=-m,d.z=0*p,_.copy(d),d.normalize(),A.push(d.x,d.y,d.z);break;case e.length-1:A.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=1*p,d.y=-m,d.z=0*p,f.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),A.push(d.x,d.y,d.z),_.copy(f)}for(let y=0;y<=t;y++){let v=n+y*c*i,g=Math.sin(v),w=Math.cos(v);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*g,u.y=e[S].y,u.z=e[S].x*w,a.push(u.x,u.y,u.z),h.x=y/t,h.y=S/(e.length-1),o.push(h.x,h.y);let E=A[3*S+0]*g,U=A[3*S+1],L=A[3*S+0]*w;l.push(E,U,L)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let g=v+y*e.length,w=g,S=g+e.length,E=g+e.length+1,U=g+1;s.push(w,S,U),s.push(E,U,S)}this.setIndex(s),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},xo=class r extends ni{constructor(e=1,t=1,n=4,i=8){let s=new ir;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Mo=class r extends Qe{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],A=[],l=new T,c=new Ae;a.push(0,0,0),o.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[h]/e+1)/2,c.y=(a[h+1]/e+1)/2,A.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xt=class r extends Qe{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,A=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:A};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],d=[],f=0,_=[],m=n/2,p=0;function y(v){let g=f,w=new Ae,S=new T,E=0,U=v===!0?e:t,L=v===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,m*L,0),h.push(0,L,0),d.push(.5,.5),f++;let O=f;for(let X=0;X<=i;X++){let G=X/i*A+o,q=Math.cos(G),B=Math.sin(G);S.x=U*B,S.y=m*L,S.z=U*q,u.push(S.x,S.y,S.z),h.push(0,L,0),w.x=.5*q+.5,w.y=.5*B*L+.5,d.push(w.x,w.y),f++}for(let X=0;X<i;X++){let G=g+X,q=O+X;v===!0?c.push(q,q+1,G):c.push(q+1,q,G),E+=3}l.addGroup(p,E,v===!0?1:2),p+=E}(function(){let v=new T,g=new T,w=0,S=(t-e)/n;for(let E=0;E<=s;E++){let U=[],L=E/s,O=L*(t-e)+e;for(let X=0;X<=i;X++){let G=X/i,q=G*A+o,B=Math.sin(q),F=Math.cos(q);g.x=O*B,g.y=-L*n+m,g.z=O*F,u.push(g.x,g.y,g.z),v.set(B,S,F).normalize(),h.push(v.x,v.y,v.z),d.push(G,1-L),U.push(f++)}_.push(U)}for(let E=0;E<i;E++)for(let U=0;U<s;U++){let L=_[U][E],O=_[U+1][E],X=_[U+1][E+1],G=_[U][E+1];e>0&&(c.push(L,O,G),w+=3),t>0&&(c.push(O,X,G),w+=3)}l.addGroup(p,w,0),p+=w})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wo=class r extends xt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ii=class r extends Qe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(h,d,f,_){let m=_+1,p=[];for(let y=0;y<=m;y++){p[y]=[];let v=h.clone().lerp(f,y/m),g=d.clone().lerp(f,y/m),w=m-y;for(let S=0;S<=w;S++)p[y][S]=S===0&&y===m?v:v.clone().lerp(g,S/w)}for(let y=0;y<m;y++)for(let v=0;v<2*(m-y)-1;v++){let g=Math.floor(v/2);v%2==0?(A(p[y][g+1]),A(p[y+1][g]),A(p[y][g])):(A(p[y][g+1]),A(p[y+1][g+1]),A(p[y+1][g]))}}function A(h){s.push(h.x,h.y,h.z)}function l(h,d){let f=3*h;d.x=e[f+0],d.y=e[f+1],d.z=e[f+2]}function c(h,d,f,_){_<0&&h.x===1&&(a[d]=h.x-1),f.x===0&&f.z===0&&(a[d]=_/2/Math.PI+.5)}function u(h){return Math.atan2(h.z,-h.x)}(function(h){let d=new T,f=new T,_=new T;for(let m=0;m<t.length;m+=3)l(t[m+0],d),l(t[m+1],f),l(t[m+2],_),o(d,f,_,h)})(i),function(h){let d=new T;for(let f=0;f<s.length;f+=3)d.x=s[f+0],d.y=s[f+1],d.z=s[f+2],d.normalize().multiplyScalar(h),s[f+0]=d.x,s[f+1]=d.y,s[f+2]=d.z}(n),function(){let h=new T;for(let f=0;f<s.length;f+=3){h.x=s[f+0],h.y=s[f+1],h.z=s[f+2];let _=u(h)/2/Math.PI+.5,m=(d=h,Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);a.push(_,1-m)}var d;(function(){let f=new T,_=new T,m=new T,p=new T,y=new Ae,v=new Ae,g=new Ae;for(let w=0,S=0;w<s.length;w+=9,S+=6){f.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),m.set(s[w+6],s[w+7],s[w+8]),y.set(a[S+0],a[S+1]),v.set(a[S+2],a[S+3]),g.set(a[S+4],a[S+5]),p.copy(f).add(_).add(m).divideScalar(3);let E=u(p);c(y,S+0,f,E),c(v,S+2,_,E),c(g,S+4,m,E)}})(),function(){for(let f=0;f<a.length;f+=6){let _=a[f+0],m=a[f+2],p=a[f+4],y=Math.max(_,m,p),v=Math.min(_,m,p);y>.9&&v<.1&&(_<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),p<.2&&(a[f+4]+=1))}}()}(),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(s.slice(),3)),this.setAttribute("uv",new Se(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},So=class r extends ii{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Fr=new T,zr=new T,fa=new T,Hr=new Pn,bo=class extends Qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Zr*t),a=e.getIndex(),o=e.getAttribute("position"),A=a?a.count:o.count,l=[0,0,0],c=["a","b","c"],u=new Array(3),h={},d=[];for(let f=0;f<A;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:_,b:m,c:p}=Hr;if(_.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Hr.getNormal(fa),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let v=(y+1)%3,g=u[y],w=u[v],S=Hr[c[y]],E=Hr[c[v]],U=`${g}_${w}`,L=`${w}_${g}`;L in h&&h[L]?(fa.dot(h[L].normal)<=s&&(d.push(S.x,S.y,S.z),d.push(E.x,E.y,E.z)),h[L]=null):U in h||(h[U]={index0:l[y],index1:l[v],normal:fa.clone()})}}for(let f in h)if(h[f]){let{index0:_,index1:m}=h[f];Fr.fromBufferAttribute(o,_),zr.fromBufferAttribute(o,m),d.push(Fr.x,Fr.y,Fr.z),d.push(zr.x,zr.y,zr.z)}this.setAttribute("position",new Se(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Nn=class extends ir{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ir().fromJSON(i))}return this}},Eu=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=gl(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,A,l,c,u,h,d;if(n&&(s=function(f,_,m,p){let y=[],v,g,w,S,E;for(v=0,g=_.length;v<g;v++)w=_[v]*p,S=v<g-1?_[v+1]*p:f.length,E=gl(f,w,S,p,!1),E===E.next&&(E.steiner=!0),y.push(Uu(E));for(y.sort(Du),v=0;v<y.length;v++)m=Iu(y[v],m);return m}(r,e,s,t)),r.length>80*t){o=l=r[0],A=c=r[1];for(let f=t;f<i;f+=t)u=r[f],h=r[f+1],u<o&&(o=u),h<A&&(A=h),u>l&&(l=u),h>c&&(c=h);d=Math.max(l-o,c-A),d=d!==0?32767/d:0}return rr(s,a,t,o,A,d,0),a};function gl(r,e,t,n,i){let s,a;if(i===function(o,A,l,c){let u=0;for(let h=A,d=l-c;h<l;h+=c)u+=(o[d]-o[h])*(o[h+1]+o[d+1]),d=h;return u}(r,e,t,n)>0)for(s=e;s<t;s+=n)a=vl(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=vl(s,r[s],r[s+1],a);return a&&ws(a,a.next)&&(ar(a),a=a.next),a}function ri(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!ws(n,n.next)&&nt(n.prev,n,n.next)!==0)n=n.next;else{if(ar(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function rr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&function(c,u,h,d){let f=c;do f.z===0&&(f.z=Eo(f.x,f.y,u,h,d)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==c);f.prevZ.nextZ=null,f.prevZ=null,function(_){let m,p,y,v,g,w,S,E,U=1;do{for(p=_,_=null,g=null,w=0;p;){for(w++,y=p,S=0,m=0;m<U&&(S++,y=y.nextZ,y);m++);for(E=U;S>0||E>0&&y;)S!==0&&(E===0||!y||p.z<=y.z)?(v=p,p=p.nextZ,S--):(v=y,y=y.nextZ,E--),g?g.nextZ=v:_=v,v.prevZ=g,g=v;p=y}g.nextZ=null,U*=2}while(w>1)}(f)}(r,n,i,s);let o,A,l=r;for(;r.prev!==r.next;)if(o=r.prev,A=r.next,s?Pu(r,n,i,s):Tu(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(A.i/t|0),ar(r),r=A.next,l=A.next;else if((r=A)===l){a?a===1?rr(r=Ru(ri(r),e,t),e,t,n,i,s,2):a===2&&Cu(r,e,t,n,i,s):rr(ri(r),e,t,n,i,s,1);break}}function Tu(r){let e=r.prev,t=r,n=r.next;if(nt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,A=t.y,l=n.y,c=i<s?i<a?i:a:s<a?s:a,u=o<A?o<l?o:l:A<l?A:l,h=i>s?i>a?i:a:s>a?s:a,d=o>A?o>l?o:l:A>l?A:l,f=n.next;for(;f!==e;){if(f.x>=c&&f.x<=h&&f.y>=u&&f.y<=d&&wi(i,o,s,A,a,l,f.x,f.y)&&nt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Pu(r,e,t,n){let i=r.prev,s=r,a=r.next;if(nt(i,s,a)>=0)return!1;let o=i.x,A=s.x,l=a.x,c=i.y,u=s.y,h=a.y,d=o<A?o<l?o:l:A<l?A:l,f=c<u?c<h?c:h:u<h?u:h,_=o>A?o>l?o:l:A>l?A:l,m=c>u?c>h?c:h:u>h?u:h,p=Eo(d,f,e,t,n),y=Eo(_,m,e,t,n),v=r.prevZ,g=r.nextZ;for(;v&&v.z>=p&&g&&g.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&wi(o,c,A,u,l,h,v.x,v.y)&&nt(v.prev,v,v.next)>=0||(v=v.prevZ,g.x>=d&&g.x<=_&&g.y>=f&&g.y<=m&&g!==i&&g!==a&&wi(o,c,A,u,l,h,g.x,g.y)&&nt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=_&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&wi(o,c,A,u,l,h,v.x,v.y)&&nt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;g&&g.z<=y;){if(g.x>=d&&g.x<=_&&g.y>=f&&g.y<=m&&g!==i&&g!==a&&wi(o,c,A,u,l,h,g.x,g.y)&&nt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Ru(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!ws(i,s)&&jl(i,n,n.next,s)&&sr(i,s)&&sr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ar(n),ar(n.next),n=r=s),n=n.next}while(n!==r);return ri(n)}function Cu(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nu(a,o)){let A=ql(a,o);return a=ri(a,a.next),A=ri(A,A.next),rr(a,e,t,n,i,s,0),void rr(A,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Du(r,e){return r.x-e.x}function Iu(r,e){let t=function(i,s){let a,o=s,A=-1/0,l=i.x,c=i.y;do{if(c<=o.y&&c>=o.next.y&&o.next.y!==o.y){let m=o.x+(c-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=l&&m>A&&(A=m,a=o.x<o.next.x?o:o.next,m===l))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,h=a.x,d=a.y,f,_=1/0;o=a;do l>=o.x&&o.x>=h&&l!==o.x&&wi(c<d?l:A,c,h,d,c<d?A:l,c,o.x,o.y)&&(f=Math.abs(c-o.y)/(l-o.x),sr(o,i)&&(f<_||f===_&&(o.x>a.x||o.x===a.x&&Lu(a,o)))&&(a=o,_=f)),o=o.next;while(o!==u);return a}(r,e);if(!t)return e;let n=ql(t,r);return ri(n,n.next),ri(t,t.next)}function Lu(r,e){return nt(r.prev,r,e.prev)<0&&nt(e.next,r,r.next)<0}function Eo(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Uu(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function wi(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Nu(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&jl(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}(r,e)&&(sr(r,e)&&sr(e,r)&&function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s}(r,e)&&(nt(r.prev,r,e.prev)||nt(r,e.prev,e))||ws(r,e)&&nt(r.prev,r,r.next)>0&&nt(e.prev,e,e.next)>0)}function nt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ws(r,e){return r.x===e.x&&r.y===e.y}function jl(r,e,t,n){let i=Gr(nt(r,e,t)),s=Gr(nt(r,e,n)),a=Gr(nt(t,n,r)),o=Gr(nt(t,n,e));return i!==s&&a!==o||!(i!==0||!kr(r,t,e))||!(s!==0||!kr(r,n,e))||!(a!==0||!kr(t,r,n))||!(o!==0||!kr(t,e,n))}function kr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Gr(r){return r>0?1:r<0?-1:0}function sr(r,e){return nt(r.prev,r,r.next)<0?nt(r,e,r.next)>=0&&nt(r,r.prev,e)>=0:nt(r,e,r.prev)<0||nt(r,r.next,e)<0}function ql(r,e){let t=new To(r.i,r.x,r.y),n=new To(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function vl(r,e,t,n){let i=new To(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ar(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function To(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Cn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];_l(e),yl(n,e);let a=e.length;t.forEach(_l);for(let A=0;A<t.length;A++)i.push(a),a+=t[A].length,yl(n,t[A]);let o=Eu(n,i);for(let A=0;A<o.length;A+=3)s.push(o.slice(A,A+3));return s}};function _l(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function yl(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var or=class r extends Qe{constructor(e=new Nn([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,A=e.length;o<A;o++)a(e[o]);function a(o){let A=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ou,v,g,w,S,E,U=!1;p&&(v=p.getSpacedPoints(c),U=!0,h=!1,g=p.computeFrenetFrames(c,!1),w=new T,S=new T,E=new T),h||(m=0,d=0,f=0,_=0);let L=o.extractPoints(l),O=L.shape,X=L.holes;if(!Cn.isClockWise(O)){O=O.reverse();for(let P=0,C=X.length;P<C;P++){let x=X[P];Cn.isClockWise(x)&&(X[P]=x.reverse())}}let G=Cn.triangulateShape(O,X),q=O;for(let P=0,C=X.length;P<C;P++){let x=X[P];O=O.concat(x)}function B(P,C,x){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(C,x)}let F=O.length,Y=G.length;function ne(P,C,x){let I,D,Q,V=P.x-C.x,ee=P.y-C.y,ae=x.x-P.x,H=x.y-P.y,z=V*V+ee*ee,j=V*H-ee*ae;if(Math.abs(j)>Number.EPSILON){let J=Math.sqrt(z),ce=Math.sqrt(ae*ae+H*H),_e=C.x-ee/J,xe=C.y+V/J,ge=((x.x-H/ce-_e)*H-(x.y+ae/ce-xe)*ae)/(V*H-ee*ae);I=_e+V*ge-P.x,D=xe+ee*ge-P.y;let be=I*I+D*D;if(be<=2)return new Ae(I,D);Q=Math.sqrt(be/2)}else{let J=!1;V>Number.EPSILON?ae>Number.EPSILON&&(J=!0):V<-Number.EPSILON?ae<-Number.EPSILON&&(J=!0):Math.sign(ee)===Math.sign(H)&&(J=!0),J?(I=-ee,D=V,Q=Math.sqrt(z)):(I=V,D=ee,Q=Math.sqrt(z/2))}return new Ae(I/Q,D/Q)}let te=[];for(let P=0,C=q.length,x=C-1,I=P+1;P<C;P++,x++,I++)x===C&&(x=0),I===C&&(I=0),te[P]=ne(q[P],q[x],q[I]);let oe=[],le,ie=te.concat();for(let P=0,C=X.length;P<C;P++){let x=X[P];le=[];for(let I=0,D=x.length,Q=D-1,V=I+1;I<D;I++,Q++,V++)Q===D&&(Q=0),V===D&&(V=0),le[I]=ne(x[I],x[Q],x[V]);oe.push(le),ie=ie.concat(le)}for(let P=0;P<m;P++){let C=P/m,x=d*Math.cos(C*Math.PI/2),I=f*Math.sin(C*Math.PI/2)+_;for(let D=0,Q=q.length;D<Q;D++){let V=B(q[D],te[D],I);ue(V.x,V.y,-x)}for(let D=0,Q=X.length;D<Q;D++){let V=X[D];le=oe[D];for(let ee=0,ae=V.length;ee<ae;ee++){let H=B(V[ee],le[ee],I);ue(H.x,H.y,-x)}}}let re=f+_;for(let P=0;P<F;P++){let C=h?B(O[P],ie[P],re):O[P];U?(S.copy(g.normals[0]).multiplyScalar(C.x),w.copy(g.binormals[0]).multiplyScalar(C.y),E.copy(v[0]).add(S).add(w),ue(E.x,E.y,E.z)):ue(C.x,C.y,0)}for(let P=1;P<=c;P++)for(let C=0;C<F;C++){let x=h?B(O[C],ie[C],re):O[C];U?(S.copy(g.normals[P]).multiplyScalar(x.x),w.copy(g.binormals[P]).multiplyScalar(x.y),E.copy(v[P]).add(S).add(w),ue(E.x,E.y,E.z)):ue(x.x,x.y,u/c*P)}for(let P=m-1;P>=0;P--){let C=P/m,x=d*Math.cos(C*Math.PI/2),I=f*Math.sin(C*Math.PI/2)+_;for(let D=0,Q=q.length;D<Q;D++){let V=B(q[D],te[D],I);ue(V.x,V.y,u+x)}for(let D=0,Q=X.length;D<Q;D++){let V=X[D];le=oe[D];for(let ee=0,ae=V.length;ee<ae;ee++){let H=B(V[ee],le[ee],I);U?ue(H.x,H.y+v[c-1].y,v[c-1].x+x):ue(H.x,H.y,u+x)}}}function me(P,C){let x=P.length;for(;--x>=0;){let I=x,D=x-1;D<0&&(D=P.length-1);for(let Q=0,V=c+2*m;Q<V;Q++){let ee=F*Q,ae=F*(Q+1);M(C+I+ee,C+D+ee,C+D+ae,C+I+ae)}}}function ue(P,C,x){A.push(P),A.push(C),A.push(x)}function R(P,C,x){k(P),k(C),k(x);let I=i.length/3,D=y.generateTopUV(n,i,I-3,I-2,I-1);N(D[0]),N(D[1]),N(D[2])}function M(P,C,x,I){k(P),k(C),k(I),k(C),k(x),k(I);let D=i.length/3,Q=y.generateSideWallUV(n,i,D-6,D-3,D-2,D-1);N(Q[0]),N(Q[1]),N(Q[3]),N(Q[1]),N(Q[2]),N(Q[3])}function k(P){i.push(A[3*P+0]),i.push(A[3*P+1]),i.push(A[3*P+2])}function N(P){s.push(P.x),s.push(P.y)}(function(){let P=i.length/3;if(h){let C=0,x=F*C;for(let I=0;I<Y;I++){let D=G[I];R(D[2]+x,D[1]+x,D[0]+x)}C=c+2*m,x=F*C;for(let I=0;I<Y;I++){let D=G[I];R(D[0]+x,D[1]+x,D[2]+x)}}else{for(let C=0;C<Y;C++){let x=G[C];R(x[2],x[1],x[0])}for(let C=0;C<Y;C++){let x=G[C];R(x[0]+F*c,x[1]+F*c,x[2]+F*c)}}n.addGroup(P,i.length/3-P,0)})(),function(){let P=i.length/3,C=0;me(q,C),C+=q.length;for(let x=0,I=X.length;x<I;x++){let D=X[x];me(D,C),C+=D.length}n.addGroup(P,i.length/3-P,1)}()}this.setAttribute("position",new Se(i,3)),this.setAttribute("uv",new Se(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new gs[i.type]().fromJSON(i)),new r(n,e.options)}},Ou={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],A=e[3*n+1],l=e[3*i],c=e[3*i+1];return[new Ae(s,a),new Ae(o,A),new Ae(l,c)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],A=e[3*t+2],l=e[3*n],c=e[3*n+1],u=e[3*n+2],h=e[3*i],d=e[3*i+1],f=e[3*i+2],_=e[3*s],m=e[3*s+1],p=e[3*s+2];return Math.abs(o-c)<Math.abs(a-l)?[new Ae(a,1-A),new Ae(l,1-u),new Ae(h,1-f),new Ae(_,1-p)]:[new Ae(o,1-A),new Ae(c,1-u),new Ae(d,1-f),new Ae(m,1-p)]}},Po=class r extends ii{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ro=class r extends ii{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Co=class r extends Qe{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],A=[],l=[],c=[],u=e,h=(t-e)/(i=Math.max(1,i)),d=new T,f=new Ae;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=s+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),A.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,c.push(f.x,f.y)}u+=h}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let y=p+m,v=y,g=y+n+1,w=y+n+2,S=y+1;o.push(v,g,S),o.push(g,w,S)}}this.setIndex(o),this.setAttribute("position",new Se(A,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ar=class r extends Qe{constructor(e=new Nn([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,A=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,A,c),o+=A,A=0;function l(c){let u=i.length/3,h=c.extractPoints(t),d=h.shape,f=h.holes;Cn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=f.length;m<p;m++){let y=f[m];Cn.isClockWise(y)===!0&&(f[m]=y.reverse())}let _=Cn.triangulateShape(d,f);for(let m=0,p=f.length;m<p;m++){let y=f[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];i.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){let y=_[m],v=y[0]+u,g=y[1]+u,w=y[2]+u;n.push(v,g,w),A+=3}}this.setIndex(n),this.setAttribute("position",new Se(i,3)),this.setAttribute("normal",new Se(s,3)),this.setAttribute("uv",new Se(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},On=class r extends Qe{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(a+o,Math.PI),l=0,c=[],u=new T,h=new T,d=[],f=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,g=0;p===0&&a===0?g=.5/t:p===n&&A===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(i+S*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+S*s)*Math.sin(a+v*o),f.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(S+g,1-v),y.push(l++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=c[p][y+1],g=c[p][y],w=c[p+1][y],S=c[p+1][y+1];(p!==0||a>0)&&d.push(v,g,S),(p!==n-1||A<Math.PI)&&d.push(g,w,S)}this.setIndex(d),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Do=class r extends ii{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Bn=class r extends Qe{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],A=[],l=[],c=new T,u=new T,h=new T;for(let d=0;d<=n;d++)for(let f=0;f<=i;f++){let _=f/i*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),h.subVectors(u,c).normalize(),A.push(h.x,h.y,h.z),l.push(f/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let f=1;f<=i;f++){let _=(i+1)*d+f-1,m=(i+1)*(d-1)+f-1,p=(i+1)*(d-1)+f,y=(i+1)*d+f;a.push(_,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(A,3)),this.setAttribute("uv",new Se(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Io=class r extends Qe{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],A=[],l=[],c=[],u=new T,h=new T,d=new T,f=new T,_=new T,m=new T,p=new T;for(let v=0;v<=n;++v){let g=v/n*s*Math.PI*2;y(g,s,a,e,d),y(g+.01,s,a,e,f),m.subVectors(f,d),p.addVectors(f,d),_.crossVectors(m,p),p.crossVectors(_,m),_.normalize(),p.normalize();for(let w=0;w<=i;++w){let S=w/i*Math.PI*2,E=-t*Math.cos(S),U=t*Math.sin(S);u.x=d.x+(E*p.x+U*_.x),u.y=d.y+(E*p.y+U*_.y),u.z=d.z+(E*p.z+U*_.z),A.push(u.x,u.y,u.z),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(v/n),c.push(w/i)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let w=(i+1)*(v-1)+(g-1),S=(i+1)*v+(g-1),E=(i+1)*v+g,U=(i+1)*(v-1)+g;o.push(w,S,U),o.push(S,E,U)}function y(v,g,w,S,E){let U=Math.cos(v),L=Math.sin(v),O=w/g*v,X=Math.cos(O);E.x=S*(2+X)*.5*U,E.y=S*(2+X)*L*.5,E.z=S*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Se(A,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Lo=class r extends Qe{constructor(e=new fs(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new T,A=new T,l=new Ae,c=new T,u=[],h=[],d=[],f=[];function _(m){c=e.getPointAt(m/t,c);let p=a.normals[m],y=a.binormals[m];for(let v=0;v<=i;v++){let g=v/i*Math.PI*2,w=Math.sin(g),S=-Math.cos(g);A.x=S*p.x+w*y.x,A.y=S*p.y+w*y.y,A.z=S*p.z+w*y.z,A.normalize(),h.push(A.x,A.y,A.z),o.x=c.x+n*A.x,o.y=c.y+n*A.y,o.z=c.z+n*A.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)_(m);_(s===!1?t:0),function(){for(let m=0;m<=t;m++)for(let p=0;p<=i;p++)l.x=m/t,l.y=p/i,d.push(l.x,l.y)}(),function(){for(let m=1;m<=t;m++)for(let p=1;p<=i;p++){let y=(i+1)*(m-1)+(p-1),v=(i+1)*m+(p-1),g=(i+1)*m+p,w=(i+1)*(m-1)+p;f.push(y,v,w),f.push(v,g,w)}}()})(),this.setIndex(f),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new gs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Uo=class extends Qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new T,s=new T;if(e.index!==null){let a=e.attributes.position,o=e.index,A=e.groups;A.length===0&&(A=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=A.length;l<c;++l){let u=A[l],h=u.start;for(let d=h,f=h+u.count;d<f;d+=3)for(let _=0;_<3;_++){let m=o.getX(d+_),p=o.getX(d+(_+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,p),xl(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,A=a.count/3;o<A;o++)for(let l=0;l<3;l++){let c=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,c),s.fromBufferAttribute(a,u),xl(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Se(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xl(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Ip=Object.freeze({__proto__:null,BoxGeometry:Un,CapsuleGeometry:xo,CircleGeometry:Mo,ConeGeometry:wo,CylinderGeometry:xt,DodecahedronGeometry:So,EdgesGeometry:bo,ExtrudeGeometry:or,IcosahedronGeometry:Po,LatheGeometry:ni,OctahedronGeometry:Ro,PlaneGeometry:vt,PolyhedronGeometry:ii,RingGeometry:Co,ShapeGeometry:Ar,SphereGeometry:On,TetrahedronGeometry:Do,TorusGeometry:Bn,TorusKnotGeometry:Io,TubeGeometry:Lo,WireframeGeometry:Uo}),nn=class extends Ln{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Oe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Dt=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Vr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Bu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let A=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},No=class extends Oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bA,endingEnd:bA}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],A=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case EA:s=e,o=2*t-n;break;case TA:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(A===void 0)switch(this.getSettings_().endingEnd){case EA:a=e,A=2*n-t;break;case TA:a=1,A=n+i[1]-i[0];break;default:a=e-1,A=t}let l=.5*(n-t),c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(A-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),_=f*f,m=_*f,p=-h*m+2*h*_-h*f,y=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*f+1,v=(-1-d)*m+(1.5+d)*_+.5*f,g=d*m-d*_;for(let w=0;w!==o;++w)s[w]=p*a[c+w]+y*a[l+w]+v*a[A+w]+g*a[u+w];return s}},Oo=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==o;++h)s[h]=a[l+h]*u+a[A+h]*c;return s}},Bo=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vr(t,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vr(e.times,Array),values:Vr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case Ka:t=this.InterpolantFactoryMethodLinear;break;case Bs:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return Bs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let A=n[o];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,A),e=!1;break}if(a!==null&&a>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,A,a),e=!1;break}a=A}if(i!==void 0&&Bu(i))for(let o=0,A=i.length;o!==A;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bs,s=e.length-1,a=1;for(let o=1;o<s;++o){let A=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)A=!0;else{let c=o*n,u=c-n,h=c+n;for(let d=0;d!==n;++d){let f=t[c+d];if(f!==t[u+d]||f!==t[h+d]){A=!0;break}}}if(A){if(o!==a){e[a]=e[o];let c=o*n,u=a*n;for(let h=0;h!==n;++h)t[u+h]=t[c+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,A=a*n,l=0;l!==n;++l)t[A+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Yt.prototype.TimeBufferType=Float32Array,Yt.prototype.ValueBufferType=Float32Array,Yt.prototype.DefaultInterpolation=Ka;var $n=class extends Yt{constructor(e,t,n){super(e,t,n)}};$n.prototype.ValueTypeName="bool",$n.prototype.ValueBufferType=Array,$n.prototype.DefaultInterpolation=Kr,$n.prototype.InterpolantFactoryMethodLinear=void 0,$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Yt{};Fo.prototype.ValueTypeName="color";var zo=class extends Yt{};zo.prototype.ValueTypeName="number";var Ho=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Bt.slerpFlat(s,0,a,l-o,a,l,A);return s}},vs=class extends Yt{InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};vs.prototype.ValueTypeName="quaternion",vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Yt{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="string",Qn.prototype.ValueBufferType=Array,Qn.prototype.DefaultInterpolation=Kr,Qn.prototype.InterpolantFactoryMethodLinear=void 0,Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Yt{};ko.prototype.ValueTypeName="vector";var Go=class{constructor(e,t,n){let i=this,s,a=!1,o=0,A=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){A++,a===!1&&i.onStart!==void 0&&i.onStart(c,o,A),a=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,A),o===A&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return s?s(c):c},this.setURLModifier=function(c){return s=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],f=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return f}return null}}},Fu=new Go,Vo=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},rn=class extends _s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ma=new De,Ml=new T,wl=new T,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ml),wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wl),t.updateMatrixWorld(),ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Lp=new De,Up=new T,Np=new T;var Xo=class extends Wo{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bt=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Xo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Op=new De,Bp=new De,Fp=new De;var zp=new T,Hp=new Bt,kp=new T,Gp=new T;var Vp=new T,Wp=new Bt,Xp=new T,jp=new T;var tA="\\[\\]\\.:\\/",zu=new RegExp("["+tA+"]","g"),ga="[^"+tA+"]",Hu="[^"+tA.replace("\\.","")+"]",ku=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ga)+/(WCOD+)?/.source.replace("WCOD",Hu)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ga)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ga)+"$"),Gu=["material","materials","bones","map"],$e=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zu,"")}static parseTrackName(e){let t=ku.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Gu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let A=n(o.children);if(A)return A}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=class{constructor(r,e,t){let n=t||$e.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray],$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qp=new Float32Array(1);var Yp=new De;var Zp=new Ae;var Jp=new T,Kp=new T;var $p=new T;var Qp=new T,ef=new De,tf=new De;var nf=new T,rf=new Oe,sf=new Oe;var af=new T,of=new T,Af=new T;var lf=new T,cf=new gn;var hf=new Qt;var uf=new T;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:va}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=va);var Ss=`
uniform vec2 uCss;       // frame size in CSS px
uniform float uTime;     // seconds, drives the slow drift
uniform float uGrainTick;// integer-ish tick, re-seeds the grain ~10 times a second
uniform float uFlow;     // hero scroll progress 0..1

const vec3 PAPER = vec3(0.953, 0.937, 0.906); // #F3EFE7
const vec3 SAND  = vec3(0.847, 0.784, 0.706); // #D8C8B4
const vec3 TERRA = vec3(0.714, 0.416, 0.294); // #B66A4B
const vec3 INK   = vec3(0.141, 0.133, 0.122); // #24221F

vec3 permute3(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

// Ashima simplex noise, 2D
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute3(permute3(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Warm light flowing down from the top edge: a soft terracotta haze at the
// top left that settles into sand and paper, brushed into streaks that lean
// down and to the right, with a pale bloom drifting on the right.
// uv: 0..1, y up.
vec3 paperField(vec2 uv) {
  float aspect = uCss.x / uCss.y;
  float y = 1.0 - uv.y;            // 0 at the top edge
  float x = uv.x;
  float t = uTime;
  vec2 p = vec2(x * aspect, y);

  // big slow folds
  vec2 q = p * vec2(0.85, 1.1);
  vec2 warp = vec2(snoise(q * 0.9 + vec2(0.0, -t * 0.018)),
                   snoise(q * 0.9 + vec2(5.2, 1.3 - t * 0.018)));
  vec2 pw = p + warp * 0.17;
  // brushed streaks: noise stretched along a shallow diagonal, drifting
  float streak = 0.65 * snoise(vec2(pw.x * 0.8 - pw.y * 0.6, pw.y * 6.5 + pw.x * 1.4) + vec2(t * 0.025, 0.0))
               + 0.35 * snoise(vec2(pw.x * 1.7 - pw.y * 1.1, pw.y * 13.0 + pw.x * 3.0) - vec2(t * 0.02, 0.0));

  float s = y * 0.95 + (x - 0.5) * 0.30 + warp.x * 0.10 + streak * 0.045 - uFlow * 0.03;
  // light: a soft terracotta haze at the top that settles into sand and paper
  vec3 c = mix(SAND, TERRA, 0.42);
  c = mix(c, mix(SAND, TERRA, 0.16), smoothstep(-0.08, 0.30, s));
  c = mix(c, mix(SAND, PAPER, 0.45), smoothstep(0.22, 0.62, s));
  c = mix(c, PAPER, smoothstep(0.55, 1.0, s));

  // pale bloom on the right, as if the light comes through there
  float glow = smoothstep(0.42, 1.05, x + warp.y * 0.14 + streak * 0.06)
             * (0.65 + 0.35 * snoise(pw * 1.3 + vec2(t * 0.01, 2.0)));
  c = mix(c, PAPER, glow * 0.4);

  // pigment mottling, like dye soaked into paper
  float mottle = 0.6 * snoise(pw * 4.0 + 11.0) + 0.4 * snoise(pw * 9.5 - 3.0);
  c *= 1.0 + mottle * 0.02 + streak * 0.012;
  return c;
}

// grain, one value per CSS pixel: a fixed tooth (the paper) plus a lighter
// layer that re-seeds ~10 times a second (the light on it)
float paperGrain(vec2 uv) {
  vec2 px = floor(uv * uCss);
  float still = hash12(px) + hash12(px.yx * 1.37 + 19.0) - 1.0;
  float live = hash12(px + uGrainTick * vec2(37.0, 17.0)) - 0.5;
  float tooth = snoise(px * 0.32) * 0.5;
  return still * 0.5 + live * 0.95 + tooth * 0.3;
}

vec3 paperAt(vec2 uv) {
  vec3 c = paperField(uv);
  return c + paperGrain(uv) * 0.05;
}
`;function Yl(r){let e;try{e=new Rt({canvas:r,antialias:!1,alpha:!1,powerPreference:"low-power"})}catch{return null}e.setPixelRatio(1);let t={uCss:{value:new Ae(1,1)},uTime:{value:0},uGrainTick:{value:0},uFlow:{value:0}},n=new St({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:`
      void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,fragmentShader:`
      ${Ss}
      void main() {
        vec2 uv = gl_FragCoord.xy / uCss;
        gl_FragColor = vec4(paperAt(uv), 1.0);
      }
    `}),i=new Qe;i.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));let s=new Be(i,n);s.frustumCulled=!1;let a=new Ct;a.add(s);let o=new gn,A=-1;return{uniforms:t,resize(l,c){e.setSize(l,c,!1),t.uCss.value.set(l,c),A=-1},render(l,c=!1){!c&&A>=0&&l-A<1/30||(A=l,e.render(a,o))},dispose(){i.dispose(),n.dispose(),e.dispose()}}}var hr=new T;function zt(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),A=Math.PI/4;hr.copy(e),hr[n]=0,hr.normalize();let l=.5*a/(a+o),c=1-hr.angleTo(r)/A;return Math.sign(hr[t])===1?c*l:o/(a+o)+l+l*(1-c)}var bs=class extends Un{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new T,A=new T,l=new T(e,t,n).divideScalar(2).subScalar(s),c=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,d=c.length/6,f=new T,_=.5/i;for(let m=0,p=0;m<c.length;m+=3,p+=2)switch(o.fromArray(c,m),A.copy(o),A.x-=Math.sign(A.x)*_,A.y-=Math.sign(A.y)*_,A.z-=Math.sign(A.z)*_,A.normalize(),c[m+0]=l.x*Math.sign(o.x)+A.x*s,c[m+1]=l.y*Math.sign(o.y)+A.y*s,c[m+2]=l.z*Math.sign(o.z)+A.z*s,u[m+0]=A.x,u[m+1]=A.y,u[m+2]=A.z,Math.floor(m/d)){case 0:f.set(1,0,0),h[p+0]=zt(f,A,"z","y",s,n),h[p+1]=1-zt(f,A,"y","z",s,t);break;case 1:f.set(-1,0,0),h[p+0]=1-zt(f,A,"z","y",s,n),h[p+1]=1-zt(f,A,"y","z",s,t);break;case 2:f.set(0,1,0),h[p+0]=1-zt(f,A,"x","z",s,e),h[p+1]=zt(f,A,"z","x",s,n);break;case 3:f.set(0,-1,0),h[p+0]=1-zt(f,A,"x","z",s,e),h[p+1]=1-zt(f,A,"z","x",s,n);break;case 4:f.set(0,0,1),h[p+0]=1-zt(f,A,"x","y",s,e),h[p+1]=1-zt(f,A,"y","x",s,t);break;case 5:f.set(0,0,-1),h[p+0]=zt(f,A,"x","y",s,e),h[p+1]=1-zt(f,A,"y","x",s,t);break}}};var Je={skin:"#B8835F",hair:"#2C2420",shirt:"#B66A4B",pants:"#3A3532"},Xe={desk:"#CDA982",deskTop:"#DCBE9B",chair:"#33302D",chairSeat:"#4A4440",rug:"#E2D3BE",laptop:"#C9C6C1",bezel:"#24221F",tumbler:"#EBD8D0",tumblerLid:"#F7F3EF",phoneCase:"#E6D7C3",cover:"#1F1D1B",pages:"#F6F2EA",band:"#151413",stickies:["#EBB58C","#E8D6B3","#D98F6E"],phones:"#D3CFCA",phonesPad:"#6A4434",coffee:"#8C5B3B",cream:"#D7B995",straw:"#B66A4B"},Vu=[{pos:[11,12.6,20.5],target:[.2,4.7,-1.2]},{pos:[8.2,12,21.4],target:[0,4.6,-1.2]},{pos:[14.5,9.5,-3],target:[0,3.8,-1]},{pos:[4.6,10.2,-10.5],target:[.3,3.9,.4]}],ur=30,nA=50,Zl=1.85,Es=new Map;function It(r,{rough:e=.62,metal:t=0,opacity:n=1}={}){let i=`${r}|${e}|${t}|${n}`;if(!Es.has(i)){let s=new Dt({color:r,roughness:e,metalness:t});n<1&&Object.assign(s,{transparent:!0,opacity:n,depthWrite:!1}),Es.set(i,s)}return Es.get(i)}function Zt(r,e,{cast:t=!0,receive:n=!0}={}){let i=new Be(r,e);return i.castShadow=t,i.receiveShadow=n,i}var Re=(r,e,t,n,i,s)=>Zt(new bs(r,e,t,4,Math.min(n,r/2,e/2,t/2)),typeof i=="string"?It(i,s):i),sn=(r,e,t,n,i,s=32)=>Zt(new xt(r,e,t,s),typeof n=="string"?It(n,i):n),fe=(r,e,t,n)=>(r.position.set(e,t,n),r);function ai(r,e,t,n,i=40){let s=[new Ae(0,-e/2)];for(let a=0;a<=6;a++){let o=-Math.PI/2+a/6*(Math.PI/2);s.push(new Ae(r-t+Math.cos(o)*t,-e/2+t+Math.sin(o)*t))}for(let a=0;a<=6;a++){let o=a/6*(Math.PI/2);s.push(new Ae(r-t+Math.cos(o)*t,e/2-t+Math.sin(o)*t))}return s.push(new Ae(0,e/2)),Zt(new ni(s,i),It(n))}function Ts(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new ti(n);return i.colorSpace=at,i.anisotropy=4,i}var Ps=2.48,$l=-1.22;function oA(r){let e={rough:.8};r.add(fe(Re(1.4,.44,1.4,.2,Je.hair,e),0,.52,-.02));let t=fe(Re(1.32,.28,.32,.13,Je.hair,e),-.06,.4,.52);t.rotation.z=.08,r.add(t),r.add(fe(Re(1.42,1.32,.5,.2,Je.hair,e),0,-.08,-.5));for(let n of[-1,1]){let i=new Ve;i.position.set(n*.66,.42,-.08),i.add(fe(Re(.28,1.06,.98,.13,Je.hair,e),0,-.53,0));let s=fe(Re(.3,.26,.86,.12,Je.hair,e),n*.05,-1.08,-.04);s.rotation.z=n*.28,i.add(s),i.rotation.z=n*.03,r.add(i)}}function Wu(){let r=new Ve,e=fe(Re(1.6,1.8,.82,.12,Je.shirt),0,.92,0);r.add(e);let t=new Ve;t.position.set(0,Ps,0),t.add(ai(.62,1.22,.24,Je.skin));let n=u=>Ts(512,256,(h,d,f)=>{h.fillStyle=h.strokeStyle="#1E1B19",h.lineWidth=d*.016,h.lineCap="round",h.beginPath(),h.ellipse(d*.43,f*.4,d*.018,f*.075,0,0,Math.PI*2),h.fill(),h.beginPath(),u?h.arc(d*.57,f*.44,d*.026,Math.PI*1.12,Math.PI*1.88):h.ellipse(d*.57,f*.4,d*.018,f*.075,0,0,Math.PI*2),u?h.stroke():h.fill(),h.beginPath(),u?h.arc(d*.505,f*.48,d*.082,Math.PI*.16,Math.PI*.84):h.arc(d*.5,f*.5,d*.075,Math.PI*.2,Math.PI*.8),h.stroke()}),i=n(!1),s=n(!0),a=new Dt({map:i,transparent:!0,roughness:.7,depthWrite:!1}),o=new Be(new xt(.625,.625,1,48,1,!0,-Math.PI/2,Math.PI),a);t.add(o),oA(t),r.add(t);let A=[];for(let u of[-1,1]){let h=new Ve;h.position.set(u*1.04,1.66,0),h.add(fe(Re(.42,1.5,.42,.12,Je.skin),0,-.75,0)),h.add(fe(Re(.48,.62,.48,.12,Je.shirt),0,-.26,0)),h.add(fe(Re(.46,.34,.5,.14,Je.skin),0,-1.56,.02)),h.rotation.x=$l,h.rotation.z=u*-.04,A.push(h),r.add(h)}for(let u of[-1,1]){let h=new Ve;h.position.set(u*.41,.42,0),h.add(fe(Re(.78,1.9,.8,.12,Je.pants),0,-.95,0)),h.rotation.x=-Math.PI/2,r.add(h)}let l=!1;return{group:r,head:t,torso:e,arms:A,setWink:u=>u===l?!1:(l=u,a.map=u?s:i,a.needsUpdate=!0,!0)}}function rA(r){return Ts(512,256,(e,t,n)=>{e.fillStyle=e.strokeStyle="#1E1B19",e.lineWidth=t*.014,e.lineCap="round";let i=(s,a)=>{e.beginPath(),a?(e.ellipse(s,n*.4,t*.018,n*.075,0,0,Math.PI*2),e.fill()):(e.arc(s,n*.37,t*.026,Math.PI*.15,Math.PI*.85),e.stroke())};i(t*.43,r==="open"),i(t*.57,r==="open"),e.beginPath(),e.arc(t*.5,n*.5,t*.05,Math.PI*.25,Math.PI*.75),e.stroke()})}function Jl(r,e,t,n,i){let s=new T().subVectors(e,r),a=s.length(),o=Re(t,a,n,Math.min(.12,t/2.2),i);return o.position.copy(r).addScaledVector(s,.5),o.quaternion.setFromUnitVectors(new T(0,1,0),s.normalize()),o}function Ql(){let r=new Ve,e=(A,l,c)=>new T(A,l,c);r.add(fe(Re(3.4,.42,2.9,.2,"#D8C8B4",{rough:.95}),0,-.24,.45)),r.add(fe(Re(3.3,.04,2.8,.02,"#CDBBA3",{rough:1}),0,-.02,.45)),r.add(fe(Re(1.6,1.8,.82,.12,Je.shirt),0,.92,0));let t=new Ve;t.position.set(0,Ps,0),t.add(ai(.62,1.22,.24,Je.skin));let n=rA("closed"),i=rA("open"),s=new Dt({map:n,transparent:!0,roughness:.7,depthWrite:!1});t.add(new Be(new xt(.625,.625,1,48,1,!0,-Math.PI/2,Math.PI),s)),oA(t),r.add(t);let a=[];for(let A of[-1,1]){let l=e(A*.42,.28,.1),c=e(A*1.42,.3,1.05),u=e(-A*.5,.3+(A>0?.2:0),1.55-(A>0?.08:0));r.add(Jl(l,c,.8,.78,Je.pants)),r.add(Jl(c,u,.66,.62,Je.pants));let h=fe(Re(.42,.34,.66,.14,Je.skin),u.x-A*.38,u.y-.02,u.z-.1);h.rotation.y=A*.5,r.add(h),a.push(c)}let o=[];for(let[A,l]of[-1,1].entries()){let c=e(l*1.04,1.66,0),u=e(a[A].x-l*.08,a[A].y+.5,a[A].z-.08),h=new Ve;h.position.copy(c),h.add(fe(Re(.48,.62,.48,.12,Je.shirt),0,-.26,0));let d=c.distanceTo(u);h.add(fe(Re(.42,d,.42,.12,Je.skin),0,-d/2,0)),h.add(fe(Re(.5,.3,.56,.14,Je.skin),0,-d-.06,.04)),h.quaternion.setFromUnitVectors(new T(0,-1,0),u.clone().sub(c).normalize()),o.push(h),r.add(h)}return{group:r,setEyes(A){s.map=A?i:n}}}function ec(){let r=new Ve,e=new Ve;e.position.y=1.98,r.add(e),e.add(fe(Re(1.6,1.8,.82,.12,Je.shirt),0,.92,0));let t=new Ve;t.position.set(0,Ps,0),t.add(ai(.62,1.22,.24,Je.skin)),t.add(new Be(new xt(.625,.625,1,48,1,!0,-Math.PI/2,Math.PI),new Dt({map:rA("open"),transparent:!0,roughness:.7,depthWrite:!1}))),oA(t),e.add(t);for(let s of[-1,1])e.add(fe(Re(.78,1.98,.8,.12,Je.pants),s*.41,-.97,0));let n={};for(let s of[-1,1]){let a=new Ve;a.position.set(s*1.04,1.66,0),a.add(fe(Re(.48,.62,.48,.12,Je.shirt),0,-.26,0)),a.add(fe(Re(.42,1.5,.42,.12,Je.skin),0,-.75,0)),a.add(fe(Re(.46,.34,.5,.14,Je.skin),0,-1.56,.02)),a.rotation.z=s*.06,e.add(a),n[s]=a}let i={x:-.08,y:.42};return{group:r,look(s,a=0,o=0){t.rotation.x=i.x*(1-s)+o*.22*s,t.rotation.y=i.y*(1-s)+a*.55*s},wave(s){let a=Math.sin(Math.min(1,s)*Math.PI);n[1].rotation.z=.06+a*(2.4+Math.sin(s*Math.PI*6)*.22),n[1].rotation.x=-a*.15}}}function Xu(){let r=new Ve;r.add(fe(Re(2.7,.36,2.5,.14,Xe.chairSeat),0,-.18,0)),r.add(fe(Re(2.7,2.7,.36,.14,Xe.chairSeat),0,1.25,-1.25)),r.add(fe(sn(.16,.16,1.4,Xe.chair,{rough:.4,metal:.3}),0,-1.06,0));for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=fe(Re(.3,.2,1.5,.08,Xe.chair),Math.sin(t)*.75,-1.72,Math.cos(t)*.75);n.rotation.y=t,r.add(n),r.add(fe(Zt(new On(.16,16,12),It(Xe.chair)),Math.sin(t)*1.45,-1.84,Math.cos(t)*1.45))}return r}function ju(){let r=new Ve;r.add(fe(Re(9.2,.24,4.4,.1,Xe.deskTop),0,3.08,0));for(let e of[-4.2,4.2])for(let t of[-1.8,1.8])r.add(fe(Re(.36,2.96,.36,.08,Xe.desk),e,1.48,t));return r}var sA=2.94,aA=1.9;function qu(){let r=new Nn;r.moveTo(0,.6),r.bezierCurveTo(.1,.68,.32,.74,.43,.56),r.bezierCurveTo(.3,.5,.28,.3,.46,.22),r.bezierCurveTo(.42,.08,.34,-.06,.24,-.08),r.bezierCurveTo(.14,-.1,.08,-.03,0,-.03),r.bezierCurveTo(-.08,-.03,-.14,-.1,-.24,-.08),r.bezierCurveTo(-.4,-.04,-.5,.2,-.48,.36),r.bezierCurveTo(-.46,.6,-.26,.74,-.12,.68),r.bezierCurveTo(-.06,.66,-.03,.62,0,.6);let e=new Nn;return e.moveTo(.02,.7),e.bezierCurveTo(.02,.86,.12,.95,.24,.97),e.bezierCurveTo(.24,.84,.14,.72,.02,.7),[r,e]}function Yu(r,e,t){r.fillStyle=Xe.laptop,r.fillRect(0,0,e,t),r.fillStyle="#8F8982";for(let l of[70,e-70-130])for(let c=80;c<760;c+=16)for(let u=l;u<l+130;u+=16)r.beginPath(),r.arc(u,c,3.2,0,Math.PI*2),r.fill();let n=250,i=e-250,s=70,a=12,o=[{h:50,keys:Array(14).fill(1)},{h:104,keys:[...Array(13).fill(1),1.5]},{h:104,keys:[1.5,...Array(12).fill(1),1]},{h:104,keys:[1.8,...Array(11).fill(1),1.7]},{h:104,keys:[2.3,...Array(10).fill(1),2.2]},{h:104,keys:[1,1,1,1.25,5,1.25,1,1,1,1]}];r.fillStyle="#1F1D1B";let A=s;for(let l of o){let c=l.keys.reduce((d,f)=>d+f,0),u=(i-n-a*(l.keys.length-1))/c,h=n;for(let d of l.keys)r.beginPath(),r.roundRect(h,A,d*u,l.h,12),r.fill(),h+=d*u+a;A+=l.h+a}r.fillStyle="#D3CEC7",r.strokeStyle="#B4ADA4",r.lineWidth=4,r.beginPath(),r.roundRect(e/2-430,835,860,500,34),r.fill(),r.stroke()}function Zu(r,e,t){let n=7,i=()=>(n=n*16807%2147483647)/2147483647-.5,s=(l,c=3)=>{for(let u=0;u<c;u++)r.save(),r.translate(i()*3,i()*3),r.strokeStyle=`rgba(58, 52, 48, ${.5+u*.15})`,r.lineWidth=6.5-u*1.4,r.lineCap="round",r.lineJoin="round",r.beginPath(),l(),r.stroke(),r.restore()},a=e*.5,o=t*.36,A=e*.13;s(()=>r.ellipse(a,o,A,A*.96,.1,0,Math.PI*2));for(let l=0;l<10;l++){let c=l/10*Math.PI*2+.2;s(()=>{r.moveTo(a+Math.cos(c)*A*1.3,o+Math.sin(c)*A*1.3),r.lineTo(a+Math.cos(c)*A*(l%2?1.62:1.78),o+Math.sin(c)*A*(l%2?1.62:1.78))},2)}s(()=>{r.moveTo(a-A*.35,o-A*.15),r.lineTo(a-A*.33,o-A*.02)},2),s(()=>{r.moveTo(a+A*.33,o-A*.15),r.lineTo(a+A*.35,o-A*.02)},2),s(()=>r.arc(a,o+A*.12,A*.42,.25*Math.PI,.75*Math.PI)),r.fillStyle="rgba(54, 48, 44, 0.95)",r.textAlign="center",r.font=`bold ${e*.125}px "Bradley Hand", "Segoe Print", "Comic Sans MS", cursive`,r.save(),r.translate(e*.5,t*.82),r.rotate(-.05),r.fillText("stay curious",0,0),r.restore(),s(()=>{r.moveTo(e*.22,t*.88),r.quadraticCurveTo(e*.5,t*.92,e*.78,t*.86)},2)}function Ju(r){let e=new Ve,t=It(Xe.laptop,{rough:.34,metal:.3});e.add(fe(Re(3.1,.1,2.15,.06,t),0,.05,0)),e.add(fe(Re(.5,.03,.04,.012,"#ABA49C"),0,.085,-1.07));let n=new Be(new vt(3,2.05),new Dt({map:Ts(2048,1400,Yu),roughness:.34,metalness:.3}));n.rotation.set(-Math.PI/2,0,Math.PI),n.position.set(0,.101,0),n.receiveShadow=!0,e.add(n);let i=new Ve;i.position.set(0,.1,1.075),i.add(fe(Re(3.1,.065,2.15,.06,t),0,.033,-1.075)),i.add(fe(Re(3.04,.01,2.09,.004,Xe.bezel),0,-.002,-1.075));let s=new ti(r);s.colorSpace=at,s.anisotropy=8;let a=new Be(new vt(sA,aA),new Ii({map:s,toneMapped:!1}));a.rotation.set(Math.PI/2,0,Math.PI),a.position.set(0,-.0085,-1.1),i.add(a),i.add(fe(Re(.34,.004,.075,.002,Xe.bezel),0,-.0115,-2.012));let o=new Be(new Ar(qu(),24),It("#B4ADA5",{rough:.18,metal:.65}));o.rotation.x=-Math.PI/2,o.scale.setScalar(.5),o.position.set(0,.067,-1.2),i.add(o);let A=fe(Re(.6,.022,.6,.01,Xe.stickies[0]),.95,.075,-1.6);A.rotation.y=.22;let l=new Be(new vt(.56,.56),new Dt({map:Ts(512,512,Zu),transparent:!0,roughness:.9}));return l.rotation.x=-Math.PI/2,l.position.y=.0125,A.add(l),i.add(A),e.add(i),{group:e,lid:i,screen:a,screenTex:s}}function Ku(){let r=new Ve,e=It(Xe.tumbler,{rough:.55}),t=[[0,0],[.27,0],[.3,.03],[.31,.55],[.34,.66],[.41,.76],[.42,.82],[.42,1.6],[0,1.6]].map(([i,s])=>new Ae(i,s));r.add(Zt(new ni(t,48),e)),r.add(fe(sn(.425,.425,.08,"#C9C6C2",{rough:.22,metal:.8}),0,1.64,0)),r.add(fe(ai(.41,.16,.05,Xe.tumblerLid),0,1.75,0)),r.add(fe(ai(.17,.1,.04,Xe.tumbler),0,1.86,.05)),r.add(fe(sn(.045,.045,.75,"#FBF8F4",{rough:.3},12),0,2.2,.05));let n=new Ve;return n.add(fe(Re(.44,.14,.14,.06,e),.56,1.42,0)),n.add(fe(Re(.44,.14,.14,.06,e),.56,.86,0)),n.add(fe(Re(.14,.7,.14,.06,e),.74,1.14,0)),r.add(n),r}function iA(r,e,t,n,i){let s=new Nn;s.moveTo(-r/2+n,-e/2),s.lineTo(r/2-n,-e/2),s.quadraticCurveTo(r/2,-e/2,r/2,-e/2+n),s.lineTo(r/2,e/2-n),s.quadraticCurveTo(r/2,e/2,r/2-n,e/2),s.lineTo(-r/2+n,e/2),s.quadraticCurveTo(-r/2,e/2,-r/2,e/2-n),s.lineTo(-r/2,-e/2+n),s.quadraticCurveTo(-r/2,-e/2,-r/2+n,-e/2);let a=new or(s,{depth:t,bevelEnabled:!0,bevelThickness:Math.min(.012,t/3),bevelSize:.012,bevelSegments:2,curveSegments:10});return a.rotateX(-Math.PI/2),Zt(a,i)}function $u(){let r=new Ve,e=It(Xe.cover,{rough:.72});r.add(fe(iA(1.72,2.3,.04,.16,e),0,.012,0)),r.add(fe(iA(1.62,2.22,.15,.12,It(Xe.pages,{rough:.9})),.03,.06,0)),r.add(fe(iA(1.72,2.3,.04,.16,e),0,.222,0)),r.add(fe(Re(.06,.3,2.34,.02,Xe.band),.6,.14,0));let t=fe(Re(.11,.012,.62,.004,"#8E8A86"),-.48,.02,1.32);t.rotation.y=.25,r.add(t);let n=fe(Re(.6,.02,.6,.01,Xe.stickies[1]),-.3,.27,.45);return n.rotation.y=-.18,r.add(n),r}function Qu(){let r=new Ve;r.add(fe(Re(.76,.1,1.54,.05,Xe.phoneCase,{rough:.7}),0,.05,0));for(let e=0;e<3;e++){let t=-.56+e*.22;r.add(fe(sn(.085,.085,.035,"#BDB5AA",{rough:.25,metal:.7}),-.2,.115,t)),r.add(fe(sn(.058,.058,.04,"#1C1A19",{rough:.1}),-.2,.12,t))}return r.add(fe(sn(.03,.03,.02,"#E9E3D8",{rough:.4}),-.02,.105,-.56)),r}function ed(){let r=new Ve;return Xe.stickies.forEach((e,t)=>{let n=fe(Re(.66,.03,.66,.01,e),t*.08,.016+t*.031,-t*.05);n.rotation.y=[.1,-.25,.32][t],r.add(n)}),r}function td(){let r=new Ve,e=It(Xe.phones,{rough:.3,metal:.55}),t=It(Xe.phonesPad,{rough:.75});for(let s of[-1,1]){let a=ai(.44,.18,.08,Xe.phonesPad);a.material=t,r.add(fe(a,s*.66,.09,0));let o=ai(.41,.22,.09,Xe.phones);o.material=e,r.add(fe(o,s*.66,.28,0)),r.add(fe(Re(.16,.12,.3,.05,e),s*.66,.16,-.4))}let n=Zt(new Bn(.66,.075,14,48,Math.PI),e);n.rotation.x=-Math.PI/2,n.position.set(0,.08,-.04),r.add(n);let i=Zt(new Bn(.57,.085,14,40,Math.PI*.72),t);return i.rotation.set(-Math.PI/2,0,Math.PI*.14),i.position.set(0,.09,-.04),r.add(i),r}function nd(){let r=new Ve,e=Zt(new xt(.44,.34,1.2,40,1,!0),It("#FFFFFF",{rough:.15,opacity:.32}),{cast:!1});e.position.y=.6,e.renderOrder=2,r.add(e),r.add(fe(sn(.34,.34,.03,"#FFFFFF",{opacity:.4}),0,.015,0)),r.add(fe(sn(.4,.32,.86,Xe.coffee,{rough:.35}),0,.45,0)),r.add(fe(sn(.41,.4,.14,Xe.cream,{rough:.4}),0,.92,0));for(let[n,i,s]of[[-.12,.08,.3],[.14,-.1,.9],[.05,.16,1.6]]){let a=fe(Re(.24,.22,.24,.05,"#FFFFFF",{rough:.1,opacity:.7}),n,1,i);a.rotation.set(s*.4,s,s*.2),r.add(a)}let t=fe(sn(.045,.045,1.5,Xe.straw,{rough:.4},12),.1,1.05,.05);return t.rotation.set(.12,0,-.2),r.add(t),r}var id=r=>Math.min(1,Math.max(0,r)),si=(r,e,t)=>id((r-e)/(t-e)),zi=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Kl=r=>new T(...r);function tc(r,{mobile:e=!1,screenCanvas:t}){let n=new Rt({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:2)),n.setClearColor(0,0),n.outputColorSpace=at,n.toneMapping=_n,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=vn;let i=new Ct,s=new rn("#FFF6EC","#C8A385",1.5);i.add(s);let a=new bt("#FFF0DF",2.4);a.position.set(-7,15,9),a.castShadow=!0,a.shadow.mapSize.set(e?1024:2048,e?1024:2048),Object.assign(a.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=4,i.add(a);let o=new bt("#F5E6D6",.6);o.position.set(8,5,-6),i.add(o);let A=fe(Zt(new xt(6.4,6.4,.06,64),It(Xe.rug,{rough:.95}),{cast:!1}),0,.03,-1.2);i.add(A);let l=Zt(new vt(60,60),new nn({opacity:.14}),{cast:!1});l.rotation.x=-Math.PI/2,i.add(l);let c=ju();i.add(c);let u=fe(Xu(),0,2,-3.5);i.add(u);let h=Wu();fe(h.group,0,2.03,-3.4),i.add(h.group);let d=Ju(t);fe(d.group,0,3.2,-.15),i.add(d.group);let f=fe(nd(),2.6,3.2,-.9);i.add(f);let _=fe(Ku(),3.6,3.2,.75);_.rotation.y=-.5,i.add(_);let m=fe($u(),-3.35,3.2,1.3);m.scale.setScalar(.76),m.rotation.y=.2,i.add(m);let p=fe(ed(),-1.95,3.2,1.45);i.add(p);let y=fe(td(),-3.05,3.2,-.25);y.rotation.y=.35,i.add(y);let v=fe(Qu(),2.15,3.2,1.35);v.rotation.y=-.38,i.add(v);let g=[[A,0],[c,.08],[u,.18],[h.group,.3],[d.group,.44],[y,.52],[m,.58],[p,.64],[v,.67],[f,.7],[_,.76]].map(([N,P])=>({obj:N,delay:P,base:N.scale.clone()})),w=N=>1+2.4*Math.pow(N-1,3)+1.4*Math.pow(N-1,2),S=-1;function E(N){if(N!==S){S=N;for(let{obj:P,delay:C,base:x}of g){let I=si(N,C,C+.24);P.visible=I>0,P.scale.copy(x).multiplyScalar(I>=1?1:Math.max(1e-4,w(I)))}}}let U=new it(ur,1,.1,200),L={w:1,h:1,aspect:1},O={center:new T,normal:new T,up:new T,pos:new T};function X(){let N={angle:d.lid.rotation.x,scale:d.group.scale.clone()};return d.lid.rotation.x=Zl,d.group.scale.set(1,1,1),d.group.updateMatrixWorld(!0),()=>{d.lid.rotation.x=N.angle,d.group.scale.copy(N.scale),d.group.updateMatrixWorld(!0)}}function G(){let N=X(),P=d.screen.matrixWorld;O.center.setFromMatrixPosition(P);let C=new Bt().setFromRotationMatrix(P);O.normal.set(0,0,1).applyQuaternion(C),O.up.set(0,1,0).applyQuaternion(C),N();let x=Math.tan(nA*Math.PI/360),I=Math.min(aA/2/x,sA/2/(x*L.aspect))*.97;O.pos.copy(O.center).addScaledVector(O.normal,I)}function q(N){let P=Math.min(1.8,Math.max(1,Math.pow(1.55/L.aspect,.6))),C=Kl(N.target);return{pos:C.clone().add(Kl(N.pos).sub(C).multiplyScalar(P)),target:C}}let B={pos:new T,target:new T,up:new T(0,1,0),fov:ur},F=new T,Y=new T,ne=null,te=null;function oe(){let N=Vu.map(q);ne=new Ni([N[1].pos,N[2].pos,N[3].pos],!1,"centripetal"),te=new Ni([N[1].target,N[2].target,N[3].target],!1,"centripetal"),B.k=N}let le={orbit:[.46,.66],dolly:[.64,.88],lid:[.62,.84]};function ie(N,P){let C=B.k,x=ur;if(B.up.set(0,1,0),N<le.orbit[0]){let I=zi(si(N,0,.4));B.pos.lerpVectors(C[0].pos,C[1].pos,I),B.target.lerpVectors(C[0].target,C[1].target,I)}else if(N<le.dolly[0]){let I=zi(si(N,le.orbit[0],le.orbit[1]));ne.getPoint(I,B.pos),te.getPoint(I,B.target)}else{let I=zi(si(N,le.dolly[0],le.dolly[1])),D=C[3].pos,Q=O.pos,V=F.set((D.x+Q.x)/2+.8,Math.max(D.y,Q.y)+.6,(D.z+Q.z)/2+1.2);B.pos.set(0,0,0).addScaledVector(D,(1-I)*(1-I)).addScaledVector(V,2*I*(1-I)).addScaledVector(Q,I*I),B.target.lerpVectors(C[3].target,O.center,zi(si(I,0,.7))),B.up.lerp(O.up,I).normalize(),x=ur+(nA-ur)*I}B.fov=x}function re(){let N=new it(nA,L.aspect,.1,200);N.position.copy(O.pos),N.up.copy(O.up),N.lookAt(O.center),N.updateMatrixWorld();let P=X(),C=1/0,x=1/0,I=-1/0,D=-1/0;for(let[Q,V]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let ee=new T(Q*sA/2,V*aA/2,0).applyMatrix4(d.screen.matrixWorld).project(N),ae=(ee.x+1)/2*L.w,H=(1-ee.y)/2*L.h;C=Math.min(C,ae),I=Math.max(I,ae),x=Math.min(x,H),D=Math.max(D,H)}return P(),{x:C,y:x,w:I-C,h:D-x}}let me=new T;function ue(N=.5,P=.9){return h.head.updateWorldMatrix(!0,!1),me.set(N,P,0).applyMatrix4(h.head.matrixWorld).project(U),{x:(me.x+1)/2*L.w,y:(1-me.y)/2*L.h}}function R(N,P){L.w=N,L.h=P,L.aspect=N/P,n.setSize(N,P,!1),U.aspect=L.aspect,G(),oe()}let M=0;function k(N,P,C={x:0,y:0},x=1){E(x),ie(N,C),U.position.copy(B.pos),U.up.copy(B.up),U.lookAt(B.target),U.fov!==B.fov&&(U.fov=B.fov),U.updateProjectionMatrix(),M=zi(si(N,le.lid[0],le.lid[1]))*Zl,d.lid.rotation.x=M;let D=N>le.dolly[0]?0:P;h.torso.scale.y=1+.012*Math.sin(D*1.6),h.head.rotation.y=.12*Math.sin(D*.45)-(N>.4?.05:0),h.head.rotation.x=.05*Math.sin(D*.7+1)+zi(si(N,.5,.7))*.18,h.head.position.y=Ps+.012*Math.sin(D*1.6),h.arms.forEach((Q,V)=>Q.rotation.x=$l+.03*Math.sin(D*2.2+V*1.7))}try{n.compile(i,U)}catch{}return{camera:U,laptop:d,resize:R,update:k,render(){n.render(i,U)},timeline:le,finalScreenRect:re,headPoint:ue,setWink:N=>h.setWink(N),dispose(){n.dispose(),i.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&N.material.map&&N.material.map.dispose()}),Es.forEach(N=>N.dispose())}}}var qe={cols:720,rows:272,top:80,step:.5,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAIDH////////A+D//////////////z8AAAAAAADg////fwAAAAAAcADAAAAAAAcAAMD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8B8A//////8HgP///////////////wMAAAAAAADg////DwAAAAAAAAAAAAAAAAAAAAD4//wBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wP/5+P////8P/////////////////wEAAAAAAADg//8fMAMAAAAAAAAAAAAAAAAAAAAA/v8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMg/wP/7x3/////D////////////////PwYAAAAAAADA/39/AAAAAAAAAAAAAAAAAAAAAAAAwP9XAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4fMPjjP47//2+A/////////////////xsAAAAAAAAA+B/+AwAAAAAAAAAAAAAAAAAAAAAAAOAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8EH8AAAAd7//w+A/////////////////w8AAAAAAAAA8A/wAAAAAAAAAAAAAAAAAAAAAAzAAfxPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/x3wwMHP/////x8A/P///////////////w8AAAAAAAAAwAcAAAAAAAAAAAAAAPwDAAAAAAAAAP7//wMAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAD8///4if8f////wgcA4P///////////////wcAAAAAAAAAAAAAAAAAAAAAAAAA//8DAAAAAAD++////wcAAAAAAHAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg3//3P///j//z/wMAAAAA/////////////wMAAAAAAAAAAAAAAAAAAAAAAAD4/w8AAAAAAPD//////w8AAAAAgP3/NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P//34H/n////wEAAAAA+P///////////z8AAAAAAAAAAAAAAAAAAAAAAID/HwAAAAAYwP///////w8AAAAAwP//8z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPg/BgCwv////wMAAAAA4P///////////wMAAAAAAAAAAAAAAAAAAAAAAID/AQAAAAAA8P///////wMAAAAAAPh3gD8AAAAAAAAAAAAAAAAAAAAAAAAAAMD/f/AAAAAY/AAAAAAAAAAAwP///////////wMAAAAAAAAAAGAAAAAAAAAAAOA/AAAAAADg8///////nwcAAAAAwAEHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//wMAfOA//49//x8AAAAAgP///////////wAAAAAAAAAAAAAAAAAAAAAAAPgPAAAAgAH+////////+/8/wAcAAAF/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//w+Af/h//+P///8AAAAAAP//////////PwAAAAAAAAAAAAAAAAAAAAAAAPwHAAD4cEL/////////////wf8HAIB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////P/z///H///8BAAAAgP//////////DwAAAAAAAAAAAAAAAAAAAAAAAP4BAAD+8/z+//////////////8HAAD+BwAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////f/D/HvD///8PAAAAAP//////////DwAAAAAAAAAAAAAAAAAAAAAAgH8AAAD+4/z///////////////8HAMD//w8AAAAAAAAABwAAAAAAAAAAAAAAAOD//P///4B/H/j/////AQAAAP//////////DwAAAAAAAAAAAAAAAAAAAAAAwP8AAID/ff////////////////8Hx/3//x8AAAAAAAAAHwAAAADgBwAAAAAAAAB/+P///wCOf/D/////BwAAAP7/////////HwAAgAEAAAAAAAAAnAAAAAAAAP8DAOD///////////////////+f//////+BDwAAAADgAwAAAID//wEAAAAAgAEA+P///8fA/+D//////wAAAPj///////+/HwAAQAAAAAAAAADw/x8AAAAAAPgPAPD/+////////////////////////////wAAAADgAAAAAPj///+/BwAAnMcA4P///3/A/4H//////wMAAPz/////////DwAAAAAAAAAAAMD+/z8AAAAAAADwAcD/+////////////////////////////wAAcAAAAAAAAP7//////wPI/+9+4P///3+8/wPg/////wMAAPz/////////BwAAAAAAAAAAAPz///8DAAAAAADg/+H/+//////////////////////////////P9/8PAAAAAP///////x//////z////7//+3/gP+7//wcAAPD+////////AAAAAAAAAAAAgP//////AQAAHwAA/w//+///////////////////////////////5///DwAA+P///////////////////9/+//fxP8b//wEAAOD///////8fAAAAAAAAAAAA8P//////H4AGD97////+////////////////////////////////////fwAA+P///////////////w/g/wP8/v/9D8b//x8AAOD///////8AAAAAAAAAAAAA/P///////4A/+P//////9////////////////////////////////////wMA4P/////////////////////////9P+D///8BAPD//////wAAAAAAAAAAAAAA5v///////4e/////////9////////////////////////////////////38AAP//////////////////////////P+DD//8HAPD/////PwAAAAAAAAAAAAAA8P///////4eP////////+f////////////////////////////////////8DwPn/////////////////////////HwDg//8/APD/////HwAAAAAAAAAAAAAA/P///////zf///////////////////////////////////////////////8f/P/////////////////////////vBwD4//8fAPD/////BwAAn/4HAAAAAAAA//////////////////////////////////////////////////////////8P////////////////////////////AQD4/+MPAOD/////AACA//8fAAAAAAAA//////8/gP//////////////////////////////////////////////g/8A/v/////////////////////////7A/D//+cDAID///8BAACA+f8fAAAAAACA//8P/v+/jv//////////////////////////////////////////////AP8A+P/////////////////////////7H/j//z8BAID///8AAAAA//8fAAAAAADg//8H//8//v//////////////////////////////////////////////APAAAOb////////////////////////5f/D5/z8AAID///8AAAAA/P8HAAAAAAD4//+P/////f////////////////////////////////////////////8fAAAPAOD//////////////////////w/+/WDA//8AAAD//38AAAAA/P8AAAAAAAD////z//////////////////////////////////////////////////8/AAB/gP///////////////////////wfwAHwA//8AAAD+/z8AAAAAAA4AAAAAAMD//3/8//////////////////////////////////////////////////9/AAAAwP///////////////////////wMAHyAA/HcAAAD4/x8AAAAAAAAAAAAAAPD//x/8////////////////////////////////////////////////////AAAA8P//////////////////////fwAAh/t/4M8AAAD4/w8AAAAAAAAAAA4AAPz//w/8/////////////////////////////////////////////3////9jAAAA+P//////////////////////PwAAgPv/AWwAAADg/w8AAAAAAAAAAAQAAP7//wf8/////////////////////////////////////////////////z8AAAAA8P//////////////////////HwAAAPD/D2AAAADA/w8AAAAAAAAAAAQAAPz//wf8////////////////////////////////////////////g4///wcAAGAA4P//////////////////////DwAAAPz/vwEAAACA/wcAAAAAAAAAAABgAPz//w/8////////////////////////////////////////////AfP//wEAAEAA/v//////////////////////BwAAAPD/n+EAAAAA4AMAAAAAAAAAAAAwAP7//7/7P/7///////////////////////////////////////9/APh/OAAAAAAAnP//fz+D4P//////////////BwAAAPD/H+ABAAAAgAMAAAAAAAAAAAAgAPz//z9AGP////////////////////////////////////////8fAP4XAAAAAAAAAPj/HwcAAP//////////////BwAAAPj/P/ADAAAAAAAAAAAAAAAAAAAOAPz//z/g//////////////////////////////////////////N/gH8DAAAAAAAAAPD//wAAAPj/////////////PwAAAPz///wHAAAAAAAAAAAAAAAAAOAHAPjP/w/w//////////////////////////////////////8PAMADwP8DAAAAAAAAAAD27wEAAOD/////////////fwAAAPj///8PAAAAAAAAAAAAAAAAAO4DAPjD/wP4//////////////////////////////////////8HAAAA8B8AAAAAAAAAAADw/wAAAMD/////////////fwAAAOH///8fAAAAAAAAAAAAAAAAAP4fAACY/3M4//////////////////////////////////////8DAAAA/n8AAAAAAAAAAAD8fAAAAAD//////////////w8AAMD///8/AAAAAAAAAAAAAAAAAP4fAAD+/zd8//////////////////////////////////////8AAAAA/j8AAAAAAAAQAAB/HAAAAAD+//////////////8AAMP///8/AAAAAAAAAAAAAAAAAPgPAAAf/xP8/////////////////////////////////////z8AAACA/38AAAAAAAAAAMAPBAAAAAD8//////////////8BgMf///9/AAAAAAAAAAAAAAAAAPgHAAA//wP8/////////////////////////////////////x8AAACA/38AAAAAAAAAAPgHAAAAAADw//////////////8fAOP/////AAAAAAAAAAAAAAAAAPgfAAD/HwD8/////////////////////////////////////wcAAACA/w8AAAAAAAAAAP4BAAAAAADw////////////////D/j/////BwAAAAAAAAAAAAAAgP8/AAD+fwD+/////////////////////////////////////x8AAACA/w8YAAAAAAAAwIsAAAAAAADg////////////////D///////PwAAAAAAAAAAAAAAwP9/AAD/Db7//////////////////////////////////////x8AAACA/x+wAQAAAAAA2AQAAAAAAADg/f//////////////D/7/////PwAAAAAAAAAAAAAA+N//AAD+7////////////////////////////////////////+8xAACA/wMAAAAAAAAADgAAAAAAAADg/f//////////////D/7//////wAAAAAAAAAAAAAA+A/+AcD///////////////////////////////////////////9jAACA/wAAAAAAAADABwAAAAAAAADA+f//////////////f/7//////wEAAAAAAAAAAAAA+M//Af7///////////////////////////////////////////9/AAAA/wEAAAAAAABEAAAAAAAAAACA4f//////////////f/z//////wEAAAAAAAAAAAAA8M//D/7///////////////////////////////////////////9/AAAAPwAAAAcAgD4AAAAAAAAAAAAAw///////////////P/7//////wEAAAAAAAAAAAAA+M//D/////////////////////////////////////////////9/AAAAHwAAAAwI8AAAAAAAAAAAAAAAgP//////////////f////////wMAAAAAAAAAAAAA+OH/x/////////////////////////////////////////////9/AAAAHwAAAAD8AAAAAAAAAAAAAAAAAP//////////////////////3wEAAAAAAAAAAAAAAID/9//////////////////////////////////////////////zAAAADgAAAABAAAAAAAAAAAAAAAAAgP//////////////////////5wMAAAAAAAAAAAAAAMD/+//////////////////////////////////////////////zAACAAQAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////8QAAAAAAAAAAAAAAAPAB/P/////////////////////////////////////////////zAADAAQAAAAAAAAAAAAAAAAAAAAAAAP7//////////////////4cP8A0AAAAAAAAAAAAAAAAw///////////////////////////////////////////////zAQAgAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////////////8f+B8AAAAAAAAAAAAAAAD8///////////////////////////////////////////////xAQAgAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////8A/j8AAAAAAAAAAAAAAMD///////////////////////////////////////////////85AwAQAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////////////8A/n8AAAAAAAAAAAAAAMD///////////////////////////////////////////////8xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////////////////38Q/n8AAAAAAAAAAAAAAID//////////////////////////////////////////////384AAAEAAAAAAAAAAAAAAAAAAAAAAAAAID//////////////////38ZgH8AAAAAAAAAAAAAAAD4/////////////////////////////////////////////394AAABAAAAAAAAAAAAAAAAAAAAAAAAAID////////////////////hgHsAAAAAAAAAAAAAAAD4/////////////////////////////////////////////z/4AIABAAAAAAAAAAAAAAAAAAAAAAAAAID////////////////////vAQAAAAAAAAAAAAAAAADw/////////7//+P///////////////////////////////x/YABAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////AQAAAAAAAAAAAAAAAADg/////////x9++P///////////////////////////////w8QABgAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////////8/AAAAAAAAAAAAAAAAAADg////+f///w/+/////////////////////////////////wcegAMAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////////8PAAAAAAAAAAAAAAAAAADg////+////w98/P///////////////////////////////wN44AAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////////kAAAAAAAAAAAAAAAAAAADg////4////wMY8P///////////////////////////////wD4PwAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////P3iAAQAAAAAAAAAAAAAAgD/g///xz////wMAwP///////////////////////////////wD8LwAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////DwAAAAAAAAAAAAAAAAAA4P///z/wD/7//wMAgP//////////////////////////////PwD/HwAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////BwAAAAAAAAAAAAAAAAAA4P//fwD+H/7//wAAAPz///////////////////////////9/D4D/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////DwAAAAAAAAAAAAAAAAAAwP//fwDOP+D//wBgAPj///////////////////////////8/AIB3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////HwAAAAAAAAAAAAAAAAAAwP//fwAG/8H//wH/Afj///////////////////////////8PAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////DwAAAAAAAAAAAAAAAAAAwP//HwAP/sf/////z/7///////////////////////////8PAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////AAAAAAAAAAAAAAAAAAAAwP//AwAP+N//f/7///////////////////////////////8PAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////8fAAAAAAAAAAAAAAAAAAAAwP//gQEP4N//+f//////////////////////////////+/8DAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8PAAAAAAAAAAAAAAAAAAAA4P//8AEPgJO/9P///////////////////////////////P8AAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8PAAAAAAAAAAAAAAIAAAAA4P//bAAPgIf/+P////////////////////////////9/HPwAAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8DAAAAAAAAAAAAAEADAAAA4P//DQACgAf++/////////////////////////////8PDPwBAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////////8DAAAAAAAAAAAAAMAAAAAA4P//AAAA7gP/+/////////////////////////////8/AP4DAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////////8DAAAAAAAAAAAAAAAwAAAAwP9/AAAA/wD+//////////////////////////////9/B/4HAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//////////////8BAAAAAAAAAAAAAAAAAAAAwP8fAHB+fAB47///////////////////////////////P+AHAP4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////8BAAAAAAAAAAAAAAAAAAAAAPgf+P//cQB49///////////////////////////////P/AHAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////8BAAAAAAAAAAAAAAAAAAAAADgA//8/EABghD2f////////////////////////////A/AHBP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////////8DAAAAAAAAAAAAAAAAAAAAADjg//9/EACAwQCQ////////////////////////////AeAP8P8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//////////////8DAAAAAAAAAAAAAAAAAAAAAPj///9/AACAXwCf////////////////////////////APAH//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//////////////8AAAAAAAAAAAAAAAAAAAAAAPj///9/AAAAAgCP////////////////////////////APCH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////x8AAAAAAAAAAAAAAAAAAAAAAPz///8fAAAAAACA////////////////////////////ATDk/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA+P///////////x8AAAAAAAAAAAAAAAAAAAAAAP////9/AAAAAADA////////////////////////////AwD4/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////wMAAAAAAAAAAAAAAAAAAAAAwP//////AAAAAADA////////////////////////////AzD8H4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7P///////////wEAAAAAAAAAAAAAAAAAAGAA4P//////HwB+AADg////////////////////////////BwD+BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P///////////wAAAAAAAAAAAAAAAAAAAAAA4P//////fwD/AQDg////////////////////////////DwD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////fwAAAAAAAAAAAAAAAAAAAAAA8P///////4D/H2Dw////////////////////////////DwB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwPf/////////PwAAAAAAAAAAAAAAAAAAAAAA8P///////wf///n/////////////////////////////DwBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgOf/////////PwAAAAAAAAAAAAAAAAAAAAAA8P///////5//////////////////////////////////DwBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgMf/////////PwAAAAAAAAAAAAAAAAAAAAAA8P//////////////////////////////////////////HwAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN///////3/gPwAAAAAAAAAAAAAAAAAAAAAA+P//////////////////8f//////////////////////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACL7/////Bz4AfgAAAAAAAAAAAAAAAAAAAAAw+P//////////////////4f//////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACPz/////AwAAfAAAAAAAAAAAAAAAAAAAAJAY/v//////////////////4f//////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHr/////AAAAfAAAAAAAAAAAAAAAAAAAAOCb////////////////////w///////////////////////DwAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7+//9/AAAA/AAAAAAAAAAAAAAAAAAAABjj///////////////f////x///////////////////////AwAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz8//8/AAAA/AAAAAAAAAAAAAAAAAAAAADg//////////////+P////D/7/////////////////////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPDx//8/AAAA+CQAAAAAAAAAAAAAAAAAAADw//////////////+f////H/z/////////////////////AYABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDj//8/AAAA+CAAAAAAAAAAAAAAAAAAAAD4//////////////8f////fwD9////////////////////AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDj//8/AAAA8GAAAAAAAAAAAAAAAAAAAAD8//////////////8//v///4D9////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDH//8/AAAA4PgAAAAAAAAAAAAAAAAAAAD8//////////////8//v///8DB////////////////////DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICH//8fAAAAcJgBAAAAAAAAAAAAAAAAAAD+//////////////9//P///+ADAOD///////////////8/DgUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//8fAAAAABgPAAAAAAAAAAAAAAAAAAD//////////////////P////8HAMD///////////////8fDwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8/v8fAAAAABADAAAAAAAAAAAAAAAAAAD/////////////////8P////8/AID///////////////8PDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4/P8fAAAAfAAGAAAAAAAAAAAAAAAAAID/////////////////4P////9/AAD///////////////8DBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY+P8fAACA/wMcAAAAAAAAAAAAAAAAAID/////////////////4f//////AAD8//////////////8BBwAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAA8P8fAACA8x84AAAAAAAAAAAAAAAAAMD/////////////////w///////AAD+/////////////x8AAwAAAAAAAAAAAAAAAAAAAAAAAIAbAAAAAAAAAAAAAAAA9P8/AMDDhj/AAQAAAAAAAAAAAAAAAMD/////////////////w///////AAD8/////5///////wMAAgAAAAAAAAAAAAAAAAAAAAAAAABYAAAAAAAAAAAAAAAA4P8/APgHAPwxAAAAAAAAAAAAAAAAAOD/////////////////x/////9/AAD4////fwD/////fAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAQAAAAAAAAAAAAAA4P8/APgHAPgXAAAAAAAAAAAAAAAAAOD/////////////////x/////8/AADw/v//PwD/////GAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAA8P9/APgHAPBPAAAAAAAAAAAAAAAAAID/////////////////h/////8/AAAA/v//PwD+//8/OAAAGAAAAAAAAAAAAAAAAAAAAAAAAACABwAAAAAAAAAAAAAA4P//APwDAHDnHwAAAAAAAAAAAAAAAID/////////////////B/7///8PAAAA/v//HwD+//8PfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAA4P//Af4DAADAPwAAAAAAAAAAAAAAAID/////////////////B/7///8PAAAA/v//BwD4//8PPgAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGgP//x/8BAAD4/wAAAAAAAAAAAAAAAID/////////////////D/z///8HAAAA/v//AwD4//8PPgAADgAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8BAPj4/14GAAAAAAAAAAAAAID/////////////////P/z///8DAAAA/v//AQDw//8fHgAAHwAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8BAPAAA0AQAAAAAAAAAAAAAID/////////////////P/j///8BAAAA/P//AADw//8/AAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///8BAAAAAAAUAAAAAAAAAAAgAID/////////////////f/D//38AAAAA/P8/AADw//9/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///8AAAAAAAAIAAAAAAAAAACgBID/////////////////f/j//w8AAAAA/P8fAADw////AAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//8QAAAAAAAwAAAAAAAAAAAABMD/////////////////f+H//wMAAAAA/P8fAADw/f//AQCAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg8f//AQAAAAAgAAAAAAAAAAAAAMD//////////////////+H//wEAAAAA+P8HAADw+P//AwCADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//AwAAAAAgAAAAAAAAAAAAA+D//////////////////+H//wAAAAAA+P8BAAAA+P//AwCADwAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//AwAAAABgAAAAAAAAAADAA/D//////////////////+f/HwAAAAAA8P8BAAAA+P//BwAAHwAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//AwAAAABAAAAAAAAAAAAAAOD//////////////////+//BwAAAAAA8P8BAAAA+P//BwAAfgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/AwAAAABgAAAAAAAAAAAAAMD/////////////////////AAAAAAAA4P8BAAAA8P//BwAA/wEAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/AQAAAAAgAQAAAAAAAAAAAMD///////////////////8/AAAAAAAA4P8BAAAG8P//BwAA/wEAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAGAAAAAAAAAAAAAAAAMD///////////////////8HABwAAAAA4P8BAAAC8P//BwAA3gUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AQCA+wAQAAAAAAAAAAAAAMD//////////////////38AABwAAAAAwP8BAAAC8PD/BwCA/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AQDAGwAAAAAAAAAAAAAAAID//////////////////38AcAAAAAAAwP8AAAAG8OD/BwCA+Q8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AQD8/4BBAAAAAAAAAAAAAID////////////////////AfwAAAAAAgv8AAAAC4MD/BwDA8A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAwD+/65/AAAAAAAAAAAAAAD+///////////////////9fwAAAAAAgP8AAAADcMD/AQDA+QcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAwD///8/AAAAAAAAAAAAAAD8////////////////////fwAAAAAAAP8AAAAAYIB/AADg4A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwBwP///8/AAAAAAAAAAAAAADw////////////////////PwAAAAAAAP8BAAAA8AE+AAAw8B8AABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA35////9/AAAAAAAAAAAAAADg////////////////////PwAAAAAAAP8DAAAA8AEeAAA44BwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//3/////AAAAAAAAAAAAAADg////////////////////PwAAAAAAAJ4HAAAA8AEmAAAcwB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//////AwAAAAAAAAAAAADg////////////////////HwAAAAAAAJ4HAAAM8AEAAAAE8B8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8Pj/////BwAAAAAAAAAAAADA////////////////////DwAAAAAAAIAPAAAE8AEAAAAG8D8AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0Pj/////DwAAAAAAAAAAAADA////////////////////DwAAAAAAAIAPAAAIwAMAAAAEWD8AIAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////HwAAAAAAAAAAAAAA////////////////////BwAAAAAAAIAPAAAIgA8AAAAOmB8AAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////PwAAAAAAAAAAAAAA/P//////////////////BwAAAAAAAIAPAAAAgB8AAAAPHh8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//////z8AAAAAAAAAAAAA+P//B/7/////////////AwAAAAAAAAAAAADAAD8AAIA/Bg4AAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD//////38AAAAAAAAAAAAA8P//APz/////////////AwAAAAAAAAAAAADAD38AAMD/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8BAAAAAAAAAAAAwA8YAPz/////////////AQAAAAAAAAAAAADAH34AAPgfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////8DAAAAAAAAAAAAAAMAAHj+////////////AAAAAAAAAAAAAACAH34AAfg/ACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8DAAAAAAAAAAAAAAAAAAD+//////////9/AAAAAAAAAAAAAAAAf34AAfwPACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////8HAAAAAAAAAAAAAAAAAAD7//////////9/AAAAAAAABAAAAAAA/HwIAP4PAAhAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj///////8HAAAAAAAAAAAAAAAAAAD4//////////8/AAAAAAAAAAAAAACA/f0Jwv8PAAQDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////8PAAAAAAAAAAAAAAAAAAD4//////////8fAAAAAAAAAAAAAAAA/f8BwP8fAIADAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAPz///////8fAAAAAAAAAAAAAAAAAED4//////////8HAAAAAAAAAAAAAAAA4P8B/P8fAIYDAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///////8fAAAAAAAAAAAAAAAAAAD8//////////8BAAAAAAAAAAAAAAAA7P8D/v8/DscDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////8PAAAAAAAAAAAAAAAAAAD8//////////8AAAAAAAAAAAAAAAAA7H8D/v8//4MDAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAgP////////8/AAAAAAAAAAAAAAAAADD8/////////38AAAAAAAAAAAAAAAAAwP8C/v+PycEDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAgP//////////AAAAAAAAAAAAAAAAAAD8/////////z8AAAAAAAAAAAAAAAAAsP8D/P+PCcB1AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AwP//////////BwAAAAAAAAAAAAAAAAD+/////////x8AAAAAAAAAAAAAAAAAMP8D/P/PfcDh/wEAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAwP//////////PwAAAAAAAAAAAAAAAAD+/////////w8AAAAAAAAAAAAAAAAAYP8B/P/H/8DgvwEAAAgAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////fwAAAAAAAAAAAAAAAAD8/////////w8AAAAAAAAAAAAAAAAAYP4f+v/D/8eZnz8AAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///////////wIAAAAAAAAAAAAAAAD8/////////wcAAAAAAAAAAAAAAAAAgP4f8P/DDxgQH/8D4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////////////8BAAAAAAAAAAAAAAD4/////////wEAAAAAAAAAAAAAAAAAgP2/8f/hH4APv/8PAPABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////////8HAAAAAAAAAAAAAADw/////////wEAAAAAAAAAAAAAAAAAAPm/4f/hH/A/////AMADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////////////8PAAAAAAAAAAAAAADg/////////wAAAAAAAAAAAAAAAAAAAPAPAODBP/Az/v//AwADAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAA4P////////////8fAAAAAAAAAAAAAADA/////////wAAAAAAAAAAAAAAAAAAAPAPACCAeQAA7v//B4APAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P////////////9/AAAAAAAAAAAAAACA/////////wAAAMAAAAAAAAAAAAAAAMAPAADAfQAAAP//H8AHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//////////////AwAAAAAAAAAAAAAA/////////wAAAAAAAAAAAAAAAAAAAJAPAADA+QAAJPz/T/ghAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//////////////AwAAAAAAAAAAAAAA////////fwAAAAAAAAAAAAAAAAAAAABfAAKAowEANvD///9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//////////////BwAAAAAAAAAAAAAA/////////wAAAAAAAAAAAAAAAAAAAAD4IQAAAwAAMPD//zzgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//////////////BwAAAAAAAAAAAAAA/v///////wAAAAAAAAAAAAAAAAAAAAD8/18AAAAAMOD//wDABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////BwAAAAAAAAAAAAAA/v///////wAAAAAAAAAAAQAAAAAAAADw/w8AAgDAAPD/fwCABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////BwAAAAAIAAAAAAAA/v///////wAAAAAAAAAAAAAAAAAAAACA/x8AAHjIAPj//wAAdgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////BwAAAAAAAAAAAAAA/P//////fwAAAAAAAAAAAAAAAAAAAAAA8P//528hAPj/+EEA7gIAAAAQAIAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAPz/////////////AwAAAAAAAAAAAAAA/P//////fwAAAAAAAAAAAAAAAAAAAAAAAPj//34AAAB/8EMAHAYAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAPz/////////////AwAAAAAAAAAAAAAA/P///////wAAAAAAAAAAAAAAAAAAAAAAAADGgR8AAAB+4DcCwAcAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAPj/////////////AQAAAAAAAAAAAAAA/P///////wAAAAAAAAAAAAAAAAAAAAAAAADggwcAAAAAwH8AgA8AAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAPj/////////////AAAAAAAAAAAAAAAA/P///////wEAAAAAAAAAAAAAAAAAAAAIAAAAywMAAAAQgH8AAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////9/AAAAAAAAAAAAAAAA+P///////wMAAAAAAAAAAAAAAAAAAAAIAAAAaAAAAAAwADAAABgYAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAPD///////////8/AAAAAAAAAAAAAAAA+P///////0MAAAAAAAAAAAAAAAAAAAAAAAAAAADwBwIwAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8/AAAAAAAAAAAAAAAA+P///////0MAAAAAAAAAAAAAAAAAAAAAAAAAAABwngF4AAAMgAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8fAAAAAAAAAAAAAAAA/P///////4MDDgAAAAAAAAAAAAAAAAAAAAAAAADg/wN4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8PAAAAAAAAAAAAAAAA/v///////wMEDgAAAAAAAAAAAAAAAAAAAAAAAADw/wN4AAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8HAAAAAAAAAAAAAAAA/v///////wMAHwAAAAAAAAAAAAAAAAAAAAAAAADw/wP4AAAAAAAAAAAAAMABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8DAAAAAAAAAAAAAAAA/////////wOAHwAAAAAAAAAAAAAAAAAAAAAAAGD4/wP8AAAAAADAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8HAAAAAAAAAAAAAAAA/////////wOAHwAAAAAAAAAAAAAAAAAAAAAAAPj8/wP4AwAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8DAAAAAAAAAAAAAAAA/////////wPAHwAAAAAAAAAAAAAAAAAAAAAAAPz//wD4BwAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////8HAAAAAAAAAAAAAAAA/////////wPgHwAAAAAAAAAAAAAAAAAAAAAAAP7//wH4BwAAAADgAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////8HAAAAAAAAABAAAACA/////////wH4HwAAAAAAAAAAAAAAAAAAAAAAAP///wf8BwAAAABgAQAAAQAAAAAAAAAQDAAAAAAAAAAAAAAAAAAAAADw//////////8HAAAAAAAAAAAAAACA/////////wH/DwAAAAAAAAAAAAAAAAAAAAAAoP///8/8BwAAAADAAQDAAQAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAADA//////////8DAAAAAAAAAAAAAACA/////////wD/HwAAAAAAAAAAAAAAAAAAAAAA4P/////8DwAAAADAAQDgBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////8DAAAAAAAAAAAAAACA////////P4D/DwAAAAAAAAAAAAAAAAAAAAAA8P/////+HwAAAAAAAAAcCgAAAAAAADAAQAAAAAAAAAAAAAAAAAAAAAAA/v////////8DAAAAAAAAAAAAAACA////////D4D/BwAAAAAAAAAAAAAAAAAAAAAA8P//////HwAAAAAAAwA8BAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAA/P////////8BAAAAAAAAAAAAAACA////////AwD/BwAAAAAAAAAAAAAAAAAAAAAA+P//////HwAAAAAAAAB8AQAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAA+P////////8BAAAAAAAAAAAAAAAA////////AwD/BwAAAAAAAAAAAAAAAAAAAAAA+P//////HwAAAAAABgAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8BAAAAAAAAAAAAAAAA/v//////AAD/BwAAAAAAAAAAAAAAAAAAAAAA/P//////fwAAgAAABAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8BAAAAAAAAAAAAAAAA/v////9/AAD/AwAAAAAAAAAAAAAAAAAAAACA/////////wEAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8AAAAAAAAAAAAAAAAA/P////8/AAD/AwAMAAAAAAAAAAAAAAAAAADw/////////wcAAAAjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8AAAAAAAAAAAAAAAAA/P////9/AID/A8AAAAAAAAAAAAAAAAAAAED//////////wcAAABnAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////38AAAAAAAAAAAAAAAAA+P////9/AMD/AcAAAAAAAAAAAAAAAAAAAID//////////wcAAADOAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////38AAAAAAAAAAAAAAAAA+P////9/AMD/AQAAAAAAAAAAAAAAAAAAAPj//////////w8AAAC8AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////z8AAAAAAAAAAAAAAAAA8P//////AMD/AQAAAAAAAAAAAAAAAAAAAPj//////////z8AAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////x8AAAAAAAAAAAAAAAAA8P//////AMD/AAAAAAAAAAAAAAAAAAAAAPj//////////z8AAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////fwEAAAAAAAAAAAAAAAAA8P//////AID/AAAAAAAAAAAAAAAAAAAAAPj//////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////PwAAAAAAAAAAAAAAAAAA8P//////AID/AAAAAAAAAAAAAAAAAAAAAPz//////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////BwAAAAAAAAAAAAAAAAAA8P////9/AIB/AAAAAAAAAAAAAAAAAAAAAPz///////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////AwAAAAAAAAAAAAAAAAAA4P////9/AIB/AAAAAAAAAAAAAAAAAAAAAPz///////////8FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////AQAAAAAAAAAAAAAAAAAA4P////8PAAA/AAAAAAAAAAAAAAAAAAAAAPj///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////AAAAAAAAAAAAAAAAAAAA4P////8DAAAMAAAAAAAAAAAAAAAAAAAAAP7///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAAAAAAAAAAAAAAAA4P////8DAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////AAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPj///////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//////AAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////9/AAAAAAAAAAAAAAAAAAAAgP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////9/AAAAAAAAAAAAAAAAAAAAAP////8BAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8/AAAAAAAAAAAAAAAAAAAAAP7///8AAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8fAAAAAAAAAAAAAAAAAAAAAPz//38AAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8PAAAAAAAAAAAAAAAAAAAAAPz//z8AAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8PAAAAAAAAAAAAAAAAAAAAAPz//z8AAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8HAAAAAAAAAAAAAAAAAAAAAPj//x8AAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8DAAAAAAAAAAAAAAAAAAAAAPD//w8AAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8BAAAAAAAAAAAAAAAAAAAAAPD//wcAAAAAAAAAAAAAAAAAAAAAAAAAAID///8B/v////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAAPj//wMAAAAAAAAAAAAAAAAAAAAAAAAAAID//wcA8P////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////38AAAAAAAAAAAAAAAAAAAAAAPj//wAAAAAAAAAAAAAAAAAAAAAAAAAAAID//wEA8P////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////z8AAAAAAAAAAAAAAAAAAAAAAPD/PwAAAAAAAAAAAAAAAAAAAAAAAAAAAOD//wAA4P///38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////x8AAAAAAAAAAAAAAAAAAAAAAPB/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/AAAAwP3//38AAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////w8AAAAAAAAAAAAAAAAAAAAAAMABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIA/AAAAwPz//z8AAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAP7//z8AAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//x8AAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIT//x8AAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//x8AAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//w8AAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//w8AAAAAAOA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wAAAAAAAOAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgPAAAAAAAAPAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAPgPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgQEAAAAAAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgwEAAAAAAMADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAjgEAAAAAAO8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/z8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gEAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gEAAAAAwF8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AEAAAAAwA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAA4A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAA+AcAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADk/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAA/gcAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+PwDAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+fwDgHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/wDADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/w8AAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8BAAAAAACAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"};var rd="#AFC4C3",sd="#EFE4CD",ad="#CDA982",od="#B8936A";function Ad(){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle=rd,n.fillRect(0,0,1024,512);let i=document.createElement("canvas");i.width=1024,i.height=512;let s=i.getContext("2d");s.fillStyle=sd;let a=atob(qe.bits),o=1024/360*qe.step,A=512/180*qe.step;for(let c=0;c<qe.rows;c++){let h=(90-(qe.top-c*qe.step))/180*512;for(let d=0;d<qe.cols;d++){let f=c*qe.cols+d;a.charCodeAt(f>>3)>>(f&7)&1&&s.fillRect(d*o,h,o+.6,A+.6)}}n.filter="blur(1.4px)",n.drawImage(i,0,0),n.filter="none";let l=new ti(t);return l.colorSpace=at,l.anisotropy=4,l}function nc(r){let e=r.querySelector("[data-pins-art]");if(!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)"),n;try{n=new Rt({canvas:e,antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{return}r.classList.add("has-3d"),n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setClearColor(0,0),n.outputColorSpace=at,n.toneMapping=_n,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=vn;let i=new Ct;i.add(new rn("#FFF6EC","#C8A385",1.6));let s=new bt("#FFF0DF",2.3);s.position.set(-3.5,10,11),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-2,right:2,top:3,bottom:-1,near:1,far:30}),s.shadow.bias=-8e-4,s.shadow.normalBias=.03,s.shadow.radius=5,i.add(s);let a=new bt("#F5E6D6",.5);a.position.set(6,4,4),i.add(a);let o=new Be(new vt(20,20),new nn({opacity:.12}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,i.add(o);let A=new Dt({color:ad,roughness:.62}),l=new Dt({color:od,roughness:.62}),c=q=>(q.castShadow=!0,q.receiveShadow=!0,q),u=.62,h=1.12,d=c(new Be(new xt(.4,.46,.12,40),l));d.position.y=.06;let f=c(new Be(new xt(.36,.4,.05,40),A));f.position.y=.145;let _=c(new Be(new xt(.05,.065,h-u-.02,20),A));_.position.y=(h-u+.15)/2+.02,i.add(d,f,_);let m=new Ve;m.position.y=h,m.rotation.z=-.41,i.add(m);let p=c(new Be(new On(u,64,48),new Dt({map:Ad(),roughness:.55})));m.add(p);let y=c(new Be(new Bn(u+.07,.03,14,64,Math.PI),A));y.rotation.z=Math.PI/2,m.add(y);let v=[1,-1].map(q=>{let B=c(new Be(new On(.045,16,12),l));return B.position.y=q*(u+.07),m.add(B),B}),g=-1.35-Math.PI/2;p.rotation.y=g;let w=new it(24,1,.1,100);w.position.set(.3,1.7,7.4),w.lookAt(0,.95,0);function S(){let q=e.clientWidth,B=e.clientHeight;!q||!B||(n.setSize(q,B,!1),w.aspect=q/B,w.updateProjectionMatrix(),n.render(i,w))}let E=0,U=0,L=g,O=1.6;function X(q){E=0;let B=Math.min(1,(q-U)/(O*1e3));p.rotation.y=L+(1-Math.pow(1-B,3))*Math.PI*2,n.render(i,w),B<1&&(E=requestAnimationFrame(X))}let G=()=>{t.matches||E||(L=p.rotation.y%(Math.PI*2),U=performance.now(),E=requestAnimationFrame(X))};if(r.addEventListener("pointerenter",G),r.addEventListener("focus",()=>r.matches(":focus-visible")&&G()),addEventListener("resize",S),"IntersectionObserver"in window){let q=new IntersectionObserver(B=>{B.some(F=>F.isIntersecting)&&(q.disconnect(),S())},{rootMargin:"300px 0px"});q.observe(r)}else S()}var ic="/api/pin",rc="gs-pins",ld=["fuck","shit","bitch","cunt","dick","pussy","nigg","fagg","slut","whore","rape","porn","asshole","bastard","chutiya","madarchod","bhenchod","behenchod","randi","gaand","bsdk","lund"],Cs=r=>String(r||"").replace(/[\u0000-\u001F\u007F<>]/g,"").replace(/\s+/g," ").trim().slice(0,24),cd=r=>{let e=r.toLowerCase().replace(/[^a-z]/g,"");return ld.some(t=>e.includes(t))},hd=r=>new Date(r).toLocaleDateString("en-GB",{month:"short",year:"numeric"}),sc=qe.top-qe.rows*qe.step,AA=null;function ud(){if(AA)return AA;let r=atob(qe.bits),e=[];for(let t=0;t<qe.rows;t++){let n=[];for(let i=0;i<qe.cols;i++){let s=t*qe.cols+i;r.charCodeAt(s>>3)>>(s&7)&1&&n.push(i)}e.push(Int16Array.from(n))}return AA=e}var Rs={read(){try{return JSON.parse(localStorage.getItem(rc))||[]}catch{return[]}},write(r){try{localStorage.setItem(rc,JSON.stringify(r.slice(-20)))}catch{}}},ac=r=>r&&typeof r.id=="string"&&Cs(r.name)&&Number.isFinite(+r.lat)&&Number.isFinite(+r.lon)&&Math.abs(r.lat)<=85&&Math.abs(r.lon)<=180&&Number.isFinite(+r.at);function oc(){let r=document.querySelector("[data-pins-open]"),e=document.querySelector("[data-pins]");if(!r||!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)"),n=e.querySelector("[data-pins-map]"),i=e.querySelector("[data-pins-tip]"),s=e.querySelector("[data-pins-count]"),a=e.querySelector("[data-pins-form]"),o=e.querySelector("[data-pins-hint]"),A=a.querySelector("input[name=name]"),l=e.querySelector("[data-pins-coords]"),c=e.querySelector("#pins-title"),u=!1,h=n.getContext("2d"),d=null;nc(r);let f=[],_=!1,m=new Set(Rs.read().map(z=>z.id));async function p(){let z=[];try{let J=await fetch(ic,{headers:{accept:"application/json"}});if(J.ok){let ce=await J.json();Array.isArray(ce.pins)&&(z=ce.pins,_=!0)}}catch{}let j=new Map;[...z,...Rs.read()].filter(ac).forEach(J=>j.set(J.id,{...J,name:Cs(J.name),at:+J.at})),f=[...j.values()].sort((J,ce)=>J.at-ce.at),v(),re()}async function y(z){let j={id:`l${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`,at:Date.now(),...z};if(_){let J=await fetch(ic,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(z)}).catch(()=>null);if(J&&J.status===429)throw new Error("slow");if(J&&J.ok){let ce=await J.json().catch(()=>({}));ac(ce.pin)&&(j=ce.pin)}}return Rs.write([...Rs.read(),j]),m.add(j.id),j}let v=()=>{let z=f.length;s.textContent=z===0?"No pins yet":z===1?"1 pin":`${z} pins`},g=0,w=0,S=0,E=1,U=1,L=1,O=0,X=0,G=null,q=!1,B=(z,j)=>[(j+180)/360*g,(qe.top-z)/(qe.top-sc)*w],F=(z,j)=>{let[J,ce]=B(z,j);return[J*U+O,ce*U+X]},Y=(z,j)=>{let J=(z-O)/U,ce=(j-X)/U;return[qe.top-ce/w*(qe.top-sc),J/g*360-180]};function ne(){U=Math.min(12,Math.max(L,U)),O=Math.min(0,Math.max(g-g*U,O)),X=Math.min(0,Math.max(S-w*U,X))}function te(){let z=n.clientWidth;if(!z)return;E=Math.min(window.devicePixelRatio||1,2);let j=g?O/g:0,J=w?X/w:0;g=z,w=Math.round(z*qe.rows/qe.cols),S=z<620?Math.round(Math.max(w,Math.min(300,innerHeight*.38))):w,L=S/w,n.style.height=`${S}px`,n.width=Math.round(g*E),n.height=Math.round(S*E),oe?(U=L,O=(g-g*U)/2,X=0,oe=!1):(O=j*g,X=J*w),ne(),re()}let oe=!0;function le(z,j,J){let ce=Math.min(12,Math.max(L,U*z));O=j-(j-O)/U*ce,X=J-(J-X)/U*ce,U=ce,ne(),re()}let ie=0;function re(){!ie&&g&&(ie=requestAnimationFrame(me))}function me(z){ie=0,d||(d=ud()),h.setTransform(E,0,0,E,0,0),h.clearRect(0,0,g,S),M&&k(M);let j=g/qe.cols*U,J=j<.9?4:j<2.4?2:1,ce=j*J,_e=Math.min(ce*.32,3.2),xe=Math.max(0,Math.floor(-X/j)),ge=Math.min(qe.rows,Math.ceil((S-X)/j)),be=Math.max(0,Math.floor(-O/j)),ke=Math.min(qe.cols,Math.ceil((g-O)/j));h.fillStyle="rgba(36, 34, 31, 0.3)",h.beginPath();for(let de=xe-xe%J;de<ge;de+=J){let we=d[de],Ue=(de+.5)*j+X;for(let yn=0;yn<we.length;yn++){let Ht=we[yn];if(Ht<be||Ht>=ke||Ht%J)continue;let ft=(Ht+.5)*j+O;h.moveTo(ft+_e,Ue),h.arc(ft,Ue,_e,0,Math.PI*2)}}h.fill();let Ge=Math.min(3.2+(U-1)*.35,5.5);if(f.forEach(de=>{let[we,Ue]=F(de.lat,de.lon);we<-10||Ue<-10||we>g+10||Ue>S+10||(h.beginPath(),h.arc(we,Ue,Ge+1.6,0,Math.PI*2),h.fillStyle="#FBF8F3",h.fill(),h.beginPath(),h.arc(we,Ue,Ge,0,Math.PI*2),h.fillStyle="#B66A4B",h.fill())}),G){let[de,we]=F(G.lat,G.lon),Ue=t.matches?.5:(z||performance.now())%1600/1600;h.beginPath(),h.arc(de,we,Ge+4+Ue*10,0,Math.PI*2),h.strokeStyle=`rgba(182, 106, 75, ${.5*(1-Ue)})`,h.lineWidth=1.5,h.stroke(),h.beginPath(),h.arc(de,we,Ge+1.6,0,Math.PI*2),h.fillStyle="#FBF8F3",h.fill(),h.beginPath(),h.arc(de,we,Ge+.6,0,Math.PI*2),h.fillStyle="#B66A4B",h.fill(),!t.matches&&e.open&&re(),P(de,we)}q&&(h.strokeStyle="rgba(36, 34, 31, 0.55)",h.lineWidth=1,h.beginPath(),h.moveTo(g/2-7,S/2),h.lineTo(g/2+7,S/2),h.moveTo(g/2,S/2-7),h.lineTo(g/2,S/2+7),h.stroke())}let ue=z=>{let j=n.getBoundingClientRect();return[z.clientX-j.left,z.clientY-j.top]},R=(z,j)=>{let J=null,ce=10;return f.forEach(_e=>{let[xe,ge]=F(_e.lat,_e.lon),be=Math.hypot(xe-z,ge-j);be<ce&&(ce=be,J=_e)}),J},M=null;function k(z){let[j,J]=F(z.lat,z.lon),ce=j>g-150;i.classList.toggle("is-left",ce),i.style.left=`${ce?j-10:j+10}px`,i.style.top=`${J}px`}function N(z){if(M=z,!z)return i.classList.remove("is-on");i.replaceChildren();let j=document.createElement("b");j.textContent=z.name;let J=document.createElement("span");J.textContent=hd(z.at),i.append(j,J),k(z),i.classList.add("is-on")}function P(z,j){if(a.hidden)return;let J=a.offsetWidth||180,ce=z+12+J>g-8;a.style.left=`${ce?z-12-J:z+12}px`,a.style.top=`${Math.min(S-22,Math.max(22,j))}px`}let C=(z,j)=>`${Math.abs(z).toFixed(1)}\xB0 ${z>=0?"N":"S"}   ${Math.abs(j).toFixed(1)}\xB0 ${j>=0?"E":"W"}`,x=(z,j)=>{o.textContent=z,o.classList.toggle("is-warn",!!j)},I=new Map,D=null,Q=null;n.addEventListener("pointerdown",z=>{if(n.setPointerCapture(z.pointerId),I.set(z.pointerId,ue(z)),I.size===2){let[j,J]=[...I.values()];Q={d:Math.hypot(j[0]-J[0],j[1]-J[1]),k:U},D=null}else D={start:ue(z),last:ue(z),moved:!1}}),n.addEventListener("pointermove",z=>{let j=ue(z);if(I.has(z.pointerId)&&I.set(z.pointerId,j),Q&&I.size===2){let[xe,ge]=[...I.values()],be=Math.hypot(xe[0]-ge[0],xe[1]-ge[1]);le(Q.k*be/Q.d/U,(xe[0]+ge[0])/2,(xe[1]+ge[1])/2);return}if(D){Math.hypot(j[0]-D.start[0],j[1]-D.start[1])>4&&(D.moved=!0),D.moved&&(O+=j[0]-D.last[0],X+=j[1]-D.last[1],D.last=j,ne(),re(),M&&k(M));return}let J=R(j[0],j[1]);J!==M&&N(J);let[ce,_e]=Y(j[0],j[1]);l.textContent=C(ce,_e),n.style.cursor=J?"default":U>1?"grab":"crosshair"});let V=z=>{if(I.delete(z.pointerId),Q&&I.size<2){Q=null,D=null;return}if(D&&!D.moved&&z.type==="pointerup"){let j=ue(z),J=R(j[0],j[1]);if(J&&z.pointerType==="touch")N(J);else if(!u){let ce=Y(j[0],j[1]);clearTimeout(ee),ee=setTimeout(()=>ae(...ce),z.pointerType==="touch"?0:220)}}D=null};n.addEventListener("pointerup",V),n.addEventListener("pointercancel",V),n.addEventListener("pointerleave",()=>{N(null),l.textContent=""}),n.addEventListener("wheel",z=>{z.preventDefault();let j=ue(z);le(Math.exp(-z.deltaY*.0022),j[0],j[1])},{passive:!1});let ee=0;n.addEventListener("dblclick",z=>{clearTimeout(ee);let j=ue(z);le(2,j[0],j[1])}),e.querySelectorAll("[data-zoom]").forEach(z=>z.addEventListener("click",()=>le(z.dataset.zoom==="in"?1.8:1/1.8,g/2,S/2))),n.addEventListener("focus",()=>{n.matches(":focus-visible")&&(q=!0,re())}),n.addEventListener("blur",()=>{q=!1,re()}),n.addEventListener("keydown",z=>{let J={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]};J[z.key]?(z.preventDefault(),O+=J[z.key][0],X+=J[z.key][1],ne(),re()):z.key==="+"||z.key==="="?(z.preventDefault(),le(1.6,g/2,S/2)):z.key==="-"?(z.preventDefault(),le(1/1.6,g/2,S/2)):z.key==="Enter"&&!u&&(z.preventDefault(),ae(...Y(g/2,S/2)))});function ae(z,j){G={lat:Math.round(Math.max(-56,Math.min(80,z))*10)/10,lon:Math.round(((j+540)%360-180)*10)/10},a.hidden=!1,x("Type your name, then press Enter."),re(),requestAnimationFrame(()=>A.focus({preventScroll:!0}))}A.addEventListener("keydown",z=>{z.key==="Escape"&&(z.preventDefault(),G=null,a.hidden=!0,x("Click your place on the map."),re(),n.focus({preventScroll:!0}))});let H=()=>{G=null,u=!1,a.hidden=!0,A.value="",N(null),l.textContent="",x("Click your place on the map."),U=1,O=0,X=0,oe=!0};if(r.addEventListener("click",()=>{H(),e.showModal(),c.focus({preventScroll:!0}),te()}),e.querySelectorAll("[data-pins-close]").forEach(z=>z.addEventListener("click",()=>e.close())),e.addEventListener("click",z=>{z.target===e&&e.close()}),e.addEventListener("close",()=>r.focus({preventScroll:!0})),addEventListener("resize",()=>e.open&&te()),a.addEventListener("submit",async z=>{if(z.preventDefault(),!G)return;let j=Cs(A.value);if(!j){x("Add your name first.",!0),A.focus();return}if(cd(j)){x("Maybe a different name?",!0),A.focus();return}let J=a.querySelector("[type=submit]");J.disabled=!0;try{let ce=await y({name:j,lat:G.lat,lon:G.lon}),_e={...ce,name:Cs(ce.name),at:+ce.at};f=[...f.filter(xe=>xe.id!==ce.id),_e],G=null,u=!0,A.value="",a.hidden=!0,v(),re(),N(_e),x("Pinned. Thank you for stopping by."),c.focus({preventScroll:!0})}catch{x("One moment, then try again.",!0)}finally{J.disabled=!1}}),v(),"IntersectionObserver"in window){let z=new IntersectionObserver(j=>{j.some(J=>J.isIntersecting)&&(z.disconnect(),p())},{rootMargin:"400px 0px"});z.observe(r)}else p()}function Ac(){oc();let r=document.querySelector("[data-drop]"),e=document.querySelector("[data-foot-paper]"),t=document.querySelector("[data-me]"),n=document.querySelector("[data-me-spot]"),i=document.querySelector("[data-me-hit]");if(!r||!e||!t||!n)return;let s=matchMedia("(prefers-reduced-motion: reduce)"),a=dd(e);a&&r.classList.add("has-paper");let o=null,A,l,c;try{o=new Rt({canvas:t,antialias:!0,alpha:!0,powerPreference:"low-power"}),o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.setClearColor(0,0),o.outputColorSpace=at,o.toneMapping=_n,o.toneMappingExposure=1.05,o.shadowMap.enabled=!0,o.shadowMap.type=vn,A=new Ct,A.add(new rn("#FFF6EC","#C8A385",1.6));let F=new bt("#FFF0DF",2.3);F.position.set(-3.5,10,11),F.castShadow=!0,F.shadow.mapSize.set(1024,1024),Object.assign(F.shadow.camera,{left:-4,right:4,top:5,bottom:-2,near:1,far:30}),F.shadow.bias=-6e-4,F.shadow.normalBias=.05,F.shadow.radius=4,A.add(F);let Y=new bt("#F5E6D6",.5);Y.position.set(6,4,4),A.add(Y),c=Ql(),c.group.traverse(te=>{te.isMesh&&(te.castShadow=!0,te.receiveShadow=!0)}),A.add(c.group);let ne=new Be(new vt(20,20),new nn({opacity:.09}));ne.rotation.x=-Math.PI/2,ne.position.y=-.46,ne.receiveShadow=!0,A.add(ne),l=new it(24,1,.1,100),l.position.set(.6,3.6,13),l.lookAt(0,1.05,.5)}catch{o=null,n.hidden=!0}function u(){if(a&&a.resize(r.offsetWidth,r.offsetHeight),o){let F=t,Y=F.offsetWidth,ne=F.offsetHeight;o.setSize(Y,ne,!1),l.aspect=Y/ne,l.updateProjectionMatrix(),d=!0}p(performance.now()/1e3,!0)}let h=!1,d=!0,f=16,_=[],m=0;function p(F,Y){let ne=Math.min(.05,Math.max(0,F-m));if(m=F,L&&O(F*1e3),a){let te=a.uniforms;for(let oe=_.length-1;oe>=0;oe--)_[oe].life-=ne/1.1,_[oe].life<=0&&_.splice(oe,1);for(let oe=0;oe<f;oe++){let le=_[oe];le?(te.uTrail.value[oe].set(le.x,le.y,le.vx,le.vy),te.uLife.value[oe]=Math.sin(Math.min(1,le.life)*Math.PI*.5)**2):te.uLife.value[oe]=0}te.uTime.value=F,te.uGrainTick.value=Math.floor(F*10)%1e3,a.render(F,Y||_.length>0)}o&&d&&(c.setEyes(h),o.render(A,l),d=!1)}let y=0,v=!1;function g(F){y=0,v&&(p(F/1e3,!1),s.matches||(y=requestAnimationFrame(g)))}function w(){y||!v||(y=requestAnimationFrame(g))}let S=null;r.addEventListener("pointermove",F=>{if(s.matches||F.pointerType==="touch")return;let Y=r.getBoundingClientRect(),ne=(F.clientX-Y.left)/Y.width,te=1-(F.clientY-Y.top)/Y.height;if(S){let oe=ne-S.x,le=te-S.y,ie=Math.hypot(oe,le);if(ie>.004){let re=Math.min(1,.09/ie);_.push({x:ne,y:te,vx:oe*re,vy:le*re,life:1}),_.length>f&&_.shift(),S={x:ne,y:te}}}else S={x:ne,y:te}}),r.addEventListener("pointerleave",()=>S=null);let E=F=>{let Y=r.getBoundingClientRect();return{x:(F.clientX-Y.left)/Y.width,y:1-(F.clientY-Y.top)/Y.height}},U=null,L=null;r.addEventListener("touchstart",F=>{if(s.matches||F.touches.length!==1)return;U=E(F.touches[0]);let Y=U.x<.5?1:-1;L={x:U.x,y:U.y,dx:Y*.075,dy:.065,t0:performance.now()},w()},{passive:!0}),r.addEventListener("touchmove",F=>{if(s.matches||!U||F.touches.length!==1)return;L=null;let Y=E(F.touches[0]),ne=Y.x-U.x,te=Y.y-U.y,oe=Math.hypot(ne,te);if(oe>.006){let le=Math.min(1,.09/oe);_.push({x:Y.x,y:Y.y,vx:ne*le,vy:te*le,life:1}),_.length>f&&_.shift(),U=Y}},{passive:!0}),r.addEventListener("touchend",()=>U=null,{passive:!0});function O(F){if(!L)return;let Y=Math.min(1,(F-L.t0)/260),ne=Math.floor(Y*7);for(;(L.n||0)<ne;){let te=(L.n=(L.n||0)+1)/7,oe=L.x+L.dx*2.2*te,le=L.y+L.dy*Math.sin(te*Math.PI*.8)*1.6;_.push({x:oe,y:le,vx:L.dx*(1-te*.4),vy:L.dy*Math.cos(te*Math.PI*.8),life:1}),_.length>f&&_.shift()}Y>=1&&(L=null)}let X=0,G=F=>{clearTimeout(X),F!==h&&(h=F,d=!0,n.classList.toggle("is-saying",F),i.setAttribute("aria-expanded",String(F)),p(performance.now()/1e3,!0))},q=()=>{clearTimeout(X),X=setTimeout(()=>G(!1),260)};n.addEventListener("pointerenter",F=>F.pointerType!=="touch"&&G(!0)),n.addEventListener("pointerleave",F=>F.pointerType!=="touch"&&!n.querySelector(":focus-visible")&&q());let B=0;i.addEventListener("click",()=>{h&&performance.now()-B<600||G(!h)}),n.addEventListener("pointerdown",F=>{F.pointerType!=="touch"||h||(G(!0),B=performance.now())}),n.addEventListener("focusin",()=>{h||(B=performance.now()),G(!0)}),n.addEventListener("focusout",F=>{n.contains(F.relatedTarget)||q()}),n.addEventListener("keydown",F=>{F.key==="Escape"&&h&&(G(!1),i.focus())}),document.addEventListener("pointerdown",F=>{h&&F.pointerType==="touch"&&!n.contains(F.target)&&G(!1)}),new IntersectionObserver(F=>{v=F[F.length-1].isIntersecting,v&&(p(performance.now()/1e3,!0),w())}).observe(r),document.addEventListener("visibilitychange",()=>!document.hidden&&w()),new ResizeObserver(u).observe(r)}function dd(r){let e;try{e=new Rt({canvas:r,antialias:!1,alpha:!1,powerPreference:"low-power"})}catch{return null}e.setPixelRatio(1);let t={uCss:{value:new Ae(1,1)},uTime:{value:0},uGrainTick:{value:0},uFlow:{value:0},uTrail:{value:Array.from({length:16},()=>new je)},uLife:{value:new Array(16).fill(0)}},n=new St({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      ${Ss}
      uniform vec4 uTrail[16];
      uniform float uLife[16];
      void main() {
        vec2 uv = gl_FragCoord.xy / uCss;
        vec2 asp = vec2(uCss.x / uCss.y, 1.0);
        vec2 pull = vec2(0.0);
        float mixed = 0.0;
        for (int i = 0; i < 16; i++) {
          float life = uLife[i];
          if (life <= 0.0) continue;
          vec2 d = (uv - uTrail[i].xy) * asp;
          vec2 v = uTrail[i].zw * asp;
          float vl = length(v) + 1e-4;
          vec2 dir = v / vl;
          float along = dot(d, dir), across = dot(d, vec2(-dir.y, dir.x));
          // a streak: long behind the point, short ahead, narrow across
          float len = 0.05 + vl * 1.8;
          float a2 = along < 0.0 ? along * along / (len * len) : along * along / 0.0016;
          float w = exp(-a2 - across * across / 0.0045) * life;
          pull += uTrail[i].zw * w * 2.6;
          mixed += w;
        }
        vec3 col = paperField(uv - pull);
        col = mix(col, mix(SAND, TERRA, 0.4), min(mixed, 1.0) * 0.12);
        gl_FragColor = vec4(col + paperGrain(uv) * 0.05, 1.0);
      }
    `}),i=new Qe;i.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));let s=new Be(i,n);s.frustumCulled=!1;let a=new Ct;a.add(s);let o=new gn,A=-1;return{uniforms:t,resize(l,c){e.setSize(l,c,!1),t.uCss.value.set(l,c),A=-1},render(l,c=!1){!c&&A>=0&&l-A<1/30||(A=l,e.render(a,o))}}}var pd=r=>Math.min(1,Math.max(0,r)),lc=(r,e,t)=>r+(e-r)*t,oi=(r,e,t)=>pd((r-e)/(t-e)),Ds=r=>1-Math.pow(1-r,3),cc=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2;function uc(){let r=matchMedia("(prefers-reduced-motion: reduce)"),e=document.querySelector("[data-story]"),t=e?Ed(e,r):null;e&&gd(e,t,r),vd(r),_d(r)}function fd(r){let e=r.getBoundingClientRect(),t=e.height-innerHeight;return t>0?Math.max(-.4,Math.min(1,-e.top/t)):1}function md(r,e,t,n=8){let i=null,s=0,a=0,o=!1;function A(u){s=0;let h=Math.min(.05,Math.max(0,(u-a)/1e3));a=u;let d=e();i=i===null||!Number.isFinite(i)?d:i+(d-i)*(1-Math.exp(-h*n)),Math.abs(d-i)<3e-4&&(i=d),t(i),i!==d&&o&&(s=requestAnimationFrame(A))}let l=()=>{let u=r.getBoundingClientRect();return u.bottom>-.3*innerHeight&&u.top<1.3*innerHeight},c=()=>{o||(o=l()),!(s||!o)&&(a=performance.now(),s=requestAnimationFrame(A))};return new IntersectionObserver(u=>{o=u[u.length-1].isIntersecting,c()},{rootMargin:"30% 0px"}).observe(r),addEventListener("scroll",c,{passive:!0}),()=>{i=null,o=!0,c()}}function gd(r,e,t){let n=r.querySelector(".story__stage"),i=r.querySelector("[data-story-label]"),s=[...r.querySelectorAll("[data-line]")],a=r.querySelector("[data-meet]"),o=r.querySelector("[data-meet-pic]"),A=r.querySelector("[data-portrait]"),l=r.querySelector("[data-meet-text]"),c=r.querySelector("[data-story-me]"),u=matchMedia("(max-width: 760px)"),h=s.map(w=>{let S=w.textContent.trim().split(/\s+/),E=[];return w.replaceChildren(...S.flatMap((U,L)=>{let O=document.createElement("span");O.className="w";let X=document.createElement("span");return X.textContent=U,O.append(X),E.push(X),L?[" ",O]:[O]})),E});if(e&&(r.addEventListener("pointermove",w=>{w.pointerType==="touch"||t.matches||e.lookAtPoint(w.clientX,w.clientY)}),r.addEventListener("pointerleave",()=>e.rest()),c.addEventListener("pointerenter",w=>{w.pointerType!=="touch"&&e.wave()}),c.addEventListener("pointerdown",()=>e.wave())),t.matches||!("IntersectionObserver"in window))return;r.classList.add("is-live");let d=[[-.24,-.04,.12,.2],[.16,.27,.36,.44],[.4,.51,null,null]],f=0,_=0,m=60,p=!1,y=()=>{f=n.clientHeight,_=parseFloat(getComputedStyle(s[2]).fontSize)||100;let w=document.createElement("span");w.style.cssText="position:absolute;visibility:hidden;font-size:var(--t-h1)",document.body.append(w),m=parseFloat(getComputedStyle(w).fontSize)||m,w.remove()};function v(w){if(!f)return;s.forEach((G,q)=>{let[B,F,Y,ne]=d[q];h[q].forEach((te,oe)=>{let le=oe*.014,ie=Ds(oi(w,B+le,F+le)),re=Y===null?0:cc(oi(w,Y+le,ne+le));te.style.transform=`translate3d(0, ${((1-ie)*140-re*140).toFixed(2)}%, 0)`}),G.style.visibility=w<B-.02||Y!==null&&w>ne+.06?"hidden":""});let S=cc(oi(w,.57,.71)),E=m,U=(u.matches?.19:.21)-.5;s[2].style.transform=`translate3d(0, ${(U*f*S).toFixed(1)}px, 0) scale(${lc(1,E/_,S).toFixed(4)})`,i.style.opacity=(1-oi(w,.55,.63)).toFixed(3);let L=Ds(oi(w,.6,.79)),O=Ds(oi(w,.72,.85)),X=Ds(oi(w,.68,.83));a.style.visibility=L>0?"":"hidden",o.style.transform=`translate3d(0, ${((1-L)*f*.55).toFixed(1)}px, 0)`,A.style.transform=`scale(${lc(1.08,1,L).toFixed(4)})`,c.style.opacity=O.toFixed(3),c.style.transform=`translate3d(0, ${((1-O)*18).toFixed(2)}%, 0) scale(${(.92+O*.08).toFixed(4)})`,l.style.opacity=X.toFixed(3),l.style.transform=`translate3d(0, ${((1-X)*28).toFixed(1)}px, 0)`,L>.85?A.classList.add("is-in"):L<=0&&A.classList.remove("is-in"),O>.97&&!p&&(p=!0,e&&setTimeout(()=>e.wave(),200)),O<.2&&(p=!1)}let g=md(r,()=>fd(r),v,9);new ResizeObserver(()=>{y(),g()}).observe(n),y()}function vd(r){let e=document.querySelector("[data-kit]");if(!e)return;let t=e.querySelector("[data-kit-line]");r.matches||!("IntersectionObserver"in window)||(t.querySelectorAll(".kit__row").forEach((n,i)=>n.style.setProperty("--r",i)),t.querySelectorAll("[data-chip]").forEach((n,i)=>n.style.setProperty("--c",i)),e.classList.add("is-live"),new IntersectionObserver((n,i)=>{n[n.length-1].isIntersecting&&(requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("is-in"))),i.disconnect())},{threshold:.5}).observe(t))}function _d(r){let e=document.querySelector("[data-beyond]");if(!e)return;let t={};if(e.querySelectorAll("[data-source]").forEach(s=>{t[s.dataset.source]=Md(s)}),wd(e,t),Sd(e),bd(e,t,r),yd(e),r.matches||!("IntersectionObserver"in window))return;let n=e.querySelector("[data-bento]");if(!n)return;e.classList.add("is-live");let i=new IntersectionObserver(s=>{s.forEach(a=>{a.isIntersecting&&(a.target.classList.add("is-in"),i.unobserve(a.target))})},{rootMargin:"0px 0px -10% 0px"});n.querySelectorAll(".tile").forEach(s=>i.observe(s))}function yd(r){let e=r.querySelector("[data-songs]"),t=r.querySelector("[data-open-songs]");!e||!t||!e.showModal||(t.addEventListener("click",()=>e.showModal()),e.querySelector("[data-songs-close]").addEventListener("click",()=>e.close()),xd(e),e.addEventListener("click",n=>{let i=e.getBoundingClientRect();(n.clientX<i.left||n.clientX>i.right||n.clientY<i.top||n.clientY>i.bottom)&&e.close()}))}var hc=1.2;function xd(r){let e=[...r.querySelectorAll("[data-song]")],t=d=>r.querySelector(d),n=t("[data-audio]"),i=t("[data-now-art]"),s=t("[data-toggle]");if(!e.length||!n||!i||!s)return;let a=0,o=d=>`${Math.floor(d/60)}:${String(Math.floor(d%60)).padStart(2,"0")}`;e.forEach(d=>{d.dataset.preview||(d.disabled=!0)});let A=d=>{r.classList.toggle("is-playing",d),s.setAttribute("aria-label",d?"Pause":"Play")};e.forEach(d=>d.insertAdjacentHTML("beforeend",'<span class="track__eq" aria-hidden="true"><i></i><i></i><i></i></span>'));let l=d=>{a=d;let f=e[d];e.forEach(_=>_.setAttribute("aria-current",String(_===f))),t("[data-now-song]").textContent=f.querySelector(".track__song").textContent,t("[data-now-artist]").textContent=f.querySelector(".track__artist").textContent,t("[data-now-at]").textContent="0:00",t("[data-now-fill]").style.width="0%",i.classList.remove("is-in"),f.dataset.cover&&(i.onload=()=>i.classList.add("is-in"),i.src=f.dataset.cover)},c=d=>{l(d),e[d].dataset.preview&&(n.src=e[d].dataset.preview,n.play().catch(()=>A(!1)))},u=d=>{for(let f=1;f<=e.length;f++){let _=(a+d*f+e.length*f)%e.length;if(!e[_].disabled)return c(_)}};n.addEventListener("timeupdate",()=>{let d=n.currentTime,f=n.duration||30;t("[data-now-at]").textContent=o(d),t("[data-now-len]").textContent=o(f),t("[data-now-fill]").style.width=`${d/f*100}%`,n.volume=Math.max(0,Math.min(1,d/hc,(f-d)/hc))}),n.addEventListener("play",()=>A(!0)),n.addEventListener("pause",()=>A(!1)),n.addEventListener("ended",()=>{A(!1);let d=e.findIndex((f,_)=>_>a&&!f.disabled);d>-1&&c(d)}),e.forEach((d,f)=>d.addEventListener("click",()=>c(f))),t("[data-prev]").addEventListener("click",()=>u(-1)),t("[data-next]").addEventListener("click",()=>u(1)),s.addEventListener("click",()=>{!n.src||n.ended?c(a):n.paused?n.play().catch(()=>{}):n.pause()});let h=new MutationObserver(()=>{r.open&&(h.disconnect(),l(0))});h.observe(r,{attributes:!0,attributeFilter:["open"]}),r.addEventListener("close",()=>n.pause())}function Md(r){let e=(r.dataset.kind||"Image").split(",").map(n=>n.trim()),t=[...r.querySelectorAll("li")].map((n,i)=>{let s=n.querySelector("img");return{src:s?s.getAttribute("src"):"",alt:s&&s.getAttribute("alt")||"",w:s&&Number(s.getAttribute("width"))||0,h:s&&Number(s.getAttribute("height"))||0,cap:(n.querySelector("p")||{}).textContent||"",kind:n.dataset.kind||e[i%e.length]}});if(!t.length){let n=Number(r.dataset.slots)||3;for(let i=0;i<n;i++){let s=e[i%e.length];t.push({slot:!0,kind:s,label:`${s} ${String(i+1).padStart(2,"0")}`,cap:""})}}return{title:r.dataset.title||"",items:t}}function dc(r,e=!0){let t=document.createElement("span");return t.className="ph",t.innerHTML=`<b></b>${e?"<small>to be added</small>":""}`,t.querySelector("b").textContent=r.label,t}function wd(r,e){r.querySelectorAll("[data-gallery-open]").forEach(t=>{let n=e[t.dataset.galleryOpen];if(!n)return;t.querySelectorAll("[data-thumb]").forEach(s=>{let a=n.items[Number(s.dataset.thumb)];if(!a)return;if(a.slot){s.prepend(dc(a));return}let o=document.createElement("img");o.src=a.src,o.alt="",o.decoding="async",o.loading="lazy",o.style.objectFit="cover",s.prepend(o)});let i=n.items.filter(s=>!s.slot).length;t.setAttribute("aria-label",`${n.title}: ${i?`${i} pictures`:"pictures to be added"}. Open the gallery`)})}function Sd(r){let e=r.querySelector("[data-tracks]");if(!e||e.children.length)return;for(let n=0;n<4;n++){let i=document.createElement("li");i.className="is-slot",i.setAttribute("aria-hidden","true"),i.innerHTML='<span class="track__song"></span><span class="track__artist"></span>',e.append(i)}let t=document.createElement("p");t.className="repeat__empty",t.textContent="Songs to be added",e.after(t)}function bd(r,e,t){let n=r.querySelector("[data-gallery]");if(!n)return;let i=g=>n.querySelector(g),s=i("[data-g-media]"),a=i("[data-g-count]"),o=r.querySelector(".beyond__canvas"),A=document.documentElement,l=[],c=0,u=null,h="";function d(g,w=0){c=(g+l.length)%l.length;let S=l[c],E;S.slot?(E=dc(S),E.style.setProperty("--ar",h==="photography"&&c%2===0?"1.5":"0.8")):(E=document.createElement("img"),E.draggable=!1,E.src=S.src,E.alt=S.alt,S.w&&S.h&&(E.width=S.w,E.height=S.h,E.style.setProperty("--ar",String(S.w/S.h)),E.style.setProperty("--sq",String(Math.sqrt(S.w/S.h))))),w&&!t.matches&&(E.classList.add("is-in"),E.style.setProperty("--dir",String(w))),s.replaceChildren(E),a.textContent=`${S.slot?S.label+", to be added":S.alt||"Picture"}. ${c+1} of ${l.length}`}function f(g,w){let S=e[g];S&&(h=g,l=S.items,u=w,n.setAttribute("aria-label",S.title),d(Number(w.dataset.galleryAt)||0),n.hidden=!1,A.classList.add("has-gallery"),o.inert=!0,i("[data-g-next]").focus({preventScroll:!0}))}function _(){n.hidden||(n.hidden=!0,s.replaceChildren(),A.classList.remove("has-gallery"),o.inert=!1,u&&u.focus({preventScroll:!0}))}r.querySelectorAll("[data-gallery-open]").forEach(g=>g.addEventListener("click",()=>f(g.dataset.galleryOpen,g))),i("[data-g-close]").addEventListener("click",_),i("[data-g-prev]").addEventListener("click",()=>d(c-1,-1)),i("[data-g-next]").addEventListener("click",()=>d(c+1,1));let m=!1;n.addEventListener("click",g=>{if(m){m=!1;return}g.target===n&&_()}),n.addEventListener("keydown",g=>{if(g.key==="ArrowLeft")g.preventDefault(),d(c-1,-1);else if(g.key==="ArrowRight")g.preventDefault(),d(c+1,1);else if(g.key==="Escape")g.preventDefault(),_();else if(g.key==="Tab"){let w=[...n.querySelectorAll("button")],S=w[0],E=w[w.length-1];g.shiftKey&&document.activeElement===S?(g.preventDefault(),E.focus()):!g.shiftKey&&document.activeElement===E&&(g.preventDefault(),S.focus())}});let p=null,y=()=>s.firstElementChild;n.addEventListener("pointerdown",g=>{g.button>0||g.target.closest("button")||(p={id:g.pointerId,x:g.clientX,y:g.clientY,dx:0,t:performance.now(),on:!1})}),n.addEventListener("pointermove",g=>{if(!p||g.pointerId!==p.id)return;if(p.dx=g.clientX-p.x,!p.on){if(Math.abs(p.dx)<8||Math.abs(p.dx)<Math.abs(g.clientY-p.y))return;p.on=!0,n.setPointerCapture(g.pointerId)}let w=y();w&&(w.classList.remove("is-in"),w.style.transition="none",w.style.transform=`translateX(${p.dx}px)`,w.style.opacity=String(1-Math.min(Math.abs(p.dx)/innerWidth,1)*.5))});let v=g=>{if(!p||g.pointerId!==p.id)return;let{dx:w,t:S,on:E}=p;if(p=null,!E)return;m=!0;let U=y();if(!U)return;let L=Math.abs(w)/(performance.now()-S)>.5;if(g.type==="pointerup"&&(Math.abs(w)>innerWidth*.18||L&&Math.abs(w)>24)){let O=w<0?1:-1;if(t.matches){d(c+O);return}U.style.transition="transform 0.2s ease-in, opacity 0.2s ease-in",U.style.transform=`translateX(${-O*innerWidth*.6}px)`,U.style.opacity="0",setTimeout(()=>{d(c+O,O);let X=y();X&&X.style.setProperty("--from",`${Math.round(innerWidth*.35)}px`)},170)}else U.style.transition="transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease",U.style.transform="",U.style.opacity=""};n.addEventListener("pointerup",v),n.addEventListener("pointercancel",v)}function Ed(r,e){let t=r.querySelector("[data-cutout]");if(!t)return null;let n;try{n=new Rt({canvas:t,antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{return r.classList.add("no-cutout"),null}n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setClearColor(0,0),n.outputColorSpace=at,n.toneMapping=_n,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=vn;let i=new Ct;i.add(new rn("#FFF6EC","#C8A385",1.55));let s=new bt("#FFF0DF",2.3);s.position.set(-3.5,14,8),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-4,right:4,top:7,bottom:-2,near:1,far:40}),s.shadow.bias=-6e-4,s.shadow.normalBias=.05,s.shadow.radius=5,i.add(s);let a=new bt("#F5E6D6",.55);a.position.set(8,5,5),i.add(a);let o=ec();o.group.rotation.y=.38,o.group.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.receiveShadow=!0)}),i.add(o.group);let A=new Be(new vt(14,14),new nn({opacity:.12}));A.rotation.x=-Math.PI/2,A.receiveShadow=!0,i.add(A);let l=new it(19,.72,.1,100);l.position.set(.6,3.3,17),l.lookAt(.4,2.75,0);let c={t:0,x:0,y:0,tt:0,tx:0,ty:0},u=1,h=0,d=0,f=!1;function _(){o.look(c.t,c.x,c.y),o.wave(u),n.render(i,l)}function m(v){h=0;let g=Math.min(.05,Math.max(0,(v-d)/1e3));d=v;let w=1-Math.exp(-g*5);c.t+=(c.tt-c.t)*w,c.x+=(c.tx-c.x)*w,c.y+=(c.ty-c.y)*w,u<1&&(u=Math.min(1,u+g/1.5)),_(),!(u>=1&&Math.abs(c.tt-c.t)<.002&&Math.abs(c.tx-c.x)<.002&&Math.abs(c.ty-c.y)<.002)&&f&&(h=requestAnimationFrame(m))}let p=()=>{h||!f||(d=performance.now(),h=requestAnimationFrame(m))};function y(){let v=t.clientWidth,g=t.clientHeight;!v||!g||(n.setSize(v,g,!1),l.aspect=v/g,l.updateProjectionMatrix(),_())}return new ResizeObserver(()=>requestAnimationFrame(y)).observe(t),new IntersectionObserver(v=>{f=v[v.length-1].isIntersecting,f&&p()}).observe(t),{look(v,g){c.tt=1,c.tx=v,c.ty=g,p()},lookAtPoint(v,g){let w=t.getBoundingClientRect();this.look(Math.max(-1,Math.min(1,(v-(w.left+w.width*.5))/(w.width*2.2))),Math.max(-1,Math.min(1,(g-(w.top+w.height*.25))/(w.height*1.4))))},rest(){c.tt=0,p()},wave(){e.matches||u<1||(u=0,p())}}}Ac();uc();(async()=>{let r=document.documentElement,e=document.querySelector("[data-hero]"),t=e.querySelector("[data-pin]"),n=e.querySelector("[data-frame]"),i=[...e.querySelectorAll("[data-word]")],s=[...e.querySelectorAll("[data-role]")],a=e.querySelector("[data-intro]"),o=e.querySelector("[data-hey]"),A=document.querySelector("[data-work]"),l=r.classList.contains("motion"),c=matchMedia("(max-width: 760px)").matches,u=H=>Math.min(1,Math.max(0,H)),h=(H,z,j)=>u((H-z)/(j-z)),d=H=>H<.5?4*H*H*H:1-Math.pow(-2*H+2,3)/2;await Promise.race([Promise.all([document.fonts.load('400 100px "PP Fragment Glare"'),document.fonts.load('400 16px "Manrope"'),document.fonts.load('500 16px "Manrope"')]),new Promise(H=>setTimeout(H,3e3))]);let f=document.createElement("canvas");f.width=c?1280:2048,f.height=Math.round(f.width/(2.94/1.9));let _=null;try{_=tc(e.querySelector("[data-scene]"),{mobile:c,screenCanvas:f})}catch(H){console.warn("Desk scene unavailable, using the still page.",H)}_||(r.classList.add("no-gl"),r.classList.remove("motion"),l=!1);let m=!0;function p(){if(!_||!window.paintWork)return;let H=_.finalScreenRect();window.paintWork(f,{x:H.x+n.offsetLeft,y:H.y+n.offsetTop,w:H.w,h:H.h}),_.laptop.screenTex.needsUpdate=!0,m=!0}document.addEventListener("work:changed",p);let y=e.querySelector("[data-paper]"),v=Yl(y),g=!1,w=0,S=!1,E=!1;function U(H){i.forEach((ce,_e)=>{let xe=d(h(H,.03+_e*.03,.17+_e*.03));ce.style.transform=xe?`translate3d(0, ${(-112*xe).toFixed(3)}%, 0)`:""}),s.forEach((ce,_e)=>{let xe=d(h(H,.09+_e*.05,.22+_e*.05)),ge=d(h(H,.4+_e*.03,.47+_e*.03)),be=112*(1-xe)-112*ge;ce.style.transform=be?`translate3d(0, ${be.toFixed(3)}%, 0)`:"none"});let z=H>.17&&H<.41;a.classList.toggle("is-open",z),_&&_.setWink(z)&&(m=!0),H>.7&&!E?(E=!0,p()):H<.5&&(E=!1);let j=d(h(H,.885,.91));A.style.setProperty("--handover",j.toFixed(3)),A.toggleAttribute("data-waiting",j===0);let J=j>.9;J!==S&&(S=J,document.dispatchEvent(new CustomEvent("work:visible",{detail:J}))),w=H}let L=A.querySelector(".work__stage");function O(){let H=l&&r.classList.contains("work-row"),z=H&&e.getBoundingClientRect().bottom>innerHeight+.5;z!==A.hasAttribute("data-pinned")&&A.toggleAttribute("data-pinned",z),A.style.minHeight=H?`${L.offsetHeight}px`:""}addEventListener("scroll",O,{passive:!0});let X=1900,G=r.classList.contains("is-loading")?null:-1;function q(H){if(G===-1)return 1;if(G===null){if(r.classList.contains("is-loading"))return 0;G=H}let z=Math.min(1,(H-G)/X);return z>=1&&(G=-1),z}let B=0,F=!1,Y=!0,ne=performance.now(),te={x:0,y:0,tx:0,ty:0},oe={dx:0,dy:0,fw:1};function le(){let H=n.getBoundingClientRect(),z=a.offsetParent?a.offsetParent.getBoundingClientRect():H;oe.dx=H.left-z.left,oe.dy=H.top-z.top,oe.fw=H.width}let ie=null,re=e.querySelector(".roles");function me(){let H=_.headPoint(),z=a.offsetWidth,j=oe.fw-16-z,J=Math.max(16,Math.min(H.x-18,j)),ce=H.y-14+oe.dy,_e=re.offsetLeft-oe.dx,xe=_e+re.offsetWidth,ge=re.offsetTop+re.offsetHeight,be=de=>de<xe+16&&de+z>_e-16;if(ce-a.offsetHeight<ge+14&&be(J)){let de=xe+16;de<=j&&H.x-de>=22?J=de:ce=ge+14+a.offsetHeight}let ke=Math.max(22,Math.min(H.x-J,z-22));a.style.setProperty("--bx",`${(J+oe.dx).toFixed(1)}px`),a.style.setProperty("--by",`${ce.toFixed(1)}px`),a.style.setProperty("--tail",`${ke.toFixed(1)}px`);let Ge=_.headPoint(.8,.42);o.style.setProperty("--bx",`${(Ge.x+20+oe.dx).toFixed(1)}px`),o.style.setProperty("--by",`${(Ge.y+oe.dy).toFixed(1)}px`)}let ue=.275,R=.33,M=H=>H<=ue?H/ue*R:R+(H-ue)/(1-ue)*(1-R);function k(){let H=e.getBoundingClientRect(),z=H.height-t.offsetHeight;return z>0?M(u(-H.top/z)):0}function N(H,z){let j=l?H/1e3:4;if(l&&g&&B>=.93&&!m&&q(H)>=1)return;if(v&&(v.uniforms.uTime.value=j,v.uniforms.uGrainTick.value=Math.floor(j*10)%1e3,v.uniforms.uFlow.value=w,v.render(j,!l),g||(g=!0,y.classList.add("is-drawn"))),!_)return C();let J=q(H);if(J<1&&(m=!0),l&&B>=.93&&!m)return;let ce=1-Math.exp(-z*4);te.x+=(te.tx-te.x)*ce,te.y+=(te.ty-te.y)*ce,_.update(l?B:0,j,te,J),l&&(J>=1&&ie===null&&(ie=H+500),o.classList.toggle("is-open",ie!==null&&H>=ie&&B<.04),B<.5&&me()),_.render(),m=!1,C()}let P=!1;function C(){P||(P=!0,r.dataset.heroPainted="",document.dispatchEvent(new Event("hero:painted")))}function x(H){if(!F)return;let z=Math.min(.1,Math.max(0,(H-ne)/1e3));ne=H;let j=k(),J=1-Math.exp(-z*9),ce=Math.abs(j-B)<1e-4?j:B+(j-B)*J;ce!==B&&(B=ce,U(B),m=!0),N(H,z),I=requestAnimationFrame(x)}let I=0;function D(){F||!l||!Y||document.hidden||(F=!0,ne=performance.now(),I=requestAnimationFrame(x))}function Q(){F=!1,cancelAnimationFrame(I)}let V=!1;function ee(){V||(V=!0,requestAnimationFrame(H=>{V=!1,m=!0,N(H,1/60)}))}function ae(){requestAnimationFrame(O);let H=n.clientWidth,z=n.clientHeight;v&&v.resize(H,z),_&&_.resize(H,z),p(),l&&le(),l&&(B=k(),U(B)),m=!0,F||ee()}if(new ResizeObserver(ae).observe(n),l){new IntersectionObserver(j=>{Y=j[j.length-1].isIntersecting,A.toggleAttribute("data-over-hero",Y),Y||(B=k(),U(B)),Y?D():Q()}).observe(e),document.addEventListener("visibilitychange",()=>document.hidden?Q():D());let H=()=>{B=k(),U(B),m=!0,F||ee()},z=()=>{let j=e.getBoundingClientRect().top+scrollY,J=r.classList.contains("work-row")?1:.96;scrollTo({top:j+J*(e.offsetHeight-t.offsetHeight),behavior:"instant"}),H()};document.querySelectorAll('a[href="#work"]').forEach(j=>j.addEventListener("click",J=>{J.preventDefault(),softJump(z)})),document.querySelectorAll('a[href="#top"]').forEach(j=>j.addEventListener("click",J=>{J.preventDefault(),softJump(()=>{scrollTo({top:0,behavior:"instant"}),H()})})),location.hash==="#work"&&(z(),addEventListener("load",()=>requestAnimationFrame(z),{once:!0}))}ae(),D(),r.dataset.heroReady="",document.dispatchEvent(new Event("hero:ready"))})();})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
