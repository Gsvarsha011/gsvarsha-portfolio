(()=>{var ia="169";var sl=1,bi=2,tn=3,yn=0,mt=1;var zn=100;var ra=204,sa=205;var al=0,Kl=1,Ql=2,vn=0,$l=1,ec=2,tc=3,nc=4,ic=5,rc=6,Ei=7;var ol=300,di=301,pi=302,aa=303,oa=304,cs=306,Aa=1e3,Gi=1001,la=1002,bt=1003,sc=1004;var ir=1005;var Vt=1006,xs=1007;var li=1008;var sn=1009,Al=1010,ll=1011,Vi=1012,Do=1013,Gn=1014,rn=1015,Qi=1016,Io=1017,Lo=1018,fi=1020,cl=35902,hl=1021,ul=1022,Ft=1023,dl=1024,pl=1025,Wi=1026,mi=1027,fl=1028,Uo=1029,ml=1030,No=1031;var Oo=1033,Dr=33776,Ir=33777,Lr=33778,Ur=33779,ca=35840,ha=35841,ua=35842,da=35843,pa=36196,fa=37492,ma=37496,ga=37808,va=37809,_a=37810,ya=37811,xa=37812,Ma=37813,wa=37814,Sa=37815,ba=37816,Ea=37817,Ta=37818,Pa=37819,Ra=37820,Ca=37821,Nr=36492,Da=36494,Ia=36495,gl=36283,La=36284,Ua=36285,Na=36286;var Fr=2300,Oa=2301,Ms=2302,aA=2400,oA=2401,AA=2402;var Ai="",At="srgb",En="srgb-linear",Bo="display-p3",hs="display-p3-linear",zr="linear",Xe="srgb",Hr="rec709",kr="p3";var Zn=7680;var vl=515;var lA=35044;var cA="300 es",gi=2e3,Gr=2001,xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Or=Math.PI/180,Ba=180/Math.PI;function Ti(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(ht[255&r]+ht[r>>8&255]+ht[r>>16&255]+ht[r>>24&255]+"-"+ht[255&e]+ht[e>>8&255]+"-"+ht[e>>16&15|64]+ht[e>>24&255]+"-"+ht[63&t|128]+ht[t>>8&255]+"-"+ht[t>>16&255]+ht[t>>24&255]+ht[255&n]+ht[n>>8&255]+ht[n>>16&255]+ht[n>>24&255]).toLowerCase()}function lt(r,e,t){return Math.max(e,Math.min(t,r))}function ac(r,e){return(r%e+e)%e}function ws(r,e,t){return(1-t)*r+t*e}function Di(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ft(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var oe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class r{constructor(e,t,n,i,s,a,o,A,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,A,l)}set(e,t,n,i,s,a,o,A,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=A,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],f=n[8],y=i[0],m=i[3],p=i[6],_=i[1],g=i[4],v=i[7],E=i[2],S=i[5],P=i[8];return s[0]=a*y+o*_+A*E,s[3]=a*m+o*g+A*S,s[6]=a*p+o*v+A*P,s[1]=l*y+c*_+u*E,s[4]=l*m+c*g+u*S,s[7]=l*p+c*v+u*P,s[2]=h*y+d*_+f*E,s[5]=h*m+d*g+f*S,s[8]=h*p+d*v+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*s*c+n*o*A+i*s*l-i*a*A}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=c*a-o*l,h=o*A-c*s,d=l*s-a*A,f=t*u+n*h+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=u*y,e[1]=(i*l-c*n)*y,e[2]=(o*n-i*a)*y,e[3]=h*y,e[4]=(c*t-i*A)*y,e[5]=(i*s-o*t)*y,e[6]=d*y,e[7]=(n*A-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let A=Math.cos(s),l=Math.sin(s);return this.set(n*A,n*l,-n*(A*a+l*o)+a+e,-i*l,i*A,-i*(-l*a+A*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ss.makeScale(e,t)),this}rotate(e){return this.premultiply(Ss.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ss.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ss=new De;function _l(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function oc(){let r=Vr("canvas");return r.style.display="block",r}var hA={};function Br(r){r in hA||(hA[r]=!0,console.warn(r))}var uA=new De().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dA=new De().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ii={[En]:{transfer:zr,primaries:Hr,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[At]:{transfer:Xe,primaries:Hr,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[hs]:{transfer:zr,primaries:kr,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(dA),fromReference:r=>r.applyMatrix3(uA)},[Bo]:{transfer:Xe,primaries:kr,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(dA),fromReference:r=>r.applyMatrix3(uA).convertLinearToSRGB()}},Ac=new Set([En,hs]),ze={enabled:!0,_workingColorSpace:En,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Ac.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Ii[e].toReference;return(0,Ii[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Ii[r].primaries},getTransfer:function(r){return r===Ai?zr:Ii[r].transfer},getLuminanceCoefficients:function(r,e=this._workingColorSpace){return r.fromArray(Ii[e].luminanceCoefficients)}};function hi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function bs(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Jn,Fa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Jn===void 0&&(Jn=Vr("canvas")),Jn.width=e.width,Jn.height=e.height;let n=Jn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Jn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*hi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*hi(t[n]/255)):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lc=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lc++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Es(i[a].image)):s.push(Es(i[a]))}else s=Es(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Es(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Fa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cc=0,yt=class r extends xn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=Ft,A=sn,l=r.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cc++}),this.uuid=Ti(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=A,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Aa:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Aa:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yt.DEFAULT_IMAGE=null,yt.DEFAULT_MAPPING=ol,yt.DEFAULT_ANISOTROPY=1;var Ge=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],d=A[5],f=A[9],y=A[2],m=A[6],p=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+y)<.1&&Math.abs(f+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,v=(d+1)/2,E=(p+1)/2,S=(c+h)/4,P=(u+y)/4,U=(f+m)/4;return g>v&&g>E?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=S/n,s=P/n):v>E?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=U/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=P/s,i=U/s),this.set(n,i,s,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-y)*(u-y)+(h-c)*(h-c));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-y)/_,this.z=(h-c)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends xn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let A=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[a+0],d=s[a+1],f=s[a+2],y=s[a+3];if(o===0)return e[t+0]=A,e[t+1]=l,e[t+2]=c,void(e[t+3]=u);if(o===1)return e[t+0]=h,e[t+1]=d,e[t+2]=f,void(e[t+3]=y);if(u!==y||A!==h||l!==d||c!==f){let m=1-o,p=A*h+l*d+c*f+u*y,_=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){let E=Math.sqrt(g),S=Math.atan2(E,p*_);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E}let v=o*_;if(A=A*m+h*v,l=l*m+d*v,c=c*m+f*v,u=u*m+y*v,m===1-o){let E=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=E,l*=E,c*=E,u*=E}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],A=n[i+1],l=n[i+2],c=n[i+3],u=s[a],h=s[a+1],d=s[a+2],f=s[a+3];return e[t]=o*f+c*u+A*d-l*h,e[t+1]=A*f+c*h+l*u-o*d,e[t+2]=l*f+c*d+o*h-A*u,e[t+3]=c*f-o*u-A*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,A=Math.sin,l=o(n/2),c=o(i/2),u=o(s/2),h=A(n/2),d=A(i/2),f=A(s/2);switch(a){case"XYZ":this._x=h*c*u+l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u-h*d*f;break;case"YXZ":this._x=h*c*u+l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u+h*d*f;break;case"ZXY":this._x=h*c*u-l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u-h*d*f;break;case"ZYX":this._x=h*c*u-l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u+h*d*f;break;case"YZX":this._x=h*c*u+l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u-h*d*f;break;case"XZY":this._x=h*c*u-l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u+h*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-A)*d,this._y=(s-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-A)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(A+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+l)/d,this._y=(A+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+i*l-s*A,this._y=i*c+a*A+s*o-n*l,this._z=s*c+a*l+n*A-i*o,this._w=a*c-n*o-i*A-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let A=1-o*o;if(A<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(A),c=Math.atan2(l,o),u=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,A=e.w,l=2*(a*i-o*n),c=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+A*l+a*u-o*c,this.y=n+A*c+o*l-s*u,this.z=i+A*u+s*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,A=t.z;return this.x=i*A-s*o,this.y=s*a-n*A,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ts.copy(this).projectOnVector(e),this.sub(Ts)}reflect(e){return this.sub(Ts.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ts=new b,pA=new Ht,Wt=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nt):Nt.fromBufferAttribute(s,a),Nt.applyMatrix4(e.matrixWorld),this.expandByPoint(Nt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nt),Nt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),sr.subVectors(this.max,Li),Kn.subVectors(e.a,Li),Qn.subVectors(e.b,Li),$n.subVectors(e.c,Li),hn.subVectors(Qn,Kn),un.subVectors($n,Qn),In.subVectors(Kn,$n);let t=[0,-hn.z,hn.y,0,-un.z,un.y,0,-In.z,In.y,hn.z,0,-hn.x,un.z,0,-un.x,In.z,0,-In.x,-hn.y,hn.x,0,-un.y,un.x,0,-In.y,In.x,0];return!!Ps(t,Kn,Qn,$n,sr)&&(t=[1,0,0,0,1,0,0,0,1],!!Ps(t,Kn,Qn,$n,sr)&&(ar.crossVectors(hn,un),t=[ar.x,ar.y,ar.z],Ps(t,Kn,Qn,$n,sr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Nt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Jt=[new b,new b,new b,new b,new b,new b,new b,new b],Nt=new b,rr=new Wt,Kn=new b,Qn=new b,$n=new b,hn=new b,un=new b,In=new b,Li=new b,sr=new b,ar=new b,Ln=new b;function Ps(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ln.fromArray(r,s);let o=i.x*Math.abs(Ln.x)+i.y*Math.abs(Ln.y)+i.z*Math.abs(Ln.z),A=e.dot(Ln),l=t.dot(Ln),c=n.dot(Ln);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>o)return!1}return!0}var hc=new Wt,Ui=new b,Rs=new b,Xt=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hc.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ui.subVectors(e,this.center);let t=Ui.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Ui,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ui.copy(e.center).add(Rs)),this.expandByPoint(Ui.copy(e.center).sub(Rs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kt=new b,Cs=new b,or=new b,dn=new b,Ds=new b,Ar=new b,Is=new b,vi=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kt.copy(this.origin).addScaledVector(this.direction,t),Kt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cs.copy(e).add(t).multiplyScalar(.5),or.copy(t).sub(e).normalize(),dn.copy(this.origin).sub(Cs);let s=.5*e.distanceTo(t),a=-this.direction.dot(or),o=dn.dot(this.direction),A=-dn.dot(or),l=dn.lengthSq(),c=Math.abs(1-a*a),u,h,d,f;if(c>0)if(u=a*A-o,h=a*o-A,f=s*c,u>=0)if(h>=-f)if(h<=f){let y=1/c;u*=y,h*=y,d=u*(u+a*h+2*o)+h*(a*u+h+2*A)+l}else h=s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+l;else h=-s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+l;else h<=-f?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-A),s),d=-u*u+h*(h+2*A)+l):h<=f?(u=0,h=Math.min(Math.max(-s,-A),s),d=h*(h+2*A)+l):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-A),s),d=-u*u+h*(h+2*A)+l);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Cs).addScaledVector(or,h),d}intersectSphere(e,t){Kt.subVectors(e.center,this.origin);let n=Kt.dot(this.direction),i=Kt.dot(Kt)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,A=n+a;return A<0?null:o<0?this.at(A,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),c>=0?(s=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||o>i?null:((o>n||n!=n)&&(n=o),(A<i||i!=i)&&(i=A),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Kt)!==null}intersectTriangle(e,t,n,i,s){Ds.subVectors(t,e),Ar.subVectors(n,e),Is.crossVectors(Ds,Ar);let a,o=this.direction.dot(Is);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}dn.subVectors(this.origin,e);let A=a*this.direction.dot(Ar.crossVectors(dn,Ar));if(A<0)return null;let l=a*this.direction.dot(Ds.cross(dn));if(l<0||A+l>o)return null;let c=-a*dn.dot(Is);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class r{constructor(e,t,n,i,s,a,o,A,l,c,u,h,d,f,y,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,A,l,c,u,h,d,f,y,m)}set(e,t,n,i,s,a,o,A,l,c,u,h,d,f,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=A,p[2]=l,p[6]=c,p[10]=u,p[14]=h,p[3]=d,p[7]=f,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ei.setFromMatrixColumn(e,0).length(),s=1/ei.setFromMatrixColumn(e,1).length(),a=1/ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),A=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*c,d=a*u,f=o*c,y=o*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=d+f*l,t[5]=h-y*l,t[9]=-o*A,t[2]=y-h*l,t[6]=f+d*l,t[10]=a*A}else if(e.order==="YXZ"){let h=A*c,d=A*u,f=l*c,y=l*u;t[0]=h+y*o,t[4]=f*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=d*o-f,t[6]=y+h*o,t[10]=a*A}else if(e.order==="ZXY"){let h=A*c,d=A*u,f=l*c,y=l*u;t[0]=h-y*o,t[4]=-a*u,t[8]=f+d*o,t[1]=d+f*o,t[5]=a*c,t[9]=y-h*o,t[2]=-a*l,t[6]=o,t[10]=a*A}else if(e.order==="ZYX"){let h=a*c,d=a*u,f=o*c,y=o*u;t[0]=A*c,t[4]=f*l-d,t[8]=h*l+y,t[1]=A*u,t[5]=y*l+h,t[9]=d*l-f,t[2]=-l,t[6]=o*A,t[10]=a*A}else if(e.order==="YZX"){let h=a*A,d=a*l,f=o*A,y=o*l;t[0]=A*c,t[4]=y-h*u,t[8]=f*u+d,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*u+f,t[10]=h-y*u}else if(e.order==="XZY"){let h=a*A,d=a*l,f=o*A,y=o*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+y,t[5]=a*c,t[9]=d*u-f,t[2]=f*u-d,t[6]=o*c,t[10]=y*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uc,e,dc)}lookAt(e,t,n){let i=this.elements;return gt.subVectors(e,t),gt.lengthSq()===0&&(gt.z=1),gt.normalize(),pn.crossVectors(n,gt),pn.lengthSq()===0&&(Math.abs(n.z)===1?gt.x+=1e-4:gt.z+=1e-4,gt.normalize(),pn.crossVectors(n,gt)),pn.normalize(),lr.crossVectors(gt,pn),i[0]=pn.x,i[4]=lr.x,i[8]=gt.x,i[1]=pn.y,i[5]=lr.y,i[9]=gt.y,i[2]=pn.z,i[6]=lr.z,i[10]=gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],f=n[2],y=n[6],m=n[10],p=n[14],_=n[3],g=n[7],v=n[11],E=n[15],S=i[0],P=i[4],U=i[8],I=i[12],z=i[1],G=i[5],F=i[9],X=i[13],V=i[2],N=i[6],q=i[10],te=i[14],ie=i[3],Ae=i[7],he=i[11],re=i[15];return s[0]=a*S+o*z+A*V+l*ie,s[4]=a*P+o*G+A*N+l*Ae,s[8]=a*U+o*F+A*q+l*he,s[12]=a*I+o*X+A*te+l*re,s[1]=c*S+u*z+h*V+d*ie,s[5]=c*P+u*G+h*N+d*Ae,s[9]=c*U+u*F+h*q+d*he,s[13]=c*I+u*X+h*te+d*re,s[2]=f*S+y*z+m*V+p*ie,s[6]=f*P+y*G+m*N+p*Ae,s[10]=f*U+y*F+m*q+p*he,s[14]=f*I+y*X+m*te+p*re,s[3]=_*S+g*z+v*V+E*ie,s[7]=_*P+g*G+v*N+E*Ae,s[11]=_*U+g*F+v*q+E*he,s[15]=_*I+g*X+v*te+E*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],d=e[14];return e[3]*(+s*A*u-i*l*u-s*o*h+n*l*h+i*o*d-n*A*d)+e[7]*(+t*A*d-t*l*h+s*a*h-i*a*d+i*l*c-s*A*c)+e[11]*(+t*l*u-t*o*d-s*a*u+n*a*d+s*o*c-n*l*c)+e[15]*(-i*o*c-t*A*u+t*o*h+i*a*u-n*a*h+n*A*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],d=e[11],f=e[12],y=e[13],m=e[14],p=e[15],_=u*m*l-y*h*l+y*A*d-o*m*d-u*A*p+o*h*p,g=f*h*l-c*m*l-f*A*d+a*m*d+c*A*p-a*h*p,v=c*y*l-f*u*l+f*o*d-a*y*d-c*o*p+a*u*p,E=f*u*A-c*y*A-f*o*h+a*y*h+c*o*m-a*u*m,S=t*_+n*g+i*v+s*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return e[0]=_*P,e[1]=(y*h*s-u*m*s-y*i*d+n*m*d+u*i*p-n*h*p)*P,e[2]=(o*m*s-y*A*s+y*i*l-n*m*l-o*i*p+n*A*p)*P,e[3]=(u*A*s-o*h*s-u*i*l+n*h*l+o*i*d-n*A*d)*P,e[4]=g*P,e[5]=(c*m*s-f*h*s+f*i*d-t*m*d-c*i*p+t*h*p)*P,e[6]=(f*A*s-a*m*s-f*i*l+t*m*l+a*i*p-t*A*p)*P,e[7]=(a*h*s-c*A*s+c*i*l-t*h*l-a*i*d+t*A*d)*P,e[8]=v*P,e[9]=(f*u*s-c*y*s-f*n*d+t*y*d+c*n*p-t*u*p)*P,e[10]=(a*y*s-f*o*s+f*n*l-t*y*l-a*n*p+t*o*p)*P,e[11]=(c*o*s-a*u*s-c*n*l+t*u*l+a*n*d-t*o*d)*P,e[12]=E*P,e[13]=(c*y*i-f*u*i+f*n*h-t*y*h-c*n*m+t*u*m)*P,e[14]=(f*o*i-a*y*i-f*n*A+t*y*A+a*n*m-t*o*m)*P,e[15]=(a*u*i-c*o*i+c*n*A-t*u*A-a*n*h+t*o*h)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,A=e.z,l=s*a,c=s*o;return this.set(l*a+n,l*o-i*A,l*A+i*o,0,l*o+i*A,c*o+n,c*A-i*a,0,l*A-i*o,c*A+i*a,s*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,A=t._w,l=s+s,c=a+a,u=o+o,h=s*l,d=s*c,f=s*u,y=a*c,m=a*u,p=o*u,_=A*l,g=A*c,v=A*u,E=n.x,S=n.y,P=n.z;return i[0]=(1-(y+p))*E,i[1]=(d+v)*E,i[2]=(f-g)*E,i[3]=0,i[4]=(d-v)*S,i[5]=(1-(h+p))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(f+g)*P,i[9]=(m-_)*P,i[10]=(1-(h+y))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ei.set(i[0],i[1],i[2]).length(),a=ei.set(i[4],i[5],i[6]).length(),o=ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ot.copy(this);let A=1/s,l=1/a,c=1/o;return Ot.elements[0]*=A,Ot.elements[1]*=A,Ot.elements[2]*=A,Ot.elements[4]*=l,Ot.elements[5]*=l,Ot.elements[6]*=l,Ot.elements[8]*=c,Ot.elements[9]*=c,Ot.elements[10]*=c,t.setFromRotationMatrix(Ot),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let A=this.elements,l=2*s/(t-e),c=2*s/(n-i),u=(t+e)/(t-e),h=(n+i)/(n-i),d,f;if(o===gi)d=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Gr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-s),f=-a*s/(a-s)}return A[0]=l,A[4]=0,A[8]=u,A[12]=0,A[1]=0,A[5]=c,A[9]=h,A[13]=0,A[2]=0,A[6]=0,A[10]=d,A[14]=f,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let A=this.elements,l=1/(t-e),c=1/(n-i),u=1/(a-s),h=(t+e)*l,d=(n+i)*c,f,y;if(o===gi)f=(a+s)*u,y=-2*u;else{if(o!==Gr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,y=-1*u}return A[0]=2*l,A[4]=0,A[8]=0,A[12]=-h,A[1]=0,A[5]=2*c,A[9]=0,A[13]=-d,A[2]=0,A[6]=0,A[10]=y,A[14]=-f,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ei=new b,Ot=new Pe,uc=new b(0,0,0),dc=new b(1,1,1),pn=new b,lr=new b,gt=new b,fA=new Pe,mA=new Ht,jt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],A=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(A,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(A,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mA.setFromEuler(this),this.setFromQuaternion(mA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},pc=0,gA=new b,ti=new Ht,Qt=new Pe,cr=new b,Ni=new b,fc=new b,mc=new Ht,vA=new b(1,0,0),_A=new b(0,1,0),yA=new b(0,0,1),xA={type:"added"},gc={type:"removed"},ni={type:"childadded",child:null},Ls={type:"childremoved",child:null},pt=class r extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new b,t=new jt,n=new Ht,i=new b(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new De}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(vA,e)}rotateY(e){return this.rotateOnAxis(_A,e)}rotateZ(e){return this.rotateOnAxis(yA,e)}translateOnAxis(e,t){return gA.copy(e).applyQuaternion(this.quaternion),this.position.add(gA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vA,e)}translateY(e){return this.translateOnAxis(_A,e)}translateZ(e){return this.translateOnAxis(yA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qt.lookAt(Ni,cr,this.up):Qt.lookAt(cr,Ni,this.up),this.quaternion.setFromRotationMatrix(Qt),i&&(Qt.extractRotation(i.matrixWorld),ti.setFromRotationMatrix(Qt),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xA),ni.child=e,this.dispatchEvent(ni),ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gc),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xA),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,e,fc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,mc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(e)),A.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];s(e.shapes,u)}else s(e.shapes,A)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,l=this.material.length;A<l;A++)o.push(s(e.materials,this.material[A]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];i.animations.push(s(e.animations,A))}}if(t){let o=a(e.geometries),A=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let A=[];for(let l in o){let c=o[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};pt.DEFAULT_UP=new b(0,1,0),pt.DEFAULT_MATRIX_AUTO_UPDATE=!0,pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=new b,$t=new b,Us=new b,en=new b,ii=new b,ri=new b,MA=new b,Ns=new b,Os=new b,Bs=new b,Fs=new Ge,zs=new Ge,Hs=new Ge,gn=class r{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bt.subVectors(e,t),i.cross(Bt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Bt.subVectors(i,t),$t.subVectors(n,t),Us.subVectors(e,t);let a=Bt.dot(Bt),o=Bt.dot($t),A=Bt.dot(Us),l=$t.dot($t),c=$t.dot(Us),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*A-o*c)*h,f=(a*c-o*A)*h;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,en)!==null&&en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(e,t,n,i,s,a,o,A){return this.getBarycoord(e,t,n,i,en)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(s,en.x),A.addScaledVector(a,en.y),A.addScaledVector(o,en.z),A)}static getInterpolatedAttribute(e,t,n,i,s,a){return Fs.setScalar(0),zs.setScalar(0),Hs.setScalar(0),Fs.fromBufferAttribute(e,t),zs.fromBufferAttribute(e,n),Hs.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Fs,s.x),a.addScaledVector(zs,s.y),a.addScaledVector(Hs,s.z),a}static isFrontFacing(e,t,n,i){return Bt.subVectors(n,t),$t.subVectors(e,t),Bt.cross($t).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bt.subVectors(this.c,this.b),$t.subVectors(this.a,this.b),.5*Bt.cross($t).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;ii.subVectors(i,n),ri.subVectors(s,n),Ns.subVectors(e,n);let A=ii.dot(Ns),l=ri.dot(Ns);if(A<=0&&l<=0)return t.copy(n);Os.subVectors(e,i);let c=ii.dot(Os),u=ri.dot(Os);if(c>=0&&u<=c)return t.copy(i);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0)return a=A/(A-c),t.copy(n).addScaledVector(ii,a);Bs.subVectors(e,s);let d=ii.dot(Bs),f=ri.dot(Bs);if(f>=0&&d<=f)return t.copy(s);let y=d*l-A*f;if(y<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(ri,o);let m=c*f-d*u;if(m<=0&&u-c>=0&&d-f>=0)return MA.subVectors(s,i),o=(u-c)/(u-c+(d-f)),t.copy(i).addScaledVector(MA,o);let p=1/(m+y+h);return a=y*p,o=h*p,t.copy(n).addScaledVector(ii,a).addScaledVector(ri,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function ks(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ze.workingColorSpace){if(e=ac(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ks(a,s,e+1/3),this.g=ks(a,s,e),this.b=ks(a,s,e-1/3)}return ze.toWorkingColorSpace(this,i),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=yl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return ze.fromWorkingColorSpace(ut.copy(this),e),65536*Math.round(lt(255*ut.r,0,255))+256*Math.round(lt(255*ut.g,0,255))+Math.round(lt(255*ut.b,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.fromWorkingColorSpace(ut.copy(this),t);let n=ut.r,i=ut.g,s=ut.b,a=Math.max(n,i,s),o=Math.min(n,i,s),A,l,c=(o+a)/2;if(o===a)A=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:A=(i-s)/u+(i<s?6:0);break;case i:A=(s-n)/u+2;break;case s:A=(n-i)/u+4}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=ze.workingColorSpace){return ze.fromWorkingColorSpace(ut.copy(this),t),e.r=ut.r,e.g=ut.g,e.b=ut.b,e}getStyle(e=At){ze.fromWorkingColorSpace(ut.copy(this),e);let t=ut.r,n=ut.g,i=ut.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+t,fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fn),e.getHSL(hr);let n=ws(fn.h,hr.h,t),i=ws(fn.s,hr.s,t),s=ws(fn.l,hr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ut=new Ue;Ue.NAMES=yl;var vc=0,Mn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=1,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=sa,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let A=s[o];delete A.metadata,a.push(A)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ra&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xi=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Du=_c();function _c(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let A=0;A<256;++A){let l=A-127;l<-27?(n[A]=0,n[256|A]=32768,i[A]=24,i[256|A]=24):l<-14?(n[A]=1024>>-l-14,n[256|A]=1024>>-l-14|32768,i[A]=-l-1,i[256|A]=-l-1):l<=15?(n[A]=l+15<<10,n[256|A]=l+15<<10|32768,i[A]=13,i[256|A]=13):l<128?(n[A]=31744,n[256|A]=64512,i[A]=24,i[256|A]=24):(n[A]=31744,n[256|A]=64512,i[A]=13,i[256|A]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let A=1;A<1024;++A){let l=A<<13,c=0;for(;!(8388608&l);)l<<=1,c-=8388608;l&=-8388609,c+=947912704,s[A]=l|c}for(let A=1024;A<2048;++A)s[A]=939524096+(A-1024<<13);for(let A=1;A<31;++A)a[A]=A<<23;a[31]=1199570944,a[32]=2147483648;for(let A=33;A<63;++A)a[A]=2147483648+(A-32<<23);a[63]=3347054592;for(let A=1;A<64;++A)A!==32&&(o[A]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var et=new b,ur=new oe,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lA,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyMatrix3(e),this.setXYZ(t,et.x,et.y,et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyMatrix4(e),this.setXYZ(t,et.x,et.y,et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyNormalMatrix(e),this.setXYZ(t,et.x,et.y,et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.transformDirection(e),this.setXYZ(t,et.x,et.y,et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lA&&(e.usage=this.usage),e}};var qr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Yr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var be=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},yc=0,St=new Pe,Gs=new pt,si=new b,vt=new Wt,Oi=new Wt,st=new b,Ke=class r extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yc++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_l(e)?Yr:qr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new De().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return St.makeRotationFromQuaternion(e),this.applyMatrix4(St),this}rotateX(e){return St.makeRotationX(e),this.applyMatrix4(St),this}rotateY(e){return St.makeRotationY(e),this.applyMatrix4(St),this}rotateZ(e){return St.makeRotationZ(e),this.applyMatrix4(St),this}translate(e,t,n){return St.makeTranslation(e,t,n),this.applyMatrix4(St),this}scale(e,t,n){return St.makeScale(e,t,n),this.applyMatrix4(St),this}lookAt(e){return Gs.lookAt(e),Gs.updateMatrix(),this.applyMatrix4(Gs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new be(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];vt.setFromBufferAttribute(s),this.morphTargetsRelative?(st.addVectors(this.boundingBox.min,vt.min),this.boundingBox.expandByPoint(st),st.addVectors(this.boundingBox.max,vt.max),this.boundingBox.expandByPoint(st)):(this.boundingBox.expandByPoint(vt.min),this.boundingBox.expandByPoint(vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new b,1/0);if(e){let n=this.boundingSphere.center;if(vt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Oi.setFromBufferAttribute(o),this.morphTargetsRelative?(st.addVectors(vt.min,Oi.min),vt.expandByPoint(st),st.addVectors(vt.max,Oi.max),vt.expandByPoint(st)):(vt.expandByPoint(Oi.min),vt.expandByPoint(Oi.max))}vt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)st.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(st));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],A=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)st.fromBufferAttribute(o,l),A&&(si.fromBufferAttribute(e,l),st.add(si)),i=Math.max(i,n.distanceToSquared(st))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],A=[];for(let U=0;U<n.count;U++)o[U]=new b,A[U]=new b;let l=new b,c=new b,u=new b,h=new oe,d=new oe,f=new oe,y=new b,m=new b;function p(U,I,z){l.fromBufferAttribute(n,U),c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,z),h.fromBufferAttribute(s,U),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,z),c.sub(l),u.sub(l),d.sub(h),f.sub(h);let G=1/(d.x*f.y-f.x*d.y);isFinite(G)&&(y.copy(c).multiplyScalar(f.y).addScaledVector(u,-d.y).multiplyScalar(G),m.copy(u).multiplyScalar(d.x).addScaledVector(c,-f.x).multiplyScalar(G),o[U].add(y),o[I].add(y),o[z].add(y),A[U].add(m),A[I].add(m),A[z].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,I=_.length;U<I;++U){let z=_[U],G=z.start;for(let F=G,X=G+z.count;F<X;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let g=new b,v=new b,E=new b,S=new b;function P(U){E.fromBufferAttribute(i,U),S.copy(E);let I=o[U];g.copy(I),g.sub(E.multiplyScalar(E.dot(I))).normalize(),v.crossVectors(S,I);let z=v.dot(A[U])<0?-1:1;a.setXYZW(U,g.x,g.y,g.z,z)}for(let U=0,I=_.length;U<I;++U){let z=_[U],G=z.start;for(let F=G,X=G+z.count;F<X;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new b,s=new b,a=new b,o=new b,A=new b,l=new b,c=new b,u=new b;if(e)for(let h=0,d=e.count;h<d;h+=3){let f=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),c.subVectors(a,s),u.subVectors(i,s),c.cross(u),o.fromBufferAttribute(n,f),A.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(c),A.add(c),l.add(c),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(y,A.x,A.y,A.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)st.fromBufferAttribute(e,t),st.normalize(),e.setXYZ(t,st.x,st.y,st.z)}toNonIndexed(){function e(o,A){let l=o.array,c=o.itemSize,u=o.normalized,h=new l.constructor(A.length*c),d=0,f=0;for(let y=0,m=A.length;y<m;y++){d=o.isInterleavedBufferAttribute?A[y]*o.data.stride+o.offset:A[y]*c;for(let p=0;p<c;p++)h[f++]=l[d++]}return new Et(h,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let A=e(i[o],n);t.setAttribute(o,A)}let s=this.morphAttributes;for(let o in s){let A=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let h=e(l[c],n);A.push(h)}t.morphAttributes[o]=A}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let i={},s=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(e.data))}c.length>0&&(i[A]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wA=new Pe,Un=new vi,dr=new Xt,SA=new b,pr=new b,fr=new b,mr=new b,Vs=new b,gr=new b,bA=new b,vr=new b,ke=class extends pt{constructor(e=new Ke,t=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){gr.set(0,0,0);for(let A=0,l=s.length;A<l;A++){let c=o[A],u=s[A];c!==0&&(Vs.fromBufferAttribute(u,e),a?gr.addScaledVector(Vs,c):gr.addScaledVector(Vs.sub(t),c))}t.add(gr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),Un.copy(e.ray).recast(e.near),dr.containsPoint(Un.origin)===!1&&(Un.intersectSphere(dr,SA)===null||Un.origin.distanceToSquared(SA)>(e.far-e.near)**2))return;wA.copy(s).invert(),Un.copy(e.ray).applyMatrix4(wA),n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Un)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,A=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=h.length;f<y;f++){let m=h[f],p=a[m.materialIndex];for(let _=Math.max(m.start,d.start),g=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));_<g;_+=3)i=_r(this,p,e,n,l,c,u,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);f<y;f+=3)i=_r(this,a,e,n,l,c,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(A!==void 0)if(Array.isArray(a))for(let f=0,y=h.length;f<y;f++){let m=h[f],p=a[m.materialIndex];for(let _=Math.max(m.start,d.start),g=Math.min(A.count,Math.min(m.start+m.count,d.start+d.count));_<g;_+=3)i=_r(this,p,e,n,l,c,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,d.start),y=Math.min(A.count,d.start+d.count);f<y;f+=3)i=_r(this,a,e,n,l,c,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function _r(r,e,t,n,i,s,a,o,A,l){r.getVertexPosition(o,pr),r.getVertexPosition(A,fr),r.getVertexPosition(l,mr);let c=function(u,h,d,f,y,m,p,_){let g;if(g=h.side===mt?f.intersectTriangle(p,m,y,!0,_):f.intersectTriangle(y,m,p,h.side===yn,_),g===null)return null;vr.copy(_),vr.applyMatrix4(u.matrixWorld);let v=d.ray.origin.distanceTo(vr);return v<d.near||v>d.far?null:{distance:v,point:vr.clone(),object:u}}(r,e,t,n,pr,fr,mr,bA);if(c){let u=new b;gn.getBarycoord(bA,pr,fr,mr,u),i&&(c.uv=gn.getInterpolatedAttribute(i,o,A,l,u,new oe)),s&&(c.uv1=gn.getInterpolatedAttribute(s,o,A,l,u,new oe)),a&&(c.normal=gn.getInterpolatedAttribute(a,o,A,l,u,new b),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:A,c:l,normal:new b,materialIndex:0};gn.getNormal(pr,fr,mr,h.normal),c.face=h,c.barycoord=u}return c}var wn=class r extends Ke{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let A=[],l=[],c=[],u=[],h=0,d=0;function f(y,m,p,_,g,v,E,S,P,U,I){let z=v/P,G=E/U,F=v/2,X=E/2,V=S/2,N=P+1,q=U+1,te=0,ie=0,Ae=new b;for(let he=0;he<q;he++){let re=he*G-X;for(let se=0;se<N;se++){let me=se*z-F;Ae[y]=me*_,Ae[m]=re*g,Ae[p]=V,l.push(Ae.x,Ae.y,Ae.z),Ae[y]=0,Ae[m]=0,Ae[p]=S>0?1:-1,c.push(Ae.x,Ae.y,Ae.z),u.push(se/P),u.push(1-he/U),te+=1}}for(let he=0;he<U;he++)for(let re=0;re<P;re++){let se=h+re+N*he,me=h+re+N*(he+1),de=h+(re+1)+N*(he+1),R=h+(re+1)+N*he;A.push(se,me,R),A.push(me,de,R),ie+=6}o.addGroup(d,ie,I),d+=ie,h+=te}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(A),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _i(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function dt(r){let e={};for(let t=0;t<r.length;t++){let n=_i(r[t]);for(let i in n)e[i]=n[i]}return e}function xl(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}var xc={clone:_i,merge:dt},Tt=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_i(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vn=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mn=new b,EA=new oe,TA=new oe,at=class extends Vn{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ba*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Or*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ba*Math.atan(Math.tan(.5*Or*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mn.x,mn.y).multiplyScalar(-e/mn.z),mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mn.x,mn.y).multiplyScalar(-e/mn.z)}getViewSize(e,t){return this.getViewBounds(e,EA,TA),t.subVectors(TA,EA)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Or*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/A,t-=a.offsetY*n/l,i*=a.width/A,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ai=-90,ka=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new at(ai,1,e,t);i.layers=this.layers,this.add(i);let s=new at(ai,1,e,t);s.layers=this.layers,this.add(s);let a=new at(ai,1,e,t);a.layers=this.layers,this.add(a);let o=new at(ai,1,e,t);o.layers=this.layers,this.add(o);let A=new at(ai,1,e,t);A.layers=this.layers,this.add(A);let l=new at(ai,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,A]=t;for(let l of t)this.remove(l);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else{if(e!==Gr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,A),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Zr=class extends yt{constructor(e,t,n,i,s,a,o,A,l,c){super(e=e!==void 0?e:[],t=t!==void 0?t:di,n,i,s,a,o,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ga=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wn(5,5,5),s=new Tt({name:"CubemapFromEquirect",uniforms:_i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mt,blending:0});s.uniforms.tEquirect.value=t;let a=new ke(i,s),o=t.minFilter;return t.minFilter===li&&(t.minFilter=Vt),new ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ws=new b,Mc=new b,wc=new De,nn=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ws.subVectors(n,t).cross(Mc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ws),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wc.getNormalMatrix(e),i=this.coplanarPoint(Ws).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nn=new Xt,yr=new b,yi=class{constructor(e=new nn,t=new nn,n=new nn,i=new nn,s=new nn,a=new nn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],A=i[3],l=i[4],c=i[5],u=i[6],h=i[7],d=i[8],f=i[9],y=i[10],m=i[11],p=i[12],_=i[13],g=i[14],v=i[15];if(n[0].setComponents(A-s,h-l,m-d,v-p).normalize(),n[1].setComponents(A+s,h+l,m+d,v+p).normalize(),n[2].setComponents(A+a,h+c,m+f,v+_).normalize(),n[3].setComponents(A-a,h-c,m-f,v-_).normalize(),n[4].setComponents(A-o,h-u,m-y,v-g).normalize(),t===gi)n[5].setComponents(A+o,h+u,m+y,v+g).normalize();else{if(t!==Gr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,y,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(e){return Nn.center.set(0,0,0),Nn.radius=.7071067811865476,Nn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(yr.x=i.normal.x>0?e.max.x:e.min.x,yr.y=i.normal.y>0?e.max.y:e.min.y,yr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ml(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Sc(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,function(s,a){let o=s.array,A=s.usage,l=o.byteLength,c=r.createBuffer(),u;if(r.bindBuffer(a,c),r.bufferData(a,o,A),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:c,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}}(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let A=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,A);else{l.sort((u,h)=>u.start-h.start);let c=0;for(let u=1;u<l.length;u++){let h=l[c],d=l[u];d.start<=h.start+h.count+1?h.count=Math.max(h.count,d.start+d.count-h.start):(++c,l[c]=d)}l.length=c+1;for(let u=0,h=l.length;u<h;u++){let d=l[u];r.bufferSubData(o,d.start*A.BYTES_PER_ELEMENT,A,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var qt=class r extends Ke{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),A=Math.floor(i),l=o+1,c=A+1,u=e/o,h=t/A,d=[],f=[],y=[],m=[];for(let p=0;p<c;p++){let _=p*h-a;for(let g=0;g<l;g++){let v=g*u-s;f.push(v,-_,0),y.push(0,0,1),m.push(g/o),m.push(1-p/A)}}for(let p=0;p<A;p++)for(let _=0;_<o;_++){let g=_+l*p,v=_+l*(p+1),E=_+1+l*(p+1),S=_+1+l*p;d.push(g,v,S),d.push(v,E,S)}this.setIndex(d),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(y,3)),this.setAttribute("uv",new be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ce={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ue={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Gt={basic:{uniforms:dt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:dt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:dt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:dt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:dt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:dt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:dt([ue.points,ue.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:dt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:dt([ue.common,ue.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:dt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:dt([ue.sprite,ue.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distanceRGBA:{uniforms:dt([ue.common,ue.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distanceRGBA_vert,fragmentShader:Ce.distanceRGBA_frag},shadow:{uniforms:dt([ue.lights,ue.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Gt.physical={uniforms:dt([Gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var xr={r:0,b:0,g:0},On=new jt,bc=new Pe;function Ec(r,e,t,n,i,s,a){let o=new Ue(0),A,l,c=s===!0?0:1,u=null,h=0,d=null;function f(m){let p=m.isScene===!0?m.background:null;return p&&p.isTexture&&(p=(m.backgroundBlurriness>0?t:e).get(p)),p}function y(m,p){m.getRGB(xr,xl(r)),n.buffers.color.setClear(xr.r,xr.g,xr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,y(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,y(o,c)},render:function(m){let p=!1,_=f(m);_===null?y(o,c):_&&_.isColor&&(y(_,1),p=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||p)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,p){let _=f(p);_&&(_.isCubeTexture||_.mapping===cs)?(l===void 0&&(l=new ke(new wn(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:_i(Gt.backgroundCube.uniforms),vertexShader:Gt.backgroundCube.vertexShader,fragmentShader:Gt.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(g,v,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),On.copy(p.backgroundRotation),On.x*=-1,On.y*=-1,On.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bc.makeRotationFromEuler(On)),l.material.toneMapped=ze.getTransfer(_.colorSpace)!==Xe,u===_&&h===_.version&&d===r.toneMapping||(l.material.needsUpdate=!0,u=_,h=_.version,d=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(A===void 0&&(A=new ke(new qt(2,2),new Tt({name:"BackgroundMaterial",uniforms:_i(Gt.background.uniforms),vertexShader:Gt.background.vertexShader,fragmentShader:Gt.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(A)),A.material.uniforms.t2D.value=_,A.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,A.material.toneMapped=ze.getTransfer(_.colorSpace)!==Xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),A.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&h===_.version&&d===r.toneMapping||(A.material.needsUpdate=!0,u=_,h=_.version,d=r.toneMapping),A.layers.enableAll(),m.unshift(A,A.geometry,A.material,0,0,null))}}}function Tc(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(p){return r.bindVertexArray(p)}function A(p){return r.deleteVertexArray(p)}function l(p){let _=[],g=[],v=[];for(let E=0;E<t;E++)_[E]=0,g[E]=0,v[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:g,attributeDivisors:v,object:p,attributes:{},index:null}}function c(){let p=s.newAttributes;for(let _=0,g=p.length;_<g;_++)p[_]=0}function u(p){h(p,0)}function h(p,_){let g=s.newAttributes,v=s.enabledAttributes,E=s.attributeDivisors;g[p]=1,v[p]===0&&(r.enableVertexAttribArray(p),v[p]=1),E[p]!==_&&(r.vertexAttribDivisor(p,_),E[p]=_)}function d(){let p=s.newAttributes,_=s.enabledAttributes;for(let g=0,v=_.length;g<v;g++)_[g]!==p[g]&&(r.disableVertexAttribArray(g),_[g]=0)}function f(p,_,g,v,E,S,P){P===!0?r.vertexAttribIPointer(p,_,g,E,S):r.vertexAttribPointer(p,_,g,v,E,S)}function y(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(p,_,g,v,E){let S=!1,P=function(U,I,z){let G=z.wireframe===!0,F=n[U.id];F===void 0&&(F={},n[U.id]=F);let X=F[I.id];X===void 0&&(X={},F[I.id]=X);let V=X[G];return V===void 0&&(V=l(r.createVertexArray()),X[G]=V),V}(v,g,_);s!==P&&(s=P,o(s.object)),S=function(U,I,z,G){let F=s.attributes,X=I.attributes,V=0,N=z.getAttributes();for(let q in N)if(N[q].location>=0){let te=F[q],ie=X[q];if(ie===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor)),te===void 0||te.attribute!==ie||ie&&te.data!==ie.data)return!0;V++}return s.attributesNum!==V||s.index!==G}(p,v,g,E),S&&function(U,I,z,G){let F={},X=I.attributes,V=0,N=z.getAttributes();for(let q in N)if(N[q].location>=0){let te=X[q];te===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(te=U.instanceColor));let ie={};ie.attribute=te,te&&te.data&&(ie.data=te.data),F[q]=ie,V++}s.attributes=F,s.attributesNum=V,s.index=G}(p,v,g,E),E!==null&&e.update(E,r.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,function(U,I,z,G){c();let F=G.attributes,X=z.getAttributes(),V=I.defaultAttributeValues;for(let N in X){let q=X[N];if(q.location>=0){let te=F[N];if(te===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let ie=te.normalized,Ae=te.itemSize,he=e.get(te);if(he===void 0)continue;let re=he.buffer,se=he.type,me=he.bytesPerElement,de=se===r.INT||se===r.UNSIGNED_INT||te.gpuType===Do;if(te.isInterleavedBufferAttribute){let R=te.data,x=R.stride,O=te.offset;if(R.isInstancedInterleavedBuffer){for(let j=0;j<q.locationSize;j++)h(q.location+j,R.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let j=0;j<q.locationSize;j++)u(q.location+j);r.bindBuffer(r.ARRAY_BUFFER,re);for(let j=0;j<q.locationSize;j++)f(q.location+j,Ae/q.locationSize,se,ie,x*me,(O+Ae/q.locationSize*j)*me,de)}else{if(te.isInstancedBufferAttribute){for(let R=0;R<q.locationSize;R++)h(q.location+R,te.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let R=0;R<q.locationSize;R++)u(q.location+R);r.bindBuffer(r.ARRAY_BUFFER,re);for(let R=0;R<q.locationSize;R++)f(q.location+R,Ae/q.locationSize,se,ie,Ae*me,Ae/q.locationSize*R*me,de)}}else if(V!==void 0){let ie=V[N];if(ie!==void 0)switch(ie.length){case 2:r.vertexAttrib2fv(q.location,ie);break;case 3:r.vertexAttrib3fv(q.location,ie);break;case 4:r.vertexAttrib4fv(q.location,ie);break;default:r.vertexAttrib1fv(q.location,ie)}}}}d()}(p,_,g,v),E!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:y,resetDefaultState:m,dispose:function(){y();for(let p in n){let _=n[p];for(let g in _){let v=_[g];for(let E in v)A(v[E].object),delete v[E];delete _[g]}delete n[p]}},releaseStatesOfGeometry:function(p){if(n[p.id]===void 0)return;let _=n[p.id];for(let g in _){let v=_[g];for(let E in v)A(v[E].object),delete v[E];delete _[g]}delete n[p.id]},releaseStatesOfProgram:function(p){for(let _ in n){let g=n[_];if(g[p.id]===void 0)continue;let v=g[p.id];for(let E in v)A(v[E].object),delete v[E];delete g[p.id]}},initAttributes:c,enableAttribute:u,disableUnusedAttributes:d}}function Pc(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let A=0;for(let l=0;l<o;l++)A+=a[l];t.update(A,n,1)},this.renderMultiDrawInstances=function(s,a,o,A){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let c=0;c<s.length;c++)i(s[c],a[c],A[c]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,A,0,o);let c=0;for(let u=0;u<o;u++)c+=a[u];for(let u=0;u<A.length;u++)t.update(c,n,A[u])}}}function Rc(r,e,t,n){let i;function s(h){if(h==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let A=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(l===!0){let h=e.get("EXT_clip_control");h.clipControlEXT(h.LOWER_LEFT_EXT,h.ZERO_TO_ONE_EXT)}let c=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(h){return h===Ft||n.convert(h)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let d=h===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==sn&&n.convert(h)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&h!==rn&&!d)},precision:a,logarithmicDepthBuffer:A,reverseDepthBuffer:l,maxTextures:c,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Cc(r){let e=this,t=null,n=0,i=!1,s=!1,a=new nn,o=new De,A={value:null,needsUpdate:!1};function l(c,u,h,d){let f=c!==null?c.length:0,y=null;if(f!==0){if(y=A.value,d!==!0||y===null){let m=h+4*f,p=u.matrixWorldInverse;o.getNormalMatrix(p),(y===null||y.length<m)&&(y=new Float32Array(m));for(let _=0,g=h;_!==f;++_,g+=4)a.copy(c[_]).applyMatrix4(p,o),a.normal.toArray(y,g),y[g+3]=a.constant}A.value=y,A.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let h=c.length!==0||u||n!==0||i;return i=u,n=c.length,h},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,u){t=l(c,u,0)},this.setState=function(c,u,h){let d=c.clippingPlanes,f=c.clipIntersection,y=c.clipShadows,m=r.get(c);if(!i||d===null||d.length===0||s&&!y)s?l(null):function(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let p=s?0:n,_=4*p,g=m.clippingState||null;A.value=g,g=l(d,u,_,h);for(let v=0;v!==_;++v)g[v]=t[v];m.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=p}}}function Dc(r){let e=new WeakMap;function t(i,s){return s===aa?i.mapping=di:s===oa&&(i.mapping=pi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===aa||s===oa){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Ga(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Jr=class extends Vn{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,A=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=c*this.view.offsetY,A=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,A,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},PA=[.125,.215,.35,.446,.526,.582],Bi=20,Xs=new Jr,RA=new Ue,js=null,qs=0,Ys=0,Zs=!1,Fn=(1+Math.sqrt(5))/2,oi=1/Fn,CA=[new b(-Fn,oi,0),new b(Fn,oi,0),new b(-oi,0,Fn),new b(oi,0,Fn),new b(0,Fn,-oi),new b(0,Fn,oi),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],Kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){js=this._renderer.getRenderTarget(),qs=this._renderer.getActiveCubeFace(),Ys=this._renderer.getActiveMipmapLevel(),Zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=LA(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=IA(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(js,qs,Ys),this._renderer.xr.enabled=Zs,e.scissorTest=!1,Mr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===di||e.mapping===pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),js=this._renderer.getRenderTarget(),qs=this._renderer.getActiveCubeFace(),Ys=this._renderer.getActiveMipmapLevel(),Zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Qi,format:Ft,colorSpace:En,depthBuffer:!1},i=DA(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=DA(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],A=[],l=[],c=a,u=a-4+1+PA.length;for(let h=0;h<u;h++){let d=Math.pow(2,c);A.push(d);let f=1/d;h>a-4?f=PA[h-a+4-1]:h===0&&(f=0),l.push(f);let y=1/(d-2),m=-y,p=1+y,_=[m,m,p,m,p,p,m,m,p,p,m,p],g=6,v=6,E=3,S=2,P=1,U=new Float32Array(E*v*g),I=new Float32Array(S*v*g),z=new Float32Array(P*v*g);for(let F=0;F<g;F++){let X=F%3*2/3-1,V=F>2?0:-1,N=[X,V,0,X+2/3,V,0,X+2/3,V+1,0,X,V,0,X+2/3,V+1,0,X,V+1,0];U.set(N,E*v*F),I.set(_,S*v*F);let q=[F,F,F,F,F,F];z.set(q,P*v*F)}let G=new Ke;G.setAttribute("position",new Et(U,E)),G.setAttribute("uv",new Et(I,S)),G.setAttribute("faceIndex",new Et(z,P)),o.push(G),c>4&&c--}return{lodPlanes:o,sizeLods:A,sigmas:l}}(s)),this._blurMaterial=function(a,o,A){let l=new Float32Array(Bi),c=new b(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/A,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,e,t)}return i}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,Xs)}_sceneToCubeUV(e,t,n,i){let s=new at(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],A=this._renderer,l=A.autoClear,c=A.toneMapping;A.getClearColor(RA),A.toneMapping=vn,A.autoClear=!1;let u=new Xi({name:"PMREM.Background",side:mt,depthWrite:!1,depthTest:!1}),h=new ke(new wn,u),d=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,d=!0):(u.color.copy(RA),d=!0);for(let y=0;y<6;y++){let m=y%3;m===0?(s.up.set(0,a[y],0),s.lookAt(o[y],0,0)):m===1?(s.up.set(0,0,a[y]),s.lookAt(0,o[y],0)):(s.up.set(0,a[y],0),s.lookAt(0,0,o[y]));let p=this._cubeSize;Mr(i,m*p,y>2?p:0,p,p),A.setRenderTarget(i),d&&A.render(h,s),A.render(e,s)}h.geometry.dispose(),h.material.dispose(),A.toneMapping=c,A.autoClear=l,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===di||e.mapping===pi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=LA()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=IA());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Mr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Xs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=CA[(i-s-1)%CA.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let A=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new ke(this._lodPlanes[i],l),u=l.uniforms,h=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*h):2*Math.PI/39,f=s/d,y=isFinite(s)?1+Math.floor(3*f):Bi;y>Bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let m=[],p=0;for(let v=0;v<Bi;++v){let E=v/f,S=Math.exp(-E*E/2);m.push(S),v===0?p+=S:v<y&&(p+=2*S)}for(let v=0;v<m.length;v++)m[v]=m[v]/p;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=d,u.mipInt.value=_-n;let g=this._sizeLods[i];Mr(t,3*g*(i>_-4?i-_+4:0),4*(this._cubeSize-g),3*g,2*g),A.setRenderTarget(t),A.render(c,Xs)}};function DA(r,e,t){let n=new an(r,e,t);return n.texture.mapping=cs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function IA(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function LA(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fo(){return`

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
	`}function Ic(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===aa||s===oa,o=s===di||s===pi;if(a||o){let A=e.get(i),l=A!==void 0?A.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new Kr(r)),A=a?t.fromEquirectangular(i,A):t.fromCubemap(i,A),A.texture.pmremVersion=i.pmremVersion,e.set(i,A),A.texture;if(A!==void 0)return A.texture;{let c=i.image;return a&&c&&c.height>0||o&&c&&function(u){let h=0,d=6;for(let f=0;f<d;f++)u[f]!==void 0&&h++;return h===d}(c)?(t===null&&(t=new Kr(r)),A=a?t.fromEquirectangular(i):t.fromCubemap(i),A.texture.pmremVersion=i.pmremVersion,e.set(i,A),i.addEventListener("dispose",n),A.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Lc(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Uc(r,e,t,n){let i={},s=new WeakMap;function a(A){let l=A.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);for(let u in l.morphAttributes){let h=l.morphAttributes[u];for(let d=0,f=h.length;d<f;d++)e.remove(h[d])}l.removeEventListener("dispose",a),delete i[l.id];let c=s.get(l);c&&(e.remove(c),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(A){let l=[],c=A.index,u=A.attributes.position,h=0;if(c!==null){let y=c.array;h=c.version;for(let m=0,p=y.length;m<p;m+=3){let _=y[m+0],g=y[m+1],v=y[m+2];l.push(_,g,g,v,v,_)}}else{if(u===void 0)return;{let y=u.array;h=u.version;for(let m=0,p=y.length/3-1;m<p;m+=3){let _=m+0,g=m+1,v=m+2;l.push(_,g,g,v,v,_)}}}let d=new(_l(l)?Yr:qr)(l,1);d.version=h;let f=s.get(A);f&&e.remove(f),s.set(A,d)}return{get:function(A,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(A){let l=A.attributes;for(let u in l)e.update(l[u],r.ARRAY_BUFFER);let c=A.morphAttributes;for(let u in c){let h=c[u];for(let d=0,f=h.length;d<f;d++)e.update(h[d],r.ARRAY_BUFFER)}},getWireframeAttribute:function(A){let l=s.get(A);if(l){let c=A.index;c!==null&&l.version<c.version&&o(A)}else o(A);return s.get(A)}}}function Nc(r,e,t){let n,i,s;function a(o,A,l){l!==0&&(r.drawElementsInstanced(n,A,i,o*s,l),t.update(A,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,A){r.drawElements(n,A,i,o*s),t.update(A,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,A,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,i,o,0,l);let c=0;for(let u=0;u<l;u++)c+=A[u];t.update(c,n,1)},this.renderMultiDrawInstances=function(o,A,l,c){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let h=0;h<o.length;h++)a(o[h]/s,A[h],c[h]);else{u.multiDrawElementsInstancedWEBGL(n,A,0,i,o,0,c,0,l);let h=0;for(let d=0;d<l;d++)h+=A[d];for(let d=0;d<c.length;d++)t.update(h,n,c[d])}}}function Oc(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Bc(r,e,t){let n=new WeakMap,i=new Ge;return{update:function(s,a,o){let A=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==c){let U=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],p=a.morphAttributes.color||[],_=0;h===!0&&(_=1),d===!0&&(_=2),f===!0&&(_=3);let g=a.attributes.position.count*_,v=1;g>e.maxTextureSize&&(v=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*v*4*c),S=new Xr(E,g,v,c);S.type=rn,S.needsUpdate=!0;let P=4*_;for(let I=0;I<c;I++){let z=y[I],G=m[I],F=p[I],X=g*v*4*I;for(let V=0;V<z.count;V++){let N=V*P;h===!0&&(i.fromBufferAttribute(z,V),E[X+N+0]=i.x,E[X+N+1]=i.y,E[X+N+2]=i.z,E[X+N+3]=0),d===!0&&(i.fromBufferAttribute(G,V),E[X+N+4]=i.x,E[X+N+5]=i.y,E[X+N+6]=i.z,E[X+N+7]=0),f===!0&&(i.fromBufferAttribute(F,V),E[X+N+8]=i.x,E[X+N+9]=i.y,E[X+N+10]=i.z,E[X+N+11]=F.itemSize===4?i.w:1)}}u={count:c,texture:S,size:new oe(g,v)},n.set(a,u),a.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let h=0;for(let f=0;f<A.length;f++)h+=A[f];let d=a.morphTargetsRelative?1:1-h;o.getUniforms().setValue(r,"morphTargetBaseInfluence",d),o.getUniforms().setValue(r,"morphTargetInfluences",A)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Fc(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,A=a.geometry,l=e.get(a,A);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let c=a.skeleton;i.get(c)!==o&&(c.update(),i.set(c,o))}return l},dispose:function(){i=new WeakMap}}}var Qr=class extends yt{constructor(e,t,n,i,s,a,o,A,l,c=1026){if(c!==Wi&&c!==mi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Wi&&(n=Gn),n===void 0&&c===mi&&(n=fi),super(null,i,s,a,o,A,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bt,this.minFilter=A!==void 0?A:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wl=new yt,UA=new Qr(1,1),Sl=new Xr,bl=new Ha,El=new Zr,NA=[],OA=[],BA=new Float32Array(16),FA=new Float32Array(9),zA=new Float32Array(4);function Pi(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=NA[i];if(s===void 0&&(s=new Float32Array(i),NA[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function tt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function nt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function us(r,e){let t=OA[e];t===void 0&&(t=new Int32Array(e),OA[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function zc(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Hc(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tt(t,e))return;r.uniform2fv(this.addr,e),nt(t,e)}}function kc(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tt(t,e))return;r.uniform3fv(this.addr,e),nt(t,e)}}function Gc(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tt(t,e))return;r.uniform4fv(this.addr,e),nt(t,e)}}function Vc(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(tt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),nt(t,e)}else{if(tt(t,n))return;zA.set(n),r.uniformMatrix2fv(this.addr,!1,zA),nt(t,n)}}function Wc(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(tt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),nt(t,e)}else{if(tt(t,n))return;FA.set(n),r.uniformMatrix3fv(this.addr,!1,FA),nt(t,n)}}function Xc(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(tt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),nt(t,e)}else{if(tt(t,n))return;BA.set(n),r.uniformMatrix4fv(this.addr,!1,BA),nt(t,n)}}function jc(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function qc(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tt(t,e))return;r.uniform2iv(this.addr,e),nt(t,e)}}function Yc(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tt(t,e))return;r.uniform3iv(this.addr,e),nt(t,e)}}function Zc(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tt(t,e))return;r.uniform4iv(this.addr,e),nt(t,e)}}function Jc(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Kc(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tt(t,e))return;r.uniform2uiv(this.addr,e),nt(t,e)}}function Qc(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tt(t,e))return;r.uniform3uiv(this.addr,e),nt(t,e)}}function $c(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tt(t,e))return;r.uniform4uiv(this.addr,e),nt(t,e)}}function eh(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(UA.compareFunction=vl,s=UA):s=wl,t.setTexture2D(e||s,i)}function th(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||bl,i)}function nh(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||El,i)}function ih(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Sl,i)}function rh(r,e){r.uniform1fv(this.addr,e)}function sh(r,e){let t=Pi(e,this.size,2);r.uniform2fv(this.addr,t)}function ah(r,e){let t=Pi(e,this.size,3);r.uniform3fv(this.addr,t)}function oh(r,e){let t=Pi(e,this.size,4);r.uniform4fv(this.addr,t)}function Ah(r,e){let t=Pi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function lh(r,e){let t=Pi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ch(r,e){let t=Pi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function hh(r,e){r.uniform1iv(this.addr,e)}function uh(r,e){r.uniform2iv(this.addr,e)}function dh(r,e){r.uniform3iv(this.addr,e)}function ph(r,e){r.uniform4iv(this.addr,e)}function fh(r,e){r.uniform1uiv(this.addr,e)}function mh(r,e){r.uniform2uiv(this.addr,e)}function gh(r,e){r.uniform3uiv(this.addr,e)}function vh(r,e){r.uniform4uiv(this.addr,e)}function _h(r,e,t){let n=this.cache,i=e.length,s=us(t,i);tt(n,s)||(r.uniform1iv(this.addr,s),nt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||wl,s[a])}function yh(r,e,t){let n=this.cache,i=e.length,s=us(t,i);tt(n,s)||(r.uniform1iv(this.addr,s),nt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||bl,s[a])}function xh(r,e,t){let n=this.cache,i=e.length,s=us(t,i);tt(n,s)||(r.uniform1iv(this.addr,s),nt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||El,s[a])}function Mh(r,e,t){let n=this.cache,i=e.length,s=us(t,i);tt(n,s)||(r.uniform1iv(this.addr,s),nt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Sl,s[a])}var Va=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return zc;case 35664:return Hc;case 35665:return kc;case 35666:return Gc;case 35674:return Vc;case 35675:return Wc;case 35676:return Xc;case 5124:case 35670:return jc;case 35667:case 35671:return qc;case 35668:case 35672:return Yc;case 35669:case 35673:return Zc;case 5125:return Jc;case 36294:return Kc;case 36295:return Qc;case 36296:return $c;case 35678:case 36198:case 36298:case 36306:case 35682:return eh;case 35679:case 36299:case 36307:return th;case 35680:case 36300:case 36308:case 36293:return nh;case 36289:case 36303:case 36311:case 36292:return ih}}(t.type)}},Wa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return rh;case 35664:return sh;case 35665:return ah;case 35666:return oh;case 35674:return Ah;case 35675:return lh;case 35676:return ch;case 5124:case 35670:return hh;case 35667:case 35671:return uh;case 35668:case 35672:return dh;case 35669:case 35673:return ph;case 5125:return fh;case 36294:return mh;case 36295:return gh;case 36296:return vh;case 35678:case 36198:case 36298:case 36306:case 35682:return _h;case 35679:case 36299:case 36307:return yh;case 35680:case 36300:case 36308:case 36293:return xh;case 36289:case 36303:case 36311:case 36292:return Mh}}(t.type)}},Xa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Js=/(\w+)(\])?(\[|\.)?/g;function HA(r,e){r.seq.push(e),r.map[e.id]=e}function wh(r,e,t){let n=r.name,i=n.length;for(Js.lastIndex=0;;){let s=Js.exec(n),a=Js.lastIndex,o=s[1],A=s[2]==="]",l=s[3];if(A&&(o|=0),l===void 0||l==="["&&a+2===i){HA(t,l===void 0?new Va(o,r,e):new Wa(o,r,e));break}{let c=t.map[o];c===void 0&&(c=new Xa(o),HA(t,c)),t=c}}}var ui=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);wh(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],A=n[o.id];A.needsUpdate!==!1&&o.setValue(e,A.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function kA(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Sh=37297,bh=0;function GA(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+function(o,A){let l=o.split(`
`),c=[],u=Math.max(A-6,0),h=Math.min(A+6,l.length);for(let d=u;d<h;d++){let f=d+1;c.push(`${f===A?">":" "} ${f}: ${l[d]}`)}return c.join(`
`)}(r.getShaderSource(e),a)}return i}function Eh(r,e){let t=function(n){let i=ze.getPrimaries(ze.workingColorSpace),s=ze.getPrimaries(n),a;switch(i===s?a="":i===kr&&s===Hr?a="LinearDisplayP3ToLinearSRGB":i===Hr&&s===kr&&(a="LinearSRGBToLinearDisplayP3"),n){case En:case hs:return[a,"LinearTransferOETF"];case At:case Bo:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}}(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Th(r,e){let t;switch(e){case $l:t="Linear";break;case ec:t="Reinhard";break;case tc:t="Cineon";break;case nc:t="ACESFilmic";break;case rc:t="AgX";break;case Ei:t="Neutral";break;case ic:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wr=new b;function Ph(){return ze.getLuminanceCoefficients(wr),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${wr.x.toFixed(4)}, ${wr.y.toFixed(4)}, ${wr.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fi(r){return r!==""}function VA(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function WA(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rh=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(r){return r.replace(Rh,Dh)}var Ch=new Map;function Dh(r,e){let t=Ce[e];if(t===void 0){let n=Ch.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return ja(t)}var Ih=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function XA(r){return r.replace(Ih,Lh)}function Lh(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function jA(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Uh(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,A=function(G){let F="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===sl?F="SHADOWMAP_TYPE_PCF":G.shadowMapType===bi?F="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===tn&&(F="SHADOWMAP_TYPE_VSM"),F}(t),l=function(G){let F="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case di:case pi:F="ENVMAP_TYPE_CUBE";break;case cs:F="ENVMAP_TYPE_CUBE_UV"}return F}(t),c=function(G){let F="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===pi&&(F="ENVMAP_MODE_REFRACTION"),F}(t),u=function(G){let F="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case al:F="ENVMAP_BLENDING_MULTIPLY";break;case Kl:F="ENVMAP_BLENDING_MIX";break;case Ql:F="ENVMAP_BLENDING_ADD"}return F}(t),h=function(G){let F=G.envMapCubeUVHeight;if(F===null)return null;let X=Math.log2(F)-2,V=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:V,maxMip:X}}(t),d=function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fi).join(`
`)}(t),f=function(G){let F=[];for(let X in G){let V=G[X];V!==!1&&F.push("#define "+X+" "+V)}return F.join(`
`)}(s),y=i.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fi).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fi).join(`
`),p.length>0&&(p+=`
`)):(m=[jA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fi).join(`
`),p=[jA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vn?"#define TONE_MAPPING":"",t.toneMapping!==vn?Ce.tonemapping_pars_fragment:"",t.toneMapping!==vn?Th("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,Eh("linearToOutputTexel",t.outputColorSpace),Ph(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fi).join(`
`)),a=ja(a),a=VA(a,t),a=WA(a,t),o=ja(o),o=VA(o,t),o=WA(o,t),a=XA(a),o=XA(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===cA?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let g=_+m+a,v=_+p+o,E=kA(i,i.VERTEX_SHADER,g),S=kA(i,i.FRAGMENT_SHADER,v);function P(G){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(y).trim(),X=i.getShaderInfoLog(E).trim(),V=i.getShaderInfoLog(S).trim(),N=!0,q=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,E,S);else{let te=GA(i,E,"vertex"),ie=GA(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+F+`
`+te+`
`+ie)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):X!==""&&V!==""||(q=!1);q&&(G.diagnostics={runnable:N,programLog:F,vertexShader:{log:X,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(E),i.deleteShader(S),U=new ui(i,y),I=function(F,X){let V={},N=F.getProgramParameter(X,F.ACTIVE_ATTRIBUTES);for(let q=0;q<N;q++){let te=F.getActiveAttrib(X,q),ie=te.name,Ae=1;te.type===F.FLOAT_MAT2&&(Ae=2),te.type===F.FLOAT_MAT3&&(Ae=3),te.type===F.FLOAT_MAT4&&(Ae=4),V[ie]={type:te.type,location:F.getAttribLocation(X,ie),locationSize:Ae}}return V}(i,y)}let U,I;i.attachShader(y,E),i.attachShader(y,S),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y),this.getUniforms=function(){return U===void 0&&P(this),U},this.getAttributes=function(){return I===void 0&&P(this),I};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(y,Sh)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bh++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=S,this}var Nh=0,qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ya(e),t.set(e,n)),n}},Ya=class{constructor(e){this.id=Nh++,this.code=e,this.usedTimes=0}};function Oh(r,e,t,n,i,s,a){let o=new jr,A=new qa,l=new Set,c=[],u=i.logarithmicDepthBuffer,h=i.reverseDepthBuffer,d=i.vertexTextures,f=i.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,_,g,v,E){let S=v.fog,P=E.geometry,U=p.isMeshStandardMaterial?v.environment:null,I=(p.isMeshStandardMaterial?t:e).get(p.envMap||U),z=I&&I.mapping===cs?I.image.height:null,G=y[p.type];p.precision!==null&&(f=i.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let F=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,X=F!==void 0?F.length:0,V,N,q,te,ie=0;if(P.morphAttributes.position!==void 0&&(ie=1),P.morphAttributes.normal!==void 0&&(ie=2),P.morphAttributes.color!==void 0&&(ie=3),G){let Ri=Gt[G];V=Ri.vertexShader,N=Ri.fragmentShader}else V=p.vertexShader,N=p.fragmentShader,A.update(p),q=A.getVertexShaderID(p),te=A.getFragmentShaderID(p);let Ae=r.getRenderTarget(),he=E.isInstancedMesh===!0,re=E.isBatchedMesh===!0,se=!!p.map,me=!!p.matcap,de=!!I,R=!!p.aoMap,x=!!p.lightMap,O=!!p.bumpMap,j=!!p.normalMap,T=!!p.displacementMap,C=!!p.emissiveMap,M=!!p.metalnessMap,L=!!p.roughnessMap,D=p.anisotropy>0,K=p.clearcoat>0,H=p.dispersion>0,$=p.iridescence>0,ae=p.sheen>0,ee=p.transmission>0,k=D&&!!p.anisotropyMap,Y=K&&!!p.clearcoatMap,Q=K&&!!p.clearcoatNormalMap,ce=K&&!!p.clearcoatRoughnessMap,Me=$&&!!p.iridescenceMap,ye=$&&!!p.iridescenceThicknessMap,fe=ae&&!!p.sheenColorMap,Re=ae&&!!p.sheenRoughnessMap,Fe=!!p.specularMap,He=!!p.specularColorMap,pe=!!p.specularIntensityMap,xe=ee&&!!p.transmissionMap,Ie=ee&&!!p.thicknessMap,ln=!!p.gradientMap,Dt=!!p.alphaMap,ct=p.alphaTest>0,Zt=!!p.alphaHash,Tn=!!p.extensions,B=vn;p.toneMapped&&(Ae!==null&&Ae.isXRRenderTarget!==!0||(B=r.toneMapping));let Pn={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:V,fragmentShader:N,defines:p.defines,customVertexShaderID:q,customFragmentShaderID:te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:re,batchingColor:re&&E._colorsTexture!==null,instancing:he,instancingColor:he&&E.instanceColor!==null,instancingMorph:he&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ae===null?r.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:En,alphaToCoverage:!!p.alphaToCoverage,map:se,matcap:me,envMap:de,envMapMode:de&&I.mapping,envMapCubeUVHeight:z,aoMap:R,lightMap:x,bumpMap:O,normalMap:j,displacementMap:d&&T,emissiveMap:C,normalMapObjectSpace:j&&p.normalMapType===1,normalMapTangentSpace:j&&p.normalMapType===0,metalnessMap:M,roughnessMap:L,anisotropy:D,anisotropyMap:k,clearcoat:K,clearcoatMap:Y,clearcoatNormalMap:Q,clearcoatRoughnessMap:ce,dispersion:H,iridescence:$,iridescenceMap:Me,iridescenceThicknessMap:ye,sheen:ae,sheenColorMap:fe,sheenRoughnessMap:Re,specularMap:Fe,specularColorMap:He,specularIntensityMap:pe,transmission:ee,transmissionMap:xe,thicknessMap:Ie,gradientMap:ln,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ct,alphaHash:Zt,combine:p.combine,mapUv:se&&m(p.map.channel),aoMapUv:R&&m(p.aoMap.channel),lightMapUv:x&&m(p.lightMap.channel),bumpMapUv:O&&m(p.bumpMap.channel),normalMapUv:j&&m(p.normalMap.channel),displacementMapUv:T&&m(p.displacementMap.channel),emissiveMapUv:C&&m(p.emissiveMap.channel),metalnessMapUv:M&&m(p.metalnessMap.channel),roughnessMapUv:L&&m(p.roughnessMap.channel),anisotropyMapUv:k&&m(p.anisotropyMap.channel),clearcoatMapUv:Y&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:Q&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&m(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:Re&&m(p.sheenRoughnessMap.channel),specularMapUv:Fe&&m(p.specularMap.channel),specularColorMapUv:He&&m(p.specularColorMap.channel),specularIntensityMapUv:pe&&m(p.specularIntensityMap.channel),transmissionMapUv:xe&&m(p.transmissionMap.channel),thicknessMapUv:Ie&&m(p.thicknessMap.channel),alphaMapUv:Dt&&m(p.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(j||D),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!P.attributes.uv&&(se||Dt),fog:!!S,useFog:p.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:E.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:B,decodeVideoTexture:se&&p.map.isVideoTexture===!0&&ze.getTransfer(p.map.colorSpace)===Xe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===mt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Tn&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tn&&p.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Pn.vertexUv1s=l.has(1),Pn.vertexUv2s=l.has(2),Pn.vertexUv3s=l.has(3),l.clear(),Pn},getProgramCacheKey:function(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let g in p.defines)_.push(g),_.push(p.defines[g]);return p.isRawShaderMaterial===!1&&(function(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}(_,p),function(g,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.alphaToCoverage&&o.enable(20),g.push(o.mask)}(_,p),_.push(r.outputColorSpace)),_.push(p.customProgramCacheKey),_.join()},getUniforms:function(p){let _=y[p.type],g;if(_){let v=Gt[_];g=xc.clone(v.uniforms)}else g=p.uniforms;return g},acquireProgram:function(p,_){let g;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.cacheKey===_){g=S,++g.usedTimes;break}}return g===void 0&&(g=new Uh(r,_,p,s),c.push(g)),g},releaseProgram:function(p){if(--p.usedTimes==0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),p.destroy()}},releaseShaderCache:function(p){A.remove(p)},programs:c,dispose:function(){A.dispose()}}}function Bh(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Fh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function qA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function YA(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,A,l,c,u){let h=r[e];return h===void 0?(h={id:a.id,object:a,geometry:o,material:A,groupOrder:l,renderOrder:a.renderOrder,z:c,group:u},r[e]=h):(h.id=a.id,h.object=a,h.geometry=o,h.material=A,h.groupOrder=l,h.renderOrder=a.renderOrder,h.z=c,h.group=u),e++,h}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,A,l,c,u){let h=s(a,o,A,l,c,u);A.transmission>0?n.push(h):A.transparent===!0?i.push(h):t.push(h)},unshift:function(a,o,A,l,c,u){let h=s(a,o,A,l,c,u);A.transmission>0?n.unshift(h):A.transparent===!0?i.unshift(h):t.unshift(h)},finish:function(){for(let a=e,o=r.length;a<o;a++){let A=r[a];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Fh),n.length>1&&n.sort(o||qA),i.length>1&&i.sort(o||qA)}}}function zh(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new YA,r.set(e,[i])):t>=n.length?(i=new YA,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Hh(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new Ue};break;case"SpotLight":t={position:new b,direction:new b,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new b,halfWidth:new b,halfHeight:new b}}return r[e.id]=t,t}}}var kh=0;function Gh(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Vh(r){let e=new Hh,t=function(){let o={};return{get:function(A){if(o[A.id]!==void 0)return o[A.id];let l;switch(A.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[A.id]=l,l}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new b);let i=new b,s=new Pe,a=new Pe;return{setup:function(o){let A=0,l=0,c=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,h=0,d=0,f=0,y=0,m=0,p=0,_=0,g=0,v=0,E=0;o.sort(Gh);for(let P=0,U=o.length;P<U;P++){let I=o[P],z=I.color,G=I.intensity,F=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)A+=z.r*G,l+=z.g*G,c+=z.b*G;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],G);E++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let N=I.shadow,q=t.get(I);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,n.directionalShadow[u]=q,n.directionalShadowMap[u]=X,n.directionalShadowMatrix[u]=I.shadow.matrix,m++}n.directional[u]=V,u++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(z).multiplyScalar(G),V.distance=F,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[d]=V;let N=I.shadow;if(I.map&&(n.spotLightMap[g]=I.map,g++,N.updateMatrices(I),I.castShadow&&v++),n.spotLightMatrix[d]=N.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,n.spotShadow[d]=q,n.spotShadowMap[d]=X,_++}d++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(z).multiplyScalar(G),V.halfWidth.set(.5*I.width,0,0),V.halfHeight.set(0,.5*I.height,0),n.rectArea[f]=V,f++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let N=I.shadow,q=t.get(I);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,q.shadowCameraNear=N.camera.near,q.shadowCameraFar=N.camera.far,n.pointShadow[h]=q,n.pointShadowMap[h]=X,n.pointShadowMatrix[h]=I.shadow.matrix,p++}n.point[h]=V,h++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(G),V.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[y]=V,y++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=l,n.ambient[2]=c;let S=n.hash;S.directionalLength===u&&S.pointLength===h&&S.spotLength===d&&S.rectAreaLength===f&&S.hemiLength===y&&S.numDirectionalShadows===m&&S.numPointShadows===p&&S.numSpotShadows===_&&S.numSpotMaps===g&&S.numLightProbes===E||(n.directional.length=u,n.spot.length=d,n.rectArea.length=f,n.point.length=h,n.hemi.length=y,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=p,n.pointShadowMap.length=p,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=p,n.spotLightMatrix.length=_+g-v,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=E,S.directionalLength=u,S.pointLength=h,S.spotLength=d,S.rectAreaLength=f,S.hemiLength=y,S.numDirectionalShadows=m,S.numPointShadows=p,S.numSpotShadows=_,S.numSpotMaps=g,S.numLightProbes=E,n.version=kh++)},setupView:function(o,A){let l=0,c=0,u=0,h=0,d=0,f=A.matrixWorldInverse;for(let y=0,m=o.length;y<m;y++){let p=o[y];if(p.isDirectionalLight){let _=n.directional[l];_.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(f),l++}else if(p.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(p.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(f),u++}else if(p.isRectAreaLight){let _=n.rectArea[h];_.position.setFromMatrixPosition(p.matrixWorld),_.position.applyMatrix4(f),a.identity(),s.copy(p.matrixWorld),s.premultiply(f),a.extractRotation(s),_.halfWidth.set(.5*p.width,0,0),_.halfHeight.set(0,.5*p.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),h++}else if(p.isPointLight){let _=n.point[c];_.position.setFromMatrixPosition(p.matrixWorld),_.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(p.matrixWorld),_.direction.transformDirection(f),d++}}},state:n}}function ZA(r){let e=new Vh(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Wh(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new ZA(r),e.set(t,[s])):n>=i.length?(s=new ZA(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var Za=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ja=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xh(r,e,t){let n=new yi,i=new oe,s=new oe,a=new Ge,o=new Za({depthPacking:3201}),A=new Ja,l={},c=t.maxTextureSize,u={[yn]:mt,[mt]:yn,2:2},h=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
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
}`}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let f=new Ke;f.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ke(f,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let p=this.type;function _(S,P){let U=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new an(i.x,i.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(P,null,U,h,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(P,null,U,d,y,null)}function g(S,P,U,I){let z=null,G=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(G!==void 0)z=G;else if(z=U.isPointLight===!0?A:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let F=z.uuid,X=P.uuid,V=l[F];V===void 0&&(V={},l[F]=V);let N=V[X];N===void 0&&(N=z.clone(),V[X]=N,P.addEventListener("dispose",E)),z=N}return z.visible=P.visible,z.wireframe=P.wireframe,z.side=I===tn?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],z.alphaMap=P.alphaMap,z.alphaTest=P.alphaTest,z.map=P.map,z.clipShadows=P.clipShadows,z.clippingPlanes=P.clippingPlanes,z.clipIntersection=P.clipIntersection,z.displacementMap=P.displacementMap,z.displacementScale=P.displacementScale,z.displacementBias=P.displacementBias,z.wireframeLinewidth=P.wireframeLinewidth,z.linewidth=P.linewidth,U.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(r.properties.get(z).light=U),z}function v(S,P,U,I,z){if(S.visible===!1)return;if(S.layers.test(P.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===tn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let F=e.update(S),X=S.material;if(Array.isArray(X)){let V=F.groups;for(let N=0,q=V.length;N<q;N++){let te=V[N],ie=X[te.materialIndex];if(ie&&ie.visible){let Ae=g(S,ie,I,z);S.onBeforeShadow(r,S,P,U,F,Ae,te),r.renderBufferDirect(U,null,F,Ae,S,te),S.onAfterShadow(r,S,P,U,F,Ae,te)}}}else if(X.visible){let V=g(S,X,I,z);S.onBeforeShadow(r,S,P,U,F,V,null),r.renderBufferDirect(U,null,F,V,S,null),S.onAfterShadow(r,S,P,U,F,V,null)}}let G=S.children;for(let F=0,X=G.length;F<X;F++)v(G[F],P,U,I,z)}function E(S){S.target.removeEventListener("dispose",E);for(let P in l){let U=l[P],I=S.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}this.render=function(S,P,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let I=r.getRenderTarget(),z=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),F=r.state;F.setBlending(0),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=p!==tn&&this.type===tn,V=p===tn&&this.type!==tn;for(let N=0,q=S.length;N<q;N++){let te=S[N],ie=te.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;i.copy(ie.mapSize);let Ae=ie.getFrameExtents();if(i.multiply(Ae),s.copy(ie.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/Ae.x),i.x=s.x*Ae.x,ie.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/Ae.y),i.y=s.y*Ae.y,ie.mapSize.y=s.y)),ie.map===null||X===!0||V===!0){let re=this.type!==tn?{minFilter:bt,magFilter:bt}:{};ie.map!==null&&ie.map.dispose(),ie.map=new an(i.x,i.y,re),ie.map.texture.name=te.name+".shadowMap",ie.camera.updateProjectionMatrix()}r.setRenderTarget(ie.map),r.clear();let he=ie.getViewportCount();for(let re=0;re<he;re++){let se=ie.getViewport(re);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),F.viewport(a),ie.updateMatrices(te,re),n=ie.getFrustum(),v(P,U,ie.camera,te,this.type)}ie.isPointLightShadow!==!0&&this.type===tn&&_(ie,U),ie.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(I,z,G)}}var jh={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function qh(r){let e=new function(){let M=!1,L=new Ge,D=null,K=new Ge(0,0,0,0);return{setMask:function(H){D===H||M||(r.colorMask(H,H,H,H),D=H)},setLocked:function(H){M=H},setClear:function(H,$,ae,ee,k){k===!0&&(H*=ee,$*=ee,ae*=ee),L.set(H,$,ae,ee),K.equals(L)===!1&&(r.clearColor(H,$,ae,ee),K.copy(L))},reset:function(){M=!1,D=null,K.set(-1,0,0,0)}}},t=new function(){let M=!1,L=!1,D=null,K=null,H=null;return{setReversed:function($){L=$},setTest:function($){$?me(r.DEPTH_TEST):de(r.DEPTH_TEST)},setMask:function($){D===$||M||(r.depthMask($),D=$)},setFunc:function($){if(L&&($=jh[$]),K!==$){switch($){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}K=$}},setLocked:function($){M=$},setClear:function($){H!==$&&(r.clearDepth($),H=$)},reset:function(){M=!1,D=null,K=null,H=null}}},n=new function(){let M=!1,L=null,D=null,K=null,H=null,$=null,ae=null,ee=null,k=null;return{setTest:function(Y){M||(Y?me(r.STENCIL_TEST):de(r.STENCIL_TEST))},setMask:function(Y){L===Y||M||(r.stencilMask(Y),L=Y)},setFunc:function(Y,Q,ce){D===Y&&K===Q&&H===ce||(r.stencilFunc(Y,Q,ce),D=Y,K=Q,H=ce)},setOp:function(Y,Q,ce){$===Y&&ae===Q&&ee===ce||(r.stencilOp(Y,Q,ce),$=Y,ae=Q,ee=ce)},setLocked:function(Y){M=Y},setClear:function(Y){k!==Y&&(r.clearStencil(Y),k=Y)},reset:function(){M=!1,L=null,D=null,K=null,H=null,$=null,ae=null,ee=null,k=null}}},i=new WeakMap,s=new WeakMap,a={},o={},A=new WeakMap,l=[],c=null,u=!1,h=null,d=null,f=null,y=null,m=null,p=null,_=null,g=new Ue(0,0,0),v=0,E=!1,S=null,P=null,U=null,I=null,z=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=X>=2);let N=null,q={},te=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),Ae=new Ge().fromArray(te),he=new Ge().fromArray(ie);function re(M,L,D,K){let H=new Uint8Array(4),$=r.createTexture();r.bindTexture(M,$),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ae=0;ae<D;ae++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(L,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,H):r.texImage2D(L+ae,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,H);return $}let se={};function me(M){a[M]!==!0&&(r.enable(M),a[M]=!0)}function de(M){a[M]!==!1&&(r.disable(M),a[M]=!1)}se[r.TEXTURE_2D]=re(r.TEXTURE_2D,r.TEXTURE_2D,1),se[r.TEXTURE_CUBE_MAP]=re(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[r.TEXTURE_2D_ARRAY]=re(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),se[r.TEXTURE_3D]=re(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),t.setClear(1),n.setClear(0),me(r.DEPTH_TEST),t.setFunc(3),j(!1),T(1),me(r.CULL_FACE),O(0);let R={[zn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};R[103]=r.MIN,R[104]=r.MAX;let x={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[ra]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[sa]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function O(M,L,D,K,H,$,ae,ee,k,Y){if(M!==0){if(u===!1&&(me(r.BLEND),u=!0),M===5)H=H||L,$=$||D,ae=ae||K,L===d&&H===m||(r.blendEquationSeparate(R[L],R[H]),d=L,m=H),D===f&&K===y&&$===p&&ae===_||(r.blendFuncSeparate(x[D],x[K],x[$],x[ae]),f=D,y=K,p=$,_=ae),ee.equals(g)!==!1&&k===v||(r.blendColor(ee.r,ee.g,ee.b,k),g.copy(ee),v=k),h=M,E=!1;else if(M!==h||Y!==E){if(d===zn&&m===zn||(r.blendEquation(r.FUNC_ADD),d=zn,m=zn),Y)switch(M){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}f=null,y=null,p=null,_=null,g.set(0,0,0),v=0,h=M,E=Y}}else u===!0&&(de(r.BLEND),u=!1)}function j(M){S!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),S=M)}function T(M){M!==0?(me(r.CULL_FACE),M!==P&&(M===1?r.cullFace(r.BACK):M===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):de(r.CULL_FACE),P=M}function C(M,L,D){M?(me(r.POLYGON_OFFSET_FILL),I===L&&z===D||(r.polygonOffset(L,D),I=L,z=D)):de(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:t,stencil:n},enable:me,disable:de,bindFramebuffer:function(M,L){return o[M]!==L&&(r.bindFramebuffer(M,L),o[M]=L,M===r.DRAW_FRAMEBUFFER&&(o[r.FRAMEBUFFER]=L),M===r.FRAMEBUFFER&&(o[r.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(M,L){let D=l,K=!1;if(M){D=A.get(L),D===void 0&&(D=[],A.set(L,D));let H=M.textures;if(D.length!==H.length||D[0]!==r.COLOR_ATTACHMENT0){for(let $=0,ae=H.length;$<ae;$++)D[$]=r.COLOR_ATTACHMENT0+$;D.length=H.length,K=!0}}else D[0]!==r.BACK&&(D[0]=r.BACK,K=!0);K&&r.drawBuffers(D)},useProgram:function(M){return c!==M&&(r.useProgram(M),c=M,!0)},setBlending:O,setMaterial:function(M,L){M.side===2?de(r.CULL_FACE):me(r.CULL_FACE);let D=M.side===mt;L&&(D=!D),j(D),M.blending===1&&M.transparent===!1?O(0):O(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),t.setFunc(M.depthFunc),t.setTest(M.depthTest),t.setMask(M.depthWrite),e.setMask(M.colorWrite);let K=M.stencilWrite;n.setTest(K),K&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),C(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?me(r.SAMPLE_ALPHA_TO_COVERAGE):de(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:j,setCullFace:T,setLineWidth:function(M){M!==U&&(F&&r.lineWidth(M),U=M)},setPolygonOffset:C,setScissorTest:function(M){M?me(r.SCISSOR_TEST):de(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+G-1),N!==M&&(r.activeTexture(M),N=M)},bindTexture:function(M,L,D){D===void 0&&(D=N===null?r.TEXTURE0+G-1:N);let K=q[D];K===void 0&&(K={type:void 0,texture:void 0},q[D]=K),K.type===M&&K.texture===L||(N!==D&&(r.activeTexture(D),N=D),r.bindTexture(M,L||se[M]),K.type=M,K.texture=L)},unbindTexture:function(){let M=q[N];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,L){let D=s.get(L);D===void 0&&(D=new WeakMap,s.set(L,D));let K=D.get(M);K===void 0&&(K=r.getUniformBlockIndex(L,M.name),D.set(M,K))},uniformBlockBinding:function(M,L){let D=s.get(L).get(M);i.get(L)!==D&&(r.uniformBlockBinding(L,D,M.__bindingPointIndex),i.set(L,D))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){Ae.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),Ae.copy(M))},viewport:function(M){he.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),he.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),a={},N=null,q={},o={},A=new WeakMap,l=[],c=null,u=!1,h=null,d=null,f=null,y=null,m=null,p=null,_=null,g=new Ue(0,0,0),v=0,E=!1,S=null,P=null,U=null,I=null,z=null,Ae.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),e.reset(),t.reset(),n.reset()}}}function JA(r,e,t,n){let i=function(s){switch(s){case sn:case Al:return{byteLength:1,components:1};case Vi:case ll:case Qi:return{byteLength:2,components:1};case Io:case Lo:return{byteLength:2,components:4};case Gn:case Do:case rn:return{byteLength:4,components:1};case cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}(n);switch(t){case hl:case dl:return r*e;case pl:return r*e*2;case fl:case Uo:return r*e/i.components*i.byteLength;case ml:case No:return r*e*2/i.components*i.byteLength;case ul:return r*e*3/i.components*i.byteLength;case Ft:case Oo:return r*e*4/i.components*i.byteLength;case Dr:case Ir:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Ur:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ha:case da:return Math.max(r,16)*Math.max(e,8)/4;case ca:case ua:return Math.max(r,8)*Math.max(e,8)/2;case pa:case fa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case _a:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ya:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case xa:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case wa:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ba:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Nr:case Da:case Ia:return Math.ceil(r/4)*Math.ceil(e/4)*16;case gl:case La:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ua:case Na:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yh(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new oe,c=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,x){return d?new OffscreenCanvas(R,x):Vr("canvas")}function y(R,x,O){let j=1,T=de(R);if((T.width>O||T.height>O)&&(j=O/Math.max(T.width,T.height)),j<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let C=Math.floor(j*T.width),M=Math.floor(j*T.height);u===void 0&&(u=f(C,M));let L=x?f(C,M):u;return L.width=C,L.height=M,L.getContext("2d").drawImage(R,0,0,C,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+C+"x"+M+")."),L}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),R}return R}function m(R){return R.generateMipmaps&&R.minFilter!==bt&&R.minFilter!==Vt}function p(R){r.generateMipmap(R)}function _(R,x,O,j,T=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let C=x;if(x===r.RED&&(O===r.FLOAT&&(C=r.R32F),O===r.HALF_FLOAT&&(C=r.R16F),O===r.UNSIGNED_BYTE&&(C=r.R8)),x===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.R8UI),O===r.UNSIGNED_SHORT&&(C=r.R16UI),O===r.UNSIGNED_INT&&(C=r.R32UI),O===r.BYTE&&(C=r.R8I),O===r.SHORT&&(C=r.R16I),O===r.INT&&(C=r.R32I)),x===r.RG&&(O===r.FLOAT&&(C=r.RG32F),O===r.HALF_FLOAT&&(C=r.RG16F),O===r.UNSIGNED_BYTE&&(C=r.RG8)),x===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.RG8UI),O===r.UNSIGNED_SHORT&&(C=r.RG16UI),O===r.UNSIGNED_INT&&(C=r.RG32UI),O===r.BYTE&&(C=r.RG8I),O===r.SHORT&&(C=r.RG16I),O===r.INT&&(C=r.RG32I)),x===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.RGB8UI),O===r.UNSIGNED_SHORT&&(C=r.RGB16UI),O===r.UNSIGNED_INT&&(C=r.RGB32UI),O===r.BYTE&&(C=r.RGB8I),O===r.SHORT&&(C=r.RGB16I),O===r.INT&&(C=r.RGB32I)),x===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(C=r.RGBA16UI),O===r.UNSIGNED_INT&&(C=r.RGBA32UI),O===r.BYTE&&(C=r.RGBA8I),O===r.SHORT&&(C=r.RGBA16I),O===r.INT&&(C=r.RGBA32I)),x===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(C=r.RGB9_E5),x===r.RGBA){let M=T?zr:ze.getTransfer(j);O===r.FLOAT&&(C=r.RGBA32F),O===r.HALF_FLOAT&&(C=r.RGBA16F),O===r.UNSIGNED_BYTE&&(C=M===Xe?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(C=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(C=r.RGB5_A1)}return C!==r.R16F&&C!==r.R32F&&C!==r.RG16F&&C!==r.RG32F&&C!==r.RGBA16F&&C!==r.RGBA32F||e.get("EXT_color_buffer_float"),C}function g(R,x){let O;return R?x===null||x===Gn||x===fi?O=r.DEPTH24_STENCIL8:x===rn?O=r.DEPTH32F_STENCIL8:x===Vi&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Gn||x===fi?O=r.DEPTH_COMPONENT24:x===rn?O=r.DEPTH_COMPONENT32F:x===Vi&&(O=r.DEPTH_COMPONENT16),O}function v(R,x){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==bt&&R.minFilter!==Vt?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function E(R){let x=R.target;x.removeEventListener("dispose",E),function(O){let j=n.get(O);if(j.__webglInit===void 0)return;let T=O.source,C=h.get(T);if(C){let M=C[j.__cacheKey];M.usedTimes--,M.usedTimes===0&&P(O),Object.keys(C).length===0&&h.delete(T)}n.remove(O)}(x),x.isVideoTexture&&c.delete(x)}function S(R){let x=R.target;x.removeEventListener("dispose",S),function(O){let j=n.get(O);if(O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(j.__webglFramebuffer[C]))for(let M=0;M<j.__webglFramebuffer[C].length;M++)r.deleteFramebuffer(j.__webglFramebuffer[C][M]);else r.deleteFramebuffer(j.__webglFramebuffer[C]);j.__webglDepthbuffer&&r.deleteRenderbuffer(j.__webglDepthbuffer[C])}else{if(Array.isArray(j.__webglFramebuffer))for(let C=0;C<j.__webglFramebuffer.length;C++)r.deleteFramebuffer(j.__webglFramebuffer[C]);else r.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&r.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&r.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let C=0;C<j.__webglColorRenderbuffer.length;C++)j.__webglColorRenderbuffer[C]&&r.deleteRenderbuffer(j.__webglColorRenderbuffer[C]);j.__webglDepthRenderbuffer&&r.deleteRenderbuffer(j.__webglDepthRenderbuffer)}let T=O.textures;for(let C=0,M=T.length;C<M;C++){let L=n.get(T[C]);L.__webglTexture&&(r.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(T[C])}n.remove(O)}(x)}function P(R){let x=n.get(R);r.deleteTexture(x.__webglTexture);let O=R.source;delete h.get(O)[x.__cacheKey],a.memory.textures--}let U=0;function I(R,x){let O=n.get(R);if(R.isVideoTexture&&function(j){let T=a.render.frame;c.get(j)!==T&&(c.set(j,T),j.update())}(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void N(O,R,x);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+x)}let z={[Aa]:r.REPEAT,[Gi]:r.CLAMP_TO_EDGE,[la]:r.MIRRORED_REPEAT},G={[bt]:r.NEAREST,[sc]:r.NEAREST_MIPMAP_NEAREST,[ir]:r.NEAREST_MIPMAP_LINEAR,[Vt]:r.LINEAR,[xs]:r.LINEAR_MIPMAP_NEAREST,[li]:r.LINEAR_MIPMAP_LINEAR},F={512:r.NEVER,519:r.ALWAYS,513:r.LESS,[vl]:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function X(R,x){if(x.type!==rn||e.has("OES_texture_float_linear")!==!1||x.magFilter!==Vt&&x.magFilter!==xs&&x.magFilter!==ir&&x.magFilter!==li&&x.minFilter!==Vt&&x.minFilter!==xs&&x.minFilter!==ir&&x.minFilter!==li||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,z[x.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,z[x.wrapT]),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,z[x.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,G[x.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,G[x.minFilter]),x.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,F[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===bt||x.minFilter!==ir&&x.minFilter!==li||x.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function V(R,x){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",E));let j=x.source,T=h.get(j);T===void 0&&(T={},h.set(j,T));let C=function(M){let L=[];return L.push(M.wrapS),L.push(M.wrapT),L.push(M.wrapR||0),L.push(M.magFilter),L.push(M.minFilter),L.push(M.anisotropy),L.push(M.internalFormat),L.push(M.format),L.push(M.type),L.push(M.generateMipmaps),L.push(M.premultiplyAlpha),L.push(M.flipY),L.push(M.unpackAlignment),L.push(M.colorSpace),L.join()}(x);if(C!==R.__cacheKey){T[C]===void 0&&(T[C]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),T[C].usedTimes++;let M=T[R.__cacheKey];M!==void 0&&(T[R.__cacheKey].usedTimes--,M.usedTimes===0&&P(x)),R.__cacheKey=C,R.__webglTexture=T[C].texture}return O}function N(R,x,O){let j=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=r.TEXTURE_3D);let T=V(R,x),C=x.source;t.bindTexture(j,R.__webglTexture,r.TEXTURE0+O);let M=n.get(C);if(C.version!==M.__version||T===!0){t.activeTexture(r.TEXTURE0+O);let L=ze.getPrimaries(ze.workingColorSpace),D=x.colorSpace===Ai?null:ze.getPrimaries(x.colorSpace),K=x.colorSpace===Ai||L===D?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let H=y(x.image,!1,i.maxTextureSize);H=me(x,H);let $=s.convert(x.format,x.colorSpace),ae=s.convert(x.type),ee,k=_(x.internalFormat,$,ae,x.colorSpace,x.isVideoTexture);X(j,x);let Y=x.mipmaps,Q=x.isVideoTexture!==!0,ce=M.__version===void 0||T===!0,Me=C.dataReady,ye=v(x,H);if(x.isDepthTexture)k=g(x.format===mi,x.type),ce&&(Q?t.texStorage2D(r.TEXTURE_2D,1,k,H.width,H.height):t.texImage2D(r.TEXTURE_2D,0,k,H.width,H.height,0,$,ae,null));else if(x.isDataTexture)if(Y.length>0){Q&&ce&&t.texStorage2D(r.TEXTURE_2D,ye,k,Y[0].width,Y[0].height);for(let fe=0,Re=Y.length;fe<Re;fe++)ee=Y[fe],Q?Me&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,ee.width,ee.height,$,ae,ee.data):t.texImage2D(r.TEXTURE_2D,fe,k,ee.width,ee.height,0,$,ae,ee.data);x.generateMipmaps=!1}else Q?(ce&&t.texStorage2D(r.TEXTURE_2D,ye,k,H.width,H.height),Me&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,H.width,H.height,$,ae,H.data)):t.texImage2D(r.TEXTURE_2D,0,k,H.width,H.height,0,$,ae,H.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Q&&ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,k,Y[0].width,Y[0].height,H.depth);for(let fe=0,Re=Y.length;fe<Re;fe++)if(ee=Y[fe],x.format!==Ft)if($!==null)if(Q){if(Me)if(x.layerUpdates.size>0){let Fe=JA(ee.width,ee.height,x.format,x.type);for(let He of x.layerUpdates){let pe=ee.data.subarray(He*Fe/ee.data.BYTES_PER_ELEMENT,(He+1)*Fe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,He,ee.width,ee.height,1,$,pe,0,0)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,H.depth,$,ee.data,0,0)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,fe,k,ee.width,ee.height,H.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Me&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,H.depth,$,ae,ee.data):t.texImage3D(r.TEXTURE_2D_ARRAY,fe,k,ee.width,ee.height,H.depth,0,$,ae,ee.data)}else{Q&&ce&&t.texStorage2D(r.TEXTURE_2D,ye,k,Y[0].width,Y[0].height);for(let fe=0,Re=Y.length;fe<Re;fe++)ee=Y[fe],x.format!==Ft?$!==null?Q?Me&&t.compressedTexSubImage2D(r.TEXTURE_2D,fe,0,0,ee.width,ee.height,$,ee.data):t.compressedTexImage2D(r.TEXTURE_2D,fe,k,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Me&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,ee.width,ee.height,$,ae,ee.data):t.texImage2D(r.TEXTURE_2D,fe,k,ee.width,ee.height,0,$,ae,ee.data)}else if(x.isDataArrayTexture)if(Q){if(ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,k,H.width,H.height,H.depth),Me)if(x.layerUpdates.size>0){let fe=JA(H.width,H.height,x.format,x.type);for(let Re of x.layerUpdates){let Fe=H.data.subarray(Re*fe/H.data.BYTES_PER_ELEMENT,(Re+1)*fe/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Re,H.width,H.height,1,$,ae,Fe)}x.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,$,ae,H.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,k,H.width,H.height,H.depth,0,$,ae,H.data);else if(x.isData3DTexture)Q?(ce&&t.texStorage3D(r.TEXTURE_3D,ye,k,H.width,H.height,H.depth),Me&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,$,ae,H.data)):t.texImage3D(r.TEXTURE_3D,0,k,H.width,H.height,H.depth,0,$,ae,H.data);else if(x.isFramebufferTexture){if(ce)if(Q)t.texStorage2D(r.TEXTURE_2D,ye,k,H.width,H.height);else{let fe=H.width,Re=H.height;for(let Fe=0;Fe<ye;Fe++)t.texImage2D(r.TEXTURE_2D,Fe,k,fe,Re,0,$,ae,null),fe>>=1,Re>>=1}}else if(Y.length>0){if(Q&&ce){let fe=de(Y[0]);t.texStorage2D(r.TEXTURE_2D,ye,k,fe.width,fe.height)}for(let fe=0,Re=Y.length;fe<Re;fe++)ee=Y[fe],Q?Me&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,$,ae,ee):t.texImage2D(r.TEXTURE_2D,fe,k,$,ae,ee);x.generateMipmaps=!1}else if(Q){if(ce){let fe=de(H);t.texStorage2D(r.TEXTURE_2D,ye,k,fe.width,fe.height)}Me&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,$,ae,H)}else t.texImage2D(r.TEXTURE_2D,0,k,$,ae,H);m(x)&&p(j),M.__version=C.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function q(R,x,O,j,T,C){let M=s.convert(O.format,O.colorSpace),L=s.convert(O.type),D=_(O.internalFormat,M,L,O.colorSpace);if(!n.get(x).__hasExternalTextures){let K=Math.max(1,x.width>>C),H=Math.max(1,x.height>>C);T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY?t.texImage3D(T,C,D,K,H,x.depth,0,M,L,null):t.texImage2D(T,C,D,K,H,0,M,L,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),se(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,T,n.get(O).__webglTexture,0,re(x)):(T===r.TEXTURE_2D||T>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&T<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,T,n.get(O).__webglTexture,C),t.bindFramebuffer(r.FRAMEBUFFER,null)}function te(R,x,O){if(r.bindRenderbuffer(r.RENDERBUFFER,R),x.depthBuffer){let j=x.depthTexture,T=j&&j.isDepthTexture?j.type:null,C=g(x.stencilBuffer,T),M=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=re(x);se(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,L,C,x.width,x.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,L,C,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,C,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,R)}else{let j=x.textures;for(let T=0;T<j.length;T++){let C=j[T],M=s.convert(C.format,C.colorSpace),L=s.convert(C.type),D=_(C.internalFormat,M,L,C.colorSpace),K=re(x);O&&se(x)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,K,D,x.width,x.height):se(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,K,D,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,D,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ie(R){let x=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let T=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",T)};j.addEventListener("dispose",T),x.__depthDisposeCallback=T}x.__boundDepthTexture=j}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(j,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,j),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(T.depthTexture).__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),I(T.depthTexture,0);let C=n.get(T.depthTexture).__webglTexture,M=re(T);if(T.depthTexture.format===Wi)se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0);else{if(T.depthTexture.format!==mi)throw new Error("Unknown depthTexture format");se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0)}})(x.__webglFramebuffer,R)}else if(O){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=r.createRenderbuffer(),te(x.__webglDepthbuffer[j],R,!1);else{let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=x.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,T,r.RENDERBUFFER,C)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),te(x.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,T=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,T),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,T)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Ae=[],he=[];function re(R){return Math.min(i.maxSamples,R.samples)}function se(R){let x=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function me(R,x){let O=R.colorSpace,j=R.format,T=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==En&&O!==Ai&&(ze.getTransfer(O)===Xe?j===Ft&&T===sn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function de(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=function(){let R=U;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),U+=1,R},this.resetTextureUnits=function(){U=0},this.setTexture2D=I,this.setTexture2DArray=function(R,x){let O=n.get(R);R.version>0&&O.__version!==R.version?N(O,R,x):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+x)},this.setTexture3D=function(R,x){let O=n.get(R);R.version>0&&O.__version!==R.version?N(O,R,x):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+x)},this.setTextureCube=function(R,x){let O=n.get(R);R.version>0&&O.__version!==R.version?function(j,T,C){if(T.image.length!==6)return;let M=V(j,T),L=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+C);let D=n.get(L);if(L.version!==D.__version||M===!0){t.activeTexture(r.TEXTURE0+C);let K=ze.getPrimaries(ze.workingColorSpace),H=T.colorSpace===Ai?null:ze.getPrimaries(T.colorSpace),$=T.colorSpace===Ai||K===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ae=T.isCompressedTexture||T.image[0].isCompressedTexture,ee=T.image[0]&&T.image[0].isDataTexture,k=[];for(let pe=0;pe<6;pe++)k[pe]=ae||ee?ee?T.image[pe].image:T.image[pe]:y(T.image[pe],!0,i.maxCubemapSize),k[pe]=me(T,k[pe]);let Y=k[0],Q=s.convert(T.format,T.colorSpace),ce=s.convert(T.type),Me=_(T.internalFormat,Q,ce,T.colorSpace),ye=T.isVideoTexture!==!0,fe=D.__version===void 0||M===!0,Re=L.dataReady,Fe,He=v(T,Y);if(X(r.TEXTURE_CUBE_MAP,T),ae){ye&&fe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,He,Me,Y.width,Y.height);for(let pe=0;pe<6;pe++){Fe=k[pe].mipmaps;for(let xe=0;xe<Fe.length;xe++){let Ie=Fe[xe];T.format!==Ft?Q!==null?ye?Re&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe,0,0,Ie.width,Ie.height,Q,Ie.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe,Me,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe,0,0,Ie.width,Ie.height,Q,ce,Ie.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe,Me,Ie.width,Ie.height,0,Q,ce,Ie.data)}}}else{if(Fe=T.mipmaps,ye&&fe){Fe.length>0&&He++;let pe=de(k[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,He,Me,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ee){ye?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,k[pe].width,k[pe].height,Q,ce,k[pe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Me,k[pe].width,k[pe].height,0,Q,ce,k[pe].data);for(let xe=0;xe<Fe.length;xe++){let Ie=Fe[xe].image[pe].image;ye?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe+1,0,0,Ie.width,Ie.height,Q,ce,Ie.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe+1,Me,Ie.width,Ie.height,0,Q,ce,Ie.data)}}else{ye?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Q,ce,k[pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Me,Q,ce,k[pe]);for(let xe=0;xe<Fe.length;xe++){let Ie=Fe[xe];ye?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe+1,0,0,Q,ce,Ie.image[pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe+1,Me,Q,ce,Ie.image[pe])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),D.__version=L.version,T.onUpdate&&T.onUpdate(T)}j.__version=T.version}(O,R,x):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+x)},this.rebindTextures=function(R,x,O){let j=n.get(R);x!==void 0&&q(j.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&ie(R)},this.setupRenderTarget=function(R){let x=R.texture,O=n.get(R),j=n.get(x);R.addEventListener("dispose",S);let T=R.textures,C=R.isWebGLCubeRenderTarget===!0,M=T.length>1;if(M||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=x.version,a.memory.textures++),C){O.__webglFramebuffer=[];for(let L=0;L<6;L++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[L]=[];for(let D=0;D<x.mipmaps.length;D++)O.__webglFramebuffer[L][D]=r.createFramebuffer()}else O.__webglFramebuffer[L]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let L=0;L<x.mipmaps.length;L++)O.__webglFramebuffer[L]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(M)for(let L=0,D=T.length;L<D;L++){let K=n.get(T[L]);K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&se(R)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let L=0;L<T.length;L++){let D=T[L];O.__webglColorRenderbuffer[L]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[L]);let K=s.convert(D.format,D.colorSpace),H=s.convert(D.type),$=_(D.internalFormat,K,H,D.colorSpace,R.isXRRenderTarget===!0),ae=re(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,$,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+L,r.RENDERBUFFER,O.__webglColorRenderbuffer[L])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),te(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(C){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),X(r.TEXTURE_CUBE_MAP,x);for(let L=0;L<6;L++)if(x.mipmaps&&x.mipmaps.length>0)for(let D=0;D<x.mipmaps.length;D++)q(O.__webglFramebuffer[L][D],R,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,D);else q(O.__webglFramebuffer[L],R,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);m(x)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(M){for(let L=0,D=T.length;L<D;L++){let K=T[L],H=n.get(K);t.bindTexture(r.TEXTURE_2D,H.__webglTexture),X(r.TEXTURE_2D,K),q(O.__webglFramebuffer,R,K,r.COLOR_ATTACHMENT0+L,r.TEXTURE_2D,0),m(K)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let L=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,j.__webglTexture),X(L,x),x.mipmaps&&x.mipmaps.length>0)for(let D=0;D<x.mipmaps.length;D++)q(O.__webglFramebuffer[D],R,x,r.COLOR_ATTACHMENT0,L,D);else q(O.__webglFramebuffer,R,x,r.COLOR_ATTACHMENT0,L,0);m(x)&&p(L),t.unbindTexture()}R.depthBuffer&&ie(R)},this.updateRenderTargetMipmap=function(R){let x=R.textures;for(let O=0,j=x.length;O<j;O++){let T=x[O];if(m(T)){let C=R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,M=n.get(T).__webglTexture;t.bindTexture(C,M),p(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(se(R)===!1){let x=R.textures,O=R.width,j=R.height,T=r.COLOR_BUFFER_BIT,C=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,M=n.get(R),L=x.length>1;if(L)for(let D=0;D<x.length;D++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let D=0;D<x.length;D++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(T|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(T|=r.STENCIL_BUFFER_BIT)),L){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,M.__webglColorRenderbuffer[D]);let K=n.get(x[D]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,K,0)}r.blitFramebuffer(0,0,O,j,0,0,O,j,T,r.NEAREST),A===!0&&(Ae.length=0,he.length=0,Ae.push(r.COLOR_ATTACHMENT0+D),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ae.push(C),he.push(C),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,he)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),L)for(let D=0;D<x.length;D++){t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,M.__webglColorRenderbuffer[D]);let K=n.get(x[D]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,K,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&A){let x=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=q,this.useMultisampledRTT=se}function Zh(r,e){return{convert:function(t,n=""){let i,s=ze.getTransfer(n);if(t===sn)return r.UNSIGNED_BYTE;if(t===Io)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Lo)return r.UNSIGNED_SHORT_5_5_5_1;if(t===cl)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Al)return r.BYTE;if(t===ll)return r.SHORT;if(t===Vi)return r.UNSIGNED_SHORT;if(t===Do)return r.INT;if(t===Gn)return r.UNSIGNED_INT;if(t===rn)return r.FLOAT;if(t===Qi)return r.HALF_FLOAT;if(t===hl)return r.ALPHA;if(t===ul)return r.RGB;if(t===Ft)return r.RGBA;if(t===dl)return r.LUMINANCE;if(t===pl)return r.LUMINANCE_ALPHA;if(t===Wi)return r.DEPTH_COMPONENT;if(t===mi)return r.DEPTH_STENCIL;if(t===fl)return r.RED;if(t===Uo)return r.RED_INTEGER;if(t===ml)return r.RG;if(t===No)return r.RG_INTEGER;if(t===Oo)return r.RGBA_INTEGER;if(t===Dr||t===Ir||t===Lr||t===Ur)if(s===Xe){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Dr)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ir)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Lr)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ur)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Dr)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ir)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Lr)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ur)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ca||t===ha||t===ua||t===da){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===ca)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ha)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===ua)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===da)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===pa||t===fa||t===ma){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===pa||t===fa)return s===Xe?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===ma)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===ga||t===va||t===_a||t===ya||t===xa||t===Ma||t===wa||t===Sa||t===ba||t===Ea||t===Ta||t===Pa||t===Ra||t===Ca){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===ga)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===va)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===_a)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===ya)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===xa)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ma)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===wa)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Sa)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ba)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ea)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ta)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Pa)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ra)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ca)return s===Xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Nr||t===Da||t===Ia){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Nr)return s===Xe?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Da)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ia)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===gl||t===La||t===Ua||t===Na){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Nr)return i.COMPRESSED_RED_RGTC1_EXT;if(t===La)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Ua)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Na)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===fi?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Ka=class extends at{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},_t=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jh={type:"move"},zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,f=.005;l.inputState.pinching&&h>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(A.matrix.fromArray(s.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,s.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(s.linearVelocity)):A.hasLinearVelocity=!1,s.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(s.angularVelocity)):A.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jh)))}return o!==null&&(o.visible=i!==null),A!==null&&(A.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new yt;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$a=class extends xn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",A=1,l=null,c=null,u=null,h=null,d=null,f=null,y=new Qa,m=t.getContextAttributes(),p=null,_=null,g=[],v=[],E=new oe,S=null,P=new at;P.layers.enable(1),P.viewport=new Ge;let U=new at;U.layers.enable(2),U.viewport=new Ge;let I=[P,U],z=new Ka;z.layers.enable(1),z.layers.enable(2);let G=null,F=null;function X(re){let se=v.indexOf(re.inputSource);if(se===-1)return;let me=g[se];me!==void 0&&(me.update(re.inputSource,re.frame,l||a),me.dispatchEvent({type:re.type,data:re.inputSource}))}function V(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",N);for(let re=0;re<g.length;re++){let se=v[re];se!==null&&(v[re]=null,g[re].disconnect(se))}G=null,F=null,y.reset(),e.setRenderTarget(p),d=null,h=null,u=null,i=null,_=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function N(re){for(let se=0;se<re.removed.length;se++){let me=re.removed[se],de=v.indexOf(me);de>=0&&(v[de]=null,g[de].disconnect(me))}for(let se=0;se<re.added.length;se++){let me=re.added[se],de=v.indexOf(me);if(de===-1){for(let x=0;x<g.length;x++){if(x>=v.length){v.push(me),de=x;break}if(v[x]===null){v[x]=me,de=x;break}}if(de===-1)break}let R=g[de];R&&R.connect(me)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let se=g[re];return se===void 0&&(se=new zi,g[re]=se),se.getTargetRaySpace()},this.getControllerGrip=function(re){let se=g[re];return se===void 0&&(se=new zi,g[re]=se),se.getGripSpace()},this.getHand=function(re){let se=g[re];return se===void 0&&(se=new zi,g[re]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(re){s=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(re){if(i=re,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",V),i.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0){let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new an(d.framebufferWidth,d.framebufferHeight,{format:Ft,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,me=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?mi:Wi,me=m.stencil?fi:Gn);let R={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};u=new XRWebGLBinding(i,t),h=u.createProjectionLayer(R),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new an(h.textureWidth,h.textureHeight,{format:Ft,type:sn,depthTexture:new Qr(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(A),l=null,a=await i.requestReferenceSpace(o),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};let q=new b,te=new b;function ie(re,se){se===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(se.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(i===null)return;let se=re.near,me=re.far;y.texture!==null&&(y.depthNear>0&&(se=y.depthNear),y.depthFar>0&&(me=y.depthFar)),z.near=U.near=P.near=se,z.far=U.far=P.far=me,G===z.near&&F===z.far||(i.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,F=z.far);let de=re.parent,R=z.cameras;ie(z,de);for(let x=0;x<R.length;x++)ie(R[x],de);R.length===2?function(x,O,j){q.setFromMatrixPosition(O.matrixWorld),te.setFromMatrixPosition(j.matrixWorld);let T=q.distanceTo(te),C=O.projectionMatrix.elements,M=j.projectionMatrix.elements,L=C[14]/(C[10]-1),D=C[14]/(C[10]+1),K=(C[9]+1)/C[5],H=(C[9]-1)/C[5],$=(C[8]-1)/C[0],ae=(M[8]+1)/M[0],ee=L*$,k=L*ae,Y=T/(-$+ae),Q=Y*-$;if(O.matrixWorld.decompose(x.position,x.quaternion,x.scale),x.translateX(Q),x.translateZ(Y),x.matrixWorld.compose(x.position,x.quaternion,x.scale),x.matrixWorldInverse.copy(x.matrixWorld).invert(),C[10]===-1)x.projectionMatrix.copy(O.projectionMatrix),x.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let ce=L+Y,Me=D+Y,ye=ee-Q,fe=k+(T-Q),Re=K*D/Me*ce,Fe=H*D/Me*ce;x.projectionMatrix.makePerspective(ye,fe,Re,Fe,ce,Me),x.projectionMatrixInverse.copy(x.projectionMatrix).invert()}}(z,P,U):z.projectionMatrix.copy(P.projectionMatrix),function(x,O,j){j===null?x.matrix.copy(O.matrixWorld):(x.matrix.copy(j.matrixWorld),x.matrix.invert(),x.matrix.multiply(O.matrixWorld)),x.matrix.decompose(x.position,x.quaternion,x.scale),x.updateMatrixWorld(!0),x.projectionMatrix.copy(O.projectionMatrix),x.projectionMatrixInverse.copy(O.projectionMatrixInverse),x.isPerspectiveCamera&&(x.fov=2*Ba*Math.atan(1/x.projectionMatrix.elements[5]),x.zoom=1)}(re,z,de)},this.getCamera=function(){return z},this.getFoveation=function(){if(h!==null||d!==null)return A},this.setFoveation=function(re){A=re,h!==null&&(h.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)};let Ae=null,he=new Ml;he.setAnimationLoop(function(re,se){if(c=se.getViewerPose(l||a),f=se,c!==null){let me=c.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let de=!1;me.length!==z.cameras.length&&(z.cameras.length=0,de=!0);for(let x=0;x<me.length;x++){let O=me[x],j=null;if(d!==null)j=d.getViewport(O);else{let C=u.getViewSubImage(h,O);j=C.viewport,x===0&&(e.setRenderTargetTextures(_,C.colorTexture,h.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(_))}let T=I[x];T===void 0&&(T=new at,T.layers.enable(x),T.viewport=new Ge,I[x]=T),T.matrix.fromArray(O.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.projectionMatrix.fromArray(O.projectionMatrix),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.viewport.set(j.x,j.y,j.width,j.height),x===0&&(z.matrix.copy(T.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),de===!0&&z.cameras.push(T)}let R=i.enabledFeatures;if(R&&R.includes("depth-sensing")){let x=u.getDepthInformation(me[0]);x&&x.isValid&&x.texture&&y.init(e,x,i.renderState)}}for(let me=0;me<g.length;me++){let de=v[me],R=g[me];de!==null&&R!==void 0&&R.update(de,se,l||a)}Ae&&Ae(re,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),f=null}),this.setAnimationLoop=function(re){Ae=re},this.dispose=function(){}}},Bn=new jt,Kh=new Pe;function Qh(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===mt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===mt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,A=a.envMapRotation;o&&(i.envMap.value=o,Bn.copy(A),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),i.envMapRotation.value.setFromMatrix4(Kh.makeRotationFromEuler(Bn)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,xl(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,A){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),function(l,c){c.gradientMap&&(l.gradientMap.value=c.gradientMap)}(i,s)):s.isMeshPhongMaterial?(n(i,s),function(l,c){l.specular.value.copy(c.specular),l.shininess.value=Math.max(c.shininess,1e-4)}(i,s)):s.isMeshStandardMaterial?(n(i,s),function(l,c){l.metalness.value=c.metalness,c.metalnessMap&&(l.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,l.metalnessMapTransform)),l.roughness.value=c.roughness,c.roughnessMap&&(l.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,l.roughnessMapTransform)),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)}(i,s),s.isMeshPhysicalMaterial&&function(l,c,u){l.ior.value=c.ior,c.sheen>0&&(l.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),l.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(l.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,l.sheenColorMapTransform)),c.sheenRoughnessMap&&(l.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,l.sheenRoughnessMapTransform))),c.clearcoat>0&&(l.clearcoat.value=c.clearcoat,l.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(l.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,l.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(l.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===mt&&l.clearcoatNormalScale.value.negate())),c.dispersion>0&&(l.dispersion.value=c.dispersion),c.iridescence>0&&(l.iridescence.value=c.iridescence,l.iridescenceIOR.value=c.iridescenceIOR,l.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(l.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,l.iridescenceMapTransform)),c.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),c.transmission>0&&(l.transmission.value=c.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),c.transmissionMap&&(l.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,l.transmissionMapTransform)),l.thickness.value=c.thickness,c.thicknessMap&&(l.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=c.attenuationDistance,l.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(l.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(l.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=c.specularIntensity,l.specularColor.value.copy(c.specularColor),c.specularColorMap&&(l.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,l.specularColorMapTransform)),c.specularIntensityMap&&(l.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,l.specularIntensityMapTransform))}(i,s,A)):s.isMeshMatcapMaterial?(n(i,s),function(l,c){c.matcap&&(l.matcap.value=c.matcap)}(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),function(l,c){let u=e.get(c).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far}(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?(function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform))}(i,s),s.isLineDashedMaterial&&function(l,c){l.dashSize.value=c.dashSize,l.totalSize.value=c.dashSize+c.gapSize,l.scale.value=c.scale}(i,s)):s.isPointsMaterial?function(l,c,u,h){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.size.value=c.size*u,l.scale.value=.5*h,c.map&&(l.map.value=c.map,t(c.map,l.uvTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)}(i,s,a,o):s.isSpriteMaterial?function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.rotation.value=c.rotation,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)}(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function $h(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function A(u,h,d,f){let y=u.value,m=h+"_"+d;if(f[m]===void 0)return f[m]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let p=f[m];if(typeof y=="number"||typeof y=="boolean"){if(p!==y)return f[m]=y,!0}else if(p.equals(y)===!1)return p.copy(y),!0}return!1}function l(u){let h={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(h.boundary=4,h.storage=4):u.isVector2?(h.boundary=8,h.storage=8):u.isVector3||u.isColor?(h.boundary=16,h.storage=12):u.isVector4?(h.boundary=16,h.storage=16):u.isMatrix3?(h.boundary=48,h.storage=48):u.isMatrix4?(h.boundary=64,h.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),h}function c(u){let h=u.target;h.removeEventListener("dispose",c);let d=a.indexOf(h.__bindingPointIndex);a.splice(d,1),r.deleteBuffer(i[h.id]),delete i[h.id],delete s[h.id]}return{bind:function(u,h){let d=h.program;n.uniformBlockBinding(u,d)},update:function(u,h){let d=i[u.id];d===void 0&&(function(m){let p=m.uniforms,_=0,g=16;for(let E=0,S=p.length;E<S;E++){let P=Array.isArray(p[E])?p[E]:[p[E]];for(let U=0,I=P.length;U<I;U++){let z=P[U],G=Array.isArray(z.value)?z.value:[z.value];for(let F=0,X=G.length;F<X;F++){let V=l(G[F]),N=_%g,q=N%V.boundary,te=N+q;_+=q,te!==0&&g-te<V.storage&&(_+=g-te),z.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=V.storage}}}let v=_%g;v>0&&(_+=g-v),m.__size=_,m.__cache={}}(u),d=function(m){let p=function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=p;let _=r.createBuffer(),g=m.__size,v=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,g,v),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,p,_),_}(u),i[u.id]=d,u.addEventListener("dispose",c));let f=h.program;n.updateUBOMapping(u,f);let y=e.render.frame;s[u.id]!==y&&(function(m){let p=i[m.id],_=m.uniforms,g=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,p);for(let v=0,E=_.length;v<E;v++){let S=Array.isArray(_[v])?_[v]:[_[v]];for(let P=0,U=S.length;P<U;P++){let I=S[P];if(A(I,v,P,g)===!0){let z=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],F=0;for(let X=0;X<G.length;X++){let V=G[X],N=l(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,z+F,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,F),F+=N.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(u),s[u.id]=y)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Sn=class{constructor(e={}){let{canvas:t=oc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=e,h;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let d=new Uint32Array(4),f=new Int32Array(4),y=null,m=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=vn,this.toneMappingExposure=1;let g=this,v=!1,E=0,S=0,P=null,U=-1,I=null,z=new Ge,G=new Ge,F=null,X=new Ue(0),V=0,N=t.width,q=t.height,te=1,ie=null,Ae=null,he=new Ge(0,0,N,q),re=new Ge(0,0,N,q),se=!1,me=new yi,de=!1,R=!1,x=new Pe,O=new Pe,j=new b,T=new Ge,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M=!1;function L(){return P===null?te:1}let D,K,H,$,ae,ee,k,Y,Q,ce,Me,ye,fe,Re,Fe,He,pe,xe,Ie,ln,Dt,ct,Zt,Tn,B=n;function Pn(w,W){return t.getContext(w,W)}try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ia}`),t.addEventListener("webglcontextlost",Wo,!1),t.addEventListener("webglcontextrestored",Xo,!1),t.addEventListener("webglcontextcreationerror",jo,!1),B===null){let W="webgl2";if(B=Pn(W,w),B===null)throw Pn(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function Ri(){D=new Lc(B),D.init(),ct=new Zh(B,D),K=new Rc(B,D,e,ct),H=new qh(B),K.reverseDepthBuffer&&H.buffers.depth.setReversed(!0),$=new Oc(B),ae=new Bh,ee=new Yh(B,D,H,ae,K,ct,$),k=new Dc(g),Y=new Ic(g),Q=new Sc(B),Zt=new Tc(B,Q),ce=new Uc(B,Q,$,Zt),Me=new Fc(B,ce,Q,$),Ie=new Bc(B,K,ee),He=new Cc(ae),ye=new Oh(g,k,Y,D,K,Zt,He),fe=new Qh(g,ae),Re=new zh,Fe=new Wh(D),xe=new Ec(g,k,Y,H,Me,h,A),pe=new Xh(g,Me,K),Tn=new $h(B,$,K,H),ln=new Pc(B,D,$),Dt=new Nc(B,D,$),$.programs=ye.programs,g.capabilities=K,g.extensions=D,g.properties=ae,g.renderLists=Re,g.shadowMap=pe,g.state=H,g.info=$}Ri();let it=new $a(g,B);function Wo(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Xo(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let w=$.autoReset,W=pe.enabled,J=pe.autoUpdate,ne=pe.needsUpdate,Z=pe.type;Ri(),$.autoReset=w,pe.enabled=W,pe.autoUpdate=J,pe.needsUpdate=ne,pe.type=Z}function jo(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qo(w){let W=w.target;W.removeEventListener("dispose",qo),function(J){(function(ne){let Z=ae.get(ne).programs;Z!==void 0&&(Z.forEach(function(le){ye.releaseProgram(le)}),ne.isShaderMaterial&&ye.releaseShaderCache(ne))})(J),ae.remove(J)}(W)}function Yo(w,W,J){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=mt,w.needsUpdate=!0,tr(w,W,J),w.side=yn,w.needsUpdate=!0,tr(w,W,J),w.side=2):tr(w,W,J)}this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=D.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=D.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(w){w!==void 0&&(te=w,this.setSize(N,q,!1))},this.getSize=function(w){return w.set(N,q)},this.setSize=function(w,W,J=!0){it.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(N=w,q=W,t.width=Math.floor(w*te),t.height=Math.floor(W*te),J===!0&&(t.style.width=w+"px",t.style.height=W+"px"),this.setViewport(0,0,w,W))},this.getDrawingBufferSize=function(w){return w.set(N*te,q*te).floor()},this.setDrawingBufferSize=function(w,W,J){N=w,q=W,te=J,t.width=Math.floor(w*J),t.height=Math.floor(W*J),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(z)},this.getViewport=function(w){return w.copy(he)},this.setViewport=function(w,W,J,ne){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,W,J,ne),H.viewport(z.copy(he).multiplyScalar(te).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,W,J,ne){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,W,J,ne),H.scissor(G.copy(re).multiplyScalar(te).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){H.setScissorTest(se=w)},this.setOpaqueSort=function(w){ie=w},this.setTransparentSort=function(w){Ae=w},this.getClearColor=function(w){return w.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(w=!0,W=!0,J=!0){let ne=0;if(w){let Z=!1;if(P!==null){let le=P.texture.format;Z=le===Oo||le===No||le===Uo}if(Z){let le=P.texture.type,ge=le===sn||le===Gn||le===Vi||le===fi||le===Io||le===Lo,ve=xe.getClearColor(),_e=xe.getClearAlpha(),Ee=ve.r,Se=ve.g,we=ve.b;ge?(d[0]=Ee,d[1]=Se,d[2]=we,d[3]=_e,B.clearBufferuiv(B.COLOR,0,d)):(f[0]=Ee,f[1]=Se,f[2]=we,f[3]=_e,B.clearBufferiv(B.COLOR,0,f))}else ne|=B.COLOR_BUFFER_BIT}W&&(ne|=B.DEPTH_BUFFER_BIT,B.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),J&&(ne|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Wo,!1),t.removeEventListener("webglcontextrestored",Xo,!1),t.removeEventListener("webglcontextcreationerror",jo,!1),Re.dispose(),Fe.dispose(),ae.dispose(),k.dispose(),Y.dispose(),Me.dispose(),Zt.dispose(),Tn.dispose(),ye.dispose(),it.dispose(),it.removeEventListener("sessionstart",Zo),it.removeEventListener("sessionend",Jo),Rn.stop()},this.renderBufferDirect=function(w,W,J,ne,Z,le){W===null&&(W=C);let ge=Z.isMesh&&Z.matrixWorld.determinant()<0,ve=function(Be,Ze,ot,Le,Te){Ze.isScene!==!0&&(Ze=C),ee.resetTextureUnits();let It=Ze.fog,Gl=Le.isMeshStandardMaterial?Ze.environment:null,Vl=P===null?g.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:En,nr=(Le.isMeshStandardMaterial?Y:k).get(Le.envMap||Gl),Wl=Le.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Xl=!!ot.attributes.tangent&&(!!Le.normalMap||Le.anisotropy>0),jl=!!ot.morphAttributes.position,ql=!!ot.morphAttributes.normal,Yl=!!ot.morphAttributes.color,nA=vn;Le.toneMapped&&(P!==null&&P.isXRRenderTarget!==!0||(nA=g.toneMapping));let iA=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Zl=iA!==void 0?iA.length:0,Ne=ae.get(Le),Jl=m.state.lights;if(de===!0&&(R===!0||Be!==I)){let wt=Be===I&&Le.id===U;He.setState(Le,Be,wt)}let Lt=!1;Le.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Jl.state.version||Ne.outputColorSpace!==Vl||Te.isBatchedMesh&&Ne.batching===!1?Lt=!0:Te.isBatchedMesh||Ne.batching!==!0?Te.isBatchedMesh&&Ne.batchingColor===!0&&Te.colorTexture===null||Te.isBatchedMesh&&Ne.batchingColor===!1&&Te.colorTexture!==null||Te.isInstancedMesh&&Ne.instancing===!1?Lt=!0:Te.isInstancedMesh||Ne.instancing!==!0?Te.isSkinnedMesh&&Ne.skinning===!1?Lt=!0:Te.isSkinnedMesh||Ne.skinning!==!0?Te.isInstancedMesh&&Ne.instancingColor===!0&&Te.instanceColor===null||Te.isInstancedMesh&&Ne.instancingColor===!1&&Te.instanceColor!==null||Te.isInstancedMesh&&Ne.instancingMorph===!0&&Te.morphTexture===null||Te.isInstancedMesh&&Ne.instancingMorph===!1&&Te.morphTexture!==null||Ne.envMap!==nr||Le.fog===!0&&Ne.fog!==It?Lt=!0:Ne.numClippingPlanes===void 0||Ne.numClippingPlanes===He.numPlanes&&Ne.numIntersection===He.numIntersection?(Ne.vertexAlphas!==Wl||Ne.vertexTangents!==Xl||Ne.morphTargets!==jl||Ne.morphNormals!==ql||Ne.morphColors!==Yl||Ne.toneMapping!==nA||Ne.morphTargetsCount!==Zl)&&(Lt=!0):Lt=!0:Lt=!0:Lt=!0:Lt=!0:(Lt=!0,Ne.__version=Le.version);let Cn=Ne.currentProgram;Lt===!0&&(Cn=tr(Le,Ze,Te));let rA=!1,Ci=!1,_s=!1,$e=Cn.getUniforms(),cn=Ne.uniforms;if(H.useProgram(Cn.program)&&(rA=!0,Ci=!0,_s=!0),Le.id!==U&&(U=Le.id,Ci=!0),rA||I!==Be){K.reverseDepthBuffer?(x.copy(Be.projectionMatrix),function(Dn){let je=Dn.elements;je[2]=.5*je[2]+.5*je[3],je[6]=.5*je[6]+.5*je[7],je[10]=.5*je[10]+.5*je[11],je[14]=.5*je[14]+.5*je[15]}(x),function(Dn){let je=Dn.elements;je[11]===-1?(je[10]=-je[10]-1,je[14]=-je[14]):(je[10]=-je[10],je[14]=1-je[14])}(x),$e.setValue(B,"projectionMatrix",x)):$e.setValue(B,"projectionMatrix",Be.projectionMatrix),$e.setValue(B,"viewMatrix",Be.matrixWorldInverse);let wt=$e.map.cameraPosition;wt!==void 0&&wt.setValue(B,j.setFromMatrixPosition(Be.matrixWorld)),K.logarithmicDepthBuffer&&$e.setValue(B,"logDepthBufFC",2/(Math.log(Be.far+1)/Math.LN2)),(Le.isMeshPhongMaterial||Le.isMeshToonMaterial||Le.isMeshLambertMaterial||Le.isMeshBasicMaterial||Le.isMeshStandardMaterial||Le.isShaderMaterial)&&$e.setValue(B,"isOrthographic",Be.isOrthographicCamera===!0),I!==Be&&(I=Be,Ci=!0,_s=!0)}if(Te.isSkinnedMesh){$e.setOptional(B,Te,"bindMatrix"),$e.setOptional(B,Te,"bindMatrixInverse");let wt=Te.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),$e.setValue(B,"boneTexture",wt.boneTexture,ee))}Te.isBatchedMesh&&($e.setOptional(B,Te,"batchingTexture"),$e.setValue(B,"batchingTexture",Te._matricesTexture,ee),$e.setOptional(B,Te,"batchingIdTexture"),$e.setValue(B,"batchingIdTexture",Te._indirectTexture,ee),$e.setOptional(B,Te,"batchingColorTexture"),Te._colorsTexture!==null&&$e.setValue(B,"batchingColorTexture",Te._colorsTexture,ee));let ys=ot.morphAttributes;ys.position===void 0&&ys.normal===void 0&&ys.color===void 0||Ie.update(Te,ot,Cn),(Ci||Ne.receiveShadow!==Te.receiveShadow)&&(Ne.receiveShadow=Te.receiveShadow,$e.setValue(B,"receiveShadow",Te.receiveShadow)),Le.isMeshGouraudMaterial&&Le.envMap!==null&&(cn.envMap.value=nr,cn.flipEnvMap.value=nr.isCubeTexture&&nr.isRenderTargetTexture===!1?-1:1),Le.isMeshStandardMaterial&&Le.envMap===null&&Ze.environment!==null&&(cn.envMapIntensity.value=Ze.environmentIntensity),Ci&&($e.setValue(B,"toneMappingExposure",g.toneMappingExposure),Ne.needsLights&&(Ut=_s,(kt=cn).ambientLightColor.needsUpdate=Ut,kt.lightProbe.needsUpdate=Ut,kt.directionalLights.needsUpdate=Ut,kt.directionalLightShadows.needsUpdate=Ut,kt.pointLights.needsUpdate=Ut,kt.pointLightShadows.needsUpdate=Ut,kt.spotLights.needsUpdate=Ut,kt.spotLightShadows.needsUpdate=Ut,kt.rectAreaLights.needsUpdate=Ut,kt.hemisphereLights.needsUpdate=Ut),It&&Le.fog===!0&&fe.refreshFogUniforms(cn,It),fe.refreshMaterialUniforms(cn,Le,te,q,m.state.transmissionRenderTarget[Be.id]),ui.upload(B,eA(Ne),cn,ee));var kt,Ut;if(Le.isShaderMaterial&&Le.uniformsNeedUpdate===!0&&(ui.upload(B,eA(Ne),cn,ee),Le.uniformsNeedUpdate=!1),Le.isSpriteMaterial&&$e.setValue(B,"center",Te.center),$e.setValue(B,"modelViewMatrix",Te.modelViewMatrix),$e.setValue(B,"normalMatrix",Te.normalMatrix),$e.setValue(B,"modelMatrix",Te.matrixWorld),Le.isShaderMaterial||Le.isRawShaderMaterial){let wt=Le.uniformsGroups;for(let Dn=0,je=wt.length;Dn<je;Dn++){let sA=wt[Dn];Tn.update(sA,Cn),Tn.bind(sA,Cn)}}return Cn}(w,W,J,ne,Z);H.setMaterial(ne,ge);let _e=J.index,Ee=1;if(ne.wireframe===!0){if(_e=ce.getWireframeAttribute(J),_e===void 0)return;Ee=2}let Se=J.drawRange,we=J.attributes.position,Oe=Se.start*Ee,Qe=(Se.start+Se.count)*Ee;le!==null&&(Oe=Math.max(Oe,le.start*Ee),Qe=Math.min(Qe,(le.start+le.count)*Ee)),_e!==null?(Oe=Math.max(Oe,0),Qe=Math.min(Qe,_e.count)):we!=null&&(Oe=Math.max(Oe,0),Qe=Math.min(Qe,we.count));let Ye=Qe-Oe;if(Ye<0||Ye===1/0)return;let rt;Zt.setup(Z,ne,ve,J,_e);let We=ln;if(_e!==null&&(rt=Q.get(_e),We=Dt,We.setIndex(rt)),Z.isMesh)ne.wireframe===!0?(H.setLineWidth(ne.wireframeLinewidth*L()),We.setMode(B.LINES)):We.setMode(B.TRIANGLES);else if(Z.isLine){let Be=ne.linewidth;Be===void 0&&(Be=1),H.setLineWidth(Be*L()),Z.isLineSegments?We.setMode(B.LINES):Z.isLineLoop?We.setMode(B.LINE_LOOP):We.setMode(B.LINE_STRIP)}else Z.isPoints?We.setMode(B.POINTS):Z.isSprite&&We.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)We.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))We.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Be=Z._multiDrawStarts,Ze=Z._multiDrawCounts,ot=Z._multiDrawCount,Le=_e?Q.get(_e).bytesPerElement:1,Te=ae.get(ne).currentProgram.getUniforms();for(let It=0;It<ot;It++)Te.setValue(B,"_gl_DrawID",It),We.render(Be[It]/Le,Ze[It])}else if(Z.isInstancedMesh)We.renderInstances(Oe,Ye,Z.count);else if(J.isInstancedBufferGeometry){let Be=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ze=Math.min(J.instanceCount,Be);We.renderInstances(Oe,Ye,Ze)}else We.render(Oe,Ye)},this.compile=function(w,W,J=null){J===null&&(J=w),m=Fe.get(J),m.init(W),_.push(m),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),w!==J&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let ne=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let le=Z.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let ve=le[ge];Yo(ve,J,Z),ne.add(ve)}else Yo(le,J,Z),ne.add(le)}),_.pop(),m=null,ne},this.compileAsync=function(w,W,J=null){let ne=this.compile(w,W,J);return new Promise(Z=>{function le(){ne.forEach(function(ge){ae.get(ge).currentProgram.isReady()&&ne.delete(ge)}),ne.size!==0?setTimeout(le,10):Z(w)}D.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let gs=null;function Zo(){Rn.stop()}function Jo(){Rn.start()}let Rn=new Ml;function vs(w,W,J,ne){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||me.intersectsSprite(w)){ne&&T.setFromMatrixPosition(w.matrixWorld).applyMatrix4(O);let le=Me.update(w),ge=w.material;ge.visible&&y.push(w,le,ge,J,T.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||me.intersectsObject(w))){let le=Me.update(w),ge=w.material;if(ne&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),T.copy(w.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),T.copy(le.boundingSphere.center)),T.applyMatrix4(w.matrixWorld).applyMatrix4(O)),Array.isArray(ge)){let ve=le.groups;for(let _e=0,Ee=ve.length;_e<Ee;_e++){let Se=ve[_e],we=ge[Se.materialIndex];we&&we.visible&&y.push(w,le,we,J,T.z,Se)}}else ge.visible&&y.push(w,le,ge,J,T.z,null)}}let Z=w.children;for(let le=0,ge=Z.length;le<ge;le++)vs(Z[le],W,J,ne)}function Ko(w,W,J,ne){let Z=w.opaque,le=w.transmissive,ge=w.transparent;m.setupLightsView(J),de===!0&&He.setGlobalState(g.clippingPlanes,J),ne&&H.viewport(z.copy(ne)),Z.length>0&&er(Z,W,J),le.length>0&&er(le,W,J),ge.length>0&&er(ge,W,J),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Qo(w,W,J,ne){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ne.id]===void 0&&(m.state.transmissionRenderTarget[ne.id]=new an(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?Qi:sn,minFilter:li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));let Z=m.state.transmissionRenderTarget[ne.id],le=ne.viewport||z;Z.setSize(le.z,le.w);let ge=g.getRenderTarget();g.setRenderTarget(Z),g.getClearColor(X),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear(),M&&xe.render(J);let ve=g.toneMapping;g.toneMapping=vn;let _e=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),m.setupLightsView(ne),de===!0&&He.setGlobalState(g.clippingPlanes,ne),er(w,J,ne),ee.updateMultisampleRenderTarget(Z),ee.updateRenderTargetMipmap(Z),D.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Se=0,we=W.length;Se<we;Se++){let Oe=W[Se],Qe=Oe.object,Ye=Oe.geometry,rt=Oe.material,We=Oe.group;if(rt.side===2&&Qe.layers.test(ne.layers)){let Be=rt.side;rt.side=mt,rt.needsUpdate=!0,$o(Qe,J,ne,Ye,rt,We),rt.side=Be,rt.needsUpdate=!0,Ee=!0}}Ee===!0&&(ee.updateMultisampleRenderTarget(Z),ee.updateRenderTargetMipmap(Z))}g.setRenderTarget(ge),g.setClearColor(X,V),_e!==void 0&&(ne.viewport=_e),g.toneMapping=ve}function er(w,W,J){let ne=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,le=w.length;Z<le;Z++){let ge=w[Z],ve=ge.object,_e=ge.geometry,Ee=ne===null?ge.material:ne,Se=ge.group;ve.layers.test(J.layers)&&$o(ve,W,J,_e,Ee,Se)}}function $o(w,W,J,ne,Z,le){w.onBeforeRender(g,W,J,ne,Z,le),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(g,W,J,ne,w,le),Z.transparent===!0&&Z.side===2&&Z.forceSinglePass===!1?(Z.side=mt,Z.needsUpdate=!0,g.renderBufferDirect(J,W,ne,Z,w,le),Z.side=yn,Z.needsUpdate=!0,g.renderBufferDirect(J,W,ne,Z,w,le),Z.side=2):g.renderBufferDirect(J,W,ne,Z,w,le),w.onAfterRender(g,W,J,ne,Z,le)}function tr(w,W,J){W.isScene!==!0&&(W=C);let ne=ae.get(w),Z=m.state.lights,le=m.state.shadowsArray,ge=Z.state.version,ve=ye.getParameters(w,Z.state,le,W,J),_e=ye.getProgramCacheKey(ve),Ee=ne.programs;ne.environment=w.isMeshStandardMaterial?W.environment:null,ne.fog=W.fog,ne.envMap=(w.isMeshStandardMaterial?Y:k).get(w.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,Ee===void 0&&(w.addEventListener("dispose",qo),Ee=new Map,ne.programs=Ee);let Se=Ee.get(_e);if(Se!==void 0){if(ne.currentProgram===Se&&ne.lightsStateVersion===ge)return tA(w,ve),Se}else ve.uniforms=ye.getUniforms(w),w.onBeforeCompile(ve,g),Se=ye.acquireProgram(ve,_e),Ee.set(_e,Se),ne.uniforms=ve.uniforms;let we=ne.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(we.clippingPlanes=He.uniform),tA(w,ve),ne.needsLights=function(Oe){return Oe.isMeshLambertMaterial||Oe.isMeshToonMaterial||Oe.isMeshPhongMaterial||Oe.isMeshStandardMaterial||Oe.isShadowMaterial||Oe.isShaderMaterial&&Oe.lights===!0}(w),ne.lightsStateVersion=ge,ne.needsLights&&(we.ambientLightColor.value=Z.state.ambient,we.lightProbe.value=Z.state.probe,we.directionalLights.value=Z.state.directional,we.directionalLightShadows.value=Z.state.directionalShadow,we.spotLights.value=Z.state.spot,we.spotLightShadows.value=Z.state.spotShadow,we.rectAreaLights.value=Z.state.rectArea,we.ltc_1.value=Z.state.rectAreaLTC1,we.ltc_2.value=Z.state.rectAreaLTC2,we.pointLights.value=Z.state.point,we.pointLightShadows.value=Z.state.pointShadow,we.hemisphereLights.value=Z.state.hemi,we.directionalShadowMap.value=Z.state.directionalShadowMap,we.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,we.spotShadowMap.value=Z.state.spotShadowMap,we.spotLightMatrix.value=Z.state.spotLightMatrix,we.spotLightMap.value=Z.state.spotLightMap,we.pointShadowMap.value=Z.state.pointShadowMap,we.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=Se,ne.uniformsList=null,Se}function eA(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=ui.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function tA(w,W){let J=ae.get(w);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}Rn.setAnimationLoop(function(w){gs&&gs(w)}),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(w){gs=w,it.setAnimationLoop(w),w===null?Rn.stop():Rn.start()},it.addEventListener("sessionstart",Zo),it.addEventListener("sessionend",Jo),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(v===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(W),W=it.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,W,P),m=Fe.get(w,_.length),m.init(W),_.push(m),O.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),me.setFromProjectionMatrix(O),R=this.localClippingEnabled,de=He.init(this.clippingPlanes,R),y=Re.get(w,p.length),y.init(),p.push(y),it.enabled===!0&&it.isPresenting===!0){let le=g.xr.getDepthSensingMesh();le!==null&&vs(le,W,-1/0,g.sortObjects)}vs(w,W,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(ie,Ae),M=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,M&&xe.addToRenderList(y,w),this.info.render.frame++,de===!0&&He.beginShadows();let J=m.state.shadowsArray;pe.render(J,w,W),de===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=y.opaque,Z=y.transmissive;if(m.setupLights(),W.isArrayCamera){let le=W.cameras;if(Z.length>0)for(let ge=0,ve=le.length;ge<ve;ge++)Qo(ne,Z,w,le[ge]);M&&xe.render(w);for(let ge=0,ve=le.length;ge<ve;ge++){let _e=le[ge];Ko(y,w,_e,_e.viewport)}}else Z.length>0&&Qo(ne,Z,w,W),M&&xe.render(w),Ko(y,w,W);P!==null&&(ee.updateMultisampleRenderTarget(P),ee.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(g,w,W),Zt.resetDefaultState(),U=-1,I=null,_.pop(),_.length>0?(m=_[_.length-1],de===!0&&He.setGlobalState(g.clippingPlanes,m.state.camera)):m=null,p.pop(),y=p.length>0?p[p.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,W,J){ae.get(w.texture).__webglTexture=W,ae.get(w.depthTexture).__webglTexture=J;let ne=ae.get(w);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=J===void 0,ne.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,W){let J=ae.get(w);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,J=0){P=w,E=W,S=J;let ne=!0,Z=null,le=!1,ge=!1;if(w){let ve=ae.get(w);if(ve.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(B.FRAMEBUFFER,null),ne=!1;else if(ve.__webglFramebuffer===void 0)ee.setupRenderTarget(w);else if(ve.__hasExternalTextures)ee.rebindTextures(w,ae.get(w.texture).__webglTexture,ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Se=w.depthTexture;if(ve.__boundDepthTexture!==Se){if(Se!==null&&ae.has(Se)&&(w.width!==Se.image.width||w.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(w)}}let _e=w.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ge=!0);let Ee=ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Z=Array.isArray(Ee[W])?Ee[W][J]:Ee[W],le=!0):Z=w.samples>0&&ee.useMultisampledRTT(w)===!1?ae.get(w).__webglMultisampledFramebuffer:Array.isArray(Ee)?Ee[J]:Ee,z.copy(w.viewport),G.copy(w.scissor),F=w.scissorTest}else z.copy(he).multiplyScalar(te).floor(),G.copy(re).multiplyScalar(te).floor(),F=se;if(H.bindFramebuffer(B.FRAMEBUFFER,Z)&&ne&&H.drawBuffers(w,Z),H.viewport(z),H.scissor(G),H.setScissorTest(F),le){let ve=ae.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,ve.__webglTexture,J)}else if(ge){let ve=ae.get(w.texture),_e=W||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,J||0,_e)}U=-1},this.readRenderTargetPixels=function(w,W,J,ne,Z,le,ge){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(ve=ve[ge]),ve){H.bindFramebuffer(B.FRAMEBUFFER,ve);try{let _e=w.texture,Ee=_e.format,Se=_e.type;if(!K.textureFormatReadable(Ee))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Se))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=w.width-ne&&J>=0&&J<=w.height-Z&&B.readPixels(W,J,ne,Z,ct.convert(Ee),ct.convert(Se),le)}finally{let _e=P!==null?ae.get(P).__webglFramebuffer:null;H.bindFramebuffer(B.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(w,W,J,ne,Z,le,ge){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(ve=ve[ge]),ve){let _e=w.texture,Ee=_e.format,Se=_e.type;if(!K.textureFormatReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=w.width-ne&&J>=0&&J<=w.height-Z){H.bindFramebuffer(B.FRAMEBUFFER,ve);let we=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,we),B.bufferData(B.PIXEL_PACK_BUFFER,le.byteLength,B.STREAM_READ),B.readPixels(W,J,ne,Z,ct.convert(Ee),ct.convert(Se),0);let Oe=P!==null?ae.get(P).__webglFramebuffer:null;H.bindFramebuffer(B.FRAMEBUFFER,Oe);let Qe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(Ye,rt,We){return new Promise(function(Be,Ze){setTimeout(function ot(){switch(Ye.clientWaitSync(rt,Ye.SYNC_FLUSH_COMMANDS_BIT,0)){case Ye.WAIT_FAILED:Ze();break;case Ye.TIMEOUT_EXPIRED:setTimeout(ot,We);break;default:Be()}},We)})}(B,Qe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,we),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,le),B.deleteBuffer(we),B.deleteSync(Qe),le}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,W=null,J=0){w.isTexture!==!0&&(Br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1]);let ne=Math.pow(2,-J),Z=Math.floor(w.image.width*ne),le=Math.floor(w.image.height*ne),ge=W!==null?W.x:0,ve=W!==null?W.y:0;ee.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,ge,ve,Z,le),H.unbindTexture()},this.copyTextureToTexture=function(w,W,J=null,ne=null,Z=0){let le,ge,ve,_e,Ee,Se;w.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,w=arguments[1],W=arguments[2],Z=arguments[3]||0,J=null),J!==null?(le=J.max.x-J.min.x,ge=J.max.y-J.min.y,ve=J.min.x,_e=J.min.y):(le=w.image.width,ge=w.image.height,ve=0,_e=0),ne!==null?(Ee=ne.x,Se=ne.y):(Ee=0,Se=0);let we=ct.convert(W.format),Oe=ct.convert(W.type);ee.setTexture2D(W,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let Qe=B.getParameter(B.UNPACK_ROW_LENGTH),Ye=B.getParameter(B.UNPACK_IMAGE_HEIGHT),rt=B.getParameter(B.UNPACK_SKIP_PIXELS),We=B.getParameter(B.UNPACK_SKIP_ROWS),Be=B.getParameter(B.UNPACK_SKIP_IMAGES),Ze=w.isCompressedTexture?w.mipmaps[Z]:w.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,Ze.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ze.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ve),B.pixelStorei(B.UNPACK_SKIP_ROWS,_e),w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Z,Ee,Se,le,ge,we,Oe,Ze.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Z,Ee,Se,Ze.width,Ze.height,we,Ze.data):B.texSubImage2D(B.TEXTURE_2D,Z,Ee,Se,le,ge,we,Oe,Ze),B.pixelStorei(B.UNPACK_ROW_LENGTH,Qe),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ye),B.pixelStorei(B.UNPACK_SKIP_PIXELS,rt),B.pixelStorei(B.UNPACK_SKIP_ROWS,We),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Be),Z===0&&W.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),H.unbindTexture()},this.copyTextureToTexture3D=function(w,W,J=null,ne=null,Z=0){let le,ge,ve,_e,Ee,Se,we,Oe,Qe;w.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,ne=arguments[1]||null,w=arguments[2],W=arguments[3],Z=arguments[4]||0);let Ye=w.isCompressedTexture?w.mipmaps[Z]:w.image;J!==null?(le=J.max.x-J.min.x,ge=J.max.y-J.min.y,ve=J.max.z-J.min.z,_e=J.min.x,Ee=J.min.y,Se=J.min.z):(le=Ye.width,ge=Ye.height,ve=Ye.depth,_e=0,Ee=0,Se=0),ne!==null?(we=ne.x,Oe=ne.y,Qe=ne.z):(we=0,Oe=0,Qe=0);let rt=ct.convert(W.format),We=ct.convert(W.type),Be;if(W.isData3DTexture)ee.setTexture3D(W,0),Be=B.TEXTURE_3D;else{if(!W.isDataArrayTexture&&!W.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ee.setTexture2DArray(W,0),Be=B.TEXTURE_2D_ARRAY}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let Ze=B.getParameter(B.UNPACK_ROW_LENGTH),ot=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Le=B.getParameter(B.UNPACK_SKIP_PIXELS),Te=B.getParameter(B.UNPACK_SKIP_ROWS),It=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ye.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ye.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,_e),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ee),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Se),w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Be,Z,we,Oe,Qe,le,ge,ve,rt,We,Ye.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Be,Z,we,Oe,Qe,le,ge,ve,rt,Ye.data):B.texSubImage3D(Be,Z,we,Oe,Qe,le,ge,ve,rt,We,Ye),B.pixelStorei(B.UNPACK_ROW_LENGTH,Ze),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ot),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Le),B.pixelStorei(B.UNPACK_SKIP_ROWS,Te),B.pixelStorei(B.UNPACK_SKIP_IMAGES,It),Z===0&&W.generateMipmaps&&B.generateMipmap(Be),H.unbindTexture()},this.initRenderTarget=function(w){ae.get(w).__webglFramebuffer===void 0&&ee.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ee.setTextureCube(w,0):w.isData3DTexture?ee.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ee.setTexture2DArray(w,0):ee.setTexture2D(w,0),H.unbindTexture()},this.resetState=function(){E=0,S=0,P=null,H.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Bo?"display-p3":"srgb",t.unpackColorSpace=ze.workingColorSpace===hs?"display-p3":"srgb"}};var bn=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Iu=new b;var Lu=new b,Uu=new b,Nu=new b,Ou=new oe,Bu=new oe,Fu=new Pe,zu=new b,Hu=new b,ku=new b,Gu=new oe,Vu=new oe,Wu=new oe;var Xu=new b,ju=new b;var qu=new b,Yu=new Ge,Zu=new Ge,Ju=new b,Ku=new Pe,Qu=new b,$u=new Xt,ed=new Pe,td=new vi;var nd=new Pe,id=new Pe;var rd=new Pe,sd=new Pe;var ad=new Wt,od=new Pe,Ad=new ke,ld=new Xt;var eo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n){let i=this.pool,s=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let a=i[this.index];s.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t,a.index=n}reset(){this.list.length=0,this.index=0}},cd=new Pe,hd=new Pe,ud=new Pe,dd=new Ue(1,1,1),pd=new Pe,fd=new yi,md=new Wt,gd=new Xt,vd=new b,_d=new b,yd=new b,xd=new eo,Md=new ke;var wd=new b,Sd=new b,bd=new Pe,Ed=new vi,Td=new Xt,Pd=new b,Rd=new b;var Cd=new b,Dd=new b;var Id=new Pe,Ld=new vi,Ud=new Xt,Nd=new b;var xi=class extends yt{constructor(e,t,n,i,s,a,o,A,l){super(e,t,n,i,s,a,o,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,A=0,l=s-1;for(;A<=l;)if(i=Math.floor(A+(l-A)/2),o=n[i]-a,o<0)A=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let c=n[i];return(i+(a-c)/(n[i+1]-c))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),A=t||(a.isVector2?new oe:new b);return A.copy(o).sub(a).normalize(),A}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new b,i=[],s=[],a=[],o=new b,A=new Pe;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new b)}s[0]=new b,a[0]=new b;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(lt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(A.makeRotationAxis(o,f))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(lt(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let f=1;f<=e;f++)s[f].applyMatrix4(A.makeRotationAxis(i[f],d*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ji=class extends Pt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=A}getPoint(e,t=new oe){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,A=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=A-this.aX,d=l-this.aY;A=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return n.set(A,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},to=class extends ji{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zo(){let r=0,e=0,t=0,n=0;function i(s,a,o,A){r=s,e=o,t=-3*s+3*a-2*o-A,n=2*s-2*a+o+A}return{initCatmullRom:function(s,a,o,A,l){i(a,o,l*(o-s),l*(A-a))},initNonuniformCatmullRom:function(s,a,o,A,l,c,u){let h=(a-s)/l-(o-s)/(l+c)+(o-a)/c,d=(o-a)/c-(A-a)/(c+u)+(A-o)/u;h*=c,d*=c,i(a,o,h,d)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Sr=new b,Ks=new zo,Qs=new zo,$s=new zo,$r=class extends Pt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new b){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,A,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:c===0&&l===s-1&&(l=s-2,c=1),this.closed||l>0?o=i[(l-1)%s]:(Sr.subVectors(i[0],i[1]).add(i[0]),o=Sr);let u=i[l%s],h=i[(l+1)%s];if(this.closed||l+2<s?A=i[(l+2)%s]:(Sr.subVectors(i[s-1],i[s-2]).add(i[s-1]),A=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(A),d);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),Ks.initNonuniformCatmullRom(o.x,u.x,h.x,A.x,f,y,m),Qs.initNonuniformCatmullRom(o.y,u.y,h.y,A.y,f,y,m),$s.initNonuniformCatmullRom(o.z,u.z,h.z,A.z,f,y,m)}else this.curveType==="catmullrom"&&(Ks.initCatmullRom(o.x,u.x,h.x,A.x,this.tension),Qs.initCatmullRom(o.y,u.y,h.y,A.y,this.tension),$s.initCatmullRom(o.z,u.z,h.z,A.z,this.tension));return n.set(Ks.calc(c),Qs.calc(c),$s.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new b().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function KA(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Hi(r,e,t,n){return function(i,s){let a=1-i;return a*a*s}(r,e)+function(i,s){return 2*(1-i)*i*s}(r,t)+function(i,s){return i*i*s}(r,n)}function ki(r,e,t,n,i){return function(s,a){let o=1-s;return o*o*o*a}(r,e)+function(s,a){let o=1-s;return 3*o*o*s*a}(r,t)+function(s,a){return 3*(1-s)*s*s*a}(r,n)+function(s,a){return s*s*s*a}(r,i)}var es=class extends Pt{constructor(e=new oe,t=new oe,n=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new oe){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ki(e,i.x,s.x,a.x,o.x),ki(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends Pt{constructor(e=new b,t=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new b){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ki(e,i.x,s.x,a.x,o.x),ki(e,i.y,s.y,a.y,o.y),ki(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ts=class extends Pt{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends Pt{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ns=class extends Pt{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Hi(e,i.x,s.x,a.x),Hi(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},is=class extends Pt{constructor(e=new b,t=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new b){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Hi(e,i.x,s.x,a.x),Hi(e,i.y,s.y,a.y),Hi(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rs=class extends Pt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,A=i[a===0?a:a-1],l=i[a],c=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(KA(o,A.x,l.x,c.x,u.x),KA(o,A.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new oe().fromArray(i))}return this}},ss=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:$r,CubicBezierCurve:es,CubicBezierCurve3:no,EllipseCurve:ji,LineCurve:ts,LineCurve3:io,QuadraticBezierCurve:ns,QuadraticBezierCurve3:is,SplineCurve:rs}),ro=class extends Pt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ss[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],A=o.getLength(),l=A===0?0:1-a/A;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,A=a.getPoints(o);for(let l=0;l<A.length;l++){let c=A[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ss[i.type]().fromJSON(i))}return this}},qi=class extends ro{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ts(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ns(this.currentPoint.clone(),new oe(e,t),new oe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new es(this.currentPoint.clone(),new oe(e,t),new oe(n,i),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new rs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(e+o,t+A,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,A){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,a,o,A),this}absellipse(e,t,n,i,s,a,o,A){let l=new ji(e,t,n,i,s,a,o,A);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mi=class r extends Ke{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=lt(i,0,2*Math.PI);let s=[],a=[],o=[],A=[],l=[],c=1/t,u=new b,h=new oe,d=new b,f=new b,y=new b,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=1*p,d.y=-m,d.z=0*p,y.copy(d),d.normalize(),A.push(d.x,d.y,d.z);break;case e.length-1:A.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=1*p,d.y=-m,d.z=0*p,f.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),A.push(d.x,d.y,d.z),y.copy(f)}for(let _=0;_<=t;_++){let g=n+_*c*i,v=Math.sin(g),E=Math.cos(g);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*E,a.push(u.x,u.y,u.z),h.x=_/t,h.y=S/(e.length-1),o.push(h.x,h.y);let P=A[3*S+0]*v,U=A[3*S+1],I=A[3*S+0]*E;l.push(P,U,I)}}for(let _=0;_<t;_++)for(let g=0;g<e.length-1;g++){let v=g+_*e.length,E=v,S=v+e.length,P=v+e.length+1,U=v+1;s.push(E,S,U),s.push(P,U,S)}this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},so=class r extends Mi{constructor(e=1,t=1,n=4,i=8){let s=new qi;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},ao=class r extends Ke{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],A=[],l=new b,c=new oe;a.push(0,0,0),o.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[h]/e+1)/2,c.y=(a[h+1]/e+1)/2,A.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yt=class r extends Ke{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,A=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:A};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],d=[],f=0,y=[],m=n/2,p=0;function _(g){let v=f,E=new oe,S=new b,P=0,U=g===!0?e:t,I=g===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,m*I,0),h.push(0,I,0),d.push(.5,.5),f++;let z=f;for(let G=0;G<=i;G++){let F=G/i*A+o,X=Math.cos(F),V=Math.sin(F);S.x=U*V,S.y=m*I,S.z=U*X,u.push(S.x,S.y,S.z),h.push(0,I,0),E.x=.5*X+.5,E.y=.5*V*I+.5,d.push(E.x,E.y),f++}for(let G=0;G<i;G++){let F=v+G,X=z+G;g===!0?c.push(X,X+1,F):c.push(X+1,X,F),P+=3}l.addGroup(p,P,g===!0?1:2),p+=P}(function(){let g=new b,v=new b,E=0,S=(t-e)/n;for(let P=0;P<=s;P++){let U=[],I=P/s,z=I*(t-e)+e;for(let G=0;G<=i;G++){let F=G/i,X=F*A+o,V=Math.sin(X),N=Math.cos(X);v.x=z*V,v.y=-I*n+m,v.z=z*N,u.push(v.x,v.y,v.z),g.set(V,S,N).normalize(),h.push(g.x,g.y,g.z),d.push(F,1-I),U.push(f++)}y.push(U)}for(let P=0;P<i;P++)for(let U=0;U<s;U++){let I=y[U][P],z=y[U+1][P],G=y[U+1][P+1],F=y[U][P+1];e>0&&(c.push(I,z,F),E+=3),t>0&&(c.push(z,G,F),E+=3)}l.addGroup(p,E,0),p+=E})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oo=class r extends Yt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wn=class r extends Ke{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(h,d,f,y){let m=y+1,p=[];for(let _=0;_<=m;_++){p[_]=[];let g=h.clone().lerp(f,_/m),v=d.clone().lerp(f,_/m),E=m-_;for(let S=0;S<=E;S++)p[_][S]=S===0&&_===m?g:g.clone().lerp(v,S/E)}for(let _=0;_<m;_++)for(let g=0;g<2*(m-_)-1;g++){let v=Math.floor(g/2);g%2==0?(A(p[_][v+1]),A(p[_+1][v]),A(p[_][v])):(A(p[_][v+1]),A(p[_+1][v+1]),A(p[_+1][v]))}}function A(h){s.push(h.x,h.y,h.z)}function l(h,d){let f=3*h;d.x=e[f+0],d.y=e[f+1],d.z=e[f+2]}function c(h,d,f,y){y<0&&h.x===1&&(a[d]=h.x-1),f.x===0&&f.z===0&&(a[d]=y/2/Math.PI+.5)}function u(h){return Math.atan2(h.z,-h.x)}(function(h){let d=new b,f=new b,y=new b;for(let m=0;m<t.length;m+=3)l(t[m+0],d),l(t[m+1],f),l(t[m+2],y),o(d,f,y,h)})(i),function(h){let d=new b;for(let f=0;f<s.length;f+=3)d.x=s[f+0],d.y=s[f+1],d.z=s[f+2],d.normalize().multiplyScalar(h),s[f+0]=d.x,s[f+1]=d.y,s[f+2]=d.z}(n),function(){let h=new b;for(let f=0;f<s.length;f+=3){h.x=s[f+0],h.y=s[f+1],h.z=s[f+2];let y=u(h)/2/Math.PI+.5,m=(d=h,Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);a.push(y,1-m)}var d;(function(){let f=new b,y=new b,m=new b,p=new b,_=new oe,g=new oe,v=new oe;for(let E=0,S=0;E<s.length;E+=9,S+=6){f.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),m.set(s[E+6],s[E+7],s[E+8]),_.set(a[S+0],a[S+1]),g.set(a[S+2],a[S+3]),v.set(a[S+4],a[S+5]),p.copy(f).add(y).add(m).divideScalar(3);let P=u(p);c(_,S+0,f,P),c(g,S+2,y,P),c(v,S+4,m,P)}})(),function(){for(let f=0;f<a.length;f+=6){let y=a[f+0],m=a[f+2],p=a[f+4],_=Math.max(y,m,p),g=Math.min(y,m,p);_>.9&&g<.1&&(y<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),p<.2&&(a[f+4]+=1))}}()}(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ao=class r extends Wn{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},br=new b,Er=new b,ea=new b,Tr=new gn,lo=class extends Ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Or*t),a=e.getIndex(),o=e.getAttribute("position"),A=a?a.count:o.count,l=[0,0,0],c=["a","b","c"],u=new Array(3),h={},d=[];for(let f=0;f<A;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:y,b:m,c:p}=Tr;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Tr.getNormal(ea),u[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let g=(_+1)%3,v=u[_],E=u[g],S=Tr[c[_]],P=Tr[c[g]],U=`${v}_${E}`,I=`${E}_${v}`;I in h&&h[I]?(ea.dot(h[I].normal)<=s&&(d.push(S.x,S.y,S.z),d.push(P.x,P.y,P.z)),h[I]=null):U in h||(h[U]={index0:l[_],index1:l[g],normal:ea.clone()})}}for(let f in h)if(h[f]){let{index0:y,index1:m}=h[f];br.fromBufferAttribute(o,y),Er.fromBufferAttribute(o,m),d.push(br.x,br.y,br.z),d.push(Er.x,Er.y,Er.z)}this.setAttribute("position",new be(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yi=class extends qi{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new qi().fromJSON(i))}return this}},eu=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=QA(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,A,l,c,u,h,d;if(n&&(s=function(f,y,m,p){let _=[],g,v,E,S,P;for(g=0,v=y.length;g<v;g++)E=y[g]*p,S=g<v-1?y[g+1]*p:f.length,P=QA(f,E,S,p,!1),P===P.next&&(P.steiner=!0),_.push(Au(P));for(_.sort(su),g=0;g<_.length;g++)m=au(_[g],m);return m}(r,e,s,t)),r.length>80*t){o=l=r[0],A=c=r[1];for(let f=t;f<i;f+=t)u=r[f],h=r[f+1],u<o&&(o=u),h<A&&(A=h),u>l&&(l=u),h>c&&(c=h);d=Math.max(l-o,c-A),d=d!==0?32767/d:0}return Zi(s,a,t,o,A,d,0),a};function QA(r,e,t,n,i){let s,a;if(i===function(o,A,l,c){let u=0;for(let h=A,d=l-c;h<l;h+=c)u+=(o[d]-o[h])*(o[h+1]+o[d+1]),d=h;return u}(r,e,t,n)>0)for(s=e;s<t;s+=n)a=$A(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=$A(s,r[s],r[s+1],a);return a&&ds(a,a.next)&&(Ki(a),a=a.next),a}function Xn(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!ds(n,n.next)&&Je(n.prev,n,n.next)!==0)n=n.next;else{if(Ki(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Zi(r,e,t,n,i,s,a){if(!r)return;!a&&s&&function(c,u,h,d){let f=c;do f.z===0&&(f.z=co(f.x,f.y,u,h,d)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==c);f.prevZ.nextZ=null,f.prevZ=null,function(y){let m,p,_,g,v,E,S,P,U=1;do{for(p=y,y=null,v=null,E=0;p;){for(E++,_=p,S=0,m=0;m<U&&(S++,_=_.nextZ,_);m++);for(P=U;S>0||P>0&&_;)S!==0&&(P===0||!_||p.z<=_.z)?(g=p,p=p.nextZ,S--):(g=_,_=_.nextZ,P--),v?v.nextZ=g:y=g,g.prevZ=v,v=g;p=_}v.nextZ=null,U*=2}while(E>1)}(f)}(r,n,i,s);let o,A,l=r;for(;r.prev!==r.next;)if(o=r.prev,A=r.next,s?nu(r,n,i,s):tu(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(A.i/t|0),Ki(r),r=A.next,l=A.next;else if((r=A)===l){a?a===1?Zi(r=iu(Xn(r),e,t),e,t,n,i,s,2):a===2&&ru(r,e,t,n,i,s):Zi(Xn(r),e,t,n,i,s,1);break}}function tu(r){let e=r.prev,t=r,n=r.next;if(Je(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,A=t.y,l=n.y,c=i<s?i<a?i:a:s<a?s:a,u=o<A?o<l?o:l:A<l?A:l,h=i>s?i>a?i:a:s>a?s:a,d=o>A?o>l?o:l:A>l?A:l,f=n.next;for(;f!==e;){if(f.x>=c&&f.x<=h&&f.y>=u&&f.y<=d&&ci(i,o,s,A,a,l,f.x,f.y)&&Je(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function nu(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Je(i,s,a)>=0)return!1;let o=i.x,A=s.x,l=a.x,c=i.y,u=s.y,h=a.y,d=o<A?o<l?o:l:A<l?A:l,f=c<u?c<h?c:h:u<h?u:h,y=o>A?o>l?o:l:A>l?A:l,m=c>u?c>h?c:h:u>h?u:h,p=co(d,f,e,t,n),_=co(y,m,e,t,n),g=r.prevZ,v=r.nextZ;for(;g&&g.z>=p&&v&&v.z<=_;){if(g.x>=d&&g.x<=y&&g.y>=f&&g.y<=m&&g!==i&&g!==a&&ci(o,c,A,u,l,h,g.x,g.y)&&Je(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=d&&v.x<=y&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&ci(o,c,A,u,l,h,v.x,v.y)&&Je(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=p;){if(g.x>=d&&g.x<=y&&g.y>=f&&g.y<=m&&g!==i&&g!==a&&ci(o,c,A,u,l,h,g.x,g.y)&&Je(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&ci(o,c,A,u,l,h,v.x,v.y)&&Je(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function iu(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!ds(i,s)&&Tl(i,n,n.next,s)&&Ji(i,s)&&Ji(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ki(n),Ki(n.next),n=r=s),n=n.next}while(n!==r);return Xn(n)}function ru(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lu(a,o)){let A=Pl(a,o);return a=Xn(a,a.next),A=Xn(A,A.next),Zi(a,e,t,n,i,s,0),void Zi(A,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function su(r,e){return r.x-e.x}function au(r,e){let t=function(i,s){let a,o=s,A=-1/0,l=i.x,c=i.y;do{if(c<=o.y&&c>=o.next.y&&o.next.y!==o.y){let m=o.x+(c-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=l&&m>A&&(A=m,a=o.x<o.next.x?o:o.next,m===l))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,h=a.x,d=a.y,f,y=1/0;o=a;do l>=o.x&&o.x>=h&&l!==o.x&&ci(c<d?l:A,c,h,d,c<d?A:l,c,o.x,o.y)&&(f=Math.abs(c-o.y)/(l-o.x),Ji(o,i)&&(f<y||f===y&&(o.x>a.x||o.x===a.x&&ou(a,o)))&&(a=o,y=f)),o=o.next;while(o!==u);return a}(r,e);if(!t)return e;let n=Pl(t,r);return Xn(n,n.next),Xn(t,t.next)}function ou(r,e){return Je(r.prev,r,e.prev)<0&&Je(e.next,r,r.next)<0}function co(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Au(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function ci(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function lu(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Tl(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}(r,e)&&(Ji(r,e)&&Ji(e,r)&&function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s}(r,e)&&(Je(r.prev,r,e.prev)||Je(r,e.prev,e))||ds(r,e)&&Je(r.prev,r,r.next)>0&&Je(e.prev,e,e.next)>0)}function Je(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ds(r,e){return r.x===e.x&&r.y===e.y}function Tl(r,e,t,n){let i=Rr(Je(r,e,t)),s=Rr(Je(r,e,n)),a=Rr(Je(t,n,r)),o=Rr(Je(t,n,e));return i!==s&&a!==o||!(i!==0||!Pr(r,t,e))||!(s!==0||!Pr(r,n,e))||!(a!==0||!Pr(t,r,n))||!(o!==0||!Pr(t,e,n))}function Pr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Rr(r){return r>0?1:r<0?-1:0}function Ji(r,e){return Je(r.prev,r,r.next)<0?Je(r,e,r.next)>=0&&Je(r,r.prev,e)>=0:Je(r,e,r.prev)<0||Je(r,r.next,e)<0}function Pl(r,e){let t=new ho(r.i,r.x,r.y),n=new ho(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function $A(r,e,t,n){let i=new ho(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ki(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ho(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var _n=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];el(e),tl(n,e);let a=e.length;t.forEach(el);for(let A=0;A<t.length;A++)i.push(a),a+=t[A].length,tl(n,t[A]);let o=eu(n,i);for(let A=0;A<o.length;A+=3)s.push(o.slice(A,A+3));return s}};function el(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function tl(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var as=class r extends Ke{constructor(e=new Yi([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,A=e.length;o<A;o++)a(e[o]);function a(o){let A=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:cu,g,v,E,S,P,U=!1;p&&(g=p.getSpacedPoints(c),U=!0,h=!1,v=p.computeFrenetFrames(c,!1),E=new b,S=new b,P=new b),h||(m=0,d=0,f=0,y=0);let I=o.extractPoints(l),z=I.shape,G=I.holes;if(!_n.isClockWise(z)){z=z.reverse();for(let T=0,C=G.length;T<C;T++){let M=G[T];_n.isClockWise(M)&&(G[T]=M.reverse())}}let F=_n.triangulateShape(z,G),X=z;for(let T=0,C=G.length;T<C;T++){let M=G[T];z=z.concat(M)}function V(T,C,M){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(C,M)}let N=z.length,q=F.length;function te(T,C,M){let L,D,K,H=T.x-C.x,$=T.y-C.y,ae=M.x-T.x,ee=M.y-T.y,k=H*H+$*$,Y=H*ee-$*ae;if(Math.abs(Y)>Number.EPSILON){let Q=Math.sqrt(k),ce=Math.sqrt(ae*ae+ee*ee),Me=C.x-$/Q,ye=C.y+H/Q,fe=((M.x-ee/ce-Me)*ee-(M.y+ae/ce-ye)*ae)/(H*ee-$*ae);L=Me+H*fe-T.x,D=ye+$*fe-T.y;let Re=L*L+D*D;if(Re<=2)return new oe(L,D);K=Math.sqrt(Re/2)}else{let Q=!1;H>Number.EPSILON?ae>Number.EPSILON&&(Q=!0):H<-Number.EPSILON?ae<-Number.EPSILON&&(Q=!0):Math.sign($)===Math.sign(ee)&&(Q=!0),Q?(L=-$,D=H,K=Math.sqrt(k)):(L=H,D=$,K=Math.sqrt(k/2))}return new oe(L/K,D/K)}let ie=[];for(let T=0,C=X.length,M=C-1,L=T+1;T<C;T++,M++,L++)M===C&&(M=0),L===C&&(L=0),ie[T]=te(X[T],X[M],X[L]);let Ae=[],he,re=ie.concat();for(let T=0,C=G.length;T<C;T++){let M=G[T];he=[];for(let L=0,D=M.length,K=D-1,H=L+1;L<D;L++,K++,H++)K===D&&(K=0),H===D&&(H=0),he[L]=te(M[L],M[K],M[H]);Ae.push(he),re=re.concat(he)}for(let T=0;T<m;T++){let C=T/m,M=d*Math.cos(C*Math.PI/2),L=f*Math.sin(C*Math.PI/2)+y;for(let D=0,K=X.length;D<K;D++){let H=V(X[D],ie[D],L);de(H.x,H.y,-M)}for(let D=0,K=G.length;D<K;D++){let H=G[D];he=Ae[D];for(let $=0,ae=H.length;$<ae;$++){let ee=V(H[$],he[$],L);de(ee.x,ee.y,-M)}}}let se=f+y;for(let T=0;T<N;T++){let C=h?V(z[T],re[T],se):z[T];U?(S.copy(v.normals[0]).multiplyScalar(C.x),E.copy(v.binormals[0]).multiplyScalar(C.y),P.copy(g[0]).add(S).add(E),de(P.x,P.y,P.z)):de(C.x,C.y,0)}for(let T=1;T<=c;T++)for(let C=0;C<N;C++){let M=h?V(z[C],re[C],se):z[C];U?(S.copy(v.normals[T]).multiplyScalar(M.x),E.copy(v.binormals[T]).multiplyScalar(M.y),P.copy(g[T]).add(S).add(E),de(P.x,P.y,P.z)):de(M.x,M.y,u/c*T)}for(let T=m-1;T>=0;T--){let C=T/m,M=d*Math.cos(C*Math.PI/2),L=f*Math.sin(C*Math.PI/2)+y;for(let D=0,K=X.length;D<K;D++){let H=V(X[D],ie[D],L);de(H.x,H.y,u+M)}for(let D=0,K=G.length;D<K;D++){let H=G[D];he=Ae[D];for(let $=0,ae=H.length;$<ae;$++){let ee=V(H[$],he[$],L);U?de(ee.x,ee.y+g[c-1].y,g[c-1].x+M):de(ee.x,ee.y,u+M)}}}function me(T,C){let M=T.length;for(;--M>=0;){let L=M,D=M-1;D<0&&(D=T.length-1);for(let K=0,H=c+2*m;K<H;K++){let $=N*K,ae=N*(K+1);x(C+L+$,C+D+$,C+D+ae,C+L+ae)}}}function de(T,C,M){A.push(T),A.push(C),A.push(M)}function R(T,C,M){O(T),O(C),O(M);let L=i.length/3,D=_.generateTopUV(n,i,L-3,L-2,L-1);j(D[0]),j(D[1]),j(D[2])}function x(T,C,M,L){O(T),O(C),O(L),O(C),O(M),O(L);let D=i.length/3,K=_.generateSideWallUV(n,i,D-6,D-3,D-2,D-1);j(K[0]),j(K[1]),j(K[3]),j(K[1]),j(K[2]),j(K[3])}function O(T){i.push(A[3*T+0]),i.push(A[3*T+1]),i.push(A[3*T+2])}function j(T){s.push(T.x),s.push(T.y)}(function(){let T=i.length/3;if(h){let C=0,M=N*C;for(let L=0;L<q;L++){let D=F[L];R(D[2]+M,D[1]+M,D[0]+M)}C=c+2*m,M=N*C;for(let L=0;L<q;L++){let D=F[L];R(D[0]+M,D[1]+M,D[2]+M)}}else{for(let C=0;C<q;C++){let M=F[C];R(M[2],M[1],M[0])}for(let C=0;C<q;C++){let M=F[C];R(M[0]+N*c,M[1]+N*c,M[2]+N*c)}}n.addGroup(T,i.length/3-T,0)})(),function(){let T=i.length/3,C=0;me(X,C),C+=X.length;for(let M=0,L=G.length;M<L;M++){let D=G[M];me(D,C),C+=D.length}n.addGroup(T,i.length/3-T,1)}()}this.setAttribute("position",new be(i,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ss[i.type]().fromJSON(i)),new r(n,e.options)}},cu={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],A=e[3*n+1],l=e[3*i],c=e[3*i+1];return[new oe(s,a),new oe(o,A),new oe(l,c)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],A=e[3*t+2],l=e[3*n],c=e[3*n+1],u=e[3*n+2],h=e[3*i],d=e[3*i+1],f=e[3*i+2],y=e[3*s],m=e[3*s+1],p=e[3*s+2];return Math.abs(o-c)<Math.abs(a-l)?[new oe(a,1-A),new oe(l,1-u),new oe(h,1-f),new oe(y,1-p)]:[new oe(o,1-A),new oe(c,1-u),new oe(d,1-f),new oe(m,1-p)]}},uo=class r extends Wn{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},po=class r extends Wn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fo=class r extends Ke{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],A=[],l=[],c=[],u=e,h=(t-e)/(i=Math.max(1,i)),d=new b,f=new oe;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let p=s+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),A.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,c.push(f.x,f.y)}u+=h}for(let y=0;y<i;y++){let m=y*(n+1);for(let p=0;p<n;p++){let _=p+m,g=_,v=_+n+1,E=_+n+2,S=_+1;o.push(g,v,S),o.push(v,E,S)}}this.setIndex(o),this.setAttribute("position",new be(A,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},os=class r extends Ke{constructor(e=new Yi([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,A=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,A,c),o+=A,A=0;function l(c){let u=i.length/3,h=c.extractPoints(t),d=h.shape,f=h.holes;_n.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=f.length;m<p;m++){let _=f[m];_n.isClockWise(_)===!0&&(f[m]=_.reverse())}let y=_n.triangulateShape(d,f);for(let m=0,p=f.length;m<p;m++){let _=f[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){let _=d[m];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,p=y.length;m<p;m++){let _=y[m],g=_[0]+u,v=_[1]+u,E=_[2]+u;n.push(g,v,E),A+=3}}this.setIndex(n),this.setAttribute("position",new be(i,3)),this.setAttribute("normal",new be(s,3)),this.setAttribute("uv",new be(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},jn=class r extends Ke{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(a+o,Math.PI),l=0,c=[],u=new b,h=new b,d=[],f=[],y=[],m=[];for(let p=0;p<=n;p++){let _=[],g=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&A===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let S=E/t;u.x=-e*Math.cos(i+S*s)*Math.sin(a+g*o),u.y=e*Math.cos(a+g*o),u.z=e*Math.sin(i+S*s)*Math.sin(a+g*o),f.push(u.x,u.y,u.z),h.copy(u).normalize(),y.push(h.x,h.y,h.z),m.push(S+v,1-g),_.push(l++)}c.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let g=c[p][_+1],v=c[p][_],E=c[p+1][_],S=c[p+1][_+1];(p!==0||a>0)&&d.push(g,v,S),(p!==n-1||A<Math.PI)&&d.push(v,E,S)}this.setIndex(d),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(y,3)),this.setAttribute("uv",new be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},mo=class r extends Wn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},wi=class r extends Ke{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],A=[],l=[],c=new b,u=new b,h=new b;for(let d=0;d<=n;d++)for(let f=0;f<=i;f++){let y=f/i*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),h.subVectors(u,c).normalize(),A.push(h.x,h.y,h.z),l.push(f/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let f=1;f<=i;f++){let y=(i+1)*d+f-1,m=(i+1)*(d-1)+f-1,p=(i+1)*(d-1)+f,_=(i+1)*d+f;a.push(y,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(A,3)),this.setAttribute("uv",new be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},go=class r extends Ke{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],A=[],l=[],c=[],u=new b,h=new b,d=new b,f=new b,y=new b,m=new b,p=new b;for(let g=0;g<=n;++g){let v=g/n*s*Math.PI*2;_(v,s,a,e,d),_(v+.01,s,a,e,f),m.subVectors(f,d),p.addVectors(f,d),y.crossVectors(m,p),p.crossVectors(y,m),y.normalize(),p.normalize();for(let E=0;E<=i;++E){let S=E/i*Math.PI*2,P=-t*Math.cos(S),U=t*Math.sin(S);u.x=d.x+(P*p.x+U*y.x),u.y=d.y+(P*p.y+U*y.y),u.z=d.z+(P*p.z+U*y.z),A.push(u.x,u.y,u.z),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/n),c.push(E/i)}}for(let g=1;g<=n;g++)for(let v=1;v<=i;v++){let E=(i+1)*(g-1)+(v-1),S=(i+1)*g+(v-1),P=(i+1)*g+v,U=(i+1)*(g-1)+v;o.push(E,S,U),o.push(S,P,U)}function _(g,v,E,S,P){let U=Math.cos(g),I=Math.sin(g),z=E/v*g,G=Math.cos(z);P.x=S*(2+G)*.5*U,P.y=S*(2+G)*I*.5,P.z=S*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new be(A,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},vo=class r extends Ke{constructor(e=new is(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new b,A=new b,l=new oe,c=new b,u=[],h=[],d=[],f=[];function y(m){c=e.getPointAt(m/t,c);let p=a.normals[m],_=a.binormals[m];for(let g=0;g<=i;g++){let v=g/i*Math.PI*2,E=Math.sin(v),S=-Math.cos(v);A.x=S*p.x+E*_.x,A.y=S*p.y+E*_.y,A.z=S*p.z+E*_.z,A.normalize(),h.push(A.x,A.y,A.z),o.x=c.x+n*A.x,o.y=c.y+n*A.y,o.z=c.z+n*A.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)y(m);y(s===!1?t:0),function(){for(let m=0;m<=t;m++)for(let p=0;p<=i;p++)l.x=m/t,l.y=p/i,d.push(l.x,l.y)}(),function(){for(let m=1;m<=t;m++)for(let p=1;p<=i;p++){let _=(i+1)*(m-1)+(p-1),g=(i+1)*m+(p-1),v=(i+1)*m+p,E=(i+1)*(m-1)+p;f.push(_,g,E),f.push(g,v,E)}}()})(),this.setIndex(f),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ss[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},_o=class extends Ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new b,s=new b;if(e.index!==null){let a=e.attributes.position,o=e.index,A=e.groups;A.length===0&&(A=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=A.length;l<c;++l){let u=A[l],h=u.start;for(let d=h,f=h+u.count;d<f;d+=3)for(let y=0;y<3;y++){let m=o.getX(d+y),p=o.getX(d+(y+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,p),nl(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,A=a.count/3;o<A;o++)for(let l=0;l<3;l++){let c=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,c),s.fromBufferAttribute(a,u),nl(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function nl(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Od=Object.freeze({__proto__:null,BoxGeometry:wn,CapsuleGeometry:so,CircleGeometry:ao,ConeGeometry:oo,CylinderGeometry:Yt,DodecahedronGeometry:Ao,EdgesGeometry:lo,ExtrudeGeometry:as,IcosahedronGeometry:uo,LatheGeometry:Mi,OctahedronGeometry:po,PlaneGeometry:qt,PolyhedronGeometry:Wn,RingGeometry:fo,ShapeGeometry:os,SphereGeometry:jn,TetrahedronGeometry:mo,TorusGeometry:wi,TorusKnotGeometry:go,TubeGeometry:vo,WireframeGeometry:_o}),qn=class extends Mn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var on=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Cr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function hu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let A=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends Si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:aA,endingEnd:aA}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],A=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case oA:s=e,o=2*t-n;break;case AA:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(A===void 0)switch(this.getSettings_().endingEnd){case oA:a=e,A=2*n-t;break;case AA:a=1,A=n+i[1]-i[0];break;default:a=e-1,A=t}let l=.5*(n-t),c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(A-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),y=f*f,m=y*f,p=-h*m+2*h*y-h*f,_=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*f+1,g=(-1-d)*m+(1.5+d)*y+.5*f,v=d*m-d*y;for(let E=0;E!==o;++E)s[E]=p*a[c+E]+_*a[l+E]+g*a[A+E]+v*a[u+E];return s}},xo=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==o;++h)s[h]=a[l+h]*u+a[A+h]*c;return s}},Mo=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},zt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cr(t,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cr(e.times,Array),values:Cr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case Ms:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ms}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let A=n[o];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,A),e=!1;break}if(a!==null&&a>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,A,a),e=!1;break}a=A}if(i!==void 0&&hu(i))for(let o=0,A=i.length;o!==A;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ms,s=e.length-1,a=1;for(let o=1;o<s;++o){let A=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)A=!0;else{let c=o*n,u=c-n,h=c+n;for(let d=0;d!==n;++d){let f=t[c+d];if(f!==t[u+d]||f!==t[h+d]){A=!0;break}}}if(A){if(o!==a){e[a]=e[o];let c=o*n,u=a*n;for(let h=0;h!==n;++h)t[u+h]=t[c+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,A=a*n,l=0;l!==n;++l)t[A+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};zt.prototype.TimeBufferType=Float32Array,zt.prototype.ValueBufferType=Float32Array,zt.prototype.DefaultInterpolation=Oa;var Hn=class extends zt{constructor(e,t,n){super(e,t,n)}};Hn.prototype.ValueTypeName="bool",Hn.prototype.ValueBufferType=Array,Hn.prototype.DefaultInterpolation=Fr,Hn.prototype.InterpolantFactoryMethodLinear=void 0,Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends zt{};wo.prototype.ValueTypeName="color";var So=class extends zt{};So.prototype.ValueTypeName="number";var bo=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Ht.slerpFlat(s,0,a,l-o,a,l,A);return s}},As=class extends zt{InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion",As.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends zt{constructor(e,t,n){super(e,t,n)}};kn.prototype.ValueTypeName="string",kn.prototype.ValueBufferType=Array,kn.prototype.DefaultInterpolation=Fr,kn.prototype.InterpolantFactoryMethodLinear=void 0,kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends zt{};Eo.prototype.ValueTypeName="vector";var To=class{constructor(e,t,n){let i=this,s,a=!1,o=0,A=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){A++,a===!1&&i.onStart!==void 0&&i.onStart(c,o,A),a=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,A),o===A&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return s?s(c):c},this.setURLModifier=function(c){return s=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],f=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return f}return null}}},uu=new To,Po=class{constructor(e){this.manager=e!==void 0?e:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Po.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yn=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ta=new Pe,il=new b,rl=new b,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;il.setFromMatrixPosition(e.matrixWorld),t.position.copy(il),rl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rl),t.updateMatrixWorld(),ta.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bd=new Pe,Fd=new b,zd=new b;var Co=class extends Ro{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},An=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new Co}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hd=new Pe,kd=new Pe,Gd=new Pe;var Vd=new b,Wd=new Ht,Xd=new b,jd=new b;var qd=new b,Yd=new Ht,Zd=new b,Jd=new b;var Ho="\\[\\]\\.:\\/",du=new RegExp("["+Ho+"]","g"),na="[^"+Ho+"]",pu="[^"+Ho.replace("\\.","")+"]",fu=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",na)+/(WCOD+)?/.source.replace("WCOD",pu)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",na)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",na)+"$"),mu=["material","materials","bones","map"],qe=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(du,"")}static parseTrackName(e){let t=fu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);mu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let A=n(o.children);if(A)return A}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=class{constructor(r,e,t){let n=t||qe.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray],qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kd=new Float32Array(1);var Qd=new Pe;var $d=new oe;var ep=new b,tp=new b;var np=new b;var ip=new b,rp=new Pe,sp=new Pe;var ap=new b,op=new Ue,Ap=new Ue;var lp=new b,cp=new b,hp=new b;var up=new b,dp=new Vn;var pp=new Wt;var fp=new b;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ia}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ia);var Rl=`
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
`;var $i=new b;function Rt(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),A=Math.PI/4;$i.copy(e),$i[n]=0,$i.normalize();let l=.5*a/(a+o),c=1-$i.angleTo(r)/A;return Math.sign($i[t])===1?c*l:o/(a+o)+l+l*(1-c)}var ps=class extends wn{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new b,A=new b,l=new b(e,t,n).divideScalar(2).subScalar(s),c=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,d=c.length/6,f=new b,y=.5/i;for(let m=0,p=0;m<c.length;m+=3,p+=2)switch(o.fromArray(c,m),A.copy(o),A.x-=Math.sign(A.x)*y,A.y-=Math.sign(A.y)*y,A.z-=Math.sign(A.z)*y,A.normalize(),c[m+0]=l.x*Math.sign(o.x)+A.x*s,c[m+1]=l.y*Math.sign(o.y)+A.y*s,c[m+2]=l.z*Math.sign(o.z)+A.z*s,u[m+0]=A.x,u[m+1]=A.y,u[m+2]=A.z,Math.floor(m/d)){case 0:f.set(1,0,0),h[p+0]=Rt(f,A,"z","y",s,n),h[p+1]=1-Rt(f,A,"y","z",s,t);break;case 1:f.set(-1,0,0),h[p+0]=1-Rt(f,A,"z","y",s,n),h[p+1]=1-Rt(f,A,"y","z",s,t);break;case 2:f.set(0,1,0),h[p+0]=1-Rt(f,A,"x","z",s,e),h[p+1]=Rt(f,A,"z","x",s,n);break;case 3:f.set(0,-1,0),h[p+0]=1-Rt(f,A,"x","z",s,e),h[p+1]=1-Rt(f,A,"z","x",s,n);break;case 4:f.set(0,0,1),h[p+0]=1-Rt(f,A,"x","y",s,e),h[p+1]=1-Rt(f,A,"y","x",s,t);break;case 5:f.set(0,0,-1),h[p+0]=Rt(f,A,"x","y",s,e),h[p+1]=1-Rt(f,A,"y","x",s,t);break}}};var xt={skin:"#B8835F",hair:"#2C2420",shirt:"#B66A4B",pants:"#3A3532"};var Go=new Map;function Il(r,{rough:e=.62,metal:t=0,opacity:n=1}={}){let i=`${r}|${e}|${t}|${n}`;if(!Go.has(i)){let s=new on({color:r,roughness:e,metalness:t});n<1&&Object.assign(s,{transparent:!0,opacity:n,depthWrite:!1}),Go.set(i,s)}return Go.get(i)}function Ll(r,e,{cast:t=!0,receive:n=!0}={}){let i=new ke(r,e);return i.castShadow=t,i.receiveShadow=n,i}var Mt=(r,e,t,n,i,s)=>Ll(new ps(r,e,t,4,Math.min(n,r/2,e/2,t/2)),typeof i=="string"?Il(i,s):i);var Ct=(r,e,t,n)=>(r.position.set(e,t,n),r);function gu(r,e,t,n,i=40){let s=[new oe(0,-e/2)];for(let a=0;a<=6;a++){let o=-Math.PI/2+a/6*(Math.PI/2);s.push(new oe(r-t+Math.cos(o)*t,-e/2+t+Math.sin(o)*t))}for(let a=0;a<=6;a++){let o=a/6*(Math.PI/2);s.push(new oe(r-t+Math.cos(o)*t,e/2-t+Math.sin(o)*t))}return s.push(new oe(0,e/2)),Ll(new Mi(s,i),Il(n))}function vu(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new xi(n);return i.colorSpace=At,i.anisotropy=4,i}var _u=2.48;function yu(r){let e={rough:.8};r.add(Ct(Mt(1.4,.44,1.4,.2,xt.hair,e),0,.52,-.02));let t=Ct(Mt(1.32,.28,.32,.13,xt.hair,e),-.06,.4,.52);t.rotation.z=.08,r.add(t),r.add(Ct(Mt(1.42,1.32,.5,.2,xt.hair,e),0,-.08,-.5));for(let n of[-1,1]){let i=new _t;i.position.set(n*.66,.42,-.08),i.add(Ct(Mt(.28,1.06,.98,.13,xt.hair,e),0,-.53,0));let s=Ct(Mt(.3,.26,.86,.12,xt.hair,e),n*.05,-1.08,-.04);s.rotation.z=n*.28,i.add(s),i.rotation.z=n*.03,r.add(i)}}function Cl(r){return vu(512,256,(e,t,n)=>{e.fillStyle=e.strokeStyle="#1E1B19",e.lineWidth=t*.014,e.lineCap="round";let i=(s,a)=>{e.beginPath(),a?(e.ellipse(s,n*.4,t*.018,n*.075,0,0,Math.PI*2),e.fill()):(e.arc(s,n*.37,t*.026,Math.PI*.15,Math.PI*.85),e.stroke())};i(t*.43,r==="open"),i(t*.57,r==="open"),e.beginPath(),e.arc(t*.5,n*.5,t*.05,Math.PI*.25,Math.PI*.75),e.stroke()})}function Dl(r,e,t,n,i){let s=new b().subVectors(e,r),a=s.length(),o=Mt(t,a,n,Math.min(.12,t/2.2),i);return o.position.copy(r).addScaledVector(s,.5),o.quaternion.setFromUnitVectors(new b(0,1,0),s.normalize()),o}function Ul(){let r=new _t,e=(A,l,c)=>new b(A,l,c);r.add(Ct(Mt(3.4,.42,2.9,.2,"#D8C8B4",{rough:.95}),0,-.24,.45)),r.add(Ct(Mt(3.3,.04,2.8,.02,"#CDBBA3",{rough:1}),0,-.02,.45)),r.add(Ct(Mt(1.6,1.8,.82,.12,xt.shirt),0,.92,0));let t=new _t;t.position.set(0,_u,0),t.add(gu(.62,1.22,.24,xt.skin));let n=Cl("closed"),i=Cl("open"),s=new on({map:n,transparent:!0,roughness:.7,depthWrite:!1});t.add(new ke(new Yt(.625,.625,1,48,1,!0,-Math.PI/2,Math.PI),s)),yu(t),r.add(t);let a=[];for(let A of[-1,1]){let l=e(A*.42,.28,.1),c=e(A*1.42,.3,1.05),u=e(-A*.5,.3+(A>0?.2:0),1.55-(A>0?.08:0));r.add(Dl(l,c,.8,.78,xt.pants)),r.add(Dl(c,u,.66,.62,xt.pants));let h=Ct(Mt(.42,.34,.66,.14,xt.skin),u.x-A*.38,u.y-.02,u.z-.1);h.rotation.y=A*.5,r.add(h),a.push(c)}let o=[];for(let[A,l]of[-1,1].entries()){let c=e(l*1.04,1.66,0),u=e(a[A].x-l*.08,a[A].y+.5,a[A].z-.08),h=new _t;h.position.copy(c),h.add(Ct(Mt(.48,.62,.48,.12,xt.shirt),0,-.26,0));let d=c.distanceTo(u);h.add(Ct(Mt(.42,d,.42,.12,xt.skin),0,-d/2,0)),h.add(Ct(Mt(.5,.3,.56,.14,xt.skin),0,-d-.06,.04)),h.quaternion.setFromUnitVectors(new b(0,-1,0),u.clone().sub(c).normalize()),o.push(h),r.add(h)}return{group:r,setEyes(A){s.map=A?i:n}}}var Ve={cols:720,rows:272,top:80,step:.5,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAIDH////////A+D//////////////z8AAAAAAADg////fwAAAAAAcADAAAAAAAcAAMD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8B8A//////8HgP///////////////wMAAAAAAADg////DwAAAAAAAAAAAAAAAAAAAAD4//wBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wP/5+P////8P/////////////////wEAAAAAAADg//8fMAMAAAAAAAAAAAAAAAAAAAAA/v8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMg/wP/7x3/////D////////////////PwYAAAAAAADA/39/AAAAAAAAAAAAAAAAAAAAAAAAwP9XAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4fMPjjP47//2+A/////////////////xsAAAAAAAAA+B/+AwAAAAAAAAAAAAAAAAAAAAAAAOAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8EH8AAAAd7//w+A/////////////////w8AAAAAAAAA8A/wAAAAAAAAAAAAAAAAAAAAAAzAAfxPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/x3wwMHP/////x8A/P///////////////w8AAAAAAAAAwAcAAAAAAAAAAAAAAPwDAAAAAAAAAP7//wMAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAD8///4if8f////wgcA4P///////////////wcAAAAAAAAAAAAAAAAAAAAAAAAA//8DAAAAAAD++////wcAAAAAAHAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg3//3P///j//z/wMAAAAA/////////////wMAAAAAAAAAAAAAAAAAAAAAAAD4/w8AAAAAAPD//////w8AAAAAgP3/NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P//34H/n////wEAAAAA+P///////////z8AAAAAAAAAAAAAAAAAAAAAAID/HwAAAAAYwP///////w8AAAAAwP//8z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPg/BgCwv////wMAAAAA4P///////////wMAAAAAAAAAAAAAAAAAAAAAAID/AQAAAAAA8P///////wMAAAAAAPh3gD8AAAAAAAAAAAAAAAAAAAAAAAAAAMD/f/AAAAAY/AAAAAAAAAAAwP///////////wMAAAAAAAAAAGAAAAAAAAAAAOA/AAAAAADg8///////nwcAAAAAwAEHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//wMAfOA//49//x8AAAAAgP///////////wAAAAAAAAAAAAAAAAAAAAAAAPgPAAAAgAH+////////+/8/wAcAAAF/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//w+Af/h//+P///8AAAAAAP//////////PwAAAAAAAAAAAAAAAAAAAAAAAPwHAAD4cEL/////////////wf8HAIB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////P/z///H///8BAAAAgP//////////DwAAAAAAAAAAAAAAAAAAAAAAAP4BAAD+8/z+//////////////8HAAD+BwAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////f/D/HvD///8PAAAAAP//////////DwAAAAAAAAAAAAAAAAAAAAAAgH8AAAD+4/z///////////////8HAMD//w8AAAAAAAAABwAAAAAAAAAAAAAAAOD//P///4B/H/j/////AQAAAP//////////DwAAAAAAAAAAAAAAAAAAAAAAwP8AAID/ff////////////////8Hx/3//x8AAAAAAAAAHwAAAADgBwAAAAAAAAB/+P///wCOf/D/////BwAAAP7/////////HwAAgAEAAAAAAAAAnAAAAAAAAP8DAOD///////////////////+f//////+BDwAAAADgAwAAAID//wEAAAAAgAEA+P///8fA/+D//////wAAAPj///////+/HwAAQAAAAAAAAADw/x8AAAAAAPgPAPD/+////////////////////////////wAAAADgAAAAAPj///+/BwAAnMcA4P///3/A/4H//////wMAAPz/////////DwAAAAAAAAAAAMD+/z8AAAAAAADwAcD/+////////////////////////////wAAcAAAAAAAAP7//////wPI/+9+4P///3+8/wPg/////wMAAPz/////////BwAAAAAAAAAAAPz///8DAAAAAADg/+H/+//////////////////////////////P9/8PAAAAAP///////x//////z////7//+3/gP+7//wcAAPD+////////AAAAAAAAAAAAgP//////AQAAHwAA/w//+///////////////////////////////5///DwAA+P///////////////////9/+//fxP8b//wEAAOD///////8fAAAAAAAAAAAA8P//////H4AGD97////+////////////////////////////////////fwAA+P///////////////w/g/wP8/v/9D8b//x8AAOD///////8AAAAAAAAAAAAA/P///////4A/+P//////9////////////////////////////////////wMA4P/////////////////////////9P+D///8BAPD//////wAAAAAAAAAAAAAA5v///////4e/////////9////////////////////////////////////38AAP//////////////////////////P+DD//8HAPD/////PwAAAAAAAAAAAAAA8P///////4eP////////+f////////////////////////////////////8DwPn/////////////////////////HwDg//8/APD/////HwAAAAAAAAAAAAAA/P///////zf///////////////////////////////////////////////8f/P/////////////////////////vBwD4//8fAPD/////BwAAn/4HAAAAAAAA//////////////////////////////////////////////////////////8P////////////////////////////AQD4/+MPAOD/////AACA//8fAAAAAAAA//////8/gP//////////////////////////////////////////////g/8A/v/////////////////////////7A/D//+cDAID///8BAACA+f8fAAAAAACA//8P/v+/jv//////////////////////////////////////////////AP8A+P/////////////////////////7H/j//z8BAID///8AAAAA//8fAAAAAADg//8H//8//v//////////////////////////////////////////////APAAAOb////////////////////////5f/D5/z8AAID///8AAAAA/P8HAAAAAAD4//+P/////f////////////////////////////////////////////8fAAAPAOD//////////////////////w/+/WDA//8AAAD//38AAAAA/P8AAAAAAAD////z//////////////////////////////////////////////////8/AAB/gP///////////////////////wfwAHwA//8AAAD+/z8AAAAAAA4AAAAAAMD//3/8//////////////////////////////////////////////////9/AAAAwP///////////////////////wMAHyAA/HcAAAD4/x8AAAAAAAAAAAAAAPD//x/8////////////////////////////////////////////////////AAAA8P//////////////////////fwAAh/t/4M8AAAD4/w8AAAAAAAAAAA4AAPz//w/8/////////////////////////////////////////////3////9jAAAA+P//////////////////////PwAAgPv/AWwAAADg/w8AAAAAAAAAAAQAAP7//wf8/////////////////////////////////////////////////z8AAAAA8P//////////////////////HwAAAPD/D2AAAADA/w8AAAAAAAAAAAQAAPz//wf8////////////////////////////////////////////g4///wcAAGAA4P//////////////////////DwAAAPz/vwEAAACA/wcAAAAAAAAAAABgAPz//w/8////////////////////////////////////////////AfP//wEAAEAA/v//////////////////////BwAAAPD/n+EAAAAA4AMAAAAAAAAAAAAwAP7//7/7P/7///////////////////////////////////////9/APh/OAAAAAAAnP//fz+D4P//////////////BwAAAPD/H+ABAAAAgAMAAAAAAAAAAAAgAPz//z9AGP////////////////////////////////////////8fAP4XAAAAAAAAAPj/HwcAAP//////////////BwAAAPj/P/ADAAAAAAAAAAAAAAAAAAAOAPz//z/g//////////////////////////////////////////N/gH8DAAAAAAAAAPD//wAAAPj/////////////PwAAAPz///wHAAAAAAAAAAAAAAAAAOAHAPjP/w/w//////////////////////////////////////8PAMADwP8DAAAAAAAAAAD27wEAAOD/////////////fwAAAPj///8PAAAAAAAAAAAAAAAAAO4DAPjD/wP4//////////////////////////////////////8HAAAA8B8AAAAAAAAAAADw/wAAAMD/////////////fwAAAOH///8fAAAAAAAAAAAAAAAAAP4fAACY/3M4//////////////////////////////////////8DAAAA/n8AAAAAAAAAAAD8fAAAAAD//////////////w8AAMD///8/AAAAAAAAAAAAAAAAAP4fAAD+/zd8//////////////////////////////////////8AAAAA/j8AAAAAAAAQAAB/HAAAAAD+//////////////8AAMP///8/AAAAAAAAAAAAAAAAAPgPAAAf/xP8/////////////////////////////////////z8AAACA/38AAAAAAAAAAMAPBAAAAAD8//////////////8BgMf///9/AAAAAAAAAAAAAAAAAPgHAAA//wP8/////////////////////////////////////x8AAACA/38AAAAAAAAAAPgHAAAAAADw//////////////8fAOP/////AAAAAAAAAAAAAAAAAPgfAAD/HwD8/////////////////////////////////////wcAAACA/w8AAAAAAAAAAP4BAAAAAADw////////////////D/j/////BwAAAAAAAAAAAAAAgP8/AAD+fwD+/////////////////////////////////////x8AAACA/w8YAAAAAAAAwIsAAAAAAADg////////////////D///////PwAAAAAAAAAAAAAAwP9/AAD/Db7//////////////////////////////////////x8AAACA/x+wAQAAAAAA2AQAAAAAAADg/f//////////////D/7/////PwAAAAAAAAAAAAAA+N//AAD+7////////////////////////////////////////+8xAACA/wMAAAAAAAAADgAAAAAAAADg/f//////////////D/7//////wAAAAAAAAAAAAAA+A/+AcD///////////////////////////////////////////9jAACA/wAAAAAAAADABwAAAAAAAADA+f//////////////f/7//////wEAAAAAAAAAAAAA+M//Af7///////////////////////////////////////////9/AAAA/wEAAAAAAABEAAAAAAAAAACA4f//////////////f/z//////wEAAAAAAAAAAAAA8M//D/7///////////////////////////////////////////9/AAAAPwAAAAcAgD4AAAAAAAAAAAAAw///////////////P/7//////wEAAAAAAAAAAAAA+M//D/////////////////////////////////////////////9/AAAAHwAAAAwI8AAAAAAAAAAAAAAAgP//////////////f////////wMAAAAAAAAAAAAA+OH/x/////////////////////////////////////////////9/AAAAHwAAAAD8AAAAAAAAAAAAAAAAAP//////////////////////3wEAAAAAAAAAAAAAAID/9//////////////////////////////////////////////zAAAADgAAAABAAAAAAAAAAAAAAAAAgP//////////////////////5wMAAAAAAAAAAAAAAMD/+//////////////////////////////////////////////zAACAAQAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////8QAAAAAAAAAAAAAAAPAB/P/////////////////////////////////////////////zAADAAQAAAAAAAAAAAAAAAAAAAAAAAP7//////////////////4cP8A0AAAAAAAAAAAAAAAAw///////////////////////////////////////////////zAQAgAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////////////8f+B8AAAAAAAAAAAAAAAD8///////////////////////////////////////////////xAQAgAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////8A/j8AAAAAAAAAAAAAAMD///////////////////////////////////////////////85AwAQAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////////////8A/n8AAAAAAAAAAAAAAMD///////////////////////////////////////////////8xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////////////////38Q/n8AAAAAAAAAAAAAAID//////////////////////////////////////////////384AAAEAAAAAAAAAAAAAAAAAAAAAAAAAID//////////////////38ZgH8AAAAAAAAAAAAAAAD4/////////////////////////////////////////////394AAABAAAAAAAAAAAAAAAAAAAAAAAAAID////////////////////hgHsAAAAAAAAAAAAAAAD4/////////////////////////////////////////////z/4AIABAAAAAAAAAAAAAAAAAAAAAAAAAID////////////////////vAQAAAAAAAAAAAAAAAADw/////////7//+P///////////////////////////////x/YABAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////AQAAAAAAAAAAAAAAAADg/////////x9++P///////////////////////////////w8QABgAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////////8/AAAAAAAAAAAAAAAAAADg////+f///w/+/////////////////////////////////wcegAMAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////////8PAAAAAAAAAAAAAAAAAADg////+////w98/P///////////////////////////////wN44AAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////////kAAAAAAAAAAAAAAAAAAADg////4////wMY8P///////////////////////////////wD4PwAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////P3iAAQAAAAAAAAAAAAAAgD/g///xz////wMAwP///////////////////////////////wD8LwAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////DwAAAAAAAAAAAAAAAAAA4P///z/wD/7//wMAgP//////////////////////////////PwD/HwAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////BwAAAAAAAAAAAAAAAAAA4P//fwD+H/7//wAAAPz///////////////////////////9/D4D/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////DwAAAAAAAAAAAAAAAAAAwP//fwDOP+D//wBgAPj///////////////////////////8/AIB3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////HwAAAAAAAAAAAAAAAAAAwP//fwAG/8H//wH/Afj///////////////////////////8PAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////DwAAAAAAAAAAAAAAAAAAwP//HwAP/sf/////z/7///////////////////////////8PAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////AAAAAAAAAAAAAAAAAAAAwP//AwAP+N//f/7///////////////////////////////8PAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////8fAAAAAAAAAAAAAAAAAAAAwP//gQEP4N//+f//////////////////////////////+/8DAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8PAAAAAAAAAAAAAAAAAAAA4P//8AEPgJO/9P///////////////////////////////P8AAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8PAAAAAAAAAAAAAAIAAAAA4P//bAAPgIf/+P////////////////////////////9/HPwAAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8DAAAAAAAAAAAAAEADAAAA4P//DQACgAf++/////////////////////////////8PDPwBAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////////8DAAAAAAAAAAAAAMAAAAAA4P//AAAA7gP/+/////////////////////////////8/AP4DAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////////8DAAAAAAAAAAAAAAAwAAAAwP9/AAAA/wD+//////////////////////////////9/B/4HAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//////////////8BAAAAAAAAAAAAAAAAAAAAwP8fAHB+fAB47///////////////////////////////P+AHAP4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////8BAAAAAAAAAAAAAAAAAAAAAPgf+P//cQB49///////////////////////////////P/AHAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////8BAAAAAAAAAAAAAAAAAAAAADgA//8/EABghD2f////////////////////////////A/AHBP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////////8DAAAAAAAAAAAAAAAAAAAAADjg//9/EACAwQCQ////////////////////////////AeAP8P8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//////////////8DAAAAAAAAAAAAAAAAAAAAAPj///9/AACAXwCf////////////////////////////APAH//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//////////////8AAAAAAAAAAAAAAAAAAAAAAPj///9/AAAAAgCP////////////////////////////APCH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////x8AAAAAAAAAAAAAAAAAAAAAAPz///8fAAAAAACA////////////////////////////ATDk/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA+P///////////x8AAAAAAAAAAAAAAAAAAAAAAP////9/AAAAAADA////////////////////////////AwD4/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////wMAAAAAAAAAAAAAAAAAAAAAwP//////AAAAAADA////////////////////////////AzD8H4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7P///////////wEAAAAAAAAAAAAAAAAAAGAA4P//////HwB+AADg////////////////////////////BwD+BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P///////////wAAAAAAAAAAAAAAAAAAAAAA4P//////fwD/AQDg////////////////////////////DwD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////fwAAAAAAAAAAAAAAAAAAAAAA8P///////4D/H2Dw////////////////////////////DwB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwPf/////////PwAAAAAAAAAAAAAAAAAAAAAA8P///////wf///n/////////////////////////////DwBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgOf/////////PwAAAAAAAAAAAAAAAAAAAAAA8P///////5//////////////////////////////////DwBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgMf/////////PwAAAAAAAAAAAAAAAAAAAAAA8P//////////////////////////////////////////HwAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN///////3/gPwAAAAAAAAAAAAAAAAAAAAAA+P//////////////////8f//////////////////////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACL7/////Bz4AfgAAAAAAAAAAAAAAAAAAAAAw+P//////////////////4f//////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACPz/////AwAAfAAAAAAAAAAAAAAAAAAAAJAY/v//////////////////4f//////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHr/////AAAAfAAAAAAAAAAAAAAAAAAAAOCb////////////////////w///////////////////////DwAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7+//9/AAAA/AAAAAAAAAAAAAAAAAAAABjj///////////////f////x///////////////////////AwAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz8//8/AAAA/AAAAAAAAAAAAAAAAAAAAADg//////////////+P////D/7/////////////////////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPDx//8/AAAA+CQAAAAAAAAAAAAAAAAAAADw//////////////+f////H/z/////////////////////AYABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDj//8/AAAA+CAAAAAAAAAAAAAAAAAAAAD4//////////////8f////fwD9////////////////////AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDj//8/AAAA8GAAAAAAAAAAAAAAAAAAAAD8//////////////8//v///4D9////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDH//8/AAAA4PgAAAAAAAAAAAAAAAAAAAD8//////////////8//v///8DB////////////////////DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICH//8fAAAAcJgBAAAAAAAAAAAAAAAAAAD+//////////////9//P///+ADAOD///////////////8/DgUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//8fAAAAABgPAAAAAAAAAAAAAAAAAAD//////////////////P////8HAMD///////////////8fDwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8/v8fAAAAABADAAAAAAAAAAAAAAAAAAD/////////////////8P////8/AID///////////////8PDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4/P8fAAAAfAAGAAAAAAAAAAAAAAAAAID/////////////////4P////9/AAD///////////////8DBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY+P8fAACA/wMcAAAAAAAAAAAAAAAAAID/////////////////4f//////AAD8//////////////8BBwAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAA8P8fAACA8x84AAAAAAAAAAAAAAAAAMD/////////////////w///////AAD+/////////////x8AAwAAAAAAAAAAAAAAAAAAAAAAAIAbAAAAAAAAAAAAAAAA9P8/AMDDhj/AAQAAAAAAAAAAAAAAAMD/////////////////w///////AAD8/////5///////wMAAgAAAAAAAAAAAAAAAAAAAAAAAABYAAAAAAAAAAAAAAAA4P8/APgHAPwxAAAAAAAAAAAAAAAAAOD/////////////////x/////9/AAD4////fwD/////fAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAQAAAAAAAAAAAAAA4P8/APgHAPgXAAAAAAAAAAAAAAAAAOD/////////////////x/////8/AADw/v//PwD/////GAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAA8P9/APgHAPBPAAAAAAAAAAAAAAAAAID/////////////////h/////8/AAAA/v//PwD+//8/OAAAGAAAAAAAAAAAAAAAAAAAAAAAAACABwAAAAAAAAAAAAAA4P//APwDAHDnHwAAAAAAAAAAAAAAAID/////////////////B/7///8PAAAA/v//HwD+//8PfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAA4P//Af4DAADAPwAAAAAAAAAAAAAAAID/////////////////B/7///8PAAAA/v//BwD4//8PPgAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGgP//x/8BAAD4/wAAAAAAAAAAAAAAAID/////////////////D/z///8HAAAA/v//AwD4//8PPgAADgAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8BAPj4/14GAAAAAAAAAAAAAID/////////////////P/z///8DAAAA/v//AQDw//8fHgAAHwAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8BAPAAA0AQAAAAAAAAAAAAAID/////////////////P/j///8BAAAA/P//AADw//8/AAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///8BAAAAAAAUAAAAAAAAAAAgAID/////////////////f/D//38AAAAA/P8/AADw//9/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///8AAAAAAAAIAAAAAAAAAACgBID/////////////////f/j//w8AAAAA/P8fAADw////AAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//8QAAAAAAAwAAAAAAAAAAAABMD/////////////////f+H//wMAAAAA/P8fAADw/f//AQCAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg8f//AQAAAAAgAAAAAAAAAAAAAMD//////////////////+H//wEAAAAA+P8HAADw+P//AwCADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//AwAAAAAgAAAAAAAAAAAAA+D//////////////////+H//wAAAAAA+P8BAAAA+P//AwCADwAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//AwAAAABgAAAAAAAAAADAA/D//////////////////+f/HwAAAAAA8P8BAAAA+P//BwAAHwAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//AwAAAABAAAAAAAAAAAAAAOD//////////////////+//BwAAAAAA8P8BAAAA+P//BwAAfgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/AwAAAABgAAAAAAAAAAAAAMD/////////////////////AAAAAAAA4P8BAAAA8P//BwAA/wEAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/AQAAAAAgAQAAAAAAAAAAAMD///////////////////8/AAAAAAAA4P8BAAAG8P//BwAA/wEAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAGAAAAAAAAAAAAAAAAMD///////////////////8HABwAAAAA4P8BAAAC8P//BwAA3gUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AQCA+wAQAAAAAAAAAAAAAMD//////////////////38AABwAAAAAwP8BAAAC8PD/BwCA/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AQDAGwAAAAAAAAAAAAAAAID//////////////////38AcAAAAAAAwP8AAAAG8OD/BwCA+Q8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AQD8/4BBAAAAAAAAAAAAAID////////////////////AfwAAAAAAgv8AAAAC4MD/BwDA8A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAwD+/65/AAAAAAAAAAAAAAD+///////////////////9fwAAAAAAgP8AAAADcMD/AQDA+QcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAwD///8/AAAAAAAAAAAAAAD8////////////////////fwAAAAAAAP8AAAAAYIB/AADg4A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwBwP///8/AAAAAAAAAAAAAADw////////////////////PwAAAAAAAP8BAAAA8AE+AAAw8B8AABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA35////9/AAAAAAAAAAAAAADg////////////////////PwAAAAAAAP8DAAAA8AEeAAA44BwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//3/////AAAAAAAAAAAAAADg////////////////////PwAAAAAAAJ4HAAAA8AEmAAAcwB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//////AwAAAAAAAAAAAADg////////////////////HwAAAAAAAJ4HAAAM8AEAAAAE8B8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8Pj/////BwAAAAAAAAAAAADA////////////////////DwAAAAAAAIAPAAAE8AEAAAAG8D8AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0Pj/////DwAAAAAAAAAAAADA////////////////////DwAAAAAAAIAPAAAIwAMAAAAEWD8AIAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////HwAAAAAAAAAAAAAA////////////////////BwAAAAAAAIAPAAAIgA8AAAAOmB8AAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////PwAAAAAAAAAAAAAA/P//////////////////BwAAAAAAAIAPAAAAgB8AAAAPHh8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//////z8AAAAAAAAAAAAA+P//B/7/////////////AwAAAAAAAAAAAADAAD8AAIA/Bg4AAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD//////38AAAAAAAAAAAAA8P//APz/////////////AwAAAAAAAAAAAADAD38AAMD/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8BAAAAAAAAAAAAwA8YAPz/////////////AQAAAAAAAAAAAADAH34AAPgfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////8DAAAAAAAAAAAAAAMAAHj+////////////AAAAAAAAAAAAAACAH34AAfg/ACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8DAAAAAAAAAAAAAAAAAAD+//////////9/AAAAAAAAAAAAAAAAf34AAfwPACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////8HAAAAAAAAAAAAAAAAAAD7//////////9/AAAAAAAABAAAAAAA/HwIAP4PAAhAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj///////8HAAAAAAAAAAAAAAAAAAD4//////////8/AAAAAAAAAAAAAACA/f0Jwv8PAAQDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////8PAAAAAAAAAAAAAAAAAAD4//////////8fAAAAAAAAAAAAAAAA/f8BwP8fAIADAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAPz///////8fAAAAAAAAAAAAAAAAAED4//////////8HAAAAAAAAAAAAAAAA4P8B/P8fAIYDAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///////8fAAAAAAAAAAAAAAAAAAD8//////////8BAAAAAAAAAAAAAAAA7P8D/v8/DscDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////8PAAAAAAAAAAAAAAAAAAD8//////////8AAAAAAAAAAAAAAAAA7H8D/v8//4MDAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAgP////////8/AAAAAAAAAAAAAAAAADD8/////////38AAAAAAAAAAAAAAAAAwP8C/v+PycEDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAgP//////////AAAAAAAAAAAAAAAAAAD8/////////z8AAAAAAAAAAAAAAAAAsP8D/P+PCcB1AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AwP//////////BwAAAAAAAAAAAAAAAAD+/////////x8AAAAAAAAAAAAAAAAAMP8D/P/PfcDh/wEAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAwP//////////PwAAAAAAAAAAAAAAAAD+/////////w8AAAAAAAAAAAAAAAAAYP8B/P/H/8DgvwEAAAgAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////fwAAAAAAAAAAAAAAAAD8/////////w8AAAAAAAAAAAAAAAAAYP4f+v/D/8eZnz8AAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///////////wIAAAAAAAAAAAAAAAD8/////////wcAAAAAAAAAAAAAAAAAgP4f8P/DDxgQH/8D4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////////////8BAAAAAAAAAAAAAAD4/////////wEAAAAAAAAAAAAAAAAAgP2/8f/hH4APv/8PAPABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////////8HAAAAAAAAAAAAAADw/////////wEAAAAAAAAAAAAAAAAAAPm/4f/hH/A/////AMADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////////////8PAAAAAAAAAAAAAADg/////////wAAAAAAAAAAAAAAAAAAAPAPAODBP/Az/v//AwADAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAA4P////////////8fAAAAAAAAAAAAAADA/////////wAAAAAAAAAAAAAAAAAAAPAPACCAeQAA7v//B4APAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P////////////9/AAAAAAAAAAAAAACA/////////wAAAMAAAAAAAAAAAAAAAMAPAADAfQAAAP//H8AHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//////////////AwAAAAAAAAAAAAAA/////////wAAAAAAAAAAAAAAAAAAAJAPAADA+QAAJPz/T/ghAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//////////////AwAAAAAAAAAAAAAA////////fwAAAAAAAAAAAAAAAAAAAABfAAKAowEANvD///9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//////////////BwAAAAAAAAAAAAAA/////////wAAAAAAAAAAAAAAAAAAAAD4IQAAAwAAMPD//zzgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//////////////BwAAAAAAAAAAAAAA/v///////wAAAAAAAAAAAAAAAAAAAAD8/18AAAAAMOD//wDABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////BwAAAAAAAAAAAAAA/v///////wAAAAAAAAAAAQAAAAAAAADw/w8AAgDAAPD/fwCABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////BwAAAAAIAAAAAAAA/v///////wAAAAAAAAAAAAAAAAAAAACA/x8AAHjIAPj//wAAdgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////BwAAAAAAAAAAAAAA/P//////fwAAAAAAAAAAAAAAAAAAAAAA8P//528hAPj/+EEA7gIAAAAQAIAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAPz/////////////AwAAAAAAAAAAAAAA/P//////fwAAAAAAAAAAAAAAAAAAAAAAAPj//34AAAB/8EMAHAYAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAPz/////////////AwAAAAAAAAAAAAAA/P///////wAAAAAAAAAAAAAAAAAAAAAAAADGgR8AAAB+4DcCwAcAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAPj/////////////AQAAAAAAAAAAAAAA/P///////wAAAAAAAAAAAAAAAAAAAAAAAADggwcAAAAAwH8AgA8AAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAPj/////////////AAAAAAAAAAAAAAAA/P///////wEAAAAAAAAAAAAAAAAAAAAIAAAAywMAAAAQgH8AAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////9/AAAAAAAAAAAAAAAA+P///////wMAAAAAAAAAAAAAAAAAAAAIAAAAaAAAAAAwADAAABgYAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAPD///////////8/AAAAAAAAAAAAAAAA+P///////0MAAAAAAAAAAAAAAAAAAAAAAAAAAADwBwIwAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8/AAAAAAAAAAAAAAAA+P///////0MAAAAAAAAAAAAAAAAAAAAAAAAAAABwngF4AAAMgAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8fAAAAAAAAAAAAAAAA/P///////4MDDgAAAAAAAAAAAAAAAAAAAAAAAADg/wN4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8PAAAAAAAAAAAAAAAA/v///////wMEDgAAAAAAAAAAAAAAAAAAAAAAAADw/wN4AAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8HAAAAAAAAAAAAAAAA/v///////wMAHwAAAAAAAAAAAAAAAAAAAAAAAADw/wP4AAAAAAAAAAAAAMABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8DAAAAAAAAAAAAAAAA/////////wOAHwAAAAAAAAAAAAAAAAAAAAAAAGD4/wP8AAAAAADAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8HAAAAAAAAAAAAAAAA/////////wOAHwAAAAAAAAAAAAAAAAAAAAAAAPj8/wP4AwAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8DAAAAAAAAAAAAAAAA/////////wPAHwAAAAAAAAAAAAAAAAAAAAAAAPz//wD4BwAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////8HAAAAAAAAAAAAAAAA/////////wPgHwAAAAAAAAAAAAAAAAAAAAAAAP7//wH4BwAAAADgAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////8HAAAAAAAAABAAAACA/////////wH4HwAAAAAAAAAAAAAAAAAAAAAAAP///wf8BwAAAABgAQAAAQAAAAAAAAAQDAAAAAAAAAAAAAAAAAAAAADw//////////8HAAAAAAAAAAAAAACA/////////wH/DwAAAAAAAAAAAAAAAAAAAAAAoP///8/8BwAAAADAAQDAAQAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAADA//////////8DAAAAAAAAAAAAAACA/////////wD/HwAAAAAAAAAAAAAAAAAAAAAA4P/////8DwAAAADAAQDgBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////8DAAAAAAAAAAAAAACA////////P4D/DwAAAAAAAAAAAAAAAAAAAAAA8P/////+HwAAAAAAAAAcCgAAAAAAADAAQAAAAAAAAAAAAAAAAAAAAAAA/v////////8DAAAAAAAAAAAAAACA////////D4D/BwAAAAAAAAAAAAAAAAAAAAAA8P//////HwAAAAAAAwA8BAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAA/P////////8BAAAAAAAAAAAAAACA////////AwD/BwAAAAAAAAAAAAAAAAAAAAAA+P//////HwAAAAAAAAB8AQAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAA+P////////8BAAAAAAAAAAAAAAAA////////AwD/BwAAAAAAAAAAAAAAAAAAAAAA+P//////HwAAAAAABgAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8BAAAAAAAAAAAAAAAA/v//////AAD/BwAAAAAAAAAAAAAAAAAAAAAA/P//////fwAAgAAABAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8BAAAAAAAAAAAAAAAA/v////9/AAD/AwAAAAAAAAAAAAAAAAAAAACA/////////wEAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8AAAAAAAAAAAAAAAAA/P////8/AAD/AwAMAAAAAAAAAAAAAAAAAADw/////////wcAAAAjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8AAAAAAAAAAAAAAAAA/P////9/AID/A8AAAAAAAAAAAAAAAAAAAED//////////wcAAABnAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////38AAAAAAAAAAAAAAAAA+P////9/AMD/AcAAAAAAAAAAAAAAAAAAAID//////////wcAAADOAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////38AAAAAAAAAAAAAAAAA+P////9/AMD/AQAAAAAAAAAAAAAAAAAAAPj//////////w8AAAC8AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////z8AAAAAAAAAAAAAAAAA8P//////AMD/AQAAAAAAAAAAAAAAAAAAAPj//////////z8AAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////x8AAAAAAAAAAAAAAAAA8P//////AMD/AAAAAAAAAAAAAAAAAAAAAPj//////////z8AAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////fwEAAAAAAAAAAAAAAAAA8P//////AID/AAAAAAAAAAAAAAAAAAAAAPj//////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////PwAAAAAAAAAAAAAAAAAA8P//////AID/AAAAAAAAAAAAAAAAAAAAAPz//////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////BwAAAAAAAAAAAAAAAAAA8P////9/AIB/AAAAAAAAAAAAAAAAAAAAAPz///////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////AwAAAAAAAAAAAAAAAAAA4P////9/AIB/AAAAAAAAAAAAAAAAAAAAAPz///////////8FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////AQAAAAAAAAAAAAAAAAAA4P////8PAAA/AAAAAAAAAAAAAAAAAAAAAPj///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////AAAAAAAAAAAAAAAAAAAA4P////8DAAAMAAAAAAAAAAAAAAAAAAAAAP7///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAAAAAAAAAAAAAAAA4P////8DAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//////AAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPj///////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//////AAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////9/AAAAAAAAAAAAAAAAAAAAgP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////9/AAAAAAAAAAAAAAAAAAAAAP////8BAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8/AAAAAAAAAAAAAAAAAAAAAP7///8AAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8fAAAAAAAAAAAAAAAAAAAAAPz//38AAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8PAAAAAAAAAAAAAAAAAAAAAPz//z8AAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8PAAAAAAAAAAAAAAAAAAAAAPz//z8AAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8HAAAAAAAAAAAAAAAAAAAAAPj//x8AAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8DAAAAAAAAAAAAAAAAAAAAAPD//w8AAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8BAAAAAAAAAAAAAAAAAAAAAPD//wcAAAAAAAAAAAAAAAAAAAAAAAAAAID///8B/v////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAAPj//wMAAAAAAAAAAAAAAAAAAAAAAAAAAID//wcA8P////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////38AAAAAAAAAAAAAAAAAAAAAAPj//wAAAAAAAAAAAAAAAAAAAAAAAAAAAID//wEA8P////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////z8AAAAAAAAAAAAAAAAAAAAAAPD/PwAAAAAAAAAAAAAAAAAAAAAAAAAAAOD//wAA4P///38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////x8AAAAAAAAAAAAAAAAAAAAAAPB/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/AAAAwP3//38AAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////w8AAAAAAAAAAAAAAAAAAAAAAMABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIA/AAAAwPz//z8AAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAP7//z8AAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//x8AAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIT//x8AAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//x8AAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//w8AAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//w8AAAAAAOA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wAAAAAAAOAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgPAAAAAAAAPAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAPgPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgQEAAAAAAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgwEAAAAAAMADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAjgEAAAAAAO8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/z8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gEAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gEAAAAAwF8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AEAAAAAwA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAA4A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAA+AcAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADk/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAA/gcAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+PwDAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+fwDgHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/wDADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/w8AAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8BAAAAAACAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"};var xu="#AFC4C3",Mu="#EFE4CD",wu="#CDA982",Su="#B8936A";function bu(){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle=xu,n.fillRect(0,0,1024,512);let i=document.createElement("canvas");i.width=1024,i.height=512;let s=i.getContext("2d");s.fillStyle=Mu;let a=atob(Ve.bits),o=1024/360*Ve.step,A=512/180*Ve.step;for(let c=0;c<Ve.rows;c++){let h=(90-(Ve.top-c*Ve.step))/180*512;for(let d=0;d<Ve.cols;d++){let f=c*Ve.cols+d;a.charCodeAt(f>>3)>>(f&7)&1&&s.fillRect(d*o,h,o+.6,A+.6)}}n.filter="blur(1.4px)",n.drawImage(i,0,0),n.filter="none";let l=new xi(t);return l.colorSpace=At,l.anisotropy=4,l}function Nl(r){let e=r.querySelector("[data-pins-art]");if(!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)"),n;try{n=new Sn({canvas:e,antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{return}r.classList.add("has-3d"),n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setClearColor(0,0),n.outputColorSpace=At,n.toneMapping=Ei,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=bi;let i=new bn;i.add(new Yn("#FFF6EC","#C8A385",1.6));let s=new An("#FFF0DF",2.3);s.position.set(-3.5,10,11),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-2,right:2,top:3,bottom:-1,near:1,far:30}),s.shadow.bias=-8e-4,s.shadow.normalBias=.03,s.shadow.radius=5,i.add(s);let a=new An("#F5E6D6",.5);a.position.set(6,4,4),i.add(a);let o=new ke(new qt(20,20),new qn({opacity:.12}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,i.add(o);let A=new on({color:wu,roughness:.62}),l=new on({color:Su,roughness:.62}),c=X=>(X.castShadow=!0,X.receiveShadow=!0,X),u=.62,h=1.12,d=c(new ke(new Yt(.4,.46,.12,40),l));d.position.y=.06;let f=c(new ke(new Yt(.36,.4,.05,40),A));f.position.y=.145;let y=c(new ke(new Yt(.05,.065,h-u-.02,20),A));y.position.y=(h-u+.15)/2+.02,i.add(d,f,y);let m=new _t;m.position.y=h,m.rotation.z=-.41,i.add(m);let p=c(new ke(new jn(u,64,48),new on({map:bu(),roughness:.55})));m.add(p);let _=c(new ke(new wi(u+.07,.03,14,64,Math.PI),A));_.rotation.z=Math.PI/2,m.add(_);let g=[1,-1].map(X=>{let V=c(new ke(new jn(.045,16,12),l));return V.position.y=X*(u+.07),m.add(V),V}),v=-1.35-Math.PI/2;p.rotation.y=v;let E=new at(24,1,.1,100);E.position.set(.3,1.7,7.4),E.lookAt(0,.95,0);function S(){let X=e.clientWidth,V=e.clientHeight;!X||!V||(n.setSize(X,V,!1),E.aspect=X/V,E.updateProjectionMatrix(),n.render(i,E))}let P=0,U=0,I=v,z=1.6;function G(X){P=0;let V=Math.min(1,(X-U)/(z*1e3));p.rotation.y=I+(1-Math.pow(1-V,3))*Math.PI*2,n.render(i,E),V<1&&(P=requestAnimationFrame(G))}let F=()=>{t.matches||P||(I=p.rotation.y%(Math.PI*2),U=performance.now(),P=requestAnimationFrame(G))};if(r.addEventListener("pointerenter",F),r.addEventListener("focus",()=>r.matches(":focus-visible")&&F()),addEventListener("resize",S),"IntersectionObserver"in window){let X=new IntersectionObserver(V=>{V.some(N=>N.isIntersecting)&&(X.disconnect(),S())},{rootMargin:"300px 0px"});X.observe(r)}else S()}var Ol="/api/pin",Bl="gs-pins",Eu=["fuck","shit","bitch","cunt","dick","pussy","nigg","fagg","slut","whore","rape","porn","asshole","bastard","chutiya","madarchod","bhenchod","behenchod","randi","gaand","bsdk","lund"],ms=r=>String(r||"").replace(/[\u0000-\u001F\u007F<>]/g,"").replace(/\s+/g," ").trim().slice(0,24),Tu=r=>{let e=r.toLowerCase().replace(/[^a-z]/g,"");return Eu.some(t=>e.includes(t))},Pu=r=>new Date(r).toLocaleDateString("en-GB",{month:"short",year:"numeric"}),Fl=Ve.top-Ve.rows*Ve.step,Vo=null;function Ru(){if(Vo)return Vo;let r=atob(Ve.bits),e=[];for(let t=0;t<Ve.rows;t++){let n=[];for(let i=0;i<Ve.cols;i++){let s=t*Ve.cols+i;r.charCodeAt(s>>3)>>(s&7)&1&&n.push(i)}e.push(Int16Array.from(n))}return Vo=e}var fs={read(){try{return JSON.parse(localStorage.getItem(Bl))||[]}catch{return[]}},write(r){try{localStorage.setItem(Bl,JSON.stringify(r.slice(-20)))}catch{}}},zl=r=>r&&typeof r.id=="string"&&ms(r.name)&&Number.isFinite(+r.lat)&&Number.isFinite(+r.lon)&&Math.abs(r.lat)<=85&&Math.abs(r.lon)<=180&&Number.isFinite(+r.at);function Hl(){let r=document.querySelector("[data-pins-open]"),e=document.querySelector("[data-pins]");if(!r||!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)"),n=e.querySelector("[data-pins-map]"),i=e.querySelector("[data-pins-tip]"),s=e.querySelector("[data-pins-count]"),a=e.querySelector("[data-pins-form]"),o=e.querySelector("[data-pins-hint]"),A=a.querySelector("input[name=name]"),l=e.querySelector("[data-pins-coords]"),c=e.querySelector("#pins-title"),u=!1,h=n.getContext("2d"),d=null;Nl(r);let f=[],y=!1,m=new Set(fs.read().map(k=>k.id));async function p(){let k=[];try{let Q=await fetch(Ol,{headers:{accept:"application/json"}});if(Q.ok){let ce=await Q.json();Array.isArray(ce.pins)&&(k=ce.pins,y=!0)}}catch{}let Y=new Map;[...k,...fs.read()].filter(zl).forEach(Q=>Y.set(Q.id,{...Q,name:ms(Q.name),at:+Q.at})),f=[...Y.values()].sort((Q,ce)=>Q.at-ce.at),g(),se()}async function _(k){let Y={id:`l${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`,at:Date.now(),...k};if(y){let Q=await fetch(Ol,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(k)}).catch(()=>null);if(Q&&Q.status===429)throw new Error("slow");if(Q&&Q.ok){let ce=await Q.json().catch(()=>({}));zl(ce.pin)&&(Y=ce.pin)}}return fs.write([...fs.read(),Y]),m.add(Y.id),Y}let g=()=>{let k=f.length;s.textContent=k===0?"No pins yet":k===1?"1 pin":`${k} pins`},v=0,E=0,S=0,P=1,U=1,I=1,z=0,G=0,F=null,X=!1,V=(k,Y)=>[(Y+180)/360*v,(Ve.top-k)/(Ve.top-Fl)*E],N=(k,Y)=>{let[Q,ce]=V(k,Y);return[Q*U+z,ce*U+G]},q=(k,Y)=>{let Q=(k-z)/U,ce=(Y-G)/U;return[Ve.top-ce/E*(Ve.top-Fl),Q/v*360-180]};function te(){U=Math.min(12,Math.max(I,U)),z=Math.min(0,Math.max(v-v*U,z)),G=Math.min(0,Math.max(S-E*U,G))}function ie(){let k=n.clientWidth;if(!k)return;P=Math.min(window.devicePixelRatio||1,2);let Y=v?z/v:0,Q=E?G/E:0;v=k,E=Math.round(k*Ve.rows/Ve.cols),S=k<620?Math.round(Math.max(E,Math.min(300,innerHeight*.38))):E,I=S/E,n.style.height=`${S}px`,n.width=Math.round(v*P),n.height=Math.round(S*P),Ae?(U=I,z=(v-v*U)/2,G=0,Ae=!1):(z=Y*v,G=Q*E),te(),se()}let Ae=!0;function he(k,Y,Q){let ce=Math.min(12,Math.max(I,U*k));z=Y-(Y-z)/U*ce,G=Q-(Q-G)/U*ce,U=ce,te(),se()}let re=0;function se(){!re&&v&&(re=requestAnimationFrame(me))}function me(k){re=0,d||(d=Ru()),h.setTransform(P,0,0,P,0,0),h.clearRect(0,0,v,S),x&&O(x);let Y=v/Ve.cols*U,Q=Y<.9?4:Y<2.4?2:1,ce=Y*Q,Me=Math.min(ce*.32,3.2),ye=Math.max(0,Math.floor(-G/Y)),fe=Math.min(Ve.rows,Math.ceil((S-G)/Y)),Re=Math.max(0,Math.floor(-z/Y)),Fe=Math.min(Ve.cols,Math.ceil((v-z)/Y));h.fillStyle="rgba(36, 34, 31, 0.3)",h.beginPath();for(let pe=ye-ye%Q;pe<fe;pe+=Q){let xe=d[pe],Ie=(pe+.5)*Y+G;for(let ln=0;ln<xe.length;ln++){let Dt=xe[ln];if(Dt<Re||Dt>=Fe||Dt%Q)continue;let ct=(Dt+.5)*Y+z;h.moveTo(ct+Me,Ie),h.arc(ct,Ie,Me,0,Math.PI*2)}}h.fill();let He=Math.min(3.2+(U-1)*.35,5.5);if(f.forEach(pe=>{let[xe,Ie]=N(pe.lat,pe.lon);xe<-10||Ie<-10||xe>v+10||Ie>S+10||(h.beginPath(),h.arc(xe,Ie,He+1.6,0,Math.PI*2),h.fillStyle="#FBF8F3",h.fill(),h.beginPath(),h.arc(xe,Ie,He,0,Math.PI*2),h.fillStyle="#B66A4B",h.fill())}),F){let[pe,xe]=N(F.lat,F.lon),Ie=t.matches?.5:(k||performance.now())%1600/1600;h.beginPath(),h.arc(pe,xe,He+4+Ie*10,0,Math.PI*2),h.strokeStyle=`rgba(182, 106, 75, ${.5*(1-Ie)})`,h.lineWidth=1.5,h.stroke(),h.beginPath(),h.arc(pe,xe,He+1.6,0,Math.PI*2),h.fillStyle="#FBF8F3",h.fill(),h.beginPath(),h.arc(pe,xe,He+.6,0,Math.PI*2),h.fillStyle="#B66A4B",h.fill(),!t.matches&&e.open&&se(),T(pe,xe)}X&&(h.strokeStyle="rgba(36, 34, 31, 0.55)",h.lineWidth=1,h.beginPath(),h.moveTo(v/2-7,S/2),h.lineTo(v/2+7,S/2),h.moveTo(v/2,S/2-7),h.lineTo(v/2,S/2+7),h.stroke())}let de=k=>{let Y=n.getBoundingClientRect();return[k.clientX-Y.left,k.clientY-Y.top]},R=(k,Y)=>{let Q=null,ce=10;return f.forEach(Me=>{let[ye,fe]=N(Me.lat,Me.lon),Re=Math.hypot(ye-k,fe-Y);Re<ce&&(ce=Re,Q=Me)}),Q},x=null;function O(k){let[Y,Q]=N(k.lat,k.lon),ce=Y>v-150;i.classList.toggle("is-left",ce),i.style.left=`${ce?Y-10:Y+10}px`,i.style.top=`${Q}px`}function j(k){if(x=k,!k)return i.classList.remove("is-on");i.replaceChildren();let Y=document.createElement("b");Y.textContent=k.name;let Q=document.createElement("span");Q.textContent=Pu(k.at),i.append(Y,Q),O(k),i.classList.add("is-on")}function T(k,Y){if(a.hidden)return;let Q=a.offsetWidth||180,ce=k+12+Q>v-8;a.style.left=`${ce?k-12-Q:k+12}px`,a.style.top=`${Math.min(S-22,Math.max(22,Y))}px`}let C=(k,Y)=>`${Math.abs(k).toFixed(1)}\xB0 ${k>=0?"N":"S"}   ${Math.abs(Y).toFixed(1)}\xB0 ${Y>=0?"E":"W"}`,M=(k,Y)=>{o.textContent=k,o.classList.toggle("is-warn",!!Y)},L=new Map,D=null,K=null;n.addEventListener("pointerdown",k=>{if(n.setPointerCapture(k.pointerId),L.set(k.pointerId,de(k)),L.size===2){let[Y,Q]=[...L.values()];K={d:Math.hypot(Y[0]-Q[0],Y[1]-Q[1]),k:U},D=null}else D={start:de(k),last:de(k),moved:!1}}),n.addEventListener("pointermove",k=>{let Y=de(k);if(L.has(k.pointerId)&&L.set(k.pointerId,Y),K&&L.size===2){let[ye,fe]=[...L.values()],Re=Math.hypot(ye[0]-fe[0],ye[1]-fe[1]);he(K.k*Re/K.d/U,(ye[0]+fe[0])/2,(ye[1]+fe[1])/2);return}if(D){Math.hypot(Y[0]-D.start[0],Y[1]-D.start[1])>4&&(D.moved=!0),D.moved&&(z+=Y[0]-D.last[0],G+=Y[1]-D.last[1],D.last=Y,te(),se(),x&&O(x));return}let Q=R(Y[0],Y[1]);Q!==x&&j(Q);let[ce,Me]=q(Y[0],Y[1]);l.textContent=C(ce,Me),n.style.cursor=Q?"default":U>1?"grab":"crosshair"});let H=k=>{if(L.delete(k.pointerId),K&&L.size<2){K=null,D=null;return}if(D&&!D.moved&&k.type==="pointerup"){let Y=de(k),Q=R(Y[0],Y[1]);if(Q&&k.pointerType==="touch")j(Q);else if(!u){let ce=q(Y[0],Y[1]);clearTimeout($),$=setTimeout(()=>ae(...ce),k.pointerType==="touch"?0:220)}}D=null};n.addEventListener("pointerup",H),n.addEventListener("pointercancel",H),n.addEventListener("pointerleave",()=>{j(null),l.textContent=""}),n.addEventListener("wheel",k=>{k.preventDefault();let Y=de(k);he(Math.exp(-k.deltaY*.0022),Y[0],Y[1])},{passive:!1});let $=0;n.addEventListener("dblclick",k=>{clearTimeout($);let Y=de(k);he(2,Y[0],Y[1])}),e.querySelectorAll("[data-zoom]").forEach(k=>k.addEventListener("click",()=>he(k.dataset.zoom==="in"?1.8:1/1.8,v/2,S/2))),n.addEventListener("focus",()=>{n.matches(":focus-visible")&&(X=!0,se())}),n.addEventListener("blur",()=>{X=!1,se()}),n.addEventListener("keydown",k=>{let Q={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]};Q[k.key]?(k.preventDefault(),z+=Q[k.key][0],G+=Q[k.key][1],te(),se()):k.key==="+"||k.key==="="?(k.preventDefault(),he(1.6,v/2,S/2)):k.key==="-"?(k.preventDefault(),he(1/1.6,v/2,S/2)):k.key==="Enter"&&!u&&(k.preventDefault(),ae(...q(v/2,S/2)))});function ae(k,Y){F={lat:Math.round(Math.max(-56,Math.min(80,k))*10)/10,lon:Math.round(((Y+540)%360-180)*10)/10},a.hidden=!1,M("Type your name, then press Enter."),se(),requestAnimationFrame(()=>A.focus({preventScroll:!0}))}A.addEventListener("keydown",k=>{k.key==="Escape"&&(k.preventDefault(),F=null,a.hidden=!0,M("Click your place on the map."),se(),n.focus({preventScroll:!0}))});let ee=()=>{F=null,u=!1,a.hidden=!0,A.value="",j(null),l.textContent="",M("Click your place on the map."),U=1,z=0,G=0,Ae=!0};if(r.addEventListener("click",()=>{ee(),e.showModal(),c.focus({preventScroll:!0}),ie()}),e.querySelectorAll("[data-pins-close]").forEach(k=>k.addEventListener("click",()=>e.close())),e.addEventListener("click",k=>{k.target===e&&e.close()}),e.addEventListener("close",()=>r.focus({preventScroll:!0})),addEventListener("resize",()=>e.open&&ie()),a.addEventListener("submit",async k=>{if(k.preventDefault(),!F)return;let Y=ms(A.value);if(!Y){M("Add your name first.",!0),A.focus();return}if(Tu(Y)){M("Maybe a different name?",!0),A.focus();return}let Q=a.querySelector("[type=submit]");Q.disabled=!0;try{let ce=await _({name:Y,lat:F.lat,lon:F.lon}),Me={...ce,name:ms(ce.name),at:+ce.at};f=[...f.filter(ye=>ye.id!==ce.id),Me],F=null,u=!0,A.value="",a.hidden=!0,g(),se(),j(Me),M("Pinned. Thank you for stopping by."),c.focus({preventScroll:!0})}catch{M("One moment, then try again.",!0)}finally{Q.disabled=!1}}),g(),"IntersectionObserver"in window){let k=new IntersectionObserver(Y=>{Y.some(Q=>Q.isIntersecting)&&(k.disconnect(),p())},{rootMargin:"400px 0px"});k.observe(r)}else p()}function kl(){Hl();let r=document.querySelector("[data-drop]"),e=document.querySelector("[data-foot-paper]"),t=document.querySelector("[data-me]"),n=document.querySelector("[data-me-spot]"),i=document.querySelector("[data-me-hit]");if(!r||!e||!t||!n)return;let s=matchMedia("(prefers-reduced-motion: reduce)"),a=Cu(e);a&&r.classList.add("has-paper");let o=null,A,l,c;try{o=new Sn({canvas:t,antialias:!0,alpha:!0,powerPreference:"low-power"}),o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.setClearColor(0,0),o.outputColorSpace=At,o.toneMapping=Ei,o.toneMappingExposure=1.05,o.shadowMap.enabled=!0,o.shadowMap.type=bi,A=new bn,A.add(new Yn("#FFF6EC","#C8A385",1.6));let N=new An("#FFF0DF",2.3);N.position.set(-3.5,10,11),N.castShadow=!0,N.shadow.mapSize.set(1024,1024),Object.assign(N.shadow.camera,{left:-4,right:4,top:5,bottom:-2,near:1,far:30}),N.shadow.bias=-6e-4,N.shadow.normalBias=.05,N.shadow.radius=4,A.add(N);let q=new An("#F5E6D6",.5);q.position.set(6,4,4),A.add(q),c=Ul(),c.group.traverse(ie=>{ie.isMesh&&(ie.castShadow=!0,ie.receiveShadow=!0)}),A.add(c.group);let te=new ke(new qt(20,20),new qn({opacity:.09}));te.rotation.x=-Math.PI/2,te.position.y=-.46,te.receiveShadow=!0,A.add(te),l=new at(24,1,.1,100),l.position.set(.6,3.6,13),l.lookAt(0,1.05,.5)}catch{o=null,n.hidden=!0}function u(){if(a&&a.resize(r.offsetWidth,r.offsetHeight),o){let N=t,q=N.offsetWidth,te=N.offsetHeight;o.setSize(q,te,!1),l.aspect=q/te,l.updateProjectionMatrix(),d=!0}p(performance.now()/1e3,!0)}let h=!1,d=!0,f=16,y=[],m=0;function p(N,q){let te=Math.min(.05,Math.max(0,N-m));if(m=N,I&&z(N*1e3),a){let ie=a.uniforms;for(let Ae=y.length-1;Ae>=0;Ae--)y[Ae].life-=te/1.1,y[Ae].life<=0&&y.splice(Ae,1);for(let Ae=0;Ae<f;Ae++){let he=y[Ae];he?(ie.uTrail.value[Ae].set(he.x,he.y,he.vx,he.vy),ie.uLife.value[Ae]=Math.sin(Math.min(1,he.life)*Math.PI*.5)**2):ie.uLife.value[Ae]=0}ie.uTime.value=N,ie.uGrainTick.value=Math.floor(N*10)%1e3,a.render(N,q||y.length>0)}o&&d&&(c.setEyes(h),o.render(A,l),d=!1)}let _=0,g=!1;function v(N){_=0,g&&(p(N/1e3,!1),s.matches||(_=requestAnimationFrame(v)))}function E(){_||!g||(_=requestAnimationFrame(v))}let S=null;r.addEventListener("pointermove",N=>{if(s.matches||N.pointerType==="touch")return;let q=r.getBoundingClientRect(),te=(N.clientX-q.left)/q.width,ie=1-(N.clientY-q.top)/q.height;if(S){let Ae=te-S.x,he=ie-S.y,re=Math.hypot(Ae,he);if(re>.004){let se=Math.min(1,.09/re);y.push({x:te,y:ie,vx:Ae*se,vy:he*se,life:1}),y.length>f&&y.shift(),S={x:te,y:ie}}}else S={x:te,y:ie}}),r.addEventListener("pointerleave",()=>S=null);let P=N=>{let q=r.getBoundingClientRect();return{x:(N.clientX-q.left)/q.width,y:1-(N.clientY-q.top)/q.height}},U=null,I=null;r.addEventListener("touchstart",N=>{if(s.matches||N.touches.length!==1)return;U=P(N.touches[0]);let q=U.x<.5?1:-1;I={x:U.x,y:U.y,dx:q*.075,dy:.065,t0:performance.now()},E()},{passive:!0}),r.addEventListener("touchmove",N=>{if(s.matches||!U||N.touches.length!==1)return;I=null;let q=P(N.touches[0]),te=q.x-U.x,ie=q.y-U.y,Ae=Math.hypot(te,ie);if(Ae>.006){let he=Math.min(1,.09/Ae);y.push({x:q.x,y:q.y,vx:te*he,vy:ie*he,life:1}),y.length>f&&y.shift(),U=q}},{passive:!0}),r.addEventListener("touchend",()=>U=null,{passive:!0});function z(N){if(!I)return;let q=Math.min(1,(N-I.t0)/260),te=Math.floor(q*7);for(;(I.n||0)<te;){let ie=(I.n=(I.n||0)+1)/7,Ae=I.x+I.dx*2.2*ie,he=I.y+I.dy*Math.sin(ie*Math.PI*.8)*1.6;y.push({x:Ae,y:he,vx:I.dx*(1-ie*.4),vy:I.dy*Math.cos(ie*Math.PI*.8),life:1}),y.length>f&&y.shift()}q>=1&&(I=null)}let G=0,F=N=>{clearTimeout(G),N!==h&&(h=N,d=!0,n.classList.toggle("is-saying",N),i.setAttribute("aria-expanded",String(N)),p(performance.now()/1e3,!0))},X=()=>{clearTimeout(G),G=setTimeout(()=>F(!1),260)};n.addEventListener("pointerenter",N=>N.pointerType!=="touch"&&F(!0)),n.addEventListener("pointerleave",N=>N.pointerType!=="touch"&&!n.querySelector(":focus-visible")&&X());let V=0;i.addEventListener("click",()=>{h&&performance.now()-V<600||F(!h)}),n.addEventListener("pointerdown",N=>{N.pointerType!=="touch"||h||(F(!0),V=performance.now())}),n.addEventListener("focusin",()=>{h||(V=performance.now()),F(!0)}),n.addEventListener("focusout",N=>{n.contains(N.relatedTarget)||X()}),n.addEventListener("keydown",N=>{N.key==="Escape"&&h&&(F(!1),i.focus())}),document.addEventListener("pointerdown",N=>{h&&N.pointerType==="touch"&&!n.contains(N.target)&&F(!1)}),new IntersectionObserver(N=>{g=N[N.length-1].isIntersecting,g&&(p(performance.now()/1e3,!0),E())}).observe(r),document.addEventListener("visibilitychange",()=>!document.hidden&&E()),new ResizeObserver(u).observe(r)}function Cu(r){let e;try{e=new Sn({canvas:r,antialias:!1,alpha:!1,powerPreference:"low-power"})}catch{return null}e.setPixelRatio(1);let t={uCss:{value:new oe(1,1)},uTime:{value:0},uGrainTick:{value:0},uFlow:{value:0},uTrail:{value:Array.from({length:16},()=>new Ge)},uLife:{value:new Array(16).fill(0)}},n=new Tt({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      ${Rl}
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
    `}),i=new Ke;i.setAttribute("position",new be([-1,-1,0,3,-1,0,-1,3,0],3));let s=new ke(i,n);s.frustumCulled=!1;let a=new bn;a.add(s);let o=new Vn,A=-1;return{uniforms:t,resize(l,c){e.setSize(l,c,!1),t.uCss.value.set(l,c),A=-1},render(l,c=!1){!c&&A>=0&&l-A<1/30||(A=l,e.render(a,o))}}}kl();})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
