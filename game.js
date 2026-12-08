(()=>{var cu=0,Fc=1,lu=2;var lh=1,rc=2,jn=3,Si=0,ln=1,ti=2;var vi=0,ys=1,Bc=2,zc=3,kc=4,hu=5,Oi=100,uu=101,fu=102,Vc=103,Gc=104,du=200,pu=201,mu=202,gu=203,Mo=204,bo=205,_u=206,xu=207,yu=208,vu=209,Mu=210,bu=211,Su=212,wu=213,Eu=214,Tu=0,Au=1,Ru=2,$r=3,Cu=4,Pu=5,Iu=6,Lu=7,ac=0,Du=1,Uu=2,Mi=0,Nu=1,Ou=2,Fu=3,Bu=4,zu=5,ku=6;var hh=300,bs=301,Ss=302,So=303,wo=304,ya=306,Eo=1e3,Un=1001,To=1002,dn=1003,Hc=1004;var Ga=1005;var Tn=1006,Vu=1007;var $s=1008;var bi=1009,Gu=1010,Hu=1011,oc=1012,uh=1013,xi=1014,yi=1015,Zs=1016,fh=1017,dh=1018,Bi=1020,Wu=1021,Nn=1023,Xu=1024,qu=1025,zi=1026,ws=1027,Yu=1028,ph=1029,$u=1030,mh=1031,gh=1033,Ha=33776,Wa=33777,Xa=33778,qa=33779,Wc=35840,Xc=35841,qc=35842,Yc=35843,_h=36196,$c=37492,Zc=37496,Jc=37808,Kc=37809,jc=37810,Qc=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,cl=37820,ll=37821,Ya=36492,hl=36494,ul=36495,Zu=36283,fl=36284,dl=36285,pl=36286;var Zr=2300,Jr=2301,$a=2302,ml=2400,gl=2401,_l=2402;var xh=3e3,ki=3001,Ju=3200,Ku=3201,yh=0,ju=1,An="",tn="srgb",ni="srgb-linear",cc="display-p3",va="display-p3-linear",Kr="linear",Pe="srgb",jr="rec709",Qr="p3";var Qi=7680;var xl=519,Qu=512,tf=513,ef=514,vh=515,nf=516,sf=517,rf=518,af=519,yl=35044;var vl="300 es",Ao=1035,ei=2e3,ta=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Za=Math.PI/180,Ro=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function xn(i,t,e){return Math.max(t,Math.min(e,i))}function of(i,t){return(i%t+t)%t}function Ja(i,t,e){return(1-e)*i+e*t}function Ml(i){return(i&i-1)===0&&i!==0}function Co(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var de=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],g=n[5],x=n[8],y=s[0],m=s[3],d=s[6],E=s[1],M=s[4],C=s[7],F=s[2],P=s[5],L=s[8];return r[0]=o*y+a*E+c*F,r[3]=o*m+a*M+c*P,r[6]=o*d+a*C+c*L,r[1]=l*y+h*E+p*F,r[4]=l*m+h*M+p*P,r[7]=l*d+h*C+p*L,r[2]=u*y+g*E+x*F,r[5]=u*m+g*M+x*P,r[8]=u*d+g*C+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,g=l*r-o*c,x=e*p+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=p*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=g*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new ue;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){let i=ea("canvas");return i.style.display="block",i}var bl={};function qs(i){i in bl||(bl[i]=!0,console.warn(i))}var Sl=new ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),wl=new ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wr={[ni]:{transfer:Kr,primaries:jr,toReference:i=>i,fromReference:i=>i},[tn]:{transfer:Pe,primaries:jr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[va]:{transfer:Kr,primaries:Qr,toReference:i=>i.applyMatrix3(wl),fromReference:i=>i.applyMatrix3(Sl)},[cc]:{transfer:Pe,primaries:Qr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(wl),fromReference:i=>i.applyMatrix3(Sl).convertLinearToSRGB()}},lf=new Set([ni,va]),ve={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!lf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=wr[t].toReference,s=wr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return wr[i].primaries},getTransfer:function(i){return i===An?Kr:wr[i].transfer}};function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ja(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,na=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=ea("canvas")),ts.width=t.width,ts.height=t.height;let n=ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vs(e[n]/255)*255):e[n]=vs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hf=0,ia=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ir(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qa(s[o].image)):r.push(Qa(s[o]))}else r=Qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uf=0,On=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=Tn,o=$s,a=Nn,c=bi,l=i.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ir(),this.name="",this.source=new ia(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ki?tn:An),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Eo:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Eo:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===tn?ki:xh}set encoding(t){qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ki?tn:An}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=hh;On.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],g=c[5],x=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,C=(g+1)/2,F=(d+1)/2,P=(h+u)/4,L=(p+y)/4,Z=(x+m)/4;return M>C&&M>F?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=L/n):C>F?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=P/s,r=Z/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=L/r,s=Z/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-x)*(m-x)+(p-y)*(p-y)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(p-y)/E,this.z=(u-h)/E,this.w=Math.acos((l+g+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(qs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ki?tn:An),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new On(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ia(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Io=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],g=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=u,t[e+1]=g,t[e+2]=x,t[e+3]=y;return}if(p!==y||c!==u||l!==g||h!==x){let m=1-a,d=c*u+l*g+h*x+p*y,E=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let F=Math.sqrt(M),P=Math.atan2(F,d*E);m=Math.sin(m*P)/F,a=Math.sin(a*P)/F}let C=a*E;if(c=c*m+u*C,l=l*m+g*C,h=h*m+x*C,p=p*m+y*C,m===1-a){let F=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=F,l*=F,h*=F,p*=F}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*p+c*g-l*u,t[e+1]=c*x+h*u+l*p-a*g,t[e+2]=l*x+h*g+a*u-c*p,t[e+3]=h*x-a*p-c*u-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p-u*g*x;break;case"YXZ":this._x=u*h*p+l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p+u*g*x;break;case"ZXY":this._x=u*h*p-l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p-u*g*x;break;case"ZYX":this._x=u*h*p-l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p+u*g*x;break;case"YZX":this._x=u*h*p+l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p-u*g*x;break;case"XZY":this._x=u*h*p-l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p+u*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),p=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*p+this._w*u,this._x=n*p+this._x*u,this._y=s*p+this._y*u,this._z=r*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new X,El=new Wn,si=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Tr.subVectors(this.max,ks),es.subVectors(t.a,ks),ns.subVectors(t.b,ks),is.subVectors(t.c,ks),di.subVectors(ns,es),pi.subVectors(is,ns),Ii.subVectors(es,is);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ii.z,Ii.y,di.z,0,-di.x,pi.z,0,-pi.x,Ii.z,0,-Ii.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ii.y,Ii.x,0];return!eo(e,es,ns,is,Tr)||(e=[1,0,0,0,1,0,0,0,1],!eo(e,es,ns,is,Tr))?!1:(Ar.crossVectors(di,pi),e=[Ar.x,Ar.y,Ar.z],eo(e,es,ns,is,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yn=[new X,new X,new X,new X,new X,new X,new X,new X],In=new X,Er=new si,es=new X,ns=new X,is=new X,di=new X,pi=new X,Ii=new X,ks=new X,Tr=new X,Ar=new X,Li=new X;function eo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);let a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ff=new si,Vs=new X,no=new X,Vi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(no)),this.expandByPoint(Vs.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new X,io=new X,Rr=new X,mi=new X,so=new X,Cr=new X,ro=new X,Lo=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){io.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(io);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Rr),a=mi.dot(this.direction),c=-mi.dot(Rr),l=mi.lengthSq(),h=Math.abs(1-o*o),p,u,g,x;if(h>0)if(p=o*c-a,u=o*a-c,x=r*h,p>=0)if(u>=-x)if(u<=x){let y=1/h;p*=y,u*=y,g=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;else u<=-x?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(io).addScaledVector(Rr,u),g}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){so.subVectors(e,t),Cr.subVectors(n,t),ro.crossVectors(so,Cr);let o=this.direction.dot(ro),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);let c=a*this.direction.dot(Cr.crossVectors(mi,Cr));if(c<0)return null;let l=a*this.direction.dot(so.cross(mi));if(l<0||c+l>o)return null;let h=-a*mi.dot(ro);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class i{constructor(t,e,n,s,r,o,a,c,l,h,p,u,g,x,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,g,x,y,m)}set(t,e,n,s,r,o,a,c,l,h,p,u,g,x,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=p,d[14]=u,d[3]=g,d[7]=x,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,g=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=g+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+g*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,g=c*p,x=l*h,y=l*p;e[0]=u+y*a,e[4]=x*a-g,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=y+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,g=c*p,x=l*h,y=l*p;e[0]=u-y*a,e[4]=-o*p,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,g=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=x*l-g,e[8]=u*l+y,e[1]=c*p,e[5]=y*l+u,e[9]=g*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,g=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=y-u*p,e[8]=x*p+g,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*p+x,e[10]=u-y*p}else if(t.order==="XZY"){let u=o*c,g=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+y,e[5]=o*h,e[9]=g*p-x,e[2]=x*p-g,e[6]=a*h,e[10]=y*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(df,t,pf)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),gi.crossVectors(n,vn),gi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),gi.crossVectors(n,vn)),gi.normalize(),Pr.crossVectors(vn,gi),s[0]=gi.x,s[4]=Pr.x,s[8]=vn.x,s[1]=gi.y,s[5]=Pr.y,s[9]=vn.y,s[2]=gi.z,s[6]=Pr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],g=n[13],x=n[2],y=n[6],m=n[10],d=n[14],E=n[3],M=n[7],C=n[11],F=n[15],P=s[0],L=s[4],Z=s[8],b=s[12],A=s[1],U=s[5],Y=s[9],ct=s[13],B=s[2],q=s[6],D=s[10],st=s[14],rt=s[3],nt=s[7],tt=s[11],ht=s[15];return r[0]=o*P+a*A+c*B+l*rt,r[4]=o*L+a*U+c*q+l*nt,r[8]=o*Z+a*Y+c*D+l*tt,r[12]=o*b+a*ct+c*st+l*ht,r[1]=h*P+p*A+u*B+g*rt,r[5]=h*L+p*U+u*q+g*nt,r[9]=h*Z+p*Y+u*D+g*tt,r[13]=h*b+p*ct+u*st+g*ht,r[2]=x*P+y*A+m*B+d*rt,r[6]=x*L+y*U+m*q+d*nt,r[10]=x*Z+y*Y+m*D+d*tt,r[14]=x*b+y*ct+m*st+d*ht,r[3]=E*P+M*A+C*B+F*rt,r[7]=E*L+M*U+C*q+F*nt,r[11]=E*Z+M*Y+C*D+F*tt,r[15]=E*b+M*ct+C*st+F*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],g=t[14],x=t[3],y=t[7],m=t[11],d=t[15];return x*(+r*c*p-s*l*p-r*a*u+n*l*u+s*a*g-n*c*g)+y*(+e*c*g-e*l*u+r*o*u-s*o*g+s*l*h-r*c*h)+m*(+e*l*p-e*a*g-r*o*p+n*o*g+r*a*h-n*l*h)+d*(-s*a*h-e*c*p+e*a*u+s*o*p-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],g=t[11],x=t[12],y=t[13],m=t[14],d=t[15],E=p*m*l-y*u*l+y*c*g-a*m*g-p*c*d+a*u*d,M=x*u*l-h*m*l-x*c*g+o*m*g+h*c*d-o*u*d,C=h*y*l-x*p*l+x*a*g-o*y*g-h*a*d+o*p*d,F=x*p*c-h*y*c-x*a*u+o*y*u+h*a*m-o*p*m,P=e*E+n*M+s*C+r*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=E*L,t[1]=(y*u*r-p*m*r-y*s*g+n*m*g+p*s*d-n*u*d)*L,t[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*d+n*c*d)*L,t[3]=(p*c*r-a*u*r-p*s*l+n*u*l+a*s*g-n*c*g)*L,t[4]=M*L,t[5]=(h*m*r-x*u*r+x*s*g-e*m*g-h*s*d+e*u*d)*L,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*d-e*c*d)*L,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*g+e*c*g)*L,t[8]=C*L,t[9]=(x*p*r-h*y*r-x*n*g+e*y*g+h*n*d-e*p*d)*L,t[10]=(o*y*r-x*a*r+x*n*l-e*y*l-o*n*d+e*a*d)*L,t[11]=(h*a*r-o*p*r-h*n*l+e*p*l+o*n*g-e*a*g)*L,t[12]=F*L,t[13]=(h*y*s-x*p*s+x*n*u-e*y*u-h*n*m+e*p*m)*L,t[14]=(x*a*s-o*y*s-x*n*c+e*y*c+o*n*m-e*a*m)*L,t[15]=(o*p*s-h*a*s+h*n*c-e*p*c-o*n*u+e*a*u)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,g=r*h,x=r*p,y=o*h,m=o*p,d=a*p,E=c*l,M=c*h,C=c*p,F=n.x,P=n.y,L=n.z;return s[0]=(1-(y+d))*F,s[1]=(g+C)*F,s[2]=(x-M)*F,s[3]=0,s[4]=(g-C)*P,s[5]=(1-(u+d))*P,s[6]=(m+E)*P,s[7]=0,s[8]=(x+M)*L,s[9]=(m-E)*L,s[10]=(1-(u+y))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let l=1/r,h=1/o,p=1/a;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=p,Ln.elements[9]*=p,Ln.elements[10]*=p,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),g,x;if(a===ei)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ta)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei){let c=this.elements,l=1/(e-t),h=1/(n-s),p=1/(o-r),u=(e+t)*l,g=(n+s)*h,x,y;if(a===ei)x=(o+r)*p,y=-2*p;else if(a===ta)x=r*p,y=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ss=new X,Ln=new Oe,df=new X(0,0,0),pf=new X(1,1,1),gi=new X,Pr=new X,vn=new X,Tl=new Oe,Al=new Wn,Es=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Al.setFromEuler(this),this.setFromQuaternion(Al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mf=0,Rl=new X,rs=new Wn,Zn=new Oe,Ir=new X,Gs=new X,gf=new X,_f=new Wn,Cl=new X(1,0,0),Pl=new X(0,1,0),Il=new X(0,0,1),xf={type:"added"},yf={type:"removed"},nn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Es,n=new Wn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ue}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Pl,t)}rotateZ(t){return this.rotateOnAxis(Il,t)}translateOnAxis(t,e){return Rl.copy(t).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Pl,t)}translateZ(t){return this.translateOnAxis(Il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Gs,Ir,this.up):Zn.lookAt(Ir,Gs,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Zn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(xf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,_f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new X(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new X,Jn=new X,ao=new X,Kn=new X,as=new X,os=new X,Ll=new X,oo=new X,co=new X,lo=new X,Lr=!1,gs=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),Jn.subVectors(n,e),ao.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(Jn),c=Dn.dot(ao),l=Jn.dot(Jn),h=Jn.dot(ao),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,g=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getUV(t,e,n,s,r,o,a,c){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),Jn.subVectors(t,e),Dn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Dn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),os.subVectors(r,n),oo.subVectors(t,n);let c=as.dot(oo),l=os.dot(oo);if(c<=0&&l<=0)return e.copy(n);co.subVectors(t,s);let h=as.dot(co),p=os.dot(co);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(as,o);lo.subVectors(t,r);let g=as.dot(lo),x=os.dot(lo);if(x>=0&&g<=x)return e.copy(r);let y=g*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(os,a);let m=h*x-g*p;if(m<=0&&p-h>=0&&g-x>=0)return Ll.subVectors(r,s),a=(p-h)/(p-h+(g-x)),e.copy(s).addScaledVector(Ll,a);let d=1/(m+y+u);return o=y*d,a=u*d,e.copy(n).addScaledVector(as,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function ho(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=of(t,1),e=xn(e,0,1),n=xn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ho(o,r,t+1/3),this.g=ho(o,r,t),this.b=ho(o,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=ja(t.r),this.g=ja(t.g),this.b=ja(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ve.fromWorkingColorSpace(cn.copy(this),t),Math.round(xn(cn.r*255,0,255))*65536+Math.round(xn(cn.g*255,0,255))*256+Math.round(xn(cn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=tn){ve.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Dr);let n=Ja(_i.h,Dr.h,e),s=Ja(_i.s,Dr.s,e),r=Ja(_i.l,Dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new fe;fe.NAMES=bh;var vf=0,Gi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=ys,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=bo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==bo&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ri=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new X,Ur=new de,en=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zs(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zs(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zs(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yl&&(t.usage=this.usage),t}};var aa=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oa=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Mf=0,En=new Oe,uo=new nn,cs=new X,Mn=new si,Hs=new si,$e=new X,yn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?oa:aa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ie(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Mn.min,Hs.min),Mn.expandByPoint($e),$e.addVectors(Mn.max,Hs.max),Mn.expandByPoint($e)):(Mn.expandByPoint(Hs.min),Mn.expandByPoint(Hs.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$e.fromBufferAttribute(a,l),c&&(cs.fromBufferAttribute(t,l),$e.add(cs)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let A=0;A<a;A++)l[A]=new X,h[A]=new X;let p=new X,u=new X,g=new X,x=new de,y=new de,m=new de,d=new X,E=new X;function M(A,U,Y){p.fromArray(s,A*3),u.fromArray(s,U*3),g.fromArray(s,Y*3),x.fromArray(o,A*2),y.fromArray(o,U*2),m.fromArray(o,Y*2),u.sub(p),g.sub(p),y.sub(x),m.sub(x);let ct=1/(y.x*m.y-m.x*y.y);isFinite(ct)&&(d.copy(u).multiplyScalar(m.y).addScaledVector(g,-y.y).multiplyScalar(ct),E.copy(g).multiplyScalar(y.x).addScaledVector(u,-m.x).multiplyScalar(ct),l[A].add(d),l[U].add(d),l[Y].add(d),h[A].add(E),h[U].add(E),h[Y].add(E))}let C=this.groups;C.length===0&&(C=[{start:0,count:n.length}]);for(let A=0,U=C.length;A<U;++A){let Y=C[A],ct=Y.start,B=Y.count;for(let q=ct,D=ct+B;q<D;q+=3)M(n[q+0],n[q+1],n[q+2])}let F=new X,P=new X,L=new X,Z=new X;function b(A){L.fromArray(r,A*3),Z.copy(L);let U=l[A];F.copy(U),F.sub(L.multiplyScalar(L.dot(U))).normalize(),P.crossVectors(Z,U);let ct=P.dot(h[A])<0?-1:1;c[A*4]=F.x,c[A*4+1]=F.y,c[A*4+2]=F.z,c[A*4+3]=ct}for(let A=0,U=C.length;A<U;++A){let Y=C[A],ct=Y.start,B=Y.count;for(let q=ct,D=ct+B;q<D;q+=3)b(n[q+0]),b(n[q+1]),b(n[q+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,h=new X,p=new X;if(t)for(let u=0,g=t.count;u<g;u+=3){let x=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),g=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?g=c[y]*a.data.stride+a.offset:g=c[y]*h;for(let d=0;d<h;d++)u[x++]=l[g++]}return new en(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],g=t(u,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let g=l[p];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,g=p.length;u<g;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dl=new Oe,Di=new Lo,Nr=new Vi,Ul=new X,ls=new X,hs=new X,us=new X,fo=new X,Or=new X,Fr=new de,Br=new de,zr=new de,Nl=new X,Ol=new X,Fl=new X,kr=new X,Vr=new X,Ne=class extends nn{constructor(t=new yn,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(fo.fromBufferAttribute(p,t),o?Or.addScaledVector(fo,h):Or.addScaledVector(fo.sub(e),h))}e.add(Or)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Nr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Nr,Ul)===null||Di.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let m=u[x],d=o[m.materialIndex],E=Math.max(m.start,g.start),M=Math.min(a.count,Math.min(m.start+m.count,g.start+g.count));for(let C=E,F=M;C<F;C+=3){let P=a.getX(C),L=a.getX(C+1),Z=a.getX(C+2);s=Gr(this,d,t,n,l,h,p,P,L,Z),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let m=x,d=y;m<d;m+=3){let E=a.getX(m),M=a.getX(m+1),C=a.getX(m+2);s=Gr(this,o,t,n,l,h,p,E,M,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let m=u[x],d=o[m.materialIndex],E=Math.max(m.start,g.start),M=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let C=E,F=M;C<F;C+=3){let P=C,L=C+1,Z=C+2;s=Gr(this,d,t,n,l,h,p,P,L,Z),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(c.count,g.start+g.count);for(let m=x,d=y;m<d;m+=3){let E=m,M=m+1,C=m+2;s=Gr(this,o,t,n,l,h,p,E,M,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bf(i,t,e,n,s,r,o,a){let c;if(t.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Si,a),c===null)return null;Vr.copy(a),Vr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vr);return l<e.near||l>e.far?null:{distance:l,point:Vr.clone(),object:i}}function Gr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ls),i.getVertexPosition(c,hs),i.getVertexPosition(l,us);let h=bf(i,t,e,n,ls,hs,us,kr);if(h){s&&(Fr.fromBufferAttribute(s,a),Br.fromBufferAttribute(s,c),zr.fromBufferAttribute(s,l),h.uv=gs.getInterpolation(kr,ls,hs,us,Fr,Br,zr,new de)),r&&(Fr.fromBufferAttribute(r,a),Br.fromBufferAttribute(r,c),zr.fromBufferAttribute(r,l),h.uv1=gs.getInterpolation(kr,ls,hs,us,Fr,Br,zr,new de),h.uv2=h.uv1),o&&(Nl.fromBufferAttribute(o,a),Ol.fromBufferAttribute(o,c),Fl.fromBufferAttribute(o,l),h.normal=gs.getInterpolation(kr,ls,hs,us,Nl,Ol,Fl,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new X,materialIndex:0};gs.getNormal(ls,hs,us,p.normal),h.face=p}return h}var Hi=class i extends yn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(p,2));function x(y,m,d,E,M,C,F,P,L,Z,b){let A=C/L,U=F/Z,Y=C/2,ct=F/2,B=P/2,q=L+1,D=Z+1,st=0,rt=0,nt=new X;for(let tt=0;tt<D;tt++){let ht=tt*U-ct;for(let Et=0;Et<q;Et++){let et=Et*A-Y;nt[y]=et*E,nt[m]=ht*M,nt[d]=B,l.push(nt.x,nt.y,nt.z),nt[y]=0,nt[m]=0,nt[d]=P>0?1:-1,h.push(nt.x,nt.y,nt.z),p.push(Et/L),p.push(1-tt/Z),st+=1}}for(let tt=0;tt<Z;tt++)for(let ht=0;ht<L;ht++){let Et=u+ht+q*tt,et=u+ht+q*(tt+1),lt=u+(ht+1)+q*(tt+1),St=u+(ht+1)+q*tt;c.push(Et,et,St),c.push(et,lt,St),rt+=6}a.addGroup(g,rt,b),g+=rt,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Sf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){return i.getRenderTarget()===null?i.outputColorSpace:ve.workingColorSpace}var wf={clone:Ts,merge:fn},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ca=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pn=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Za*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fs=-90,ds=1,Do=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(fs,ds,t,e);s.layers=this.layers,this.add(s);let r=new pn(fs,ds,t,e);r.layers=this.layers,this.add(r);let o=new pn(fs,ds,t,e);o.layers=this.layers,this.add(o);let a=new pn(fs,ds,t,e);a.layers=this.layers,this.add(a);let c=new pn(fs,ds,t,e);c.layers=this.layers,this.add(c);let l=new pn(fs,ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(p,u,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},la=class extends On{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uo=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(qs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ki?tn:An),this.texture=new la(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:vi});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===$s&&(e.minFilter=Tn),new Do(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},po=new X,Af=new X,Rf=new ue,Qn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=po.subVectors(n,e).cross(Af.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rf.getNormalMatrix(t),s=this.coplanarPoint(po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Vi,Hr=new X,Js=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],p=s[6],u=s[7],g=s[8],x=s[9],y=s[10],m=s[11],d=s[12],E=s[13],M=s[14],C=s[15];if(n[0].setComponents(c-r,u-l,m-g,C-d).normalize(),n[1].setComponents(c+r,u+l,m+g,C+d).normalize(),n[2].setComponents(c+o,u+h,m+x,C+E).normalize(),n[3].setComponents(c-o,u-h,m-x,C-E).normalize(),n[4].setComponents(c-a,u-p,m-y,C-M).normalize(),e===ei)n[5].setComponents(c+a,u+p,m+y,C+M).normalize();else if(e===ta)n[5].setComponents(a,p,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cf(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let p=l.array,u=l.usage,g=p.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,p,u),l.onUploadCallback();let y;if(p instanceof Float32Array)y=i.FLOAT;else if(p instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=i.SHORT;else if(p instanceof Uint32Array)y=i.UNSIGNED_INT;else if(p instanceof Int32Array)y=i.INT;else if(p instanceof Int8Array)y=i.BYTE;else if(p instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:l.version,size:g}}function r(l,h,p){let u=h.array,g=h._updateRange,x=h.updateRanges;if(i.bindBuffer(p,l),g.count===-1&&x.length===0&&i.bufferSubData(p,0,u),x.length!==0){for(let y=0,m=x.length;y<m;y++){let d=x[y];e?i.bufferSubData(p,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):i.bufferSubData(p,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}g.count!==-1&&(e?i.bufferSubData(p,g.offset*u.BYTES_PER_ELEMENT,u,g.offset,g.count):i.bufferSubData(p,g.offset*u.BYTES_PER_ELEMENT,u.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let p=n.get(l);if(p===void 0)n.set(l,s(l,h));else if(p.version<l.version){if(p.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,l,h),p.version=l.version}}return{get:o,remove:a,update:c}}var Ks=class i extends yn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,g=[],x=[],y=[],m=[];for(let d=0;d<h;d++){let E=d*u-o;for(let M=0;M<l;M++){let C=M*p-r;x.push(C,-E,0),y.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let M=E+l*d,C=E+l*(d+1),F=E+1+l*(d+1),P=E+1+l*d;g.push(M,C,P),g.push(C,F,P)}this.setIndex(g),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(y,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Qf=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,td=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ed=`vec3 transformedNormal = objectNormal;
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
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",od=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,cd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_d=`#ifdef USE_GRADIENTMAP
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
}`,xd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bd=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Sd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Td=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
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
#endif`,Cd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Pd=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Id=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Fd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kd=`#if defined( USE_POINTS_UV )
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
#endif`,Vd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Xd=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,qd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$d=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jd=`#ifdef USE_NORMALMAP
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
#endif`,Qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Fp=`#define DISTANCE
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
}`,Bp=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hp=`#include <common>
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
}`,Wp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xp=`#define LAMBERT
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
}`,qp=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Yp=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Zp=`#define NORMAL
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
}`,Jp=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kp=`#define PHONG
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
}`,jp=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qp=`#define STANDARD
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
}`,tm=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,em=`#define TOON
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
}`,nm=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,rm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,am=`uniform vec3 color;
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
}`,om=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,cm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ce={alphahash_fragment:Pf,alphahash_pars_fragment:If,alphamap_fragment:Lf,alphamap_pars_fragment:Df,alphatest_fragment:Uf,alphatest_pars_fragment:Nf,aomap_fragment:Of,aomap_pars_fragment:Ff,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:kf,beginnormal_vertex:Vf,bsdfs:Gf,iridescence_fragment:Hf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:$f,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:Kf,color_vertex:jf,common:Qf,cube_uv_reflection_fragment:td,defaultnormal_vertex:ed,displacementmap_pars_vertex:nd,displacementmap_vertex:id,emissivemap_fragment:sd,emissivemap_pars_fragment:rd,colorspace_fragment:ad,colorspace_pars_fragment:od,envmap_fragment:cd,envmap_common_pars_fragment:ld,envmap_pars_fragment:hd,envmap_pars_vertex:ud,envmap_physical_pars_fragment:Sd,envmap_vertex:fd,fog_vertex:dd,fog_pars_vertex:pd,fog_fragment:md,fog_pars_fragment:gd,gradientmap_pars_fragment:_d,lightmap_fragment:xd,lightmap_pars_fragment:yd,lights_lambert_fragment:vd,lights_lambert_pars_fragment:Md,lights_pars_begin:bd,lights_toon_fragment:wd,lights_toon_pars_fragment:Ed,lights_phong_fragment:Td,lights_phong_pars_fragment:Ad,lights_physical_fragment:Rd,lights_physical_pars_fragment:Cd,lights_fragment_begin:Pd,lights_fragment_maps:Id,lights_fragment_end:Ld,logdepthbuf_fragment:Dd,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Nd,logdepthbuf_vertex:Od,map_fragment:Fd,map_pars_fragment:Bd,map_particle_fragment:zd,map_particle_pars_fragment:kd,metalnessmap_fragment:Vd,metalnessmap_pars_fragment:Gd,morphcolor_vertex:Hd,morphnormal_vertex:Wd,morphtarget_pars_vertex:Xd,morphtarget_vertex:qd,normal_fragment_begin:Yd,normal_fragment_maps:$d,normal_pars_fragment:Zd,normal_pars_vertex:Jd,normal_vertex:Kd,normalmap_pars_fragment:jd,clearcoat_normal_fragment_begin:Qd,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:ep,iridescence_pars_fragment:np,opaque_fragment:ip,packing:sp,premultiplied_alpha_fragment:rp,project_vertex:ap,dithering_fragment:op,dithering_pars_fragment:cp,roughnessmap_fragment:lp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:fp,shadowmap_vertex:dp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:_p,skinnormal_vertex:xp,specularmap_fragment:yp,specularmap_pars_fragment:vp,tonemapping_fragment:Mp,tonemapping_pars_fragment:bp,transmission_fragment:Sp,transmission_pars_fragment:wp,uv_pars_fragment:Ep,uv_pars_vertex:Tp,uv_vertex:Ap,worldpos_vertex:Rp,background_vert:Cp,background_frag:Pp,backgroundCube_vert:Ip,backgroundCube_frag:Lp,cube_vert:Dp,cube_frag:Up,depth_vert:Np,depth_frag:Op,distanceRGBA_vert:Fp,distanceRGBA_frag:Bp,equirect_vert:zp,equirect_frag:kp,linedashed_vert:Vp,linedashed_frag:Gp,meshbasic_vert:Hp,meshbasic_frag:Wp,meshlambert_vert:Xp,meshlambert_frag:qp,meshmatcap_vert:Yp,meshmatcap_frag:$p,meshnormal_vert:Zp,meshnormal_frag:Jp,meshphong_vert:Kp,meshphong_frag:jp,meshphysical_vert:Qp,meshphysical_frag:tm,meshtoon_vert:em,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:rm,shadow_frag:am,sprite_vert:om,sprite_frag:cm},bt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Hn={basic:{uniforms:fn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:fn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:fn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:fn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:fn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:fn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:fn([bt.points,bt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:fn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:fn([bt.common,bt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:fn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:fn([bt.sprite,bt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:fn([bt.common,bt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:fn([bt.lights,bt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Hn.physical={uniforms:fn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Wr={r:0,b:0,g:0};function lm(i,t,e,n,s,r,o){let a=new fe(0),c=r===!0?0:1,l,h,p=null,u=0,g=null;function x(m,d){let E=!1,M=d.isScene===!0?d.background:null;M&&M.isTexture&&(M=(d.backgroundBlurriness>0?e:t).get(M)),M===null?y(a,c):M&&M.isColor&&(y(M,1),E=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===ya)?(h===void 0&&(h=new Ne(new Hi(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Ts(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ve.getTransfer(M.colorSpace)!==Pe,(p!==M||u!==M.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,p=M,u=M.version,g=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ne(new Ks(2,2),new ai({name:"BackgroundMaterial",uniforms:Ts(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=ve.getTransfer(M.colorSpace)!==Pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||u!==M.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,p=M,u=M.version,g=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function y(m,d){m.getRGB(Wr,Sh(i)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,y(a,c)},render:x}}function hm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function p(B,q,D,st,rt){let nt=!1;if(o){let tt=y(st,D,q);l!==tt&&(l=tt,g(l.object)),nt=d(B,st,D,rt),nt&&E(B,st,D,rt)}else{let tt=q.wireframe===!0;(l.geometry!==st.id||l.program!==D.id||l.wireframe!==tt)&&(l.geometry=st.id,l.program=D.id,l.wireframe=tt,nt=!0)}rt!==null&&e.update(rt,i.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,Z(B,q,D,st),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(rt).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(B){return n.isWebGL2?i.bindVertexArray(B):r.bindVertexArrayOES(B)}function x(B){return n.isWebGL2?i.deleteVertexArray(B):r.deleteVertexArrayOES(B)}function y(B,q,D){let st=D.wireframe===!0,rt=a[B.id];rt===void 0&&(rt={},a[B.id]=rt);let nt=rt[q.id];nt===void 0&&(nt={},rt[q.id]=nt);let tt=nt[st];return tt===void 0&&(tt=m(u()),nt[st]=tt),tt}function m(B){let q=[],D=[],st=[];for(let rt=0;rt<s;rt++)q[rt]=0,D[rt]=0,st[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:D,attributeDivisors:st,object:B,attributes:{},index:null}}function d(B,q,D,st){let rt=l.attributes,nt=q.attributes,tt=0,ht=D.getAttributes();for(let Et in ht)if(ht[Et].location>=0){let lt=rt[Et],St=nt[Et];if(St===void 0&&(Et==="instanceMatrix"&&B.instanceMatrix&&(St=B.instanceMatrix),Et==="instanceColor"&&B.instanceColor&&(St=B.instanceColor)),lt===void 0||lt.attribute!==St||St&&lt.data!==St.data)return!0;tt++}return l.attributesNum!==tt||l.index!==st}function E(B,q,D,st){let rt={},nt=q.attributes,tt=0,ht=D.getAttributes();for(let Et in ht)if(ht[Et].location>=0){let lt=nt[Et];lt===void 0&&(Et==="instanceMatrix"&&B.instanceMatrix&&(lt=B.instanceMatrix),Et==="instanceColor"&&B.instanceColor&&(lt=B.instanceColor));let St={};St.attribute=lt,lt&&lt.data&&(St.data=lt.data),rt[Et]=St,tt++}l.attributes=rt,l.attributesNum=tt,l.index=st}function M(){let B=l.newAttributes;for(let q=0,D=B.length;q<D;q++)B[q]=0}function C(B){F(B,0)}function F(B,q){let D=l.newAttributes,st=l.enabledAttributes,rt=l.attributeDivisors;D[B]=1,st[B]===0&&(i.enableVertexAttribArray(B),st[B]=1),rt[B]!==q&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,q),rt[B]=q)}function P(){let B=l.newAttributes,q=l.enabledAttributes;for(let D=0,st=q.length;D<st;D++)q[D]!==B[D]&&(i.disableVertexAttribArray(D),q[D]=0)}function L(B,q,D,st,rt,nt,tt){tt===!0?i.vertexAttribIPointer(B,q,D,rt,nt):i.vertexAttribPointer(B,q,D,st,rt,nt)}function Z(B,q,D,st){if(n.isWebGL2===!1&&(B.isInstancedMesh||st.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let rt=st.attributes,nt=D.getAttributes(),tt=q.defaultAttributeValues;for(let ht in nt){let Et=nt[ht];if(Et.location>=0){let et=rt[ht];if(et===void 0&&(ht==="instanceMatrix"&&B.instanceMatrix&&(et=B.instanceMatrix),ht==="instanceColor"&&B.instanceColor&&(et=B.instanceColor)),et!==void 0){let lt=et.normalized,St=et.itemSize,Pt=e.get(et);if(Pt===void 0)continue;let Dt=Pt.buffer,ne=Pt.type,ie=Pt.bytesPerElement,Zt=n.isWebGL2===!0&&(ne===i.INT||ne===i.UNSIGNED_INT||et.gpuType===uh);if(et.isInterleavedBufferAttribute){let pe=et.data,Q=pe.stride,Je=et.offset;if(pe.isInstancedInterleavedBuffer){for(let Ht=0;Ht<Et.locationSize;Ht++)F(Et.location+Ht,pe.meshPerAttribute);B.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ht=0;Ht<Et.locationSize;Ht++)C(Et.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Ht=0;Ht<Et.locationSize;Ht++)L(Et.location+Ht,St/Et.locationSize,ne,lt,Q*ie,(Je+St/Et.locationSize*Ht)*ie,Zt)}else{if(et.isInstancedBufferAttribute){for(let pe=0;pe<Et.locationSize;pe++)F(Et.location+pe,et.meshPerAttribute);B.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let pe=0;pe<Et.locationSize;pe++)C(Et.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let pe=0;pe<Et.locationSize;pe++)L(Et.location+pe,St/Et.locationSize,ne,lt,St*ie,St/Et.locationSize*pe*ie,Zt)}}else if(tt!==void 0){let lt=tt[ht];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(Et.location,lt);break;case 3:i.vertexAttrib3fv(Et.location,lt);break;case 4:i.vertexAttrib4fv(Et.location,lt);break;default:i.vertexAttrib1fv(Et.location,lt)}}}}P()}function b(){Y();for(let B in a){let q=a[B];for(let D in q){let st=q[D];for(let rt in st)x(st[rt].object),delete st[rt];delete q[D]}delete a[B]}}function A(B){if(a[B.id]===void 0)return;let q=a[B.id];for(let D in q){let st=q[D];for(let rt in st)x(st[rt].object),delete st[rt];delete q[D]}delete a[B.id]}function U(B){for(let q in a){let D=a[q];if(D[B.id]===void 0)continue;let st=D[B.id];for(let rt in st)x(st[rt].object),delete st[rt];delete D[B.id]}}function Y(){ct(),h=!0,l!==c&&(l=c,g(l.object))}function ct(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:p,reset:Y,resetDefaultState:ct,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:C,disableUnusedAttributes:P}}function um(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,p){i.drawArrays(r,h,p),e.update(p,r,1)}function c(h,p,u){if(u===0)return;let g,x;if(s)g=i,x="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[x](r,h,p,u),e.update(p,r,u)}function l(h,p,u){if(u===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<u;x++)this.render(h[x],p[x]);else{g.multiDrawArraysWEBGL(r,h,0,p,0,u);let x=0;for(let y=0;y<u;y++)x+=p[y];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function fm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=u>0,C=o||t.has("OES_texture_float"),F=M&&C,P=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:p,maxVertexTextures:u,maxTextureSize:g,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:E,vertexTextures:M,floatFragmentTextures:C,floatVertexTextures:F,maxSamples:P}}function dm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,g){let x=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,d=i.get(p);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,M=E*4,C=d.clippingState||null;c.value=C,C=h(x,u,M,g);for(let F=0;F!==M;++F)C[F]=e[F];d.clippingState=C,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,g,x){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let d=g+y*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,C=g;M!==y;++M,C+=4)o.copy(p[M]).applyMatrix4(E,a),o.normal.toArray(m,C),m[C+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function pm(i){let t=new WeakMap;function e(o,a){return a===So?o.mapping=bs:a===wo&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===So||a===wo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Uo(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ha=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_s=4,Bl=[.125,.215,.35,.446,.526,.582],Fi=20,mo=new ha,zl=new fe,go=null,_o=0,xo=0,Ni=(1+Math.sqrt(5))/2,ps=1/Ni,kl=[new X(1,1,1),new X(-1,1,1),new X(1,1,-1),new X(-1,1,-1),new X(0,Ni,ps),new X(0,Ni,-ps),new X(ps,0,Ni),new X(-ps,0,Ni),new X(Ni,ps,0),new X(-Ni,ps,0)],ua=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(go,_o,xo),t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Zs,format:Nn,colorSpace:ni,depthBuffer:!1},s=Vl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(r)),this._blurMaterial=gm(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,mo)}_sceneToCubeUV(t,e,n,s){let a=new pn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(zl),h.toneMapping=Mi,h.autoClear=!1;let g=new ri({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new Ne(new Hi,g),y=!1,m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,y=!0):(g.color.copy(zl),y=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):E===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let M=this._cubeSize;Xr(s,E*M,d>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=p,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bs||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Xr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,mo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=kl[(s-1)%kl.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new Ne(this._lodPlanes[s],l),u=l.uniforms,g=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Fi-1),y=r/x,m=isFinite(r)?1+Math.floor(h*y):Fi;m>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);let d=[],E=0;for(let L=0;L<Fi;++L){let Z=L/y,b=Math.exp(-Z*Z/2);d.push(b),L===0?E+=b:L<m&&(E+=2*b)}for(let L=0;L<d.length;L++)d[L]=d[L]/E;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=x,u.mipInt.value=M-n;let C=this._sizeLods[s],F=3*C*(s>M-_s?s-M+_s:0),P=4*(this._cubeSize-C);Xr(e,F,P,3*C,2*C),c.setRenderTarget(e),c.render(p,mo)}};function mm(i){let t=[],e=[],n=[],s=i,r=i-_s+1+Bl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-_s?c=Bl[o-i+_s-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,p=1+l,u=[h,h,p,h,p,p,h,h,p,p,h,p],g=6,x=6,y=3,m=2,d=1,E=new Float32Array(y*x*g),M=new Float32Array(m*x*g),C=new Float32Array(d*x*g);for(let P=0;P<g;P++){let L=P%3*2/3-1,Z=P>2?0:-1,b=[L,Z,0,L+2/3,Z,0,L+2/3,Z+1,0,L,Z,0,L+2/3,Z+1,0,L,Z+1,0];E.set(b,y*x*P),M.set(u,m*x*P);let A=[P,P,P,P,P,P];C.set(A,d*x*P)}let F=new yn;F.setAttribute("position",new en(E,y)),F.setAttribute("uv",new en(M,m)),F.setAttribute("faceIndex",new en(C,d)),t.push(F),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vl(i,t,e){let n=new ii(i,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gm(i,t,e){let n=new Float32Array(Fi),s=new X(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Gl(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Hl(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function lc(){return`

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
	`}function _m(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===So||c===wo,h=c===bs||c===Ss;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let p=t.get(a);return e===null&&(e=new ua(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),t.set(a,p),p.texture}else{if(t.has(a))return t.get(a).texture;{let p=a.image;if(l&&p&&p.height>0||h&&p&&s(p)){e===null&&(e=new ua(i));let u=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function xm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ym(i,t,e,n){let s={},r=new WeakMap;function o(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let y=u.morphAttributes[x];for(let m=0,d=y.length;m<d;m++)t.remove(y[m])}u.removeEventListener("dispose",o),delete s[u.id];let g=r.get(u);g&&(t.remove(g),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(p,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(p){let u=p.attributes;for(let x in u)t.update(u[x],i.ARRAY_BUFFER);let g=p.morphAttributes;for(let x in g){let y=g[x];for(let m=0,d=y.length;m<d;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(p){let u=[],g=p.index,x=p.attributes.position,y=0;if(g!==null){let E=g.array;y=g.version;for(let M=0,C=E.length;M<C;M+=3){let F=E[M+0],P=E[M+1],L=E[M+2];u.push(F,P,P,L,L,F)}}else if(x!==void 0){let E=x.array;y=x.version;for(let M=0,C=E.length/3-1;M<C;M+=3){let F=M+0,P=M+1,L=M+2;u.push(F,P,P,L,L,F)}}else return;let m=new(Mh(u)?oa:aa)(u,1);m.version=y;let d=r.get(p);d&&t.remove(d),r.set(p,m)}function h(p){let u=r.get(p);if(u){let g=p.index;g!==null&&u.version<g.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:h}}function vm(i,t,e,n){let s=n.isWebGL2,r;function o(g){r=g}let a,c;function l(g){a=g.type,c=g.bytesPerElement}function h(g,x){i.drawElements(r,x,a,g*c),e.update(x,r,1)}function p(g,x,y){if(y===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,x,a,g*c,y),e.update(x,r,y)}function u(g,x,y){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<y;d++)this.render(g[d]/c,x[d]);else{m.multiDrawElementsWEBGL(r,x,0,a,g,0,y);let d=0;for(let E=0;E<y;E++)d+=x[E];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=p,this.renderMultiDraw=u}function Mm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,t){return i[0]-t[0]}function Sm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function wm(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ze,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,p){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0,y=r.get(h);if(y===void 0||y.count!==x){let B=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",B)};y!==void 0&&y.texture.dispose();let E=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,C=h.morphAttributes.color!==void 0,F=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],Z=0;E===!0&&(Z=1),M===!0&&(Z=2),C===!0&&(Z=3);let b=h.attributes.position.count*Z,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let U=new Float32Array(b*A*4*x),Y=new sa(U,b,A,x);Y.type=yi,Y.needsUpdate=!0;let ct=Z*4;for(let q=0;q<x;q++){let D=F[q],st=P[q],rt=L[q],nt=b*A*4*q;for(let tt=0;tt<D.count;tt++){let ht=tt*ct;E===!0&&(o.fromBufferAttribute(D,tt),U[nt+ht+0]=o.x,U[nt+ht+1]=o.y,U[nt+ht+2]=o.z,U[nt+ht+3]=0),M===!0&&(o.fromBufferAttribute(st,tt),U[nt+ht+4]=o.x,U[nt+ht+5]=o.y,U[nt+ht+6]=o.z,U[nt+ht+7]=0),C===!0&&(o.fromBufferAttribute(rt,tt),U[nt+ht+8]=o.x,U[nt+ht+9]=o.y,U[nt+ht+10]=o.z,U[nt+ht+11]=rt.itemSize===4?o.w:1)}}y={count:x,texture:Y,size:new de(b,A)},r.set(h,y),h.addEventListener("dispose",B)}let m=0;for(let E=0;E<u.length;E++)m+=u[E];let d=h.morphTargetsRelative?1:1-m;p.getUniforms().setValue(i,"morphTargetBaseInfluence",d),p.getUniforms().setValue(i,"morphTargetInfluences",u),p.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),p.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let g=u===void 0?0:u.length,x=n[h.id];if(x===void 0||x.length!==g){x=[];for(let M=0;M<g;M++)x[M]=[M,0];n[h.id]=x}for(let M=0;M<g;M++){let C=x[M];C[0]=M,C[1]=u[M]}x.sort(Sm);for(let M=0;M<8;M++)M<g&&x[M][1]?(a[M][0]=x[M][0],a[M][1]=x[M][1]):(a[M][0]=Number.MAX_SAFE_INTEGER,a[M][1]=0);a.sort(bm);let y=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let M=0;M<8;M++){let C=a[M],F=C[0],P=C[1];F!==Number.MAX_SAFE_INTEGER&&P?(y&&h.getAttribute("morphTarget"+M)!==y[F]&&h.setAttribute("morphTarget"+M,y[F]),m&&h.getAttribute("morphNormal"+M)!==m[F]&&h.setAttribute("morphNormal"+M,m[F]),s[M]=P,d+=P):(y&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),m&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),s[M]=0)}let E=h.morphTargetsRelative?1:1-d;p.getUniforms().setValue(i,"morphTargetBaseInfluence",E),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Em(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,p=t.get(c,h);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return p}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var fa=class extends On{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:zi,h!==zi&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=xi),n===void 0&&h===ws&&(n=Bi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Eh=new On,Th=new fa(1,1);Th.compareFunction=vh;var Ah=new sa,Rh=new Io,Ch=new la,Wl=[],Xl=[],ql=new Float32Array(16),Yl=new Float32Array(9),$l=new Float32Array(4);function Ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wl[s];if(r===void 0&&(r=new Float32Array(s),Wl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ma(i,t){let e=Xl[t];e===void 0&&(e=new Int32Array(t),Xl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;$l.set(n),i.uniformMatrix2fv(this.addr,!1,$l),Xe(e,n)}}function Im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Yl.set(n),i.uniformMatrix3fv(this.addr,!1,Yl),Xe(e,n)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),Xe(e,n)}}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Fm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Th:Eh;e.setTexture2D(t||r,s)}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rh,s)}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ch,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ah,s)}function Xm(i){switch(i){case 5126:return Tm;case 35664:return Am;case 35665:return Rm;case 35666:return Cm;case 35674:return Pm;case 35675:return Im;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Om;case 5125:return Fm;case 36294:return Bm;case 36295:return zm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(i,t){i.uniform1fv(this.addr,t)}function Ym(i,t){let e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function $m(i,t){let e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function Zm(i,t){let e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function Jm(i,t){let e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Km(i,t){let e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jm(i,t){let e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qm(i,t){i.uniform1iv(this.addr,t)}function t0(i,t){i.uniform2iv(this.addr,t)}function e0(i,t){i.uniform3iv(this.addr,t)}function n0(i,t){i.uniform4iv(this.addr,t)}function i0(i,t){i.uniform1uiv(this.addr,t)}function s0(i,t){i.uniform2uiv(this.addr,t)}function r0(i,t){i.uniform3uiv(this.addr,t)}function a0(i,t){i.uniform4uiv(this.addr,t)}function o0(i,t,e){let n=this.cache,s=t.length,r=Ma(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eh,r[o])}function c0(i,t,e){let n=this.cache,s=t.length,r=Ma(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rh,r[o])}function l0(i,t,e){let n=this.cache,s=t.length,r=Ma(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ch,r[o])}function h0(i,t,e){let n=this.cache,s=t.length,r=Ma(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ah,r[o])}function u0(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return $m;case 35666:return Zm;case 35674:return Jm;case 35675:return Km;case 35676:return jm;case 5124:case 35670:return Qm;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return h0}}var No=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xm(e.type)}},Oo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u0(e.type)}},Fo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},yo=/(\w+)(\])?(\[|\.)?/g;function Zl(i,t){i.seq.push(t),i.map[t.id]=t}function f0(i,t,e){let n=i.name,s=n.length;for(yo.lastIndex=0;;){let r=yo.exec(n),o=yo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zl(e,l===void 0?new No(a,i,t):new Oo(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Fo(a),Zl(e,p)),e=p}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);f0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var d0=37297,p0=0;function m0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function g0(i){let t=ve.getPrimaries(ve.workingColorSpace),e=ve.getPrimaries(i),n;switch(t===e?n="":t===Qr&&e===jr?n="LinearDisplayP3ToLinearSRGB":t===jr&&e===Qr&&(n="LinearSRGBToLinearDisplayP3"),i){case ni:case va:return[n,"LinearTransferOETF"];case tn:case cc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Kl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m0(i.getShaderSource(t),o)}else return s}function _0(i,t){let e=g0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function x0(i,t){let e;switch(t){case Nu:e="Linear";break;case Ou:e="Reinhard";break;case Fu:e="OptimizedCineon";break;case Bu:e="ACESFilmic";break;case ku:e="AgX";break;case zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function y0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(xs).join(`
`)}function v0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(xs).join(`
`)}function M0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xs(i){return i!==""}function jl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ql(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bo(i){return i.replace(S0,E0)}var w0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function E0(i,t){let e=ce[t];if(e===void 0){let n=w0.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bo(e)}var T0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(i){return i.replace(T0,A0)}function A0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function R0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function C0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case Ss:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function I0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ac:t="ENVMAP_BLENDING_MULTIPLY";break;case Du:t="ENVMAP_BLENDING_MIX";break;case Uu:t="ENVMAP_BLENDING_ADD";break}return t}function L0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function D0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=R0(e),l=C0(e),h=P0(e),p=I0(e),u=L0(e),g=e.isWebGL2?"":y0(e),x=v0(e),y=M0(r),m=s.createProgram(),d,E,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(xs).join(`
`),d.length>0&&(d+=`
`),E=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(xs).join(`
`),E.length>0&&(E+=`
`)):(d=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),E=[g,eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?ce.tonemapping_pars_fragment:"",e.toneMapping!==Mi?x0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),o=Bo(o),o=jl(o,e),o=Ql(o,e),a=Bo(a),a=jl(a,e),a=Ql(a,e),o=th(o),a=th(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let C=M+d+o,F=M+E+a,P=Jl(s,s.VERTEX_SHADER,C),L=Jl(s,s.FRAGMENT_SHADER,F);s.attachShader(m,P),s.attachShader(m,L),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function Z(Y){if(i.debug.checkShaderErrors){let ct=s.getProgramInfoLog(m).trim(),B=s.getShaderInfoLog(P).trim(),q=s.getShaderInfoLog(L).trim(),D=!0,st=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,P,L);else{let rt=Kl(s,P,"vertex"),nt=Kl(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+ct+`
`+rt+`
`+nt)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(B===""||q==="")&&(st=!1);st&&(Y.diagnostics={runnable:D,programLog:ct,vertexShader:{log:B,prefix:d},fragmentShader:{log:q,prefix:E}})}s.deleteShader(P),s.deleteShader(L),b=new Ms(s,m),A=b0(s,m)}let b;this.getUniforms=function(){return b===void 0&&Z(this),b};let A;this.getAttributes=function(){return A===void 0&&Z(this),A};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,d0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=L,this}var U0=0,zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ko(t),e.set(t,n)),n}},ko=class{constructor(t){this.id=U0++,this.code=t,this.usedTimes=0}};function N0(i,t,e,n,s,r,o){let a=new ra,c=new zo,l=[],h=s.isWebGL2,p=s.logarithmicDepthBuffer,u=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function m(b,A,U,Y,ct){let B=Y.fog,q=ct.geometry,D=b.isMeshStandardMaterial?Y.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||D),rt=st&&st.mapping===ya?st.image.height:null,nt=x[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ht=tt!==void 0?tt.length:0,Et=0;q.morphAttributes.position!==void 0&&(Et=1),q.morphAttributes.normal!==void 0&&(Et=2),q.morphAttributes.color!==void 0&&(Et=3);let et,lt,St,Pt;if(nt){let Ge=Hn[nt];et=Ge.vertexShader,lt=Ge.fragmentShader}else et=b.vertexShader,lt=b.fragmentShader,c.update(b),St=c.getVertexShaderID(b),Pt=c.getFragmentShaderID(b);let Dt=i.getRenderTarget(),ne=ct.isInstancedMesh===!0,ie=ct.isBatchedMesh===!0,Zt=!!b.map,pe=!!b.matcap,Q=!!st,Je=!!b.aoMap,Ht=!!b.lightMap,Qt=!!b.bumpMap,zt=!!b.normalMap,Ae=!!b.displacementMap,re=!!b.emissiveMap,T=!!b.metalnessMap,S=!!b.roughnessMap,K=b.anisotropy>0,mt=b.clearcoat>0,ft=b.iridescence>0,pt=b.sheen>0,Ct=b.transmission>0,Tt=K&&!!b.anisotropyMap,Lt=mt&&!!b.clearcoatMap,Ft=mt&&!!b.clearcoatNormalMap,ae=mt&&!!b.clearcoatRoughnessMap,dt=ft&&!!b.iridescenceMap,he=ft&&!!b.iridescenceThicknessMap,le=pt&&!!b.sheenColorMap,Wt=pt&&!!b.sheenRoughnessMap,Gt=!!b.specularMap,It=!!b.specularColorMap,Jt=!!b.specularIntensityMap,me=Ct&&!!b.transmissionMap,Le=Ct&&!!b.thicknessMap,te=!!b.gradientMap,xt=!!b.alphaMap,N=b.alphaTest>0,vt=!!b.alphaHash,Mt=!!b.extensions,kt=!!q.attributes.uv1,Xt=!!q.attributes.uv2,ge=!!q.attributes.uv3,Yt=Mi;return b.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Yt=i.toneMapping),{isWebGL2:h,shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:lt,defines:b.defines,customVertexShaderID:St,customFragmentShaderID:Pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:ie,instancing:ne,instancingColor:ne&&ct.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ni,map:Zt,matcap:pe,envMap:Q,envMapMode:Q&&st.mapping,envMapCubeUVHeight:rt,aoMap:Je,lightMap:Ht,bumpMap:Qt,normalMap:zt,displacementMap:u&&Ae,emissiveMap:re,normalMapObjectSpace:zt&&b.normalMapType===ju,normalMapTangentSpace:zt&&b.normalMapType===yh,metalnessMap:T,roughnessMap:S,anisotropy:K,anisotropyMap:Tt,clearcoat:mt,clearcoatMap:Lt,clearcoatNormalMap:Ft,clearcoatRoughnessMap:ae,iridescence:ft,iridescenceMap:dt,iridescenceThicknessMap:he,sheen:pt,sheenColorMap:le,sheenRoughnessMap:Wt,specularMap:Gt,specularColorMap:It,specularIntensityMap:Jt,transmission:Ct,transmissionMap:me,thicknessMap:Le,gradientMap:te,opaque:b.transparent===!1&&b.blending===ys,alphaMap:xt,alphaTest:N,alphaHash:vt,combine:b.combine,mapUv:Zt&&y(b.map.channel),aoMapUv:Je&&y(b.aoMap.channel),lightMapUv:Ht&&y(b.lightMap.channel),bumpMapUv:Qt&&y(b.bumpMap.channel),normalMapUv:zt&&y(b.normalMap.channel),displacementMapUv:Ae&&y(b.displacementMap.channel),emissiveMapUv:re&&y(b.emissiveMap.channel),metalnessMapUv:T&&y(b.metalnessMap.channel),roughnessMapUv:S&&y(b.roughnessMap.channel),anisotropyMapUv:Tt&&y(b.anisotropyMap.channel),clearcoatMapUv:Lt&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:le&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&y(b.sheenRoughnessMap.channel),specularMapUv:Gt&&y(b.specularMap.channel),specularColorMapUv:It&&y(b.specularColorMap.channel),specularIntensityMapUv:Jt&&y(b.specularIntensityMap.channel),transmissionMapUv:me&&y(b.transmissionMap.channel),thicknessMapUv:Le&&y(b.thicknessMap.channel),alphaMapUv:xt&&y(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(zt||K),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,vertexUv1s:kt,vertexUv2s:Xt,vertexUv3s:ge,pointsUvs:ct.isPoints===!0&&!!q.attributes.uv&&(Zt||xt),fog:!!B,useFog:b.fog===!0,fogExp2:B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:ct.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Et,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Zt&&b.map.isVideoTexture===!0&&ve.getTransfer(b.map.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ti,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Mt&&b.extensions.derivatives===!0,extensionFragDepth:Mt&&b.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let U in b.defines)A.push(U),A.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(E(A,b),M(A,b),A.push(i.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function E(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function M(b,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function C(b){let A=x[b.type],U;if(A){let Y=Hn[A];U=wf.clone(Y.uniforms)}else U=b.uniforms;return U}function F(b,A){let U;for(let Y=0,ct=l.length;Y<ct;Y++){let B=l[Y];if(B.cacheKey===A){U=B,++U.usedTimes;break}}return U===void 0&&(U=new D0(i,A,b,r),l.push(U)),U}function P(b){if(--b.usedTimes===0){let A=l.indexOf(b);l[A]=l[l.length-1],l.pop(),b.destroy()}}function L(b){c.remove(b)}function Z(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:C,acquireProgram:F,releaseProgram:P,releaseShaderCache:L,programs:l,dispose:Z}}function O0(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function F0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ih(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,u,g,x,y,m){let d=i[t];return d===void 0?(d={id:p.id,object:p,geometry:u,material:g,groupOrder:x,renderOrder:p.renderOrder,z:y,group:m},i[t]=d):(d.id=p.id,d.object=p,d.geometry=u,d.material=g,d.groupOrder=x,d.renderOrder=p.renderOrder,d.z=y,d.group=m),t++,d}function a(p,u,g,x,y,m){let d=o(p,u,g,x,y,m);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):e.push(d)}function c(p,u,g,x,y,m){let d=o(p,u,g,x,y,m);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function l(p,u){e.length>1&&e.sort(p||F0),n.length>1&&n.sort(u||nh),s.length>1&&s.sort(u||nh)}function h(){for(let p=t,u=i.length;p<u;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function B0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ih,i.set(n,[o])):s>=r.length?(o=new ih,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function z0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new fe};break;case"SpotLight":e={position:new X,direction:new X,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function k0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V0=0;function G0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H0(i,t){let e=new z0,n=k0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new X);let r=new X,o=new Oe,a=new Oe;function c(h,p){let u=0,g=0,x=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let y=0,m=0,d=0,E=0,M=0,C=0,F=0,P=0,L=0,Z=0,b=0;h.sort(G0);let A=p===!0?Math.PI:1;for(let Y=0,ct=h.length;Y<ct;Y++){let B=h[Y],q=B.color,D=B.intensity,st=B.distance,rt=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=q.r*D*A,g+=q.g*D*A,x+=q.b*D*A;else if(B.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(B.sh.coefficients[nt],D);b++}else if(B.isDirectionalLight){let nt=e.get(B);if(nt.color.copy(B.color).multiplyScalar(B.intensity*A),B.castShadow){let tt=B.shadow,ht=n.get(B);ht.shadowBias=tt.bias,ht.shadowNormalBias=tt.normalBias,ht.shadowRadius=tt.radius,ht.shadowMapSize=tt.mapSize,s.directionalShadow[y]=ht,s.directionalShadowMap[y]=rt,s.directionalShadowMatrix[y]=B.shadow.matrix,C++}s.directional[y]=nt,y++}else if(B.isSpotLight){let nt=e.get(B);nt.position.setFromMatrixPosition(B.matrixWorld),nt.color.copy(q).multiplyScalar(D*A),nt.distance=st,nt.coneCos=Math.cos(B.angle),nt.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),nt.decay=B.decay,s.spot[d]=nt;let tt=B.shadow;if(B.map&&(s.spotLightMap[L]=B.map,L++,tt.updateMatrices(B),B.castShadow&&Z++),s.spotLightMatrix[d]=tt.matrix,B.castShadow){let ht=n.get(B);ht.shadowBias=tt.bias,ht.shadowNormalBias=tt.normalBias,ht.shadowRadius=tt.radius,ht.shadowMapSize=tt.mapSize,s.spotShadow[d]=ht,s.spotShadowMap[d]=rt,P++}d++}else if(B.isRectAreaLight){let nt=e.get(B);nt.color.copy(q).multiplyScalar(D),nt.halfWidth.set(B.width*.5,0,0),nt.halfHeight.set(0,B.height*.5,0),s.rectArea[E]=nt,E++}else if(B.isPointLight){let nt=e.get(B);if(nt.color.copy(B.color).multiplyScalar(B.intensity*A),nt.distance=B.distance,nt.decay=B.decay,B.castShadow){let tt=B.shadow,ht=n.get(B);ht.shadowBias=tt.bias,ht.shadowNormalBias=tt.normalBias,ht.shadowRadius=tt.radius,ht.shadowMapSize=tt.mapSize,ht.shadowCameraNear=tt.camera.near,ht.shadowCameraFar=tt.camera.far,s.pointShadow[m]=ht,s.pointShadowMap[m]=rt,s.pointShadowMatrix[m]=B.shadow.matrix,F++}s.point[m]=nt,m++}else if(B.isHemisphereLight){let nt=e.get(B);nt.skyColor.copy(B.color).multiplyScalar(D*A),nt.groundColor.copy(B.groundColor).multiplyScalar(D*A),s.hemi[M]=nt,M++}}E>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=bt.LTC_FLOAT_1,s.rectAreaLTC2=bt.LTC_FLOAT_2):(s.rectAreaLTC1=bt.LTC_HALF_1,s.rectAreaLTC2=bt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=bt.LTC_FLOAT_1,s.rectAreaLTC2=bt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=bt.LTC_HALF_1,s.rectAreaLTC2=bt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=g,s.ambient[2]=x;let U=s.hash;(U.directionalLength!==y||U.pointLength!==m||U.spotLength!==d||U.rectAreaLength!==E||U.hemiLength!==M||U.numDirectionalShadows!==C||U.numPointShadows!==F||U.numSpotShadows!==P||U.numSpotMaps!==L||U.numLightProbes!==b)&&(s.directional.length=y,s.spot.length=d,s.rectArea.length=E,s.point.length=m,s.hemi.length=M,s.directionalShadow.length=C,s.directionalShadowMap.length=C,s.pointShadow.length=F,s.pointShadowMap.length=F,s.spotShadow.length=P,s.spotShadowMap.length=P,s.directionalShadowMatrix.length=C,s.pointShadowMatrix.length=F,s.spotLightMatrix.length=P+L-Z,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=b,U.directionalLength=y,U.pointLength=m,U.spotLength=d,U.rectAreaLength=E,U.hemiLength=M,U.numDirectionalShadows=C,U.numPointShadows=F,U.numSpotShadows=P,U.numSpotMaps=L,U.numLightProbes=b,s.version=V0++)}function l(h,p){let u=0,g=0,x=0,y=0,m=0,d=p.matrixWorldInverse;for(let E=0,M=h.length;E<M;E++){let C=h[E];if(C.isDirectionalLight){let F=s.directional[u];F.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(d),u++}else if(C.isSpotLight){let F=s.spot[x];F.position.setFromMatrixPosition(C.matrixWorld),F.position.applyMatrix4(d),F.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(d),x++}else if(C.isRectAreaLight){let F=s.rectArea[y];F.position.setFromMatrixPosition(C.matrixWorld),F.position.applyMatrix4(d),a.identity(),o.copy(C.matrixWorld),o.premultiply(d),a.extractRotation(o),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),F.halfWidth.applyMatrix4(a),F.halfHeight.applyMatrix4(a),y++}else if(C.isPointLight){let F=s.point[g];F.position.setFromMatrixPosition(C.matrixWorld),F.position.applyMatrix4(d),g++}else if(C.isHemisphereLight){let F=s.hemi[m];F.direction.setFromMatrixPosition(C.matrixWorld),F.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function sh(i,t){let e=new H0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(p){n.push(p)}function a(p){s.push(p)}function c(p){e.setup(n,p)}function l(p){e.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function W0(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new sh(i,t),e.set(r,[c])):o>=a.length?(c=new sh(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Vo=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Go=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function Y0(i,t,e){let n=new Js,s=new de,r=new de,o=new Ze,a=new Vo({depthPacking:Ku}),c=new Go,l={},h=e.maxTextureSize,p={[Si]:ln,[ln]:Si,[ti]:ti},u=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:X0,fragmentShader:q0}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new yn;x.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let d=this.type;this.render=function(P,L,Z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let b=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(vi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ct=d!==jn&&this.type===jn,B=d===jn&&this.type!==jn;for(let q=0,D=P.length;q<D;q++){let st=P[q],rt=st.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let nt=rt.getFrameExtents();if(s.multiply(nt),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,rt.mapSize.y=r.y)),rt.map===null||ct===!0||B===!0){let ht=this.type!==jn?{minFilter:dn,magFilter:dn}:{};rt.map!==null&&rt.map.dispose(),rt.map=new ii(s.x,s.y,ht),rt.map.texture.name=st.name+".shadowMap",rt.camera.updateProjectionMatrix()}i.setRenderTarget(rt.map),i.clear();let tt=rt.getViewportCount();for(let ht=0;ht<tt;ht++){let Et=rt.getViewport(ht);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),Y.viewport(o),rt.updateMatrices(st,ht),n=rt.getFrustum(),C(L,Z,rt.camera,st,this.type)}rt.isPointLightShadow!==!0&&this.type===jn&&E(rt,Z),rt.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,A,U)};function E(P,L){let Z=t.update(y);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ii(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,Z,u,y,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,Z,g,y,null)}function M(P,L,Z,b){let A=null,U=Z.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(U!==void 0)A=U;else if(A=Z.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let Y=A.uuid,ct=L.uuid,B=l[Y];B===void 0&&(B={},l[Y]=B);let q=B[ct];q===void 0&&(q=A.clone(),B[ct]=q,L.addEventListener("dispose",F)),A=q}if(A.visible=L.visible,A.wireframe=L.wireframe,b===jn?A.side=L.shadowSide!==null?L.shadowSide:L.side:A.side=L.shadowSide!==null?L.shadowSide:p[L.side],A.alphaMap=L.alphaMap,A.alphaTest=L.alphaTest,A.map=L.map,A.clipShadows=L.clipShadows,A.clippingPlanes=L.clippingPlanes,A.clipIntersection=L.clipIntersection,A.displacementMap=L.displacementMap,A.displacementScale=L.displacementScale,A.displacementBias=L.displacementBias,A.wireframeLinewidth=L.wireframeLinewidth,A.linewidth=L.linewidth,Z.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let Y=i.properties.get(A);Y.light=Z}return A}function C(P,L,Z,b,A){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&A===jn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld);let ct=t.update(P),B=P.material;if(Array.isArray(B)){let q=ct.groups;for(let D=0,st=q.length;D<st;D++){let rt=q[D],nt=B[rt.materialIndex];if(nt&&nt.visible){let tt=M(P,nt,b,A);P.onBeforeShadow(i,P,L,Z,ct,tt,rt),i.renderBufferDirect(Z,null,ct,tt,P,rt),P.onAfterShadow(i,P,L,Z,ct,tt,rt)}}}else if(B.visible){let q=M(P,B,b,A);P.onBeforeShadow(i,P,L,Z,ct,q,null),i.renderBufferDirect(Z,null,ct,q,P,null),P.onAfterShadow(i,P,L,Z,ct,q,null)}}let Y=P.children;for(let ct=0,B=Y.length;ct<B;ct++)C(Y[ct],L,Z,b,A)}function F(P){P.target.removeEventListener("dispose",F);for(let Z in l){let b=l[Z],A=P.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}function $0(i,t,e){let n=e.isWebGL2;function s(){let N=!1,vt=new Ze,Mt=null,kt=new Ze(0,0,0,0);return{setMask:function(Xt){Mt!==Xt&&!N&&(i.colorMask(Xt,Xt,Xt,Xt),Mt=Xt)},setLocked:function(Xt){N=Xt},setClear:function(Xt,ge,Yt,be,Ge){Ge===!0&&(Xt*=be,ge*=be,Yt*=be),vt.set(Xt,ge,Yt,be),kt.equals(vt)===!1&&(i.clearColor(Xt,ge,Yt,be),kt.copy(vt))},reset:function(){N=!1,Mt=null,kt.set(-1,0,0,0)}}}function r(){let N=!1,vt=null,Mt=null,kt=null;return{setTest:function(Xt){Xt?ie(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(Xt){vt!==Xt&&!N&&(i.depthMask(Xt),vt=Xt)},setFunc:function(Xt){if(Mt!==Xt){switch(Xt){case Tu:i.depthFunc(i.NEVER);break;case Au:i.depthFunc(i.ALWAYS);break;case Ru:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case Cu:i.depthFunc(i.EQUAL);break;case Pu:i.depthFunc(i.GEQUAL);break;case Iu:i.depthFunc(i.GREATER);break;case Lu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Xt}},setLocked:function(Xt){N=Xt},setClear:function(Xt){kt!==Xt&&(i.clearDepth(Xt),kt=Xt)},reset:function(){N=!1,vt=null,Mt=null,kt=null}}}function o(){let N=!1,vt=null,Mt=null,kt=null,Xt=null,ge=null,Yt=null,be=null,Ge=null;return{setTest:function(_e){N||(_e?ie(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(_e){vt!==_e&&!N&&(i.stencilMask(_e),vt=_e)},setFunc:function(_e,He,hn){(Mt!==_e||kt!==He||Xt!==hn)&&(i.stencilFunc(_e,He,hn),Mt=_e,kt=He,Xt=hn)},setOp:function(_e,He,hn){(ge!==_e||Yt!==He||be!==hn)&&(i.stencilOp(_e,He,hn),ge=_e,Yt=He,be=hn)},setLocked:function(_e){N=_e},setClear:function(_e){Ge!==_e&&(i.clearStencil(_e),Ge=_e)},reset:function(){N=!1,vt=null,Mt=null,kt=null,Xt=null,ge=null,Yt=null,be=null,Ge=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,p=new WeakMap,u={},g={},x=new WeakMap,y=[],m=null,d=!1,E=null,M=null,C=null,F=null,P=null,L=null,Z=null,b=new fe(0,0,0),A=0,U=!1,Y=null,ct=null,B=null,q=null,D=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,nt=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),rt=nt>=1):tt.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),rt=nt>=2);let ht=null,Et={},et=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),St=new Ze().fromArray(et),Pt=new Ze().fromArray(lt);function Dt(N,vt,Mt,kt){let Xt=new Uint8Array(4),ge=i.createTexture();i.bindTexture(N,ge),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<Mt;Yt++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(vt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(vt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return ge}let ne={};ne[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ne[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ie(i.DEPTH_TEST),c.setFunc($r),re(!1),T(Fc),ie(i.CULL_FACE),zt(vi);function ie(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Zt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function pe(N,vt){return g[N]!==vt?(i.bindFramebuffer(N,vt),g[N]=vt,n&&(N===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=vt),N===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=vt)),!0):!1}function Q(N,vt){let Mt=y,kt=!1;if(N)if(Mt=x.get(vt),Mt===void 0&&(Mt=[],x.set(vt,Mt)),N.isWebGLMultipleRenderTargets){let Xt=N.texture;if(Mt.length!==Xt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Yt=Xt.length;ge<Yt;ge++)Mt[ge]=i.COLOR_ATTACHMENT0+ge;Mt.length=Xt.length,kt=!0}}else Mt[0]!==i.COLOR_ATTACHMENT0&&(Mt[0]=i.COLOR_ATTACHMENT0,kt=!0);else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,kt=!0);kt&&(e.isWebGL2?i.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function Je(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let Ht={[Oi]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};if(n)Ht[Vc]=i.MIN,Ht[Gc]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(Ht[Vc]=N.MIN_EXT,Ht[Gc]=N.MAX_EXT)}let Qt={[du]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[bo]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[xu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Eu]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(N,vt,Mt,kt,Xt,ge,Yt,be,Ge,_e){if(N===vi){d===!0&&(Zt(i.BLEND),d=!1);return}if(d===!1&&(ie(i.BLEND),d=!0),N!==hu){if(N!==E||_e!==U){if((M!==Oi||P!==Oi)&&(i.blendEquation(i.FUNC_ADD),M=Oi,P=Oi),_e)switch(N){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}C=null,F=null,L=null,Z=null,b.set(0,0,0),A=0,E=N,U=_e}return}Xt=Xt||vt,ge=ge||Mt,Yt=Yt||kt,(vt!==M||Xt!==P)&&(i.blendEquationSeparate(Ht[vt],Ht[Xt]),M=vt,P=Xt),(Mt!==C||kt!==F||ge!==L||Yt!==Z)&&(i.blendFuncSeparate(Qt[Mt],Qt[kt],Qt[ge],Qt[Yt]),C=Mt,F=kt,L=ge,Z=Yt),(be.equals(b)===!1||Ge!==A)&&(i.blendColor(be.r,be.g,be.b,Ge),b.copy(be),A=Ge),E=N,U=!1}function Ae(N,vt){N.side===ti?Zt(i.CULL_FACE):ie(i.CULL_FACE);let Mt=N.side===ln;vt&&(Mt=!Mt),re(Mt),N.blending===ys&&N.transparent===!1?zt(vi):zt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),a.setMask(N.colorWrite);let kt=N.stencilWrite;l.setTest(kt),kt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),K(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(N){Y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),Y=N)}function T(N){N!==cu?(ie(i.CULL_FACE),N!==ct&&(N===Fc?i.cullFace(i.BACK):N===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),ct=N}function S(N){N!==B&&(rt&&i.lineWidth(N),B=N)}function K(N,vt,Mt){N?(ie(i.POLYGON_OFFSET_FILL),(q!==vt||D!==Mt)&&(i.polygonOffset(vt,Mt),q=vt,D=Mt)):Zt(i.POLYGON_OFFSET_FILL)}function mt(N){N?ie(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function ft(N){N===void 0&&(N=i.TEXTURE0+st-1),ht!==N&&(i.activeTexture(N),ht=N)}function pt(N,vt,Mt){Mt===void 0&&(ht===null?Mt=i.TEXTURE0+st-1:Mt=ht);let kt=Et[Mt];kt===void 0&&(kt={type:void 0,texture:void 0},Et[Mt]=kt),(kt.type!==N||kt.texture!==vt)&&(ht!==Mt&&(i.activeTexture(Mt),ht=Mt),i.bindTexture(N,vt||ne[N]),kt.type=N,kt.texture=vt)}function Ct(){let N=Et[ht];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(N){St.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),St.copy(N))}function me(N){Pt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Pt.copy(N))}function Le(N,vt){let Mt=p.get(vt);Mt===void 0&&(Mt=new WeakMap,p.set(vt,Mt));let kt=Mt.get(N);kt===void 0&&(kt=i.getUniformBlockIndex(vt,N.name),Mt.set(N,kt))}function te(N,vt){let kt=p.get(vt).get(N);h.get(vt)!==kt&&(i.uniformBlockBinding(vt,kt,N.__bindingPointIndex),h.set(vt,kt))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ht=null,Et={},g={},x=new WeakMap,y=[],m=null,d=!1,E=null,M=null,C=null,F=null,P=null,L=null,Z=null,b=new fe(0,0,0),A=0,U=!1,Y=null,ct=null,B=null,q=null,D=null,St.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ie,disable:Zt,bindFramebuffer:pe,drawBuffers:Q,useProgram:Je,setBlending:zt,setMaterial:Ae,setFlipSided:re,setCullFace:T,setLineWidth:S,setPolygonOffset:K,setScissorTest:mt,activeTexture:ft,bindTexture:pt,unbindTexture:Ct,compressedTexImage2D:Tt,compressedTexImage3D:Lt,texImage2D:Gt,texImage3D:It,updateUBOMapping:Le,uniformBlockBinding:te,texStorage2D:le,texStorage3D:Wt,texSubImage2D:Ft,texSubImage3D:ae,compressedTexSubImage2D:dt,compressedTexSubImage3D:he,scissor:Jt,viewport:me,reset:xt}}function Z0(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,S){return g?new OffscreenCanvas(T,S):ea("canvas")}function y(T,S,K,mt){let ft=1;if((T.width>mt||T.height>mt)&&(ft=mt/Math.max(T.width,T.height)),ft<1||S===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let pt=S?Co:Math.floor,Ct=pt(ft*T.width),Tt=pt(ft*T.height);p===void 0&&(p=x(Ct,Tt));let Lt=K?x(Ct,Tt):p;return Lt.width=Ct,Lt.height=Tt,Lt.getContext("2d").drawImage(T,0,0,Ct,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ct+"x"+Tt+")."),Lt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return Ml(T.width)&&Ml(T.height)}function d(T){return a?!1:T.wrapS!==Un||T.wrapT!==Un||T.minFilter!==dn&&T.minFilter!==Tn}function E(T,S){return T.generateMipmaps&&S&&T.minFilter!==dn&&T.minFilter!==Tn}function M(T){i.generateMipmap(T)}function C(T,S,K,mt,ft=!1){if(a===!1)return S;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pt=S;if(S===i.RED&&(K===i.FLOAT&&(pt=i.R32F),K===i.HALF_FLOAT&&(pt=i.R16F),K===i.UNSIGNED_BYTE&&(pt=i.R8)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(pt=i.R8UI),K===i.UNSIGNED_SHORT&&(pt=i.R16UI),K===i.UNSIGNED_INT&&(pt=i.R32UI),K===i.BYTE&&(pt=i.R8I),K===i.SHORT&&(pt=i.R16I),K===i.INT&&(pt=i.R32I)),S===i.RG&&(K===i.FLOAT&&(pt=i.RG32F),K===i.HALF_FLOAT&&(pt=i.RG16F),K===i.UNSIGNED_BYTE&&(pt=i.RG8)),S===i.RGBA){let Ct=ft?Kr:ve.getTransfer(mt);K===i.FLOAT&&(pt=i.RGBA32F),K===i.HALF_FLOAT&&(pt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(pt=Ct===Pe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function F(T,S,K){return E(T,K)===!0||T.isFramebufferTexture&&T.minFilter!==dn&&T.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function P(T){return T===dn||T===Hc||T===Ga?i.NEAREST:i.LINEAR}function L(T){let S=T.target;S.removeEventListener("dispose",L),b(S),S.isVideoTexture&&h.delete(S)}function Z(T){let S=T.target;S.removeEventListener("dispose",Z),U(S)}function b(T){let S=n.get(T);if(S.__webglInit===void 0)return;let K=T.source,mt=u.get(K);if(mt){let ft=mt[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&A(T),Object.keys(mt).length===0&&u.delete(K)}n.remove(T)}function A(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let K=T.source,mt=u.get(K);delete mt[S.__cacheKey],o.memory.textures--}function U(T){let S=T.texture,K=n.get(T),mt=n.get(S);if(mt.__webglTexture!==void 0&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(K.__webglFramebuffer[ft]))for(let pt=0;pt<K.__webglFramebuffer[ft].length;pt++)i.deleteFramebuffer(K.__webglFramebuffer[ft][pt]);else i.deleteFramebuffer(K.__webglFramebuffer[ft]);K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer[ft])}else{if(Array.isArray(K.__webglFramebuffer))for(let ft=0;ft<K.__webglFramebuffer.length;ft++)i.deleteFramebuffer(K.__webglFramebuffer[ft]);else i.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&i.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let ft=0;ft<K.__webglColorRenderbuffer.length;ft++)K.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(K.__webglColorRenderbuffer[ft]);K.__webglDepthRenderbuffer&&i.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ft=0,pt=S.length;ft<pt;ft++){let Ct=n.get(S[ft]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(S[ft])}n.remove(S),n.remove(T)}let Y=0;function ct(){Y=0}function B(){let T=Y;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),Y+=1,T}function q(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function D(T,S){let K=n.get(T);if(T.isVideoTexture&&Ae(T),T.isRenderTargetTexture===!1&&T.version>0&&K.__version!==T.version){let mt=T.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{St(K,T,S);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function st(T,S){let K=n.get(T);if(T.version>0&&K.__version!==T.version){St(K,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function rt(T,S){let K=n.get(T);if(T.version>0&&K.__version!==T.version){St(K,T,S);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function nt(T,S){let K=n.get(T);if(T.version>0&&K.__version!==T.version){Pt(K,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let tt={[Eo]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},ht={[dn]:i.NEAREST,[Hc]:i.NEAREST_MIPMAP_NEAREST,[Ga]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Vu]:i.LINEAR_MIPMAP_NEAREST,[$s]:i.LINEAR_MIPMAP_LINEAR},Et={[Qu]:i.NEVER,[af]:i.ALWAYS,[tf]:i.LESS,[vh]:i.LEQUAL,[ef]:i.EQUAL,[rf]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function et(T,S,K){if(K?(i.texParameteri(T,i.TEXTURE_WRAP_S,tt[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,tt[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,tt[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ht[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ht[S.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==Un||S.wrapT!==Un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,P(S.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,P(S.minFilter)),S.minFilter!==dn&&S.minFilter!==Tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let mt=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===dn||S.minFilter!==Ga&&S.minFilter!==$s||S.type===yi&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===Zs&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(T,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function lt(T,S){let K=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",L));let mt=S.source,ft=u.get(mt);ft===void 0&&(ft={},u.set(mt,ft));let pt=q(S);if(pt!==T.__cacheKey){ft[pt]===void 0&&(ft[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ft[pt].usedTimes++;let Ct=ft[T.__cacheKey];Ct!==void 0&&(ft[T.__cacheKey].usedTimes--,Ct.usedTimes===0&&A(S)),T.__cacheKey=pt,T.__webglTexture=ft[pt].texture}return K}function St(T,S,K){let mt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(mt=i.TEXTURE_3D);let ft=lt(T,S),pt=S.source;e.bindTexture(mt,T.__webglTexture,i.TEXTURE0+K);let Ct=n.get(pt);if(pt.version!==Ct.__version||ft===!0){e.activeTexture(i.TEXTURE0+K);let Tt=ve.getPrimaries(ve.workingColorSpace),Lt=S.colorSpace===An?null:ve.getPrimaries(S.colorSpace),Ft=S.colorSpace===An||Tt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ae=d(S)&&m(S.image)===!1,dt=y(S.image,ae,!1,s.maxTextureSize);dt=re(S,dt);let he=m(dt)||a,le=r.convert(S.format,S.colorSpace),Wt=r.convert(S.type),Gt=C(S.internalFormat,le,Wt,S.colorSpace,S.isVideoTexture);et(mt,S,he);let It,Jt=S.mipmaps,me=a&&S.isVideoTexture!==!0&&Gt!==_h,Le=Ct.__version===void 0||ft===!0,te=F(S,dt,he);if(S.isDepthTexture)Gt=i.DEPTH_COMPONENT,a?S.type===yi?Gt=i.DEPTH_COMPONENT32F:S.type===xi?Gt=i.DEPTH_COMPONENT24:S.type===Bi?Gt=i.DEPTH24_STENCIL8:Gt=i.DEPTH_COMPONENT16:S.type===yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===zi&&Gt===i.DEPTH_COMPONENT&&S.type!==oc&&S.type!==xi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=xi,Wt=r.convert(S.type)),S.format===ws&&Gt===i.DEPTH_COMPONENT&&(Gt=i.DEPTH_STENCIL,S.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Bi,Wt=r.convert(S.type))),Le&&(me?e.texStorage2D(i.TEXTURE_2D,1,Gt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,dt.width,dt.height,0,le,Wt,null));else if(S.isDataTexture)if(Jt.length>0&&he){me&&Le&&e.texStorage2D(i.TEXTURE_2D,te,Gt,Jt[0].width,Jt[0].height);for(let xt=0,N=Jt.length;xt<N;xt++)It=Jt[xt],me?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,It.width,It.height,le,Wt,It.data):e.texImage2D(i.TEXTURE_2D,xt,Gt,It.width,It.height,0,le,Wt,It.data);S.generateMipmaps=!1}else me?(Le&&e.texStorage2D(i.TEXTURE_2D,te,Gt,dt.width,dt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,le,Wt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,dt.width,dt.height,0,le,Wt,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){me&&Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,Gt,Jt[0].width,Jt[0].height,dt.depth);for(let xt=0,N=Jt.length;xt<N;xt++)It=Jt[xt],S.format!==Nn?le!==null?me?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,It.width,It.height,dt.depth,le,It.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Gt,It.width,It.height,dt.depth,0,It.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,It.width,It.height,dt.depth,le,Wt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Gt,It.width,It.height,dt.depth,0,le,Wt,It.data)}else{me&&Le&&e.texStorage2D(i.TEXTURE_2D,te,Gt,Jt[0].width,Jt[0].height);for(let xt=0,N=Jt.length;xt<N;xt++)It=Jt[xt],S.format!==Nn?le!==null?me?e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,It.width,It.height,le,It.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Gt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,It.width,It.height,le,Wt,It.data):e.texImage2D(i.TEXTURE_2D,xt,Gt,It.width,It.height,0,le,Wt,It.data)}else if(S.isDataArrayTexture)me?(Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,Gt,dt.width,dt.height,dt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,le,Wt,dt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,dt.width,dt.height,dt.depth,0,le,Wt,dt.data);else if(S.isData3DTexture)me?(Le&&e.texStorage3D(i.TEXTURE_3D,te,Gt,dt.width,dt.height,dt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,le,Wt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,dt.width,dt.height,dt.depth,0,le,Wt,dt.data);else if(S.isFramebufferTexture){if(Le)if(me)e.texStorage2D(i.TEXTURE_2D,te,Gt,dt.width,dt.height);else{let xt=dt.width,N=dt.height;for(let vt=0;vt<te;vt++)e.texImage2D(i.TEXTURE_2D,vt,Gt,xt,N,0,le,Wt,null),xt>>=1,N>>=1}}else if(Jt.length>0&&he){me&&Le&&e.texStorage2D(i.TEXTURE_2D,te,Gt,Jt[0].width,Jt[0].height);for(let xt=0,N=Jt.length;xt<N;xt++)It=Jt[xt],me?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,le,Wt,It):e.texImage2D(i.TEXTURE_2D,xt,Gt,le,Wt,It);S.generateMipmaps=!1}else me?(Le&&e.texStorage2D(i.TEXTURE_2D,te,Gt,dt.width,dt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Wt,dt)):e.texImage2D(i.TEXTURE_2D,0,Gt,le,Wt,dt);E(S,he)&&M(mt),Ct.__version=pt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Pt(T,S,K){if(S.image.length!==6)return;let mt=lt(T,S),ft=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+K);let pt=n.get(ft);if(ft.version!==pt.__version||mt===!0){e.activeTexture(i.TEXTURE0+K);let Ct=ve.getPrimaries(ve.workingColorSpace),Tt=S.colorSpace===An?null:ve.getPrimaries(S.colorSpace),Lt=S.colorSpace===An||Ct===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Ft=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let xt=0;xt<6;xt++)!Ft&&!ae?dt[xt]=y(S.image[xt],!1,!0,s.maxCubemapSize):dt[xt]=ae?S.image[xt].image:S.image[xt],dt[xt]=re(S,dt[xt]);let he=dt[0],le=m(he)||a,Wt=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type),It=C(S.internalFormat,Wt,Gt,S.colorSpace),Jt=a&&S.isVideoTexture!==!0,me=pt.__version===void 0||mt===!0,Le=F(S,he,le);et(i.TEXTURE_CUBE_MAP,S,le);let te;if(Ft){Jt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Le,It,he.width,he.height);for(let xt=0;xt<6;xt++){te=dt[xt].mipmaps;for(let N=0;N<te.length;N++){let vt=te[N];S.format!==Nn?Wt!==null?Jt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N,0,0,vt.width,vt.height,Wt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N,It,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N,0,0,vt.width,vt.height,Wt,Gt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N,It,vt.width,vt.height,0,Wt,Gt,vt.data)}}}else{te=S.mipmaps,Jt&&me&&(te.length>0&&Le++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Le,It,dt[0].width,dt[0].height));for(let xt=0;xt<6;xt++)if(ae){Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,dt[xt].width,dt[xt].height,Wt,Gt,dt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,It,dt[xt].width,dt[xt].height,0,Wt,Gt,dt[xt].data);for(let N=0;N<te.length;N++){let Mt=te[N].image[xt].image;Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N+1,0,0,Mt.width,Mt.height,Wt,Gt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N+1,It,Mt.width,Mt.height,0,Wt,Gt,Mt.data)}}else{Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Wt,Gt,dt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,It,Wt,Gt,dt[xt]);for(let N=0;N<te.length;N++){let vt=te[N];Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N+1,0,0,Wt,Gt,vt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N+1,It,Wt,Gt,vt.image[xt])}}}E(S,le)&&M(i.TEXTURE_CUBE_MAP),pt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Dt(T,S,K,mt,ft,pt){let Ct=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),Lt=C(K.internalFormat,Ct,Tt,K.colorSpace);if(!n.get(S).__hasExternalTextures){let ae=Math.max(1,S.width>>pt),dt=Math.max(1,S.height>>pt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,pt,Lt,ae,dt,S.depth,0,Ct,Tt,null):e.texImage2D(ft,pt,Lt,ae,dt,0,Ct,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),zt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ft,n.get(K).__webglTexture,0,Qt(S)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ft,n.get(K).__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(T,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer&&!S.stencilBuffer){let mt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(K||zt(S)){let ft=S.depthTexture;ft&&ft.isDepthTexture&&(ft.type===yi?mt=i.DEPTH_COMPONENT32F:ft.type===xi&&(mt=i.DEPTH_COMPONENT24));let pt=Qt(S);zt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,mt,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,mt,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(S.depthBuffer&&S.stencilBuffer){let mt=Qt(S);K&&zt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,S.width,S.height):zt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let mt=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ft=0;ft<mt.length;ft++){let pt=mt[ft],Ct=r.convert(pt.format,pt.colorSpace),Tt=r.convert(pt.type),Lt=C(pt.internalFormat,Ct,Tt,pt.colorSpace),Ft=Qt(S);K&&zt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Lt,S.width,S.height):zt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,Lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),D(S.depthTexture,0);let mt=n.get(S.depthTexture).__webglTexture,ft=Qt(S);if(S.depthTexture.format===zi)zt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(S.depthTexture.format===ws)zt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Zt(T){let S=n.get(T),K=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ie(S.__webglFramebuffer,T)}else if(K){S.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[mt]),S.__webglDepthbuffer[mt]=i.createRenderbuffer(),ne(S.__webglDepthbuffer[mt],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),ne(S.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(T,S,K){let mt=n.get(T);S!==void 0&&Dt(mt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Zt(T)}function Q(T){let S=T.texture,K=n.get(T),mt=n.get(S);T.addEventListener("dispose",Z),T.isWebGLMultipleRenderTargets!==!0&&(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=S.version,o.memory.textures++);let ft=T.isWebGLCubeRenderTarget===!0,pt=T.isWebGLMultipleRenderTargets===!0,Ct=m(T)||a;if(ft){K.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(a&&S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer[Tt]=[];for(let Lt=0;Lt<S.mipmaps.length;Lt++)K.__webglFramebuffer[Tt][Lt]=i.createFramebuffer()}else K.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)K.__webglFramebuffer[Tt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(pt)if(s.drawBuffers){let Tt=T.texture;for(let Lt=0,Ft=Tt.length;Lt<Ft;Lt++){let ae=n.get(Tt[Lt]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&zt(T)===!1){let Tt=pt?S:[S];K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Tt.length;Lt++){let Ft=Tt[Lt];K.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Lt]);let ae=r.convert(Ft.format,Ft.colorSpace),dt=r.convert(Ft.type),he=C(Ft.internalFormat,ae,dt,Ft.colorSpace,T.isXRRenderTarget===!0),le=Qt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,he,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,K.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(K.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),et(i.TEXTURE_CUBE_MAP,S,Ct);for(let Tt=0;Tt<6;Tt++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)Dt(K.__webglFramebuffer[Tt][Lt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Lt);else Dt(K.__webglFramebuffer[Tt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);E(S,Ct)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){let Tt=T.texture;for(let Lt=0,Ft=Tt.length;Lt<Ft;Lt++){let ae=Tt[Lt],dt=n.get(ae);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),et(i.TEXTURE_2D,ae,Ct),Dt(K.__webglFramebuffer,T,ae,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,0),E(ae,Ct)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?Tt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Tt,mt.__webglTexture),et(Tt,S,Ct),a&&S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)Dt(K.__webglFramebuffer[Lt],T,S,i.COLOR_ATTACHMENT0,Tt,Lt);else Dt(K.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,Tt,0);E(S,Ct)&&M(Tt),e.unbindTexture()}T.depthBuffer&&Zt(T)}function Je(T){let S=m(T)||a,K=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let mt=0,ft=K.length;mt<ft;mt++){let pt=K[mt];if(E(pt,S)){let Ct=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Tt=n.get(pt).__webglTexture;e.bindTexture(Ct,Tt),M(Ct),e.unbindTexture()}}}function Ht(T){if(a&&T.samples>0&&zt(T)===!1){let S=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],K=T.width,mt=T.height,ft=i.COLOR_BUFFER_BIT,pt=[],Ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(T),Lt=T.isWebGLMultipleRenderTargets===!0;if(Lt)for(let Ft=0;Ft<S.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ft=0;Ft<S.length;Ft++){pt.push(i.COLOR_ATTACHMENT0+Ft),T.depthBuffer&&pt.push(Ct);let ae=Tt.__ignoreDepthValues!==void 0?Tt.__ignoreDepthValues:!1;if(ae===!1&&(T.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Lt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ft]),ae===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ct]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ct])),Lt){let dt=n.get(S[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,K,mt,0,0,K,mt,ft,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let Ft=0;Ft<S.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ft]);let ae=n.get(S[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}}function Qt(T){return Math.min(s.maxSamples,T.samples)}function zt(T){let S=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(T){let S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function re(T,S){let K=T.colorSpace,mt=T.format,ft=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Ao||K!==ni&&K!==An&&(ve.getTransfer(K)===Pe?a===!1?t.has("EXT_sRGB")===!0&&mt===Nn?(T.format=Ao,T.minFilter=Tn,T.generateMipmaps=!1):S=na.sRGBToLinear(S):(mt!==Nn||ft!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),S}this.allocateTextureUnit=B,this.resetTextureUnits=ct,this.setTexture2D=D,this.setTexture2DArray=st,this.setTexture3D=rt,this.setTextureCube=nt,this.rebindTextures=pe,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=zt}function J0(i,t,e){let n=e.isWebGL2;function s(r,o=An){let a,c=ve.getTransfer(o);if(r===bi)return i.UNSIGNED_BYTE;if(r===fh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===dh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Gu)return i.BYTE;if(r===Hu)return i.SHORT;if(r===oc)return i.UNSIGNED_SHORT;if(r===uh)return i.INT;if(r===xi)return i.UNSIGNED_INT;if(r===yi)return i.FLOAT;if(r===Zs)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Wu)return i.ALPHA;if(r===Nn)return i.RGBA;if(r===Xu)return i.LUMINANCE;if(r===qu)return i.LUMINANCE_ALPHA;if(r===zi)return i.DEPTH_COMPONENT;if(r===ws)return i.DEPTH_STENCIL;if(r===Ao)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Yu)return i.RED;if(r===ph)return i.RED_INTEGER;if(r===$u)return i.RG;if(r===mh)return i.RG_INTEGER;if(r===gh)return i.RGBA_INTEGER;if(r===Ha||r===Wa||r===Xa||r===qa)if(c===Pe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ha)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ha)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Wa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Xa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Wc||r===Xc||r===qc||r===Yc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Wc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===qc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Yc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_h)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===$c||r===Zc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===$c)return c===Pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Zc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Jc||r===Kc||r===jc||r===Qc||r===tl||r===el||r===nl||r===il||r===sl||r===rl||r===al||r===ol||r===cl||r===ll)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Jc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Kc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===jc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Qc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===tl)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===el)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===nl)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===il)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===sl)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===rl)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===al)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ol)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===cl)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ll)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ya||r===hl||r===ul)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Ya)return c===Pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===hl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ul)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Zu||r===fl||r===dl||r===pl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ya)return a.COMPRESSED_RED_RGTC1_EXT;if(r===fl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===dl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===pl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Bi?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Ho=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),g=.02,x=.005;l.inputState.pinching&&u>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wo=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,g=null,x=null,y=e.getContextAttributes(),m=null,d=null,E=[],M=[],C=new de,F=null,P=new pn;P.layers.enable(1),P.viewport=new Ze;let L=new pn;L.layers.enable(2),L.viewport=new Ze;let Z=[P,L],b=new Ho;b.layers.enable(1),b.layers.enable(2);let A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let lt=E[et];return lt===void 0&&(lt=new Ys,E[et]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(et){let lt=E[et];return lt===void 0&&(lt=new Ys,E[et]=lt),lt.getGripSpace()},this.getHand=function(et){let lt=E[et];return lt===void 0&&(lt=new Ys,E[et]=lt),lt.getHandSpace()};function Y(et){let lt=M.indexOf(et.inputSource);if(lt===-1)return;let St=E[lt];St!==void 0&&(St.update(et.inputSource,et.frame,l||o),St.dispatchEvent({type:et.type,data:et.inputSource}))}function ct(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",B);for(let et=0;et<E.length;et++){let lt=M[et];lt!==null&&(M[et]=null,E[et].disconnect(lt))}A=null,U=null,t.setRenderTarget(m),g=null,u=null,p=null,s=null,d=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let lt={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),d=new ii(g.framebufferWidth,g.framebufferHeight,{format:Nn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let lt=null,St=null,Pt=null;y.depth&&(Pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=y.stencil?ws:zi,St=y.stencil?Bi:xi);let Dt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};p=new XRWebGLBinding(s,e),u=p.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),d=new ii(u.textureWidth,u.textureHeight,{format:Nn,type:bi,depthTexture:new fa(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let ne=t.properties.get(d);ne.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(et){for(let lt=0;lt<et.removed.length;lt++){let St=et.removed[lt],Pt=M.indexOf(St);Pt>=0&&(M[Pt]=null,E[Pt].disconnect(St))}for(let lt=0;lt<et.added.length;lt++){let St=et.added[lt],Pt=M.indexOf(St);if(Pt===-1){for(let ne=0;ne<E.length;ne++)if(ne>=M.length){M.push(St),Pt=ne;break}else if(M[ne]===null){M[ne]=St,Pt=ne;break}if(Pt===-1)break}let Dt=E[Pt];Dt&&Dt.connect(St)}}let q=new X,D=new X;function st(et,lt,St){q.setFromMatrixPosition(lt.matrixWorld),D.setFromMatrixPosition(St.matrixWorld);let Pt=q.distanceTo(D),Dt=lt.projectionMatrix.elements,ne=St.projectionMatrix.elements,ie=Dt[14]/(Dt[10]-1),Zt=Dt[14]/(Dt[10]+1),pe=(Dt[9]+1)/Dt[5],Q=(Dt[9]-1)/Dt[5],Je=(Dt[8]-1)/Dt[0],Ht=(ne[8]+1)/ne[0],Qt=ie*Je,zt=ie*Ht,Ae=Pt/(-Je+Ht),re=Ae*-Je;lt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(re),et.translateZ(Ae),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert();let T=ie+Ae,S=Zt+Ae,K=Qt-re,mt=zt+(Pt-re),ft=pe*Zt/S*T,pt=Q*Zt/S*T;et.projectionMatrix.makePerspective(K,mt,ft,pt,T,S),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}function rt(et,lt){lt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(lt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;b.near=L.near=P.near=et.near,b.far=L.far=P.far=et.far,(A!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,U=b.far);let lt=et.parent,St=b.cameras;rt(b,lt);for(let Pt=0;Pt<St.length;Pt++)rt(St[Pt],lt);St.length===2?st(b,P,L):b.projectionMatrix.copy(P.projectionMatrix),nt(et,b,lt)};function nt(et,lt,St){St===null?et.matrix.copy(lt.matrixWorld):(et.matrix.copy(St.matrixWorld),et.matrix.invert(),et.matrix.multiply(lt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Ro*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(et){c=et,u!==null&&(u.fixedFoveation=et),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=et)};let tt=null;function ht(et,lt){if(h=lt.getViewerPose(l||o),x=lt,h!==null){let St=h.views;g!==null&&(t.setRenderTargetFramebuffer(d,g.framebuffer),t.setRenderTarget(d));let Pt=!1;St.length!==b.cameras.length&&(b.cameras.length=0,Pt=!0);for(let Dt=0;Dt<St.length;Dt++){let ne=St[Dt],ie=null;if(g!==null)ie=g.getViewport(ne);else{let pe=p.getViewSubImage(u,ne);ie=pe.viewport,Dt===0&&(t.setRenderTargetTextures(d,pe.colorTexture,u.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(d))}let Zt=Z[Dt];Zt===void 0&&(Zt=new pn,Zt.layers.enable(Dt),Zt.viewport=new Ze,Z[Dt]=Zt),Zt.matrix.fromArray(ne.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ne.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ie.x,ie.y,ie.width,ie.height),Dt===0&&(b.matrix.copy(Zt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Pt===!0&&b.cameras.push(Zt)}}for(let St=0;St<E.length;St++){let Pt=M[St],Dt=E[St];Pt!==null&&Dt!==void 0&&Dt.update(Pt,lt,l||o)}tt&&tt(et,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),x=null}let Et=new wh;Et.setAnimationLoop(ht),this.setAnimationLoop=function(et){tt=et},this.dispose=function(){}}};function j0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Sh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,M,C){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&g(m,d,C)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,E,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d).envMap;if(E&&(m.envMap.value=E,m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*M,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,E,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q0(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,M){let C=M.program;n.uniformBlockBinding(E,C)}function l(E,M){let C=s[E.id];C===void 0&&(x(E),C=h(E),s[E.id]=C,E.addEventListener("dispose",m));let F=M.program;n.updateUBOMapping(E,F);let P=t.render.frame;r[E.id]!==P&&(u(E),r[E.id]=P)}function h(E){let M=p();E.__bindingPointIndex=M;let C=i.createBuffer(),F=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,F,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,C),C}function p(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let M=s[E.id],C=E.uniforms,F=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,L=C.length;P<L;P++){let Z=Array.isArray(C[P])?C[P]:[C[P]];for(let b=0,A=Z.length;b<A;b++){let U=Z[b];if(g(U,P,b,F)===!0){let Y=U.__offset,ct=Array.isArray(U.value)?U.value:[U.value],B=0;for(let q=0;q<ct.length;q++){let D=ct[q],st=y(D);typeof D=="number"||typeof D=="boolean"?(U.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,Y+B,U.__data)):D.isMatrix3?(U.__data[0]=D.elements[0],U.__data[1]=D.elements[1],U.__data[2]=D.elements[2],U.__data[3]=0,U.__data[4]=D.elements[3],U.__data[5]=D.elements[4],U.__data[6]=D.elements[5],U.__data[7]=0,U.__data[8]=D.elements[6],U.__data[9]=D.elements[7],U.__data[10]=D.elements[8],U.__data[11]=0):(D.toArray(U.__data,B),B+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(E,M,C,F){let P=E.value,L=M+"_"+C;if(F[L]===void 0)return typeof P=="number"||typeof P=="boolean"?F[L]=P:F[L]=P.clone(),!0;{let Z=F[L];if(typeof P=="number"||typeof P=="boolean"){if(Z!==P)return F[L]=P,!0}else if(Z.equals(P)===!1)return Z.copy(P),!0}return!1}function x(E){let M=E.uniforms,C=0,F=16;for(let L=0,Z=M.length;L<Z;L++){let b=Array.isArray(M[L])?M[L]:[M[L]];for(let A=0,U=b.length;A<U;A++){let Y=b[A],ct=Array.isArray(Y.value)?Y.value:[Y.value];for(let B=0,q=ct.length;B<q;B++){let D=ct[B],st=y(D),rt=C%F;rt!==0&&F-rt<st.boundary&&(C+=F-rt),Y.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=C,C+=st.storage}}}let P=C%F;return P>0&&(C+=F-P),E.__size=C,E.__cache={},this}function y(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){let M=E.target;M.removeEventListener("dispose",m);let C=o.indexOf(M.__bindingPointIndex);o.splice(C,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var js=class{constructor(t={}){let{canvas:e=cf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let g=new Uint32Array(4),x=new Int32Array(4),y=null,m=null,d=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this._useLegacyLights=!1,this.toneMapping=Mi,this.toneMappingExposure=1;let M=this,C=!1,F=0,P=0,L=null,Z=-1,b=null,A=new Ze,U=new Ze,Y=null,ct=new fe(0),B=0,q=e.width,D=e.height,st=1,rt=null,nt=null,tt=new Ze(0,0,q,D),ht=new Ze(0,0,q,D),Et=!1,et=new Js,lt=!1,St=!1,Pt=null,Dt=new Oe,ne=new de,ie=new X,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function pe(){return L===null?st:1}let Q=n;function Je(w,W){for(let J=0;J<w.length;J++){let j=w[J],$=e.getContext(j,W);if($!==null)return $}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",vt,!1),Q===null){let W=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&W.shift(),Q=Je(W,w),Q===null)throw Je(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Q.getShaderPrecisionFormat===void 0&&(Q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ht,Qt,zt,Ae,re,T,S,K,mt,ft,pt,Ct,Tt,Lt,Ft,ae,dt,he,le,Wt,Gt,It,Jt,me;function Le(){Ht=new xm(Q),Qt=new fm(Q,Ht,t),Ht.init(Qt),It=new J0(Q,Ht,Qt),zt=new $0(Q,Ht,Qt),Ae=new Mm(Q),re=new O0,T=new Z0(Q,Ht,zt,re,Qt,It,Ae),S=new pm(M),K=new _m(M),mt=new Cf(Q,Qt),Jt=new hm(Q,Ht,mt,Qt),ft=new ym(Q,mt,Ae,Jt),pt=new Em(Q,ft,mt,Ae),le=new wm(Q,Qt,T),ae=new dm(re),Ct=new N0(M,S,K,Ht,Qt,Jt,ae),Tt=new j0(M,re),Lt=new B0,Ft=new W0(Ht,Qt),he=new lm(M,S,K,zt,pt,u,c),dt=new Y0(M,pt,Qt),me=new Q0(Q,Ae,Qt,zt),Wt=new um(Q,Ht,Ae,Qt),Gt=new vm(Q,Ht,Ae,Qt),Ae.programs=Ct.programs,M.capabilities=Qt,M.extensions=Ht,M.properties=re,M.renderLists=Lt,M.shadowMap=dt,M.state=zt,M.info=Ae}Le();let te=new Wo(M,Q);this.xr=te,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(w){w!==void 0&&(st=w,this.setSize(q,D,!1))},this.getSize=function(w){return w.set(q,D)},this.setSize=function(w,W,J=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,D=W,e.width=Math.floor(w*st),e.height=Math.floor(W*st),J===!0&&(e.style.width=w+"px",e.style.height=W+"px"),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(q*st,D*st).floor()},this.setDrawingBufferSize=function(w,W,J){q=w,D=W,st=J,e.width=Math.floor(w*J),e.height=Math.floor(W*J),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(tt)},this.setViewport=function(w,W,J,j){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,W,J,j),zt.viewport(A.copy(tt).multiplyScalar(st).floor())},this.getScissor=function(w){return w.copy(ht)},this.setScissor=function(w,W,J,j){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,W,J,j),zt.scissor(U.copy(ht).multiplyScalar(st).floor())},this.getScissorTest=function(){return Et},this.setScissorTest=function(w){zt.setScissorTest(Et=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){nt=w},this.getClearColor=function(w){return w.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(w=!0,W=!0,J=!0){let j=0;if(w){let $=!1;if(L!==null){let At=L.texture.format;$=At===gh||At===mh||At===ph}if($){let At=L.texture.type,Ut=At===bi||At===xi||At===oc||At===Bi||At===fh||At===dh,Vt=he.getClearColor(),$t=he.getClearAlpha(),ee=Vt.r,Kt=Vt.g,jt=Vt.b;Ut?(g[0]=ee,g[1]=Kt,g[2]=jt,g[3]=$t,Q.clearBufferuiv(Q.COLOR,0,g)):(x[0]=ee,x[1]=Kt,x[2]=jt,x[3]=$t,Q.clearBufferiv(Q.COLOR,0,x))}else j|=Q.COLOR_BUFFER_BIT}W&&(j|=Q.DEPTH_BUFFER_BIT),J&&(j|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Lt.dispose(),Ft.dispose(),re.dispose(),S.dispose(),K.dispose(),pt.dispose(),Jt.dispose(),me.dispose(),Ct.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ge),te.removeEventListener("sessionend",_e),Pt&&(Pt.dispose(),Pt=null),He.stop()};function xt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=Ae.autoReset,W=dt.enabled,J=dt.autoUpdate,j=dt.needsUpdate,$=dt.type;Le(),Ae.autoReset=w,dt.enabled=W,dt.autoUpdate=J,dt.needsUpdate=j,dt.type=$}function vt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mt(w){let W=w.target;W.removeEventListener("dispose",Mt),kt(W)}function kt(w){Xt(w),re.remove(w)}function Xt(w){let W=re.get(w).programs;W!==void 0&&(W.forEach(function(J){Ct.releaseProgram(J)}),w.isShaderMaterial&&Ct.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,J,j,$,At){W===null&&(W=Zt);let Ut=$.isMesh&&$.matrixWorld.determinant()<0,Vt=$i(w,W,J,j,$);zt.setMaterial(j,Ut);let $t=J.index,ee=1;if(j.wireframe===!0){if($t=ft.getWireframeAttribute(J),$t===void 0)return;ee=2}let Kt=J.drawRange,jt=J.attributes.position,at=Kt.start*ee,je=(Kt.start+Kt.count)*ee;At!==null&&(at=Math.max(at,At.start*ee),je=Math.min(je,(At.start+At.count)*ee)),$t!==null?(at=Math.max(at,0),je=Math.min(je,$t.count)):jt!=null&&(at=Math.max(at,0),je=Math.min(je,jt.count));let Ee=je-at;if(Ee<0||Ee===1/0)return;Jt.setup($,j,Vt,J,$t);let an,ye=Wt;if($t!==null&&(an=mt.get($t),ye=Gt,ye.setIndex(an)),$.isMesh)j.wireframe===!0?(zt.setLineWidth(j.wireframeLinewidth*pe()),ye.setMode(Q.LINES)):ye.setMode(Q.TRIANGLES);else if($.isLine){let se=j.linewidth;se===void 0&&(se=1),zt.setLineWidth(se*pe()),$.isLineSegments?ye.setMode(Q.LINES):$.isLineLoop?ye.setMode(Q.LINE_LOOP):ye.setMode(Q.LINE_STRIP)}else $.isPoints?ye.setMode(Q.POINTS):$.isSprite&&ye.setMode(Q.TRIANGLES);if($.isBatchedMesh)ye.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)ye.renderInstances(at,Ee,$.count);else if(J.isInstancedBufferGeometry){let se=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pn=Math.min(J.instanceCount,se);ye.renderInstances(at,Ee,Pn)}else ye.render(at,Ee)};function ge(w,W,J){w.transparent===!0&&w.side===ti&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,Ke(w,W,J),w.side=Si,w.needsUpdate=!0,Ke(w,W,J),w.side=ti):Ke(w,W,J)}this.compile=function(w,W,J=null){J===null&&(J=w),m=Ft.get(J),m.init(),E.push(m),J.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),w!==J&&w.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights(M._useLegacyLights);let j=new Set;return w.traverse(function($){let At=$.material;if(At)if(Array.isArray(At))for(let Ut=0;Ut<At.length;Ut++){let Vt=At[Ut];ge(Vt,J,$),j.add(Vt)}else ge(At,J,$),j.add(At)}),E.pop(),m=null,j},this.compileAsync=function(w,W,J=null){let j=this.compile(w,W,J);return new Promise($=>{function At(){if(j.forEach(function(Ut){re.get(Ut).currentProgram.isReady()&&j.delete(Ut)}),j.size===0){$(w);return}setTimeout(At,10)}Ht.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Yt=null;function be(w){Yt&&Yt(w)}function Ge(){He.stop()}function _e(){He.start()}let He=new wh;He.setAnimationLoop(be),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(w){Yt=w,te.setAnimationLoop(w),w===null?He.stop():He.start()},te.addEventListener("sessionstart",Ge),te.addEventListener("sessionend",_e),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(W),W=te.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,W,L),m=Ft.get(w,E.length),m.init(),E.push(m),Dt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),et.setFromProjectionMatrix(Dt),St=this.localClippingEnabled,lt=ae.init(this.clippingPlanes,St),y=Lt.get(w,d.length),y.init(),d.push(y),hn(w,W,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(rt,nt),this.info.render.frame++,lt===!0&&ae.beginShadows();let J=m.state.shadowsArray;if(dt.render(J,w,W),lt===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),he.render(y,w),m.setupLights(M._useLegacyLights),W.isArrayCamera){let j=W.cameras;for(let $=0,At=j.length;$<At;$++){let Ut=j[$];Ls(y,w,Ut,Ut.viewport)}}else Ls(y,w,W);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(M,w,W),Jt.resetDefaultState(),Z=-1,b=null,E.pop(),E.length>0?m=E[E.length-1]:m=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function hn(w,W,J,j){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||et.intersectsSprite(w)){j&&ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);let Ut=pt.update(w),Vt=w.material;Vt.visible&&y.push(w,Ut,Vt,J,ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||et.intersectsObject(w))){let Ut=pt.update(w),Vt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ie.copy(w.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),ie.copy(Ut.boundingSphere.center)),ie.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(Vt)){let $t=Ut.groups;for(let ee=0,Kt=$t.length;ee<Kt;ee++){let jt=$t[ee],at=Vt[jt.materialIndex];at&&at.visible&&y.push(w,Ut,at,J,ie.z,jt)}}else Vt.visible&&y.push(w,Ut,Vt,J,ie.z,null)}}let At=w.children;for(let Ut=0,Vt=At.length;Ut<Vt;Ut++)hn(At[Ut],W,J,j)}function Ls(w,W,J,j){let $=w.opaque,At=w.transmissive,Ut=w.transparent;m.setupLightsView(J),lt===!0&&ae.setGlobalState(M.clippingPlanes,J),At.length>0&&ar($,At,W,J),j&&zt.viewport(A.copy(j)),$.length>0&&gn($,W,J),At.length>0&&gn(At,W,J),Ut.length>0&&gn(Ut,W,J),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function ar(w,W,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let At=Qt.isWebGL2;Pt===null&&(Pt=new ii(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")?Zs:bi,minFilter:$s,samples:At?4:0})),M.getDrawingBufferSize(ne),At?Pt.setSize(ne.x,ne.y):Pt.setSize(Co(ne.x),Co(ne.y));let Ut=M.getRenderTarget();M.setRenderTarget(Pt),M.getClearColor(ct),B=M.getClearAlpha(),B<1&&M.setClearColor(16777215,.5),M.clear();let Vt=M.toneMapping;M.toneMapping=Mi,gn(w,J,j),T.updateMultisampleRenderTarget(Pt),T.updateRenderTargetMipmap(Pt);let $t=!1;for(let ee=0,Kt=W.length;ee<Kt;ee++){let jt=W[ee],at=jt.object,je=jt.geometry,Ee=jt.material,an=jt.group;if(Ee.side===ti&&at.layers.test(j.layers)){let ye=Ee.side;Ee.side=ln,Ee.needsUpdate=!0,sn(at,J,j,je,Ee,an),Ee.side=ye,Ee.needsUpdate=!0,$t=!0}}$t===!0&&(T.updateMultisampleRenderTarget(Pt),T.updateRenderTargetMipmap(Pt)),M.setRenderTarget(Ut),M.setClearColor(ct,B),M.toneMapping=Vt}function gn(w,W,J){let j=W.isScene===!0?W.overrideMaterial:null;for(let $=0,At=w.length;$<At;$++){let Ut=w[$],Vt=Ut.object,$t=Ut.geometry,ee=j===null?Ut.material:j,Kt=Ut.group;Vt.layers.test(J.layers)&&sn(Vt,W,J,$t,ee,Kt)}}function sn(w,W,J,j,$,At){w.onBeforeRender(M,W,J,j,$,At),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(M,W,J,j,w,At),$.transparent===!0&&$.side===ti&&$.forceSinglePass===!1?($.side=ln,$.needsUpdate=!0,M.renderBufferDirect(J,W,j,$,w,At),$.side=Si,$.needsUpdate=!0,M.renderBufferDirect(J,W,j,$,w,At),$.side=ti):M.renderBufferDirect(J,W,j,$,w,At),w.onAfterRender(M,W,J,j,$,At)}function Ke(w,W,J){W.isScene!==!0&&(W=Zt);let j=re.get(w),$=m.state.lights,At=m.state.shadowsArray,Ut=$.state.version,Vt=Ct.getParameters(w,$.state,At,W,J),$t=Ct.getProgramCacheKey(Vt),ee=j.programs;j.environment=w.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(w.isMeshStandardMaterial?K:S).get(w.envMap||j.environment),ee===void 0&&(w.addEventListener("dispose",Mt),ee=new Map,j.programs=ee);let Kt=ee.get($t);if(Kt!==void 0){if(j.currentProgram===Kt&&j.lightsStateVersion===Ut)return Ds(w,Vt),Kt}else Vt.uniforms=Ct.getUniforms(w),w.onBuild(J,Vt,M),w.onBeforeCompile(Vt,M),Kt=Ct.acquireProgram(Vt,$t),ee.set($t,Kt),j.uniforms=Vt.uniforms;let jt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(jt.clippingPlanes=ae.uniform),Ds(w,Vt),j.needsLights=Zi(w),j.lightsStateVersion=Ut,j.needsLights&&(jt.ambientLightColor.value=$.state.ambient,jt.lightProbe.value=$.state.probe,jt.directionalLights.value=$.state.directional,jt.directionalLightShadows.value=$.state.directionalShadow,jt.spotLights.value=$.state.spot,jt.spotLightShadows.value=$.state.spotShadow,jt.rectAreaLights.value=$.state.rectArea,jt.ltc_1.value=$.state.rectAreaLTC1,jt.ltc_2.value=$.state.rectAreaLTC2,jt.pointLights.value=$.state.point,jt.pointLightShadows.value=$.state.pointShadow,jt.hemisphereLights.value=$.state.hemi,jt.directionalShadowMap.value=$.state.directionalShadowMap,jt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,jt.spotShadowMap.value=$.state.spotShadowMap,jt.spotLightMatrix.value=$.state.spotLightMatrix,jt.spotLightMap.value=$.state.spotLightMap,jt.pointShadowMap.value=$.state.pointShadowMap,jt.pointShadowMatrix.value=$.state.pointShadowMatrix),j.currentProgram=Kt,j.uniformsList=null,Kt}function Yi(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=Ms.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Ds(w,W){let J=re.get(w);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function $i(w,W,J,j,$){W.isScene!==!0&&(W=Zt),T.resetTextureUnits();let At=W.fog,Ut=j.isMeshStandardMaterial?W.environment:null,Vt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ni,$t=(j.isMeshStandardMaterial?K:S).get(j.envMap||Ut),ee=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Kt=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),jt=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,je=!!J.morphAttributes.color,Ee=Mi;j.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ee=M.toneMapping);let an=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ye=an!==void 0?an.length:0,se=re.get(j),Pn=m.state.lights;if(lt===!0&&(St===!0||w!==b)){let ke=w===b&&j.id===Z;ae.setState(j,w,ke)}let Re=!1;j.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Pn.state.version||se.outputColorSpace!==Vt||$.isBatchedMesh&&se.batching===!1||!$.isBatchedMesh&&se.batching===!0||$.isInstancedMesh&&se.instancing===!1||!$.isInstancedMesh&&se.instancing===!0||$.isSkinnedMesh&&se.skinning===!1||!$.isSkinnedMesh&&se.skinning===!0||$.isInstancedMesh&&se.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&se.instancingColor===!1&&$.instanceColor!==null||se.envMap!==$t||j.fog===!0&&se.fog!==At||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==ae.numPlanes||se.numIntersection!==ae.numIntersection)||se.vertexAlphas!==ee||se.vertexTangents!==Kt||se.morphTargets!==jt||se.morphNormals!==at||se.morphColors!==je||se.toneMapping!==Ee||Qt.isWebGL2===!0&&se.morphTargetsCount!==ye)&&(Re=!0):(Re=!0,se.__version=j.version);let bn=se.currentProgram;Re===!0&&(bn=Ke(j,W,$));let xe=!1,Ot=!1,Qe=!1,Be=bn.getUniforms(),Bn=se.uniforms;if(zt.useProgram(bn.program)&&(xe=!0,Ot=!0,Qe=!0),j.id!==Z&&(Z=j.id,Ot=!0),xe||b!==w){Be.setValue(Q,"projectionMatrix",w.projectionMatrix),Be.setValue(Q,"viewMatrix",w.matrixWorldInverse);let ke=Be.map.cameraPosition;ke!==void 0&&ke.setValue(Q,ie.setFromMatrixPosition(w.matrixWorld)),Qt.logarithmicDepthBuffer&&Be.setValue(Q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Be.setValue(Q,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Ot=!0,Qe=!0)}if($.isSkinnedMesh){Be.setOptional(Q,$,"bindMatrix"),Be.setOptional(Q,$,"bindMatrixInverse");let ke=$.skeleton;ke&&(Qt.floatVertexTextures?(ke.boneTexture===null&&ke.computeBoneTexture(),Be.setValue(Q,"boneTexture",ke.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(Be.setOptional(Q,$,"batchingTexture"),Be.setValue(Q,"batchingTexture",$._matricesTexture,T));let ze=J.morphAttributes;if((ze.position!==void 0||ze.normal!==void 0||ze.color!==void 0&&Qt.isWebGL2===!0)&&le.update($,J,bn),(Ot||se.receiveShadow!==$.receiveShadow)&&(se.receiveShadow=$.receiveShadow,Be.setValue(Q,"receiveShadow",$.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Bn.envMap.value=$t,Bn.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),Ot&&(Be.setValue(Q,"toneMappingExposure",M.toneMappingExposure),se.needsLights&&rn(Bn,Qe),At&&j.fog===!0&&Tt.refreshFogUniforms(Bn,At),Tt.refreshMaterialUniforms(Bn,j,st,D,Pt),Ms.upload(Q,Yi(se),Bn,T)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ms.upload(Q,Yi(se),Bn,T),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Be.setValue(Q,"center",$.center),Be.setValue(Q,"modelViewMatrix",$.modelViewMatrix),Be.setValue(Q,"normalMatrix",$.normalMatrix),Be.setValue(Q,"modelMatrix",$.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ke=j.uniformsGroups;for(let zn=0,oi=ke.length;zn<oi;zn++)if(Qt.isWebGL2){let Ce=ke[zn];me.update(Ce,bn),me.bind(Ce,bn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bn}function rn(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function Zi(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,W,J){re.get(w.texture).__webglTexture=W,re.get(w.depthTexture).__webglTexture=J;let j=re.get(w);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,W){let J=re.get(w);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,J=0){L=w,F=W,P=J;let j=!0,$=null,At=!1,Ut=!1;if(w){let $t=re.get(w);$t.__useDefaultFramebuffer!==void 0?(zt.bindFramebuffer(Q.FRAMEBUFFER,null),j=!1):$t.__webglFramebuffer===void 0?T.setupRenderTarget(w):$t.__hasExternalTextures&&T.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);let ee=w.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ut=!0);let Kt=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Kt[W])?$=Kt[W][J]:$=Kt[W],At=!0):Qt.isWebGL2&&w.samples>0&&T.useMultisampledRTT(w)===!1?$=re.get(w).__webglMultisampledFramebuffer:Array.isArray(Kt)?$=Kt[J]:$=Kt,A.copy(w.viewport),U.copy(w.scissor),Y=w.scissorTest}else A.copy(tt).multiplyScalar(st).floor(),U.copy(ht).multiplyScalar(st).floor(),Y=Et;if(zt.bindFramebuffer(Q.FRAMEBUFFER,$)&&Qt.drawBuffers&&j&&zt.drawBuffers(w,$),zt.viewport(A),zt.scissor(U),zt.setScissorTest(Y),At){let $t=re.get(w.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+W,$t.__webglTexture,J)}else if(Ut){let $t=re.get(w.texture),ee=W||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$t.__webglTexture,J||0,ee)}Z=-1},this.readRenderTargetPixels=function(w,W,J,j,$,At,Ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Vt=Vt[Ut]),Vt){zt.bindFramebuffer(Q.FRAMEBUFFER,Vt);try{let $t=w.texture,ee=$t.format,Kt=$t.type;if(ee!==Nn&&It.convert(ee)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let jt=Kt===Zs&&(Ht.has("EXT_color_buffer_half_float")||Qt.isWebGL2&&Ht.has("EXT_color_buffer_float"));if(Kt!==bi&&It.convert(Kt)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Kt===yi&&(Qt.isWebGL2||Ht.has("OES_texture_float")||Ht.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-j&&J>=0&&J<=w.height-$&&Q.readPixels(W,J,j,$,It.convert(ee),It.convert(Kt),At)}finally{let $t=L!==null?re.get(L).__webglFramebuffer:null;zt.bindFramebuffer(Q.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(w,W,J=0){let j=Math.pow(2,-J),$=Math.floor(W.image.width*j),At=Math.floor(W.image.height*j);T.setTexture2D(W,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,J,0,0,w.x,w.y,$,At),zt.unbindTexture()},this.copyTextureToTexture=function(w,W,J,j=0){let $=W.image.width,At=W.image.height,Ut=It.convert(J.format),Vt=It.convert(J.type);T.setTexture2D(J,0),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,J.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,J.unpackAlignment),W.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,j,w.x,w.y,$,At,Ut,Vt,W.image.data):W.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,j,w.x,w.y,W.mipmaps[0].width,W.mipmaps[0].height,Ut,W.mipmaps[0].data):Q.texSubImage2D(Q.TEXTURE_2D,j,w.x,w.y,Ut,Vt,W.image),j===0&&J.generateMipmaps&&Q.generateMipmap(Q.TEXTURE_2D),zt.unbindTexture()},this.copyTextureToTexture3D=function(w,W,J,j,$=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let At=w.max.x-w.min.x+1,Ut=w.max.y-w.min.y+1,Vt=w.max.z-w.min.z+1,$t=It.convert(j.format),ee=It.convert(j.type),Kt;if(j.isData3DTexture)T.setTexture3D(j,0),Kt=Q.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)T.setTexture2DArray(j,0),Kt=Q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,j.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,j.unpackAlignment);let jt=Q.getParameter(Q.UNPACK_ROW_LENGTH),at=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),je=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Ee=Q.getParameter(Q.UNPACK_SKIP_ROWS),an=Q.getParameter(Q.UNPACK_SKIP_IMAGES),ye=J.isCompressedTexture?J.mipmaps[$]:J.image;Q.pixelStorei(Q.UNPACK_ROW_LENGTH,ye.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ye.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,w.min.x),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,w.min.y),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,w.min.z),J.isDataTexture||J.isData3DTexture?Q.texSubImage3D(Kt,$,W.x,W.y,W.z,At,Ut,Vt,$t,ee,ye.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Q.compressedTexSubImage3D(Kt,$,W.x,W.y,W.z,At,Ut,Vt,$t,ye.data)):Q.texSubImage3D(Kt,$,W.x,W.y,W.z,At,Ut,Vt,$t,ee,ye),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,jt),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,at),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,je),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Ee),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,an),$===0&&j.generateMipmaps&&Q.generateMipmap(Kt),zt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),zt.unbindTexture()},this.resetState=function(){F=0,P=0,L=null,zt.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===cc?"display-p3":"srgb",e.unpackColorSpace=ve.workingColorSpace===va?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===tn?ki:xh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ki?tn:ni}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Xo=class extends js{};Xo.prototype.isWebGL1Renderer=!0;var da=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pa=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Qs=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ms=new Oe,rh=new Oe,qr=[],ah=new si,tg=new Oe,Ws=new Ne,Xs=new Vi,tr=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),ah.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(ah)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Xs.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),rh.multiplyMatrices(n,ms),Ws.matrixWorld=rh,Ws.raycast(t,qr);for(let o=0,a=qr.length;o<a;o++){let c=qr[o];c.instanceId=r,c.object=this,e.push(c)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ma=class i extends yn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new X,h=new de;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let g=n+p/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rn=class i extends yn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],g=[],x=0,y=[],m=n/2,d=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(g,2));function E(){let C=new X,F=new X,P=0,L=(e-t)/n;for(let Z=0;Z<=r;Z++){let b=[],A=Z/r,U=A*(e-t)+t;for(let Y=0;Y<=s;Y++){let ct=Y/s,B=ct*c+a,q=Math.sin(B),D=Math.cos(B);F.x=U*q,F.y=-A*n+m,F.z=U*D,p.push(F.x,F.y,F.z),C.set(q,L,D).normalize(),u.push(C.x,C.y,C.z),g.push(ct,1-A),b.push(x++)}y.push(b)}for(let Z=0;Z<s;Z++)for(let b=0;b<r;b++){let A=y[b][Z],U=y[b+1][Z],Y=y[b+1][Z+1],ct=y[b][Z+1];h.push(A,U,ct),h.push(U,Y,ct),P+=6}l.addGroup(d,P,0),d+=P}function M(C){let F=x,P=new de,L=new X,Z=0,b=C===!0?t:e,A=C===!0?1:-1;for(let Y=1;Y<=s;Y++)p.push(0,m*A,0),u.push(0,A,0),g.push(.5,.5),x++;let U=x;for(let Y=0;Y<=s;Y++){let B=Y/s*c+a,q=Math.cos(B),D=Math.sin(B);L.x=b*D,L.y=m*A,L.z=b*q,p.push(L.x,L.y,L.z),u.push(0,A,0),P.x=q*.5+.5,P.y=D*.5*A+.5,g.push(P.x,P.y),x++}for(let Y=0;Y<s;Y++){let ct=F+Y,B=U+Y;C===!0?h.push(B,B+1,ct):h.push(B+1,B,ct),Z+=3}l.addGroup(d,Z,C===!0?1:2),d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},er=class i extends Rn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qo=class i extends yn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let M=new X,C=new X,F=new X;for(let P=0;P<e.length;P+=3)g(e[P+0],M),g(e[P+1],C),g(e[P+2],F),c(M,C,F,E)}function c(E,M,C,F){let P=F+1,L=[];for(let Z=0;Z<=P;Z++){L[Z]=[];let b=E.clone().lerp(C,Z/P),A=M.clone().lerp(C,Z/P),U=P-Z;for(let Y=0;Y<=U;Y++)Y===0&&Z===P?L[Z][Y]=b:L[Z][Y]=b.clone().lerp(A,Y/U)}for(let Z=0;Z<P;Z++)for(let b=0;b<2*(P-Z)-1;b++){let A=Math.floor(b/2);b%2===0?(u(L[Z][A+1]),u(L[Z+1][A]),u(L[Z][A])):(u(L[Z][A+1]),u(L[Z+1][A+1]),u(L[Z+1][A]))}}function l(E){let M=new X;for(let C=0;C<r.length;C+=3)M.x=r[C+0],M.y=r[C+1],M.z=r[C+2],M.normalize().multiplyScalar(E),r[C+0]=M.x,r[C+1]=M.y,r[C+2]=M.z}function h(){let E=new X;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let C=m(E)/2/Math.PI+.5,F=d(E)/Math.PI+.5;o.push(C,1-F)}x(),p()}function p(){for(let E=0;E<o.length;E+=6){let M=o[E+0],C=o[E+2],F=o[E+4],P=Math.max(M,C,F),L=Math.min(M,C,F);P>.9&&L<.1&&(M<.2&&(o[E+0]+=1),C<.2&&(o[E+2]+=1),F<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function g(E,M){let C=E*3;M.x=t[C+0],M.y=t[C+1],M.z=t[C+2]}function x(){let E=new X,M=new X,C=new X,F=new X,P=new de,L=new de,Z=new de;for(let b=0,A=0;b<r.length;b+=9,A+=6){E.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),C.set(r[b+6],r[b+7],r[b+8]),P.set(o[A+0],o[A+1]),L.set(o[A+2],o[A+3]),Z.set(o[A+4],o[A+5]),F.copy(E).add(M).add(C).divideScalar(3);let U=m(F);y(P,A+0,E,U),y(L,A+2,M,U),y(Z,A+4,C,U)}}function y(E,M,C,F){F<0&&E.x===1&&(o[M]=E.x-1),C.x===0&&C.z===0&&(o[M]=F/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var As=class i extends qo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Wi=class i extends yn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new X,u=new X,g=[],x=[],y=[],m=[];for(let d=0;d<=n;d++){let E=[],M=d/n,C=0;d===0&&o===0?C=.5/e:d===n&&c===Math.PI&&(C=-.5/e);for(let F=0;F<=e;F++){let P=F/e;p.x=-t*Math.cos(s+P*r)*Math.sin(o+M*a),p.y=t*Math.cos(o+M*a),p.z=t*Math.sin(s+P*r)*Math.sin(o+M*a),x.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),m.push(P+C,1-M),E.push(l++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let M=h[d][E+1],C=h[d][E],F=h[d+1][E],P=h[d+1][E+1];(d!==0||o>0)&&g.push(M,C,P),(d!==n-1||c<Math.PI)&&g.push(C,F,P)}this.setIndex(g),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(y,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Cn=class i extends yn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new X,p=new X,u=new X;for(let g=0;g<=n;g++)for(let x=0;x<=s;x++){let y=x/s*r,m=g/n*Math.PI*2;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),a.push(p.x,p.y,p.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(p,h).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=s;x++){let y=(s+1)*g+x-1,m=(s+1)*(g-1)+x-1,d=(s+1)*(g-1)+x,E=(s+1)*g+x;o.push(y,m,E),o.push(m,d,E)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Rs=class extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Yr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends Cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gl:r=t,a=2*e-n;break;case _l:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gl:o=t,c=2*n-e;break;case _l:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),y=x*x,m=y*x,d=-u*m+2*u*y-u*x,E=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*x+1,M=(-1-g)*m+(1.5+g)*y+.5*x,C=g*m-g*y;for(let F=0;F!==a;++F)r[F]=d*o[h+F]+E*o[l+F]+M*o[c+F]+C*o[p+F];return r}},$o=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},Zo=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case Jr:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&eg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,g=p+n;for(let x=0;x!==n;++x){let y=e[p+x];if(y!==e[u+x]||y!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let g=0;g!==n;++g)e[u+g]=e[p+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Jr;var Xi=class extends Fn{};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Zr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Fn{};Jo.prototype.ValueTypeName="color";var Ko=class extends Fn{};Ko.prototype.ValueTypeName="number";var jo=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Wn.slerpFlat(r,0,o,l-a,o,l,c);return r}},nr=class extends Fn{InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.DefaultInterpolation=Jr;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Fn{};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Zr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Fn{};Qo.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let g=l[p],x=l[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},ng=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},_a=class extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vo=new Oe,oh=new X,ch=new X,nc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(oh),ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ch),e.updateMatrixWorld(),vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ic=class extends nc{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new ic}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hc="\\[\\]\\.:\\/",ig=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",sg="[^"+hc.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",uc),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),lg=new RegExp("^"+rg+ag+og+cg+"$"),hg=["material","materials","bones","map"],sc=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=lg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=sc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function fc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new yn,l=0;for(let h=0;h<i.length;++h){let p=i[h],u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(p.morphAttributes[g])}if(t){let g;if(e)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(e){let h=0,p=[];for(let u=0;u<i.length;++u){let g=i[u].index;for(let x=0;x<g.count;++x)p.push(g.getX(x)+h);h+=i[u].attributes.position.count}c.setIndex(p)}for(let h in r){let p=Ph(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<p;++u){let g=[];for(let y=0;y<o[h].length;++y)g.push(o[h][y][u]);let x=Ph(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Ph(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let l=0;l<i.length;++l)o.set(i[l].array,a),a+=i[l].array.length;let c=new en(o,e,n);return s!==void 0&&(c.gpuType=s),c}var dc=(i,t,e)=>i+(t-i)*e;function Ih(){let n=[[-12,30,3.2,0],[33,58,3.2,0],[58,66,3.2,.8],[66,74,3.2,1.6],[74,84,3.2,2.4],[86.5,110,3.2,.8],[116,136,3.2,0],[139,165,3.2,0],[185.5,205,3.2,0],[207.5,214,1.2,0],[216.5,226,1.1,0],[228,285,3.2,0],[288,312,3.2,0],[315,345,3.2,0],[348,400,3.2,0]],s=[[169,0],[175,1],[181,2]].map(([m,d])=>({s:m,ph:d,x:0,hw:1.4,hl:2})),r=[],o=[],a=[],c=[],l=[[0,108.4,.8],[0,155,0]],h=[[2.2,47,0],[-2.2,200,0],[0,240,0]],p=[[-2.6,90,.8],[-2.6,119,0],[-2.6,162,0],[-2.6,188,0],[-2.6,238,0],[0,320,0]],u=(m,d,E=0,M=1)=>{for(let C=0;C<M;C++)r.push([m,E+C*1.1,d])},g=(m,d,E,M,C,F=0,P=0)=>{for(let L=0;L<C;L++){let Z=C>1?L/(C-1):0;o.push([dc(m,E,Z),F+.75+Math.sin(Z*Math.PI)*P,dc(d,M,Z)])}},x=(m,d,E,M,C,F,P)=>{for(let L=0;L<P;L++){let Z=dc(C,F,P>1?L/(P-1):0),b=(Z-m)/E,A=M/27;o.push([0,d+.75+(b<A?M*b-13.5*b*b:M*M/54-17*(b-A)**2),Z,1])}};g(0,5,0,11,4),u(-1.2,16),u(0,16,0,2),u(1.2,16),x(29.4,0,7.3,10.6,30.4,33,3),a.push([0,42,0,2],[0,52,0,2.2]),g(-2,38,2,48,5),u(-2.3,55,0,2),u(2.3,55),g(0,60,0,82,8,1.4),u(2.2,70,1.6),u(-2.2,79,2.4,2),x(83.4,2.4,7.3,10.6,84.4,87.2,3),c.push([-1.6,96,.8],[1.6,103,.8]),g(1.6,93.5,1.6,97.5,3,.8),g(-1.6,101.5,-1.6,105,3,.8),x(107.6,1.7,7.3,16.2,109,115,5),u(-1.2,126,0,2),u(1.2,126,0,2),a.push([0,131,0,2]),x(135.4,0,9,10.6,136.4,138.8,3),a.push([-1,145,0,1.6],[1,150,0,1.8]),u(-2.4,143,0,3),u(2.4,148,0,2),x(154.2,.9,7.3,16.2,155.6,161.4,6),c.push([-2,159.5,0],[2,159.5,0]),s.forEach((m,d)=>o.push([0,.8,m.s+.8,0,d]));for(let m of[-2.75,-1.65,-.55,.55,1.65,2.75])u(m,194,0,2);g(0,189,0,192,3),a.push([0,201,0,2]),g(0,209,0,213,3),x(213.4,0,7.3,10.6,214.4,216.6,2),g(0,219.5,0,224.5,3),x(225.4,0,7.3,10.6,226.4,228.4,2),g(0,231,0,236,3),u(2.3,234,0,2),g(0,254,0,262,5),c.push([-1.9,268,0]),g(1.6,265.5,1.6,270,4),c.push([1.9,277,0]),g(-1.6,276,-1.6,280.5,4),x(284.4,0,8.2,10.6,285.4,288.2,3);for(let m of[-2.75,-1.65,-.55,.55,1.65,2.75])u(m,298);c.push([0,306,0]),g(-2.2,303,-2.2,308,4),x(311.4,0,8.2,10.6,312.4,315.2,3),c.push([-2.1,328,0],[-.3,328,0]),g(2.1,323.5,2.1,328,4),c.push([2.1,337,0],[.3,337,0]),g(-2.1,335.5,-2.1,340,4),x(344.4,0,8.2,10.6,345.4,348.4,3);for(let m of[-2.75,-1.65,-.55,.55,1.65,2.75])u(m,357,0,2);c.push([-1.9,366,0]),g(0,368,0,377,6);let y=[[0,36,0],[0,118,0],[0,318.5,0]];for(let m of[-.55,.55])u(m,47);for(let m of o)if(!m[3]&&m[4]==null)for(let d of n)m[2]>d[0]-.5&&m[2]<d[1]+.5&&Math.abs(m[0])<=d[2]&&(m[1]=Math.max(m[1],d[3]+.75));return{W:3.2,END:380,CHASE:250,seg:n,plats:s,crateDef:r,simitDef:o,geeseDef:a,thornDef:c,drumDef:l,nazarDef:h,bellDef:p,pepDef:y,awnDef:[],dolDef:[],tabDef:[],AY:.9,AV:13,keyDef:[2.7,112.6,6.7]}}var Ei=(i,t,e)=>i+(t-i)*e;function Lh(){let n=[[-12,60,3.2,0],[63,84,3.2,0],[84,88,3.2,.8],[88,94,3.2,1.6],[120.5,172,3.2,0],[175,200,3.2,0],[220.5,296,3.2,0],[299,322,3.2,0],[325,362,3.2,0],[365.3,420,3.2,0]],s=[[204,0],[210,1],[216,2]].map(([U,Y])=>({s:U,ph:Y,x:0,hw:1.4,hl:2,d:0})),r=[[0,97.6,3.5],[-1.4,104.4,2],[1.4,111,2],[0,117.2,2]],o=.9,a=13,c=[],l=[],h=[],p=[],u=[],g=[],x=[[-2.1,181.5,0]],y=[[2.2,81,0],[0,255,0]],m=[[0,226,0]],d=[[-2.6,64.5,0],[-2.6,121.8,0],[-2.6,176,0],[-2.6,222,0],[-2.6,251,0],[0,327,0]],E=[-2.1,187,4.9],M=(U,Y,ct=0,B=1,q=0)=>{for(let D=0;D<B;D++)c.push([U,ct+D*1.1,Y,q])},C=(U,Y=1)=>{for(let ct of[-2.75,-1.65,-.55,.55,1.65,2.75])M(ct,U,0,Y)},F=(U,Y=4)=>{for(let ct=0;ct<Y;ct++)for(let B=0;B<=ct;B++)M((B-ct/2)*1.4,U+ct*1.35,0,1,1)},P=(U,Y,ct,B,q,D=0)=>{for(let st=0;st<q;st++){let rt=q>1?st/(q-1):0;l.push([Ei(U,ct,rt),D+.75,Ei(Y,B,rt)])}},L=(U,Y)=>{let ct=Y/27;return U<ct?Y*U-13.5*U*U:Y*Y/54-17*(U-ct)**2},Z=(U,Y,ct,B,q,D,st,rt=0,nt=rt)=>{for(let tt=0;tt<st;tt++){let ht=Ei(q,D,st>1?tt/(st-1):0);l.push([Ei(rt,nt,st>1?tt/(st-1):0),Y+.75+L((ht-U)/ct,B),ht,1])}},b=(U,Y,ct,B=0)=>h.push([U,Y,0,ct,0]),A=(U,Y=1.9)=>h.push([0,U,0,Y,1]);P(0,6,0,11,3),u.push([0,14],[1.5,18],[0,22]),F(27),b(-1,36,1.2),b(1,39,1.2),P(-1.8,34,1.8,42,5),C(46,2),P(0,49,0,54,4),Z(59.4,0,7.3,10.6,60.4,63,3),A(71),A(79),P(0,66.2,0,67.6,2),P(0,74.4,0,75.8,2),P(0,82,0,83.4,2),P(0,85.5,0,92,3,1.6);for(let U=0;U<3;U++){let Y=r[U],ct=r[U+1],B=a/27+Math.sqrt(a*a/27/34),q=U?Y[1]:Y[1]-1.5,D=(ct[1]-q)/B;Z(q,o,D,a,Ei(q,ct[1],.25),Ei(q,ct[1],.75),3,Ei(Y[0],ct[0],.25),Ei(Y[0],ct[0],.75))}u.push([0,127],[-1.5,131],[0,135]),F(149),b(-1.5,159,.8),b(0,161,1),b(1.5,163,.8),C(145,1),P(0,154,0,157,2),P(0,165,0,170,3),Z(171.4,0,7.3,10.6,172.4,175,3),A(186,1.8),A(194,1.9),P(0,178,0,180,2),P(0,190.4,0,191.6,2),P(0,197,0,198,2),s.forEach((U,Y)=>l.push([0,.8,U.s+.8,0,Y])),C(231,2),p.push([-1.6,236.5,0],[0,239.5,0]),b(0,243,2),P(1.7,235,1.7,240,3),P(0,246,0,250,3),P(0,266,0,269,3),g.push([-1.55,279,1],[0,288.3,0],[1.55,316.5,1],[0,338.5,1],[1.3,345,1],[0,353,0],[-1.4,383,1]),P(1.7,276.5,1.7,281,3),Z(286.6,0,8.2,10.6,287.2,290,3),Z(295.4,0,8.2,10.6,296.4,299.2,3),P(0,304,0,307,3),C(309),P(-1.7,314.5,-1.7,318,3),Z(321.4,0,8.2,10.6,322.4,325.2,3),P(-2.1,343,-2.1,347,3),Z(351.3,0,8.2,10.6,352,354.6,3),Z(361.4,0,8.2,10.6,362.4,365.4,3),C(375,2),P(1.7,381,1.7,385,3),P(0,389,0,393,3);for(let U of l)if(!U[3]&&U[4]==null)for(let Y of n)U[2]>Y[0]-.5&&U[2]<Y[1]+.5&&(U[1]=Math.max(U[1],Y[3]+.75));return{W:3.2,END:396,CHASE:262,seg:n,plats:s,crateDef:c,simitDef:l,geeseDef:h,thornDef:p,drumDef:x,nazarDef:y,bellDef:d,pepDef:m,awnDef:r,dolDef:u,tabDef:g,AY:o,AV:a,keyDef:E}}var fg={1:{ad:"Köy",gok:"#8fd0ee",sis:["#bfe0e6",32,88],gun:["#fff0cf",2.5],esya:"Amcanın pantolonu",bitis:"Köyden kurtuldu!",ara:13,hedef:9.5,hiz:12,pay:.35,muzik:1900,kart:2700},2:{ad:"Pazar",gok:"#8ccbe0",sis:["#f3dcb4",34,92],gun:["#ffe0a8",2.8],esya:"Amcanın anahtarı",bitis:"Pazardan kurtuldu!",ara:11,hedef:7.4,hiz:12.6,pay:.2,muzik:3900,kart:4700}};function Dh(i,t,e){let n=fg[i],s=new AbortController,r={signal:s.signal},o=!1,a=f=>document.getElementById(f),c=(f,v,R)=>Math.max(v,Math.min(R,f)),l=(f,v,R)=>f+(v-f)*R,h=7,p=()=>(h=h*16807%2147483647,h/2147483647),u=(f,v)=>f+p()*(v-f),g=f=>f[Math.floor(p()*f.length)],x=new js({canvas:a("c"),antialias:!0,powerPreference:"high-performance"});x.shadowMap.enabled=!0,x.shadowMap.type=rc;let y=new pa;y.background=new fe(n.gok),y.fog=new da(...n.sis);let m=new pn(60,1,.1,260);y.add(new _a("#e2f4ff","#b98a5a",1.7));let d=new xa(...n.gun);d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-13,right:13,top:20,bottom:-20,near:1,far:60}),d.shadow.bias=-.0015,d.shadow.normalBias=.03,y.add(d,d.target);function E(){let f=innerWidth,v=innerHeight;x.setPixelRatio(Math.min(devicePixelRatio||1,t.oran||2)),x.setSize(f,v,!1),m.aspect=f/v,m.fov=f<v?70:52,m.updateProjectionMatrix()}addEventListener("resize",E,r),E();let M=new Rs({vertexColors:!0}),C=new Oe,F=new Wn,P=new Es,L=new X,Z=new X,b=new fe,A=new ri({color:"#2a1830",side:ln});class U{constructor(v=0){this.l=[],this.o=[],this.ol=v}nl(...v){let R=this.ol;return this.ol=-1,this.add(...v),this.ol=R,this}add(v,R,I=0,z=0,G=0,H=[0,0,0],V=[1,1,1]){let it=Math.max(...V);if(v===D?v=it<.075?Y:it<.14?ct:it<.3?B:D:v===nt?it<.25&&(v=Y):v===tt&&Math.max(V[0],V[2])<.2&&(v=q),v=v.index?v.toNonIndexed():v.clone(),v.deleteAttribute("uv"),v.applyMatrix4(C.compose(L.set(I,z,G),F.setFromEuler(P.set(...H)),Z.set(...V))),this.ol||v.computeVertexNormals(),this.ol>0){let _t=v.clone(),O=_t.attributes.position,ot=v.attributes.position.count&&this.tor;for(let gt=0;gt<O.count;gt++){let Rt=L.set(O.getX(gt)-I,O.getY(gt)-z,O.getZ(gt)-G).normalize();ot&&Rt.fromBufferAttribute(_t.attributes.normal,gt),O.setXYZ(gt,O.getX(gt)+Rt.x*this.ol,O.getY(gt)+Rt.y*this.ol,O.getZ(gt)+Rt.z*this.ol)}_t.deleteAttribute("normal"),this.o.push(_t)}b.set(R);let ut=v.attributes.position.count,yt=new Float32Array(ut*3);for(let _t=0;_t<ut;_t++)yt.set([b.r,b.g,b.b],_t*3);return v.setAttribute("color",new en(yt,3)),this.l.push(v),this}box(v,R,I,z,G,H,V,it){return this.add(st,v,G,H,V,it,[R,I,z])}geo(){return fc(this.l)}mesh(v=!0,R=!1){let I=new Ne(this.geo(),M);return I.castShadow=v,I.receiveShadow=R,this.o.length&&I.add(new Ne(fc(this.o),A)),I}}let Y=new As(1,0),ct=new Wi(1,8,6),B=new Wi(1,12,8),q=new Rn(1,1,1,7),D=new Wi(1,17,12),st=new Hi(1,1,1),rt=new As(1,2),nt=new As(1,1),tt=new Rn(1,1,1,14),ht=new er(1,1,10),Et=new er(1,1,4),{W:et,END:lt,CHASE:St,seg:Pt,plats:Dt,crateDef:ne,simitDef:ie,geeseDef:Zt,thornDef:pe,drumDef:Q,nazarDef:Je,bellDef:Ht,pepDef:Qt,awnDef:zt,dolDef:Ae,tabDef:re,AY:T,AV:S,keyDef:K}=(i===1?Ih:Lh)(),mt=[];if(i===1){let f=R=>{let I=0;for(let z of Pt)R>z[0]-4&&R<z[1]+4&&(I=Math.max(I,z[3]));return I+.35},v=R=>R<130?0:R<St-6?1:2;for(let R=-20;R<410;R+=20){let I=new U,z=G=>G>=R&&G<R+20;for(let[G,H,V,it]of Pt){let ut=Math.max(G,R),yt=Math.min(H,R+20);if(yt<=ut)continue;let _t=yt-ut,O=-(ut+yt)/2,ot=v((ut+yt)/2);if(V<2){I.box("#7a4a25",V*2,.35,_t,0,it-.18,O);for(let gt=ut+.4;gt<yt;gt+=.8)I.box(g(["#b67a42","#a96d38","#c48a50"]),V*2+.2,.1,.68,0,it-.04,-gt);continue}I.box(["#a9794c","#8b7a5c","#c98d58"][ot],V*2,8,_t,0,it-4.1,O);for(let gt=ut;gt<yt-.05;gt+=1.6){let Rt=Math.min(1.6,yt-gt);for(let Nt=0;Nt<4;Nt++)I.box(g([["#e2c48e","#d9b87e","#e9cf9f"],["#cfc6a4","#c3bb98","#d9d2b4"],["#eec28e","#e5b57d","#f4cf9f"]][ot]),1.54,.12,Rt-.06,-2.4+Nt*1.6,it-.06,-(gt+Rt/2))}z(H-.01)&&H<395&&I.box("#fff3d6",V*2,.14,.3,0,it-.05,-(H-.15)),z(G)&&G>0&&I.box("#fff3d6",V*2,.14,.3,0,it-.05,-(G+.15))}for(let G=R;G<R+20;G+=5){let H=f(G+2.5),V=v(G);for(let it of[-1,1]){if(V===1){if(I.box("#79ab48",1.9,9,5.02,it*(et+1),H-4.5,-(G+2.5)),I.box(it<0?"#3fb0cf":"#79ab48",(it<0,4.6),9,5.02,it*(et+4.25),H-(it<0?5.1:4.5),-(G+2.5)),I.box("#6f9f42",20,9,5.02,it*(et+16.5),H-4.4,-(G+2.5)),it<0)for(let ut=0;ut<3;ut++)I.box("#c9f0f7",u(.5,1.3),.03,.09,-(et+u(2.6,5.9)),H-.585,-(G+u(0,5)))}else I.box(["#6f9f42","","#d8995f"][V],26,9,5.02,it*(et+13.05),H-4.5,-(G+2.5));if(V===1){for(let ut of[.4,2.5,4.6])I.box("#8d5a35",.2,1,.2,it*(et+.35),H+.4,-(G+ut));for(let ut of[.35,.72])I.box("#a9713f",.1,.14,5,it*(et+.35),H+ut,-(G+2.5))}else I.box(["#8f8371","","#b97947"][V],.5,.5,4.8,it*(et+.35),H+.2,-(G+2.5));if(V===2)for(let yt=0;yt<2;yt++){let _t=it*u(5.6,14),O=u(3.5,8),ot=u(.9,1.7),gt=-(G+u(0,5));I.add(ht,g(["#e7b483","#dda470","#f0c496"]),_t,H+O*.6,gt,[0,u(0,3),0],[ot*1.5,O*1.25,ot*1.5]),I.add(ht,"#8c5a3e",_t,H+O*1.12,gt,[0,0,0],[ot*.85,ot*1.3,ot*.85]),p()<.5&&I.box("#5c3322",.5,.8,.2,_t-it*ot*.75,H+O*.3,gt,[0,it*1.57,0])}}}for(let G=R;G<R+20;G+=6.6)for(let H of[-1,1]){let V=f(G),it=v(G),ut=H*u(7,7.8),yt=-(G+3);if(it===0)if(p()<.62){let _t=u(2.6,3.8);I.box(g(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,_t,4.4,ut,V+_t/2,yt),I.box("#8d5a35",4.1,.3,4.5,ut,V+_t*.52,yt),I.add(Et,g(["#c9502f","#b9452b","#d4613a"]),ut,V+_t+.75,yt,[0,.785,0],[3.7,1.5,3.7]);for(let O of[-1.1,1.1])I.box("#3c6f8a",.12,.9,.75,ut-H*2.02,V+_t*.76,yt+O),I.box("#2f8f83",.14,1,.28,ut-H*2.04,V+_t*.76,yt+O+.52);I.box("#6b3d22",.12,1.4,.9,ut-H*2.02,V+.7,yt)}else for(let _t=0;_t<2;_t++){let O=H*u(4.8,8),ot=yt+u(-2.4,2.4),gt=u(1.4,2.2);I.add(tt,"#7c5232",O,V+gt/2,ot,[0,0,0],[.2,gt,.2]),I.add(nt,g(["#4f8d38","#63a244","#3f7c3a"]),O,V+gt+.8,ot,[0,u(0,3),0],[1.2,1.3,1.2]),I.add(nt,"#7ab555",O-.3,V+gt+1.5,ot,[0,0,0],[.7,.7,.7])}if(it===1){let _t=(ot,gt,Rt)=>{if(Rt===0)I.add(tt,"#75503f",ot,V+.6,gt,[0,0,0],[.16,1.4,.16]),I.add(nt,"#3f8f5f",ot,V+3.4,gt,[0,u(0,3),0],[.75,2.7,.75]),I.add(nt,"#57a873",ot-.12,V+4,gt+.1,[0,0,0],[.5,1.8,.5]);else{I.add(tt,"#7c5232",ot,V+1,gt,[0,0,.08],[.24,2.2,.24]),I.add(nt,"#8dbb4e",ot,V+2.7,gt,[0,0,0],[1.5,1,1.5]);for(let Nt=0;Nt<9;Nt++){let k=Nt*.7;I.add(nt,Nt%2?"#a3cc5e":"#7fae45",ot+Math.cos(k)*1.25,V+1.75,gt+Math.sin(k)*1.25,[0,0,0],[.28,1.05,.28])}}},O=(ot,gt,Rt)=>{for(let Nt=0;Nt<4;Nt++){let k=u(-.25,.25),wt=u(.8,1.3);I.box("#5f9440",.05,wt,.05,ot+k,Rt+wt/2,gt+u(-.2,.2),[0,0,k*.5]),Nt%2&&I.add(nt,"#7a4a25",ot+k*1.2,Rt+wt,gt,[0,0,0],[.07,.2,.07])}};if(H<0){for(let ot=0;ot<3;ot++)O(-(et+u(1.7,2.1)),yt+u(-3,3),V-.2);I.add(nt,"#a8a69a",-(et+u(2.8,5.6)),V-.6,yt+u(-3,3),[0,u(0,3),0],[u(.3,.6),.32,u(.3,.6)]),_t(-u(10.6,12.5),yt,p()<.5?0:1),p()<.6&&_t(-u(13,16),yt+2,0)}else{let ot=p();if(ot<.4){let gt=u(5.2,6.6);I.add(tt,"#e8bd4e",gt,V+.75,yt,[0,0,1.57],[.75,1.2,.75]),I.add(tt,"#c9952f",gt,V+.75,yt,[0,0,1.57],[.5,1.22,.5]),_t(u(8.5,10),yt+1,0)}else _t(u(5.8,7.5),yt+u(-1,1),ot<.7?1:0);for(let gt=0;gt<5;gt++)I.add(nt,g(["#ffffff","#ffd84a","#ff8fb0","#e0452c"]),et+u(.9,3.6),V+.14,yt+u(-3,3),[0,0,0],[.1,.1,.1])}}}y.add(I.mesh(!0,!0))}for(let R of[152,207]){let I=new U,z=-12.2,G=-R;I.box("#b9b2a0",6,3.4,6,z,1.7,G);for(let ut=0;ut<26;ut++)I.box(g(["#a49d8b","#cbc5b4","#958e7d"]),.07,.34,.62,z+3.02,u(.3,3.2),G+u(-2.7,2.7));I.box("#fff3df",6.1,2.2,6.1,z,4.4,G);for(let ut of[-2.95,0,2.95])I.box("#7a4a25",.14,2.2,.24,z+3.06,4.4,G+ut);I.box("#7a4a25",.14,.24,6.2,z+3.06,3.4,G),I.add(Et,"#c9502f",z,7,G,[0,.785,0],[5.3,3,5.3]);for(let ut of[-1.5,1.5])I.box("#3c6f8a",.16,1,.9,z+3.08,4.5,G+ut);I.box("#6b3d22",2.6,.3,.3,z+3.6,2,G),y.add(I.mesh(!0,!0));let H=new U,V=2.35;for(let ut of[-.5,.5]){for(let yt=0;yt<16;yt++){let _t=yt/16*6.283;H.box("#8d5a35",.16,.24,.95,ut,Math.cos(_t)*V,Math.sin(_t)*V,[_t,0,0])}for(let yt=0;yt<4;yt++)H.box("#7a4a25",.12,V*2,.18,ut,0,0,[yt*.785,0,0])}for(let ut=0;ut<16;ut++){let yt=ut/16*6.283;H.box("#a9713f",1.15,.62,.09,0,Math.cos(yt)*(V+.12),Math.sin(yt)*(V+.12),[yt,0,0])}H.add(tt,"#5c3322",0,0,0,[0,0,1.57],[.3,1.5,.3]);let it=H.mesh(!0,!0);it.position.set(z+4.2,1.75,G),y.add(it),mt.push(it)}}else{let f=I=>{let z=0;for(let G of Pt)I>G[0]-4&&I<G[1]+4&&(z=Math.max(z,G[3]));return z+.35},v=I=>1,R=I=>I<90?0:I<St-8?1:2;for(let I=-20;I<410;I+=20){let z=new U,G=H=>H>=I&&H<I+20;for(let[H,V,it,ut]of Pt){let yt=Math.max(H,I),_t=Math.min(V,I+20);if(_t<=yt)continue;let O=_t-yt,ot=-(yt+_t)/2,gt=v((yt+_t)/2);if(it<2){z.box("#7a4a25",it*2,.35,O,0,ut-.18,ot);for(let Nt=yt+.4;Nt<_t;Nt+=.8)z.box(g(["#b67a42","#a96d38","#c48a50"]),it*2+.2,.1,.68,0,ut-.04,-Nt);continue}let Rt=R((yt+_t)/2);z.box(["#b98a55","#7f8fa0","#b5673f"][Rt],it*2,8,O,0,ut-4.1,ot);for(let Nt=yt;Nt<_t-.05;Nt+=1.6){let k=Math.min(1.6,_t-Nt);for(let wt=0;wt<4;wt++)z.box(g([["#ecd09a","#e3c288","#f2dcae"],["#c9d3d6","#bac7cd","#d8dfdf"],["#d98e62","#e3a077","#cf8055"]][Rt]),1.54,.12,k-.06,-2.4+wt*1.6,ut-.06,-(Nt+k/2))}G(V-.01)&&V<395&&z.box("#fff3d6",it*2,.14,.3,0,ut-.05,-(V-.15)),G(H)&&H>0&&z.box("#fff3d6",it*2,.14,.3,0,ut-.05,-(H+.15))}for(let H=I;H<I+20;H+=5){let V=f(H+2.5),it=v(H);for(let ut of[-1,1])if(z.box(["#c79a62","#93a0aa","#a65f3c"][R(H)],26,9,5.02,ut*(et+13.05),V-4.5,-(H+2.5)),z.box(["#8f8371","#efe0bd","#b97947"][it],.5,.5,4.8,ut*(et+.35),V+.2,-(H+2.5)),it===2)for(let _t=0;_t<2;_t++){let O=ut*u(5.6,14),ot=u(3.5,8),gt=u(.9,1.7),Rt=-(H+u(0,5));z.add(ht,g(["#e7b483","#dda470","#f0c496"]),O,V+ot*.6,Rt,[0,u(0,3),0],[gt*1.5,ot*1.25,gt*1.5]),z.add(ht,"#8c5a3e",O,V+ot*1.12,Rt,[0,0,0],[gt*.85,gt*1.3,gt*.85]),p()<.5&&z.box("#5c3322",.5,.8,.2,O-ut*gt*.75,V+ot*.3,Rt,[0,ut*1.57,0])}}for(let H=I;H<I+20;H+=6.6)for(let V of[-1,1]){let it=f(H),ut=v(H),yt=V*u(7,7.8),_t=-(H+3);if(ut===0)if(p()<.62){let O=u(2.6,3.8);z.box(g(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,O,4.4,yt,it+O/2,_t),z.box("#8d5a35",4.1,.3,4.5,yt,it+O*.52,_t),z.add(Et,g(["#c9502f","#b9452b","#d4613a"]),yt,it+O+.75,_t,[0,.785,0],[3.7,1.5,3.7]);for(let ot of[-1.1,1.1])z.box("#3c6f8a",.12,.9,.75,yt-V*2.02,it+O*.76,_t+ot),z.box("#2f8f83",.14,1,.28,yt-V*2.04,it+O*.76,_t+ot+.52);z.box("#6b3d22",.12,1.4,.9,yt-V*2.02,it+.7,_t)}else for(let O=0;O<2;O++){let ot=V*u(4.8,8),gt=_t+u(-2.4,2.4),Rt=u(1.4,2.2);z.add(tt,"#7c5232",ot,it+Rt/2,gt,[0,0,0],[.2,Rt,.2]),z.add(nt,g(["#4f8d38","#63a244","#3f7c3a"]),ot,it+Rt+.8,gt,[0,u(0,3),0],[1.2,1.3,1.2]),z.add(nt,"#7ab555",ot-.3,it+Rt+1.5,gt,[0,0,0],[.7,.7,.7])}if(ut===1){let O=g(["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"]),ot=V*5.3;for(let Rt of[-2,2])for(let Nt of[-1,1])z.add(tt,"#7a4a25",ot+Nt,it+1.3,_t+Rt,[0,0,0],[.08,2.6,.08]);for(let Rt=0;Rt<6;Rt++)z.box(Rt%2?"#fff3df":O,2.9,.12,.76,ot,it+2.75,_t-1.9+Rt*.76,[0,0,V*.22]);z.box("#8d5a35",1.5,.9,4,ot,it+.45,_t);for(let Rt=0;Rt<9;Rt++)z.add(nt,g(["#e0452c","#f0a02c","#6aa83a","#f4d03f","#8d3b72"]),ot-V*u(-.4,.55),it+1.05,_t+u(-1.7,1.7),[0,0,0],[.24,.24,.24]);{let Rt=u(5,8);z.box(g(["#f2c9a8","#fff3df","#e9b98a","#f5d77f","#a9d3cf","#eeb0a0"]),4,Rt,6.5,V*9.2,it+Rt/2-.5,_t);for(let Nt of[-1.7,0,1.7])z.box("#3c6f8a",.1,1.1,.8,V*7.17,it+3.6,_t+Nt),z.box("#fff3df",.16,.16,1.1,V*7.15,it+2.95,_t+Nt);z.box("#b9452b",4.5,.35,6.7,V*9.2,it+Rt-.4,_t)}let gt=(Rt,Nt,k)=>{let wt=p()<.5,De=g(["#f0b184","#f6c19b","#e3a377"]);z.add(tt,g(["#4a5573","#5a3f86","#3f5fa8","#6b4a3a"]),Rt,it+.35,Nt,[0,0,0],[.26,.7,.24]),z.add(nt,k,Rt,it+1,Nt,[0,0,0],[.36,.46,.32]),z.add(nt,De,Rt,it+1.65,Nt,[0,0,0],[.26,.28,.26]),z.add(nt,g(wt?["#c42a6e","#e7a020","#3f9c8f","#fff3df"]:["#5b6b54","#3a2a22","#d9772e"]),Rt+(Rt>0?.07:-.07),it+1.76,Nt,[0,0,0],[.31,wt?.31:.2,.31])};gt(V*6.4,_t+u(-1,1),g(["#ffffff","#e7a020","#8fc7e8","#d63d3d"])),p()<.7&&gt(V*4.15,_t+u(-2.6,2.6),g(["#ffc531","#5b6788","#3f9c8f","#ee8fa8","#8a4b32"]))}}{let H=-(I+10);for(let V=0;V<19;V++){let it=-9+V,ut=12-(1-(it/9)**2)*1.2;z.add(Et,["#d63d3d","#f4d03f","#1f8f8a","#fff3df"][V%4],it,ut-.3,H,[Math.PI,.785,0],[.4,.75,.08]),z.box("#2a1830",1.02,.04,.04,it,ut+.06,H)}}y.add(z.mesh(!0,!0))}}{let f=new U;for(let v of[-1,1])f.box("#f6dfba",1.5,6,2,v*3.4,3,-lt),f.add(Et,"#c9502f",v*3.4,6.6,-lt,[0,.785,0],[1.4,1.4,1.4]);f.box("#f6dfba",6,1.5,1.6,0,5.2,-lt);for(let v=0;v<8;v++)for(let R=0;R<3;R++)f.box((v+R)%2?"#2a1830":"#ffffff",.72,.05,.5,-2.52+v*.72,.01,-lt-.9-R*.5);for(let v=0;v<9;v++)f.box(["#d63d3d","#f4d03f","#1f8f8a"][v%3],.45,.6,.08,-2.2+v*.55,4.2,-lt+.9,[0,0,.785]);y.add(f.mesh(!0,!0))}let ft=new Ne(new Ks(300,620),new Rs({color:"#2f9dbb"}));ft.rotation.x=-Math.PI/2,ft.position.set(0,-4.6,-190),y.add(ft);let pt=new Me;{let f=new U;for(let I=0;I<30;I++){let z=I/30*6.283,G=u(16,34);f.add(ht,g(["#8fb9c4","#9cc4cb","#85aebd"]),Math.cos(z)*120,G/2-9,Math.sin(z)*120,[0,u(0,3),0],[22,G,22])}let v=new Ne(f.geo(),new ri({vertexColors:!0,fog:!1}));pt.add(v);let R=new U;for(let I=0;I<12;I++){let z=u(0,6.28),G=u(32,50);for(let H=0;H<3;H++)R.add(nt,"#ffffff",Math.cos(z+H*.07)*110,G+(H==1?2:0),Math.sin(z+H*.07)*110,[0,0,0],[8,3.4,5])}pt.add(new Ne(R.geo(),new ri({color:"#fff",fog:!1})))}y.add(pt);let Ct=(f,v,R,I)=>(f.position.set(v,R,-I),y.add(f),f),Tt=(()=>{let f=new U;f.box("#c98743",1,1,1,0,0,0);for(let v of[-1,1])for(let R of[-1,1])f.box("#8a5426",1.08,.16,.16,0,v*.46,R*.46),f.box("#8a5426",.16,1.08,.16,v*.46,0,R*.46),f.box("#8a5426",.16,.16,1.08,v*.46,R*.46,0);for(let v of[-1,1])f.box("#a96a32",.14,1.15,.04,0,0,v*.51,[0,0,.785]),f.box("#a96a32",.04,1.15,.14,v*.51,0,0,[.785,0,0]);return f.geo()})(),Lt=(()=>{let f=new U;return f.add(D,"#d97a45",0,-.12,0,[0,0,0],[.5,.44,.5]),f.add(tt,"#d97a45",0,.3,0,[0,0,0],[.2,.3,.2]),f.add(tt,"#b85c2e",0,.47,0,[0,0,0],[.3,.1,.3]),f.add(tt,"#fff3df",0,-.06,0,[0,0,0],[.505,.1,.505]),f.add(tt,"#1f8f8a",0,-.2,0,[0,0,0],[.5,.06,.5]),f.add(tt,"#b85c2e",0,-.5,0,[0,0,0],[.28,.08,.28]),f.geo()})(),Ft=ne.map(([f,v,R,I])=>{let z=new Ne(I?Lt:Tt,M);return z.castShadow=z.receiveShadow=!0,Ct(z,f,v+.54,R),{x:f,y:v,y0:v,s:R,m:z,kd:I,on:!0,vy:0}}),ae=(()=>{let f=new U;f.add(rt,"#fffdf5",0,.5,0,[0,0,0],[.36,.34,.52]),f.add(ht,"#fffdf5",0,.66,.5,[1.1,0,0],[.2,.5,.2]),f.add(tt,"#fffdf5",0,.95,-.36,[-.15,0,0],[.11,.75,.11]),f.add(rt,"#fffdf5",0,1.35,-.42,[0,0,0],[.19,.18,.21]),f.add(ht,"#f08a24",0,1.31,-.7,[-1.57,0,0],[.1,.34,.1]);for(let v of[-1,1])f.add(rt,"#222",v*.14,1.42,-.54,[0,0,0],[.045,.06,.045]),f.box("#222",.16,.04,.05,v*.12,1.52,-.56,[0,0,v*.5]),f.add(rt,"#e3e6e4",v*.34,.56,.06,[0,0,0],[.09,.22,.38]),f.box("#f08a24",.07,.25,.07,v*.15,.12,0),f.box("#f08a24",.18,.05,.26,v*.15,.03,-.07);return f.geo()})(),dt=(()=>{let f=new U;f.box("#2f7fb5",1,.5,1.5,0,.75,-.35),f.box("#245f8a",1.1,.1,1.6,0,1,-.35);for(let v of[-1,1])f.add(tt,"#33303f",v*.56,.36,-.45,[0,0,1.57],[.36,.12,.36]),f.add(tt,"#f4d03f",v*.62,.36,-.45,[0,0,1.57],[.14,.06,.14]),f.box("#7a4a25",.08,.08,.8,v*.36,.85,.65);for(let v=0;v<22;v++)f.add(nt,g(["#f08a24","#f59a30","#e87a1a"]),u(-.38,.38),1.1+u(0,.3),-.35+u(-.6,.6),[0,0,0],[.19,.19,.19]);f.add(tt,"#4a5573",0,.4,1.25,[0,0,0],[.27,.8,.24]),f.add(D,"#ffffff",0,1.1,1.22,[0,0,0],[.38,.45,.32]),f.add(D,"#f0b184",0,1.8,1.2,[0,0,0],[.29,.31,.29]),f.add(D,"#3a2a22",0,1.95,1.27,[0,0,0],[.31,.22,.3]),f.box("#3a2a22",.34,.08,.08,0,1.7,.92);for(let v of[-1,1])f.add(D,"#ffffff",v*.36,1.15,.95,[1.2,0,0],[.1,.3,.1]),f.add(D,"#222",v*.1,1.84,.92,[0,0,0],[.04,.05,.03]);return f.geo()})(),he=Zt.map(([f,v,R,I,z],G)=>{let H=new Ne(z?dt:ae,M);return H.castShadow=!0,Ct(H,f,R,v),{x:f,x0:f,y:R,s:v,a:I,m:H,cart:z,ph:G*1.3,on:!0,fly:0}}),le=(()=>{let f=new U;f.add(nt,"#4c7a3a",0,.4,0,[0,0,0],[.75,.5,.6]);for(let v=0;v<22;v++){let R=u(0,6.28),I=u(.1,1.3),z=Math.cos(I);f.add(ht,v%3?"#f3e6c2":"#e06a8f",Math.cos(R)*z*.75,.4+Math.sin(I)*.5,Math.sin(R)*z*.62,[Math.sin(R)*(1.57-I),0,-Math.cos(R)*(1.57-I)],[.07,.45,.07])}return f.geo()})(),Wt=pe.map(([f,v,R])=>{let I=new Ne(le,M);return I.castShadow=!0,Ct(I,f,R,v),I.scale.set(1.25,1,1.1),{x:f,s:v,y:R,m:I,on:!0}}),Gt=(()=>{let f=new U;f.add(tt,"#c93b32",0,.4,0,[0,0,0],[.85,.7,.85]),f.add(tt,"#fff3d6",0,.78,0,[0,0,0],[.82,.08,.82]);for(let v of[.08,.72])f.add(tt,"#e7a020",0,v,0,[0,0,0],[.92,.12,.92]);for(let v=0;v<12;v++){let R=v/12*6.283;f.box("#fff3d6",.05,.66,.05,Math.cos(R)*.87,.4,Math.sin(R)*.87,[0,-R,(v%2,0)])}return f.geo()})(),It=Q.map(([f,v,R])=>{let I=new Ne(Gt,M);return I.castShadow=!0,Ct(I,f,R,v),{x:f,s:v,y:R,m:I,t:0}}),Jt=Je.map(([f,v,R])=>{let I=new U;I.add(tt,"#1746a8",0,0,0,[1.57,0,0],[.5,.14,.5]),I.add(tt,"#ffffff",0,0,0,[1.57,0,0],[.35,.18,.35]),I.add(tt,"#58b8ee",0,0,0,[1.57,0,0],[.24,.22,.24]),I.add(tt,"#101828",0,0,0,[1.57,0,0],[.11,.26,.11]);let z=I.mesh();return Ct(z,f,R+1,v),{x:f,s:v,y:R,m:z,on:!0}}),me=Ht.map(([f,v,R])=>{let I=new U;I.box("#7a4a25",.18,2.6,.18,-.6,1.3,0),I.box("#7a4a25",.18,2.6,.18,.6,1.3,0),I.box("#8d5a35",1.6,.2,.26,0,2.6,0);let z=new Me;z.add(I.mesh());let G=new U;G.add(new Rn(.16,.42,.6,14),"#f0b429",0,-.45,0),G.add(rt,"#f0b429",0,-.16,0,[0,0,0],[.17,.14,.17]),G.add(rt,"#8a5a12",0,-.8,0,[0,0,0],[.1,.1,.1]);let H=G.mesh();return H.position.y=2.5,H.scale.setScalar(1.35),z.add(H),Ct(z,f,R,v),f===0&&z.scale.set(4.4,1.75,1.5),f===0&&H.scale.set(1.35/2.5,1.35,1.35),{x:f,s:v,y:R,bell:H,on:!1,t:0}});for(let f of Dt){let v=new U;for(let R=0;R<5;R++)v.box(R%2?"#b67a42":"#c98d52",2.8,.25,.76,0,-.13,-1.6+R*.8);for(let R of[-1,1])v.box("#d63d3d",.16,.34,4.1,R*1.4,-.13,0);f.m=v.mesh(!0,!0),Ct(f.m,0,0,f.s)}let Le=(()=>{let f=new U;f.add(new Cn(.3,.115,7,16),"#d98324");for(let v=0;v<16;v++){let R=v/16*6.283;f.add(nt,"#ffeec2",Math.cos(R)*(.3+(v%2?.05:-.05)),Math.sin(R)*(.3+(v%2?.05:-.05)),v%4<2?.1:-.1,[0,0,0],[.03,.04,.03])}return f.geo()})(),te=new tr(Le,M,ie.length);te.frustumCulled=!1,y.add(te);let xt=ie.map(([f,v,R,,I])=>({x:f,y:v,s:R,p:I,on:!0,f:0})),N=new Me,vt=2.7;if(i===1){let f=new U;f.add(new Rn(vt,vt,2.6,30),"#f6c431",0,0,0,[0,0,1.57]);for(let v of[-1,1]){f.add(new Rn(vt*.9,vt*.9,.1,30),"#ffdf72",v*1.32,0,0,[0,0,1.57]);for(let[R,I,z]of[[1.2,.6,.42],[-.8,1.1,.5],[-1,-1,.34],[.7,-1.3,.46],[0,0,.3]])f.add(new Rn(z,z,.12,12),"#d99a17",v*1.37,R,I,[0,0,1.57])}for(let v=0;v<11;v++){let R=v/11*6.283;f.add(nt,"#d99a17",(v%3-1)*.75,Math.cos(R)*vt,Math.sin(R)*vt,[R,0,0],[.38,.09,.38])}N.add(f.mesh())}N.visible=!1,y.add(N);let Mt=re.map(([f,v,R],I)=>{let z=new U(.028),G=R?1.3:2.95,H=R?.85:.7,V=R?1.05:.42,it=(_t,O,ot,gt)=>{for(let Rt=0;Rt<5;Rt++){let Nt=Rt*1.257;z.nl(D,"#ff8fb0",_t+Math.cos(Nt)*.07,O+(gt?Math.sin(Nt)*.07:0),ot+(gt?0:Math.sin(Nt)*.07),[0,0,0],[.05,gt?.05:.02,gt?.02:.05])}z.nl(D,"#ffd84a",_t,O,ot,[0,0,0],[.035,.035,.035])};z.add(st,"#fffaf0",0,V/2,0,[0,0,0],[G*2,V,H*2]);for(let _t of[-1,1]){for(let O=0;O<G*2/.36;O++)z.nl(D,"#ee3f5c",-G+.18+O*.36,.06,_t*H,[0,0,0],[.17,.09,.03]);for(let O=0;O<Math.floor(G*2/.6);O++)it(-G+.35+O*.6,V*.62,_t*(H+.015),1)}let ut=(_t,O,ot)=>{if(z.add(tt,"#ffffff",_t,V+.04,O,[0,0,0],[.33,.05,.33]),ot===0)for(let[gt,Rt,Nt]of[[-.1,.13,-.08],[.1,.13,-.08],[0,.13,.1],[0,.25,0]])z.add(D,"#5f8f35",_t+gt,V+Rt,O+Nt,[0,.4,0],[.18,.075,.085]);else if(ot===1)for(let[gt,Rt,Nt]of[[-.11,.12,0],[.11,.12,0],[0,.24,0]])z.add(Et,"#d99a3c",_t+gt,V+Rt,O+Nt,[0,.5,0],[.17,.2,.17]);else z.add(D,"#e0452c",_t,V+.08,O,[0,0,0],[.24,.12,.24])};if(R){for(let _t of[-.85,0,.85])ut(_t,-.45,(I+Math.round(_t+1))%3);z.add(tt,"#d63d3d",-.5,V+.42,.3,[0,0,0],[.42,.7,.42]),z.add(tt,"#fff3df",-.5,V+.8,.3,[0,0,0],[.45,.08,.45]),z.add(D,"#2a1830",-.5,V+.89,.3,[0,0,0],[.07,.07,.07]),z.add(tt,"#1f8f8a",.5,V+.3,.3,[0,0,0],[.4,.46,.4]),z.add(tt,"#e7a020",.5,V+.72,.3,[0,0,0],[.33,.4,.33]),z.add(D,"#e7a020",.5,V+.95,.3,[0,0,0],[.32,.14,.32])}else for(let _t=0;_t<7;_t++)ut(-2.5+_t*.83,_t%2?.22:-.2,_t%3);let yt=z.mesh(!0,!0);return Ct(yt,f,0,v),{x:f,s:v,hi:R,hw:G,hd:H,h:R?2.15:.6,m:yt,on:!0}}),kt=zt.map(([f,v,R],I)=>{let z=new U,G=["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"][I],H=Math.round(R*2/.5);for(let it=0;it<5;it++)z.box(it%2?"#fff3df":G,.64,.14,R*2,-1.28+it*.64,-.07,0);for(let it of[-1,1]){for(let ut=0;ut<5;ut++)z.add(nt,ut%2?"#fff3df":G,-1.28+ut*.64,-.16,it*R,[0,0,0],[.32,.22,.07]);for(let ut of[-1,1])z.add(tt,"#7a4a25",ut*1.4,-3.2,it*(R-.2),[0,0,0],[.09,6,.09])}let V=z.mesh(!0,!0);return Ct(V,f,T,v),{x:f,s:v,hl:R,m:V,t:0}}),Xt=(f=>{let v=new U(.03);v.add(D,"#5f8f35",0,0,0,[0,0,0],[.46,.21,.22]);for(let R of[-.22,0,.22])v.nl(D,"#456f24",R,0,0,[0,0,.25],[.025,.205,.215]);return v.nl(D,"#f4ead0",.42,0,0,[0,0,0],[.07,.12,.13]),v.nl(D,"#f4ead0",-.42,0,0,[0,0,0],[.07,.12,.13]),v}),ge=Ae.map(([f,v])=>{let R=Xt().mesh();return Ct(R,f,1,v),R.scale.setScalar(1.45),{x:f,s:v,y:0,m:R,on:!0}}),Yt=(()=>{let f=new U(.03);if(i===1){f.add(st,"#3f5fa8",0,.35,0,[0,0,0],[.62,.22,.26]),f.add(st,"#2f4680",0,.47,0,[0,0,0],[.66,.08,.3]);for(let R of[-1,1])f.add(st,"#3f5fa8",R*.19,-.12,0,[0,0,R*.07],[.27,.85,.24]),f.add(st,"#8da7e0",R*.22,-.54,0,[0,0,R*.07],[.3,.08,.27]);f.nl(st,"#e7a020",-.2,-.05,-.135,[0,0,0],[.16,.16,.02])}else{f.tor=1,f.add(new Cn(.24,.08,10,20),"#ffc531",0,.35,0),f.tor=0,f.add(tt,"#ffc531",0,-.2,0,[0,0,0],[.075,.7,.075]);for(let R of[-.28,-.48])f.add(st,"#ffc531",.15,R,0,[0,0,0],[.22,.1,.1])}let v=f.mesh();return Ct(v,K[0],K[2],K[1]),v.scale.setScalar(1.3),{x:K[0],s:K[1],y:K[2],m:v,on:!0}})(),be="#fff4df",Ge="#ecd6b8",_e="#c9773f",He=new Me,hn=new Me,Ls=new Me,ar=[],gn=new Me,sn=new Me,Ke=new Me,Yi=new Me;gn.add(sn);{let f=new U(.028);f.add(D,be,0,.8,.05,[0,0,0],[.43,.41,.6]);for(let[V,it,ut,yt]of[[0,1.06,-.22,.2],[.26,.98,.42,.17],[-.27,.98,.42,.17],[.3,.95,-.1,.17],[0,.98,.56,.18]])f.add(D,be,V,it,ut,[0,0,0],[yt,yt*.85,yt]);f.nl(D,_e,-.17,1,.16,[0,0,0],[.28,.235,.32]),f.nl(D,_e,.33,.82,.3,[0,0,0],[.13,.19,.2]),f.nl(D,Ge,0,.58,.05,[0,0,0],[.34,.21,.5]),f.add(D,be,0,1.1,.68,[.7,0,0],[.1,.2,.1]),f.add(tt,be,0,1.02,-.46,[-.5,0,0],[.19,.5,.19]),f.tor=1,f.add(new Cn(.23,.06,8,18),"#e23c3c",0,1.04,-.5,[1.1,0,0]),f.tor=0,f.add(D,"#ffc531",0,.82,-.72,[0,0,0],[.12,.13,.12]),f.nl(D,"#c9861b",0,.71,-.74,[0,0,0],[.05,.05,.05]),sn.add(f.mesh());let v=new U(.026);v.add(D,be,0,.12,0,[0,0,0],[.34,.35,.33]),v.nl(D,_e,-.17,.18,-.12,[0,0,0],[.2,.25,.235]),v.add(D,"#f9d9c2",0,-.08,-.27,[0,0,0],[.33,.2,.24]);let R=new U(.026),I=new U(.026),z=new U(.02);R.nl(st,"#2a1830",0,-.15,-.485,[0,0,0],[.2,.025,.03]);for(let V of[-1,1]){v.nl(D,"#2a1830",V*.1,-.02,-.485,[0,0,0],[.032,.045,.025]),R.nl(D,"#2a1830",V*.11,-.135,-.48,[0,0,0],[.02,.03,.02]),R.add(D,"#fff9d6",V*.175,.2,-.25,[0,0,0],[.155,.155,.13]),R.nl(D,"#2a1830",V*.17,.165,-.365,[0,0,0],[.06,.04,.025]),I.add(D,"#fffdf0",V*.2,.26,-.26,[0,0,0],[.2,.235,.14]),I.nl(D,"#2a1830",V*.17,.24,-.395,[0,0,0],[.038,.045,.02]),I.nl(st,"#2a1830",V*.21,.55,-.3,[0,0,-V*.45],[.24,.05,.05]),z.nl(D,V<0?"#b9672f":"#f2dfc0",V*.175,.2,-.25,[0,0,0],[.16,.16,.13]),z.nl(new Cn(.1,.021,8,16,Math.PI),"#2a1830",V*.175,.215,-.375,[0,0,Math.PI]),z.nl(D,"#f59a8a",V*.27,.02,-.4,[0,0,0],[.075,.045,.03]),v.add(D,V<0?_e:be,V*.47,.1,.04,[0,0,-V*.35],[.22,.1,.1]),v.nl(D,"#f0a79a",V*.48,.09,-.03,[0,0,-V*.35],[.15,.055,.05]);for(let it=0;it<9;it++){let ut=it/8,yt=.1*(1-ut*.72);v.add(D,it%2?"#a98d74":"#8f7460",V*(.13+Math.sin(ut*1.5)*.42),.42+Math.sin(ut*2)*.3,.02+ut*.06,[0,0,0],[yt,yt,yt])}}for(let[V,it]of[[0,.47],[-.12,.42],[.12,.42]])v.add(D,"#fffaf0",V,it,-.13,[0,0,0],[.1,.09,.1]);v.add(ht,Ge,0,-.34,-.27,[Math.PI,0,0],[.08,.26,.08]),I.add(D,"#6d1830",0,-.17,-.43,[0,0,0],[.15,.13,.09]),I.nl(st,"#ffffff",0,-.085,-.505,[0,0,0],[.15,.05,.03]),I.nl(D,"#f0707a",0,-.235,-.485,[0,0,0],[.08,.045,.04]),z.nl(new Cn(.13,.02,8,18,Math.PI),"#2a1830",0,-.1,-.5,[0,0,Math.PI]);for(let[V,it]of[[R,He],[I,hn],[z,Ls]])it.add(V.mesh()),Ke.add(it);for(let V=0;V<4;V++){let it=new U(.015);it.add(D,"#7fd4f5",0,0,0,[0,0,0],[.05,.075,.045]),it.add(ht,"#7fd4f5",0,.085,0,[0,0,0],[.036,.1,.036]);let ut=it.mesh(!1);ar.push(ut),hn.add(ut)}Ke.add(v.mesh());let G=new Wi(1,20,8,0,Math.PI*2,0,Math.PI*.47),H=new U(-1);for(let V of[-1,1])H.add(G,"#2a1830",V*.175,.192,-.25,[-.1,0,0],[.17,.17,.146]),H.add(G,V<0?"#a85d2e":"#e3c9a6",V*.175,.212,-.25,[-.1,0,0],[.178,.178,.156]);Yi.add(H.mesh()),Ke.add(Yi),Ke.position.set(0,1.3,-.62),sn.add(Ke)}let Ds=[[-.22,-.3],[.22,-.3],[-.22,.38],[.22,.38]].map(([f,v])=>{let R=new U(.024);R.add(tt,be,0,-.2,0,[0,0,0],[.11,.42,.11]),R.add(tt,"#4a3440",0,-.44,0,[0,0,0],[.12,.13,.12]);let I=R.mesh();return I.position.set(f,.52,v),sn.add(I),I}),$i=(()=>{let f=new U(.03);return f.add(D,be,0,0,0),f.nl(D,_e,-.45,.55,.35,[0,0,0],[.52,.5,.5]),f.nl(D,_e,.6,-.2,.45,[0,0,0],[.42,.46,.42]),f.nl(D,Ge,0,-.3,-.1,[0,0,0],[.8,.72,.8]),f.mesh()})();sn.add($i),y.add(gn),gn.scale.setScalar(1.05);let rn=new Me,Zi=new Me,w=new Me,W=new Me;{let f=new U(.03),v="#f6c19b";f.add(new Rn(.34,.5,.62,20),"#5a3f86",0,.52,0),f.nl(new Rn(.485,.5,.05,20),"#ffd84a",0,.28,0);for(let G of[-1,1])f.add(D,"#7b2d3e",G*.2,.1,-.1,[0,0,0],[.16,.1,.24]);f.add(D,"#3f9c8f",0,1.15,0,[0,0,0],[.46,.46,.37]);for(let G of[.95,1.13,1.31])f.nl(D,"#ffd84a",0,G,-.375,[0,0,0],[.035,.035,.02]);f.add(D,"#3f9c8f",-.47,1.08,-.04,[0,0,-.5],[.12,.32,.12]),f.add(D,v,-.62,.82,-.08,[0,0,0],[.11,.11,.11]),rn.add(f.mesh());let R=new U(.03);R.add(D,"#c42a6e",0,.02,.06,[0,0,0],[.45,.47,.4]),R.add(D,"#c42a6e",0,-.42,-.12,[0,0,0],[.15,.11,.12]),R.add(D,v,0,0,-.13,[0,0,0],[.34,.36,.29]);for(let G=0;G<13;G++){let H=G/13*6.283;for(let V=0;V<4;V++){let it=V*1.57;R.nl(D,G%2?"#ffffff":"#ffe08a",Math.cos(H)*.4+Math.cos(it)*.035,.04+Math.sin(H)*.41+Math.sin(it)*.035,-.13+G%3*.04,[0,0,0],[.035,.035,.03])}}for(let G of[-1,1])R.nl(new Cn(.075,.02,8,14,Math.PI),"#2a1830",G*.13,.06,-.4,[0,0,0]),R.nl(st,"#7a4a35",G*.14,.2,-.385,[0,0,-G*.15],[.15,.035,.03]),R.nl(D,"#f08f7a",G*.21,-.07,-.37,[0,0,0],[.07,.05,.04]);R.add(D,"#eda27c",0,-.02,-.43,[0,0,0],[.075,.07,.06]),R.nl(new Cn(.1,.02,8,14,Math.PI),"#2a1830",0,-.11,-.41,[0,0,Math.PI]),R.nl(D,"#5c3322",-.19,-.17,-.36,[0,0,0],[.022,.022,.02]),Zi.add(R.mesh()),Zi.position.y=1.85,rn.add(Zi);let I=new U(.026);I.add(D,"#3f9c8f",0,-.04,-.22,[1.25,0,0],[.12,.34,.12]),I.add(D,v,0,-.02,-.55,[0,0,0],[.11,.11,.11]),I.add(tt,"#ffffff",0,.1,-.72,[0,0,0],[.42,.05,.42]);for(let[G,H,V]of[[-.15,.2,-.62],[.14,.2,-.62],[0,.2,-.82],[0,.34,-.7]])I.add(D,"#5f8f35",G,H,V,[0,.3,0],[.2,.09,.1]);w.add(I.mesh()),w.position.set(.34,1.25,0),rn.add(w);let z=new U(.03);z.add(tt,"#d63d3d",0,0,-.85,[0,0,0],[.56,.6,.56]),z.add(tt,"#fff3df",0,.3,-.85,[0,0,0],[.6,.07,.6]);for(let G=0;G<9;G++){let H=G*.698;z.nl(D,"#ffffff",Math.cos(H)*.56,-.03,-.85+Math.sin(H)*.56,[0,0,0],[.055,.055,.055])}for(let G=0;G<9;G++){let H=G*.9,V=G<6?.33:.12;z.add(D,"#5f8f35",Math.cos(H)*V,.38+(G<6?0:.14),-.85+Math.sin(H)*V,[0,H,0],[.23,.1,.11])}for(let G of[-1,1])z.add(st,"#2a1830",G*.64,.12,-.85,[0,0,0],[.16,.09,.26]),z.add(D,"#3f9c8f",G*.56,-.02,-.32,[1.35,0,G*.1],[.13,.42,.13]),z.add(D,v,G*.64,.06,-.74,[0,0,0],[.12,.12,.12]);W.add(z.mesh()),W.position.y=1.16,rn.add(W)}rn.scale.setScalar(1.08),y.add(rn);let J=new Me,j=new Me,$=new Me,At=new Me,Ut=new Me,Vt=new Me,$t=new Me;J.add(j);let ee="#f0b184",Kt,jt;{let f=new U(.03);f.add(D,"#8a4b32",0,1.22,0,[0,0,0],[.46,.5,.34]),f.nl(D,"#8fc7e8",0,1.22,-.05,[0,0,0],[.17,.49,.335]);for(let H of[-.07,.07])f.nl(D,"#6dabd2",H,1.22,-.06,[0,0,0],[.016,.47,.335]);for(let H of[1.05,1.25,1.43])f.nl(D,"#2a1830",0,H,-.385+(H>1.4?.04:0),[0,0,0],[.026,.026,.02]);f.add(tt,"#ffffff",0,.82,0,[0,0,0],[.4,.22,.31]);for(let H of[-1,1])f.add(tt,"#ffffff",H*.2,.66,0,[0,0,0],[.21,.26,.25]);for(let H=0;H<10;H++){let V=H/10*6.283;f.nl(D,"#ee3f5c",Math.cos(V)*.4,.84,Math.sin(V)*.31,[0,0,0],[.05,.05,.05])}for(let H of[-1,1])for(let V=0;V<6;V++){let it=V/6*6.283+.5;f.nl(D,"#ee3f5c",H*.2+Math.cos(it)*.205,.66,Math.sin(it)*.245,[0,0,0],[.045,.045,.045])}j.add(f.mesh());let v=new U(.03);v.add(D,ee,0,0,0,[0,0,0],[.36,.42,.34]);for(let H of[-1,1])v.add(D,ee,H*.37,-.02,.03,[0,0,0],[.09,.12,.07]),v.nl(D,"#e8e4ea",H*.31,.1,.06,[0,0,0],[.08,.14,.16]),v.add(D,"#f4f1f5",H*.23,-.13,-.33,[0,0,H*.28],[.27,.1,.1]);v.add(D,"#e08c66",0,-.01,-.39,[0,0,0],[.13,.12,.12]),$.add(v.mesh());let R=new U(.024);for(let H of[-1,1])R.add(D,"#ffffff",H*.15,0,0,[0,0,0],[.14,.17,.1]),R.nl(D,"#2a1830",H*.14,-.01,-.095,[0,0,0],[.035,.045,.02]);At.add(R.mesh()),At.position.set(0,.14,-.28),$.add(At);let I=new U(.02);for(let H of[-1,1])I.nl(new Cn(.095,.022,8,16,Math.PI),"#2a1830",H*.15,.12,-.345,[0,0,Math.PI]),I.nl(D,"#ee8f72",H*.26,-.02,-.25,[0,0,0],[.07,.05,.04]);I.nl(new Cn(.11,.022,8,16,Math.PI),"#2a1830",0,-.235,-.335,[0,0,Math.PI]),$t.add(I.mesh(!1)),$.add($t);let z=new U(.02);z.add(D,"#6d1830",0,0,0,[0,0,0],[.15,.17,.08]),z.nl(D,"#f0707a",0,-.08,-.05,[0,0,0],[.09,.06,.05]),Ut.add(z.mesh()),Ut.position.set(0,-.3,-.25),$.add(Ut);let G=new U(.03);G.add(D,"#5b6b54",0,.04,.02,[0,0,0],[.43,.19,.42]);for(let H of[-.2,0,.2])G.nl(D,"#46543f",H,.05,.02,[0,0,0],[.015,.185-Math.abs(H)*.1,.415-Math.abs(H)*.2]),G.nl(D,"#46543f",0,.05,.02+H,[0,0,0],[.42-Math.abs(H)*.2,.185-Math.abs(H)*.1,.015]);G.add(D,"#46543f",0,-.03,-.36,[.15,0,0],[.28,.045,.17]),Vt.add(G.mesh()),Vt.position.y=.33,$.add(Vt),$.position.y=1.98,j.add($),Kt=[-1,1].map(H=>{let V=new U(.026);V.add(D,"#8fc7e8",0,-.27,0,[0,0,0],[.115,.34,.115]),V.add(D,ee,0,-.64,0,[0,0,0],[.125,.13,.12]);let it=V.mesh();return it.position.set(H*.41,1.5,0),j.add(it),it}),jt=[-1,1].map(H=>{let V=new U(.024);V.add(tt,ee,0,-.2,0,[0,0,0],[.085,.36,.085]),V.add(tt,"#ffffff",0,-.38,0,[0,0,0],[.1,.14,.1]),V.add(D,"#33303f",0,-.5,-.07,[0,0,0],[.13,.09,.21]);let it=V.mesh();return it.position.set(H*.19,.6,0),j.add(it),it})}y.add(J),J.scale.setScalar(1.06);let at={x:0,y:0,s:0,role:"",fly:0,vy:0,vx:0,rot:Math.PI,run:0,seen:!1},je=[],Ee=Qt.map(([f,v,R])=>{let I=new U(.03);for(let G=0;G<8;G++){let H=G/7,V=.2*(1-H*.85);I.add(D,"#e8271c",Math.sin(H*1.7)*.22-.1,.28-H*.72,0,[0,0,0],[V,V*1.1,V])}I.add(D,"#3f8f3a",-.1,.42,0,[0,0,0],[.17,.07,.17]),I.add(tt,"#3f8f3a",-.07,.55,0,[0,0,-.3],[.04,.2,.04]),I.nl(D,"#ff9a8c",-.17,.22,-.17,[0,0,.2],[.035,.1,.03]);let z=I.mesh();return Ct(z,f,R+1.05,v),z.scale.setScalar(1.25),{x:f,s:v,y:R,m:z,on:!0}}),an=new Ne(new ma(.52,20),new ri({color:"#3a2413",transparent:!0,opacity:.38,depthWrite:!1}));an.rotation.x=-Math.PI/2,y.add(an);let ye=Jt[0].m.clone();ye.scale.setScalar(.6),y.add(ye);let se=160,Pn=new tr(st,new Rs,se);Pn.frustumCulled=!1,y.add(Pn);let Re=Array.from({length:se},()=>({t:0,x:0,y:0,s:0,vx:0,vy:0,vs:0,r:0,z:.1})),bn=0;for(let f=0;f<se;f++)Pn.setColorAt(f,b.set("#fff"));function xe(f,v,R,I,z,G=5,H=.2,V=4){for(let it=0;it<I;it++){let ut=Re[bn];ut.t=ut.l=.4+Math.random()*.45,ut.x=f,ut.y=v,ut.s=R,ut.vx=(Math.random()-.5)*G*2,ut.vs=(Math.random()-.3)*G*2,ut.vy=Math.random()*V+1,ut.z=H*(.5+Math.random()),ut.r=Math.random()*6,Pn.setColorAt(bn,b.set(z[it%z.length])),bn=(bn+1)%se}Pn.instanceColor.needsUpdate=!0}let Ot,Qe,Be;function Bn(){if(Ot){Ot.resume();return}try{Ot=t.AC||(t.AC=new(window.AudioContext||window.webkitAudioContext)),Ot.resume(),Qe=Ot.createGain(),Qe.gain.value=t.sessiz?0:.5,Qe.connect(Ot.destination),Be=Ot.createBuffer(1,Ot.sampleRate*.5,Ot.sampleRate);let f=Be.getChannelData(0);for(let v=0;v<f.length;v++)f[v]=Math.random()*2-1;ci=Ot.currentTime+.1}catch{}}function ze(f,v,R,I="square",z=.2,G=0){if(!Ot)return;let H=G||Ot.currentTime,V=Ot.createOscillator(),it=Ot.createGain();V.type=I,V.frequency.setValueAtTime(f,H),V.frequency.exponentialRampToValueAtTime(v,H+R),it.gain.setValueAtTime(z,H),it.gain.exponentialRampToValueAtTime(.001,H+R),V.connect(it).connect(Qe),V.start(H),V.stop(H+R)}function ke(f,v,R=.4,I=0){if(!Ot)return;let z=I||Ot.currentTime,G=Ot.createBufferSource(),H=Ot.createBiquadFilter(),V=Ot.createGain();G.buffer=Be,H.type="bandpass",H.frequency.value=v,V.gain.setValueAtTime(R,z),V.gain.exponentialRampToValueAtTime(.001,z+f),G.connect(H).connect(V).connect(Qe),G.start(z),G.stop(z+f)}function zn(){if(!Ot)return;let f=Ot.currentTime,v=Ot.createOscillator(),R=Ot.createOscillator(),I=Ot.createGain(),z=Ot.createBiquadFilter(),G=Ot.createGain();v.type="sawtooth",v.frequency.setValueAtTime(430,f),v.frequency.linearRampToValueAtTime(340,f+.55),R.frequency.value=17,I.gain.value=38,R.connect(I).connect(v.frequency),z.type="bandpass",z.frequency.value=1150,z.Q.value=1.6,G.gain.setValueAtTime(.001,f),G.gain.linearRampToValueAtTime(.4,f+.05),G.gain.exponentialRampToValueAtTime(.001,f+.6),v.connect(z).connect(G).connect(Qe),v.start(f),R.start(f),v.stop(f+.62),R.stop(f+.62)}function oi(f=.7){if(!Ot)return;let v=Ot.currentTime,R=Ot.createOscillator(),I=Ot.createOscillator(),z=Ot.createGain(),G=Ot.createBiquadFilter(),H=Ot.createGain();R.type="sawtooth",R.frequency.setValueAtTime(165,v),R.frequency.linearRampToValueAtTime(235,v+f*.3),R.frequency.linearRampToValueAtTime(150,v+f),I.frequency.value=7,z.gain.value=12,I.connect(z).connect(R.frequency),G.type="bandpass",G.frequency.setValueAtTime(520,v),G.frequency.linearRampToValueAtTime(760,v+f*.4),G.Q.value=2,H.gain.setValueAtTime(.001,v),H.gain.linearRampToValueAtTime(.5,v+.07),H.gain.exponentialRampToValueAtTime(.001,v+f),R.connect(G).connect(H).connect(Qe),R.start(v),I.start(v),R.stop(v+f),I.stop(v+f)}let Ce={pep:()=>{ke(.5,1500,.35),ze(180,760,.5,"sawtooth",.12),ze(90,380,.5,"triangle",.3)},jump:()=>ze(260,620,.16,"triangle",.3),ram:()=>{ke(.16,700,.35),ze(190,90,.16,"sawtooth",.12)},crate:()=>{ke(.2,420,.9),ze(150,60,.14,"square",.2)},simit:()=>{let f=[0,2,4,7,9,12][Ta%6];Ta++,Aa=1,ze(620*2**(f/12),640*2**(f/12),.11,"triangle",.24)},bell:()=>{for(let f of[880,1320,2210])ze(f,f*.99,1.1,"sine",.17)},drum:()=>{ze(190,60,.35,"sine",.9),ke(.08,1200,.3)},hit:()=>{ze(320,70,.35,"sawtooth",.25)},goose:()=>{ze(520,300,.12,"sawtooth",.2),Ot&&ze(480,260,.16,"sawtooth",.2,Ot.currentTime+.13)},win:()=>{[0,4,7,12,7,12].forEach((f,v)=>Ot&&ze(440*2**(f/12),440*2**(f/12),.28,"triangle",.3,Ot.currentTime+v*.13))}},ci=0,Ea=0,Ta=0,Aa=0,Hh=[0,-1,1,4,5,4,1,0,-1,5,-1,7,5,4,5,4,1,-1,7,-1,8,7,5,4,5,7,-1,4,5,4,1,0,1,0,-1,-1];function Wh(){if(!(!Ot||Ot.state!=="running"||Bt!=="play"))for(ci<Ot.currentTime-.3&&(ci=Ot.currentTime+.05);ci<Ot.currentTime+.15;){let f=Se?.135:.165,v=Ea%9;v===0||v===4?ze(120,50,.2,"sine",.42,ci):(v===2||v===6||v===7)&&ke(.05,2600,.16,ci);let R=Hh[Ea%36];R>=0&&ze(293.7*2**((R+(Se?2:0))/12),293.7*2**((R+(Se?2:0))/12)*1.003,f*1.5,"sawtooth",.045,ci),ci+=f,Ea++}}let _={x:0,y:0,s:0,vx:0,vy:0,vs:0,gr:!0,coy:0,buf:0,ram:0,rcd:0,airRam:!0,face:0,shield:!1,boost:0,fat:0,ball:0,fv:0,roll:0,aim:0,key:!1,inv:0,sq:0,run:0,dx:0,ds:1},Bt="menu",Se=!1,Fe=0,li=0,Ji=0,hi=0,Xn=0,Ai=0,ui=0,Sn=null,qe=0,Ki=0,Te=0,oe=0,Ye=0,_g=0,qt={x:0,y:0,jump:!1,jumpHeld:!1,ram:!1,tgt:0,brake:!1},un=!0;try{un=localStorage.keci_mod!=="klasik"}catch{}let qn=(f,v)=>{let R=-99;for(let I of Pt)v>=I[0]&&v<=I[1]&&Math.abs(f)<=I[2]+.2&&(R=Math.max(R,I[3]));return R},bc=(f,v)=>Dt.find(R=>Math.abs(f-R.x)<R.hw+.2&&Math.abs(v-R.s)<R.hl+.15),Ra=(f,v)=>Math.max(qn(f,v),qn(f,v-.22),qn(f,v+.22),bc(f,v)?0:-99);function Ca(){Sn={c:Ft.map(f=>f.on),g:he.map(f=>f.on),s:xt.map(f=>f.on),n:Jt.map(f=>f.on),t:Wt.map(f=>f.on),p:Ee.map(f=>f.on),d:ge.map(f=>f.on),k:Yt.on,tb:Mt.map(f=>f.on),got:Xn,broke:Ai}}function Sc(){Ft.forEach((f,v)=>{f.on=Sn.c[v],f.y=f.y0,f.vy=0,f.m.visible=f.on}),he.forEach((f,v)=>{f.on=Sn.g[v],f.fly=0,f.m.visible=f.on,f.m.rotation.set(0,0,0),f.m.position.set(f.x,f.y,-f.s)}),xt.forEach((f,v)=>f.on=Sn.s[v]),Jt.forEach((f,v)=>{f.on=Sn.n[v],f.m.visible=f.on}),Wt.forEach((f,v)=>{f.on=Sn.t[v],f.m.visible=f.on}),Ee.forEach((f,v)=>{f.on=Sn.p[v],f.m.visible=f.on}),ge.forEach((f,v)=>{f.on=Sn.d[v],f.m.visible=f.on}),Mt.forEach((f,v)=>{f.on=Sn.tb[v],f.m.visible=f.on}),Yt.on=Sn.k,Yt.m.visible=Yt.on,_.key=!Yt.on,Xn=Sn.got,Ai=Sn.broke,Ri()}function or(){at.role="",_.boost=_.ball=_.fat=_.aim=0,at.flat=0,Ia=0,je.length=0,qt.tgt=0,qt.brake=!1,Object.assign(_,{x:0,y:Ra(0,ui)+.02,s:ui,vx:0,vy:0,vs:0,ram:0,rcd:0,inv:1.5,gr:!0,sq:0,dx:0,ds:1,face:0,buf:0}),Se=ui>St,Fe=ui-13,N.visible=i===1&&Se,li=Se?1:0,qe=0,gn.visible=!0,hr="",ru()}function Xh(){Ft.forEach(f=>f.on=!0),he.forEach(f=>f.on=!0),xt.forEach(f=>f.on=!0),Jt.forEach(f=>f.on=!0),Wt.forEach(f=>f.on=!0),Ee.forEach(f=>f.on=!0),ge.forEach(f=>f.on=!0),Yt.on=!0,Mt.forEach(f=>f.on=!0),me.forEach(f=>f.on=!1),Xn=Ai=hi=Ji=0,ui=0,_.shield=!1,Ca(),Sc(),or()}function cr(f){qe||Bt!=="play"||(hi++,qe=.85,Te=.5,_.shield=!1,Ce.hit(),zn(),f||xe(_.x,_.y+.8,_.s,22,["#fffaf0","#f1e6d3","#d63d3d"],5,.22,6),gn.visible=!1,Ri())}function lr(){_.inv>0||qe||_.ball>0||(_.shield?(_.shield=!1,_.inv=1.4,Te=.3,Ce.hit(),xe(_.x,_.y+1.2,_.s,12,["#1746a8","#fff","#58b8ee"],4,.15),_.vy=6,Ri()):cr())}function Pa(f){f.on=!1,f.m.visible=!1,Ai++,xe(f.x,f.y+.5,f.s,11,f.kd?["#d97a45","#b85c2e","#fff3df","#1f8f8a"]:["#c98743","#8a5426","#e0a765"],4.5,.28,6),Ce.crate(),Te=Math.max(Te,.16),Ki=.035,Ri()}function wc(f,v){f.fly=.01,f.on=!1,f.vx=_.x<f.x?4:-4,f.up=v?3:11,xe(f.x,f.y+.7,f.s,10,["#fff","#f3f3ee"],3,.14,4),Ce.goose(),Te=Math.max(Te,.15),Ki=.04}let qh=()=>Se?"run":i===1?_.s<20?"selam":_.s<150?"b1":"b2":_.s<60?"selam":"b1",Yh=f=>{for(let v=1;v<Pt.length;v++)if(f>Pt[v-1][1]-1&&f<Pt[v][0]+1&&Pt[v][0]>St)return Math.sin((f-Pt[v-1][1]+1)/(Pt[v][0]-Pt[v-1][1]+2)*Math.PI)*1.7;return 0};function $h(f){let v=qh();if(v!==at.role){at.role=v,at.fly=at.flat=0,at.seen=!1;let I=(i===1?{selam:[2.1,5.5],b1:[0,124],b2:[0,245],run:[_.x,Fe+5]}:{selam:[-2.1,5.5],b1:[0,142],run:[_.x,_.s-4]})[v];at.x=I[0],at.s=I[1],at.y=0,at.rot=v==="run"?0:Math.PI}if(at.fly>0){at.fly+=f,at.x+=at.vx*f,at.s+=9*f,at.vy-=20*f,at.y+=at.vy*f;return}if(at.flat>0){at.flat-=f;return}if(v==="run"){je[Math.round(_.s*4)]=[_.x,_.y],at.s=i===1?c(at.s+Math.max(5,8.2+(_.s-5-at.s)*1.4)*f,Fe+3.5,_.s-2.4):c(at.s+Math.max(5,8.2+(_.s-2.7-at.s)*3)*f,Fe+2.8,_.s-1.9);let I=je[Math.round(at.s*4)];at.x=l(at.x,I?I[0]:_.x,1-Math.exp(-9*f)),at.y=l(at.y,I?I[1]:Math.max(0,qn(0,at.s)),1-Math.exp(-18*f)),at.run+=f*17;return}let R=at.s-_.s;if(v==="selam"){at.rot=l(at.rot,R>0?Math.PI:.15,1-Math.exp(-7*f)),R<0&&!at.seen&&(at.seen=!0,Bt==="play"&&oi(.8));return}if(R>0&&R<13){at.seen||(at.seen=!0,oi(.5));let I=c(_.x*.7-at.x,-1,1)*1.7*f;at.x+=I,at.run+=Math.abs(I)*7}R<-.5&&(at.rot=l(at.rot,0,1-Math.exp(-7*f))),!qe&&Math.abs(R)<(_.ball>0?1.5:.85)&&Math.abs(at.x-_.x)<(_.ball>0?1.6:.95)&&_.y<at.y+1.9&&(_.ball>0?(at.flat=2.6,Te=.4,Ki=.06,oi(.9),Ce.drum(),xe(at.x,.4,at.s,12,["#ee3f5c","#fff","#8fc7e8"],4,.16,4),wn("Amca yufka oldu!")):_.ram>0||_.boost>0?(at.fly=.01,at.vy=11,at.vx=_.x<=at.x?2.5:-2.5,Te=.35,Ki=.06,oi(1.1),Ce.crate(),xe(at.x,at.y+1.3,at.s,16,["#ee3f5c","#fff","#8fc7e8"],4,.18,6),wn("Amca uçtu!")):_.inv<=0&&(_.shield||wn("Amca yakaladı!"),lr()))}function Zh(){if(!Ot)return;let f=Ot.currentTime,v=Ot.createOscillator(),R=Ot.createOscillator(),I=Ot.createGain(),z=Ot.createBiquadFilter(),G=Ot.createGain();v.type="sawtooth",v.frequency.setValueAtTime(95,f),v.frequency.linearRampToValueAtTime(125,f+.2),v.frequency.linearRampToValueAtTime(62,f+.75),R.type="square",R.frequency.value=27,I.gain.value=22,R.connect(I).connect(v.frequency),z.type="bandpass",z.frequency.setValueAtTime(620,f),z.frequency.linearRampToValueAtTime(880,f+.25),z.frequency.linearRampToValueAtTime(480,f+.75),z.Q.value=1.3,G.gain.setValueAtTime(.001,f),G.gain.linearRampToValueAtTime(.8,f+.05),G.gain.setValueAtTime(.8,f+.5),G.gain.exponentialRampToValueAtTime(.001,f+.8),v.connect(z).connect(G).connect(Qe),v.start(f),R.start(f),v.stop(f+.82),R.stop(f+.82)}let Ia=0;function Jh(){for(let f of Mt)if(f.on){if(Se&&f.s<Fe+1.6){f.on=!1,f.m.visible=!1,xe(f.x,.8,f.s,16,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.24,7),Ce.crate();continue}Math.abs(f.s-_.s)<f.hd+.35&&Math.abs(f.x-_.x)<f.hw+.32&&_.y<f.h&&(_.ball>0||_.boost>0?(f.on=!1,f.m.visible=!1,xe(f.x,.8,f.s,20,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.26,7),Ce.crate(),Te=.25):lr())}}function Ec(f){oe+=f;for(let k of Dt){let wt=k.x;k.x=Math.sin(oe*1.15+k.ph)*1.5,k.d=k.x-wt}for(let k of Ft)if(k.on&&k.y0>0&&Math.abs(k.s-_.s)<30){let wt=k.y0>0?-99:0;wt=qn(k.x,k.s);for(let De of Ft)De!==k&&De.on&&De.s===k.s&&De.x===k.x&&De.y<k.y&&(wt=Math.max(wt,De.y+1.1));k.y>wt+.001?(k.vy-=28*f,k.y=Math.max(wt,k.y+k.vy*f)):k.vy=0}for(let k of he)if(k.on){let wt=k.x;k.x=k.x0+Math.sin(oe*1.3+k.ph)*k.a,k.dir=k.x-wt}else k.fly>0&&k.fly<1.4&&(k.fly+=f,k.m.position.x+=k.vx*f,k.m.position.z-=12*f,k.m.position.y+=k.up*f,k.up-=20*f,k.m.rotation.x-=14*f,k.fly>=1.4&&(k.m.visible=!1));if(Bt==="menu"&&(at.x=-1.5,at.s=-.9,at.y=0,at.rot=Math.PI*0),Bt!=="play")return;if(qe){qe-=f,qe<=0&&(Sc(),or());return}if(Ji+=f,$h(f),qe)return;_.boost=Math.max(0,_.boost-f);let v=_.boost>0,R=_.ball>0;_.ball=Math.max(0,_.ball-f),R&&!_.ball&&(_.fat=0,_.inv=Math.max(_.inv,.5),Zh(),Te=.3,xe(_.x,_.y+1.3,_.s+1.2,14,["#b8e06a","#e6f5b8","#8fbf4d"],2.4,.3,2),wn("Geeeğk!"));let I=_.ball>0,z=v||I;if(Jh(),qe)return;_.inv-=f,_.rcd-=f,_.buf-=f,_.coy-=f,qt.jump&&(_.buf=.15,qt.jump=!1);let G=qt.x,H=qt.y;Se&&(G=-G,H=1);let V=un?0:Math.min(1,Math.hypot(G,H)),it=v?12.4:I?9:Se?8.2:_.fat?7:7.6,ut=G*it,yt=H*it;if(Se&&(ut=G*7,yt=it),un){qt.tgt=c(qt.tgt+G*7*f,-2.9,2.9);let k=qt.tgt-_.x;if(ut=c(k*11,v?-12:-8.5,v?12:8.5),yt=qt.brake&&!Se&&!z?0:Se||z?it:_.fat?6.9:7.3,H=yt?1:0,_.dx=0,_.ds=1,Math.abs(k)>.25){let wt=Math.hypot(ut,7.3);_.dx=ut/wt*.8,_.ds=Math.sqrt(1-_.dx*_.dx)}yt&&!z&&_.rcd<=0&&_.ram<=0&&(Ft.some(wt=>wt.on&&wt.s>_.s&&wt.s-_.s<2.1&&Math.abs(wt.x-_.x)<1&&_.y<wt.y+1&&_.y+1.3>wt.y)||he.some(wt=>wt.on&&!wt.cart&&wt.s>_.s&&wt.s-_.s<2.3&&Math.abs(wt.x-_.x)<1.5&&Math.abs(wt.y-_.y)<1))&&(qt.ram=!0)}if(!un&&(V>.12||Se)){let k=Math.hypot(ut,yt)||1;_.dx=ut/k,_.ds=yt/k}if(_.aim&&(_.gr?_.aim=0:yt=_.aim),qt.ram&&(qt.ram=!1,!I&&!_.aim&&_.rcd<=0&&(_.gr||_.airRam)&&(_.ram=.3,_.rcd=un?.36:.5,_.gr||(_.airRam=!1,_.vy=Math.max(_.vy,1.5)),Ce.ram(),xe(_.x,_.y+.2,_.s,6,["#f3e2c0","#fff"],2,.16,2))),_.ram>0)_.ram-=f,_.vx=_.dx*(Se?11.5:13.5),_.vs=_.ds*(Se?11.5:13.5);else{let k=1-Math.exp(-(_.gr?16:9)*f);_.vx=l(_.vx,ut,k),_.vs=l(_.vs,yt,k)}_.buf>0&&_.coy>0&&(_.vy=10.6,_.gr=!1,_.coy=0,_.buf=0,_.sq=.22,_.cut=!0,Ce.jump(),xe(_.x,_.y+.1,_.s,5,["#f3e2c0"],2,.13,1.5)),_.cut&&!un&&!qt.jumpHeld&&_.vy>5&&(_.vy=5,_.cut=!1),_.vy-=(_.vy<0?34:27)*f,_.vy=Math.max(_.vy,-24);let _t=_.gr&&bc(_.x,_.s);_t&&(_.x+=_t.d,qt.tgt+=_t.d);let O=c(_.x+_.vx*f,-2.9,2.9);qn(O,_.s)<=_.y+.3&&(_.x=O);let ot=Math.max(-6,_.s+_.vs*f);qn(_.x,ot+.2*Math.sign(_.vs))<=_.y+.3?_.s=ot:!_.gr&&_.vy<0&&qn(_.x,ot+.2)<=_.y+.85&&_.vs>0&&(_.s=ot+.1,_.y=qn(_.x,ot+.2)+.01,_.vy=0);let gt=_.y;_.y+=_.vy*f;for(let k of Ft){if(!k.on||Math.abs(k.s-_.s)>2.2)continue;let wt=.95-Math.abs(k.x-_.x),De=.95-Math.abs(k.s-_.s),fi=k.y+1.08;if((_.ram>0||z)&&_.y<fi&&_.y+1.3>k.y){let br=k.x-_.x,Sr=k.s-_.s;if(Math.abs(br)<(I?1.5:1.05)&&Math.abs(Sr)<(I?1.8:1.35)&&br*_.dx+Sr*_.ds>-.5){Pa(k);continue}}wt>0&&De>0&&_.y<fi&&_.y+1.3>k.y&&(_.vy<=0&&gt>=fi-.4?(Pa(k),_.y=fi,_.vy=qt.jumpHeld?11:7.5,_.cut=!1,_.sq=.2,_.airRam=!0,_.gr=!1):_.vy>0&&_.y+1.3-k.y<.35?(_.vy=-1,Pa(k)):wt<De?_.x+=k.x>_.x?-wt:wt:_.s+=k.s>_.s?-De:De)}let Rt=Ra(_.x,_.s),Nt=_.gr;if(_.gr=!1,_.vy<=0&&_.y<=Rt+.02&&gt>=Rt-.45&&(_.y=Rt,!Nt&&_.vy<-6&&(_.sq=-.22,xe(_.x,_.y+.1,_.s,5,["#f3e2c0"],2,.12,1.5)),_.vy=0,_.gr=!0,_.coy=.12,_.airRam=!0),_.y<-4.2){Kh(),cr(!0);return}for(let k of It)k.t=Math.max(0,k.t-f*3),Math.hypot(k.x-_.x,k.s-_.s)<1.2&&_.y<k.y+.95&&_.y>k.y-.2&&_.vy<=0&&(_.y=k.y+.9,_.vy=16.2,_.cut=!1,_.gr=!1,_.coy=0,_.airRam=!0,_.sq=.35,k.t=1,Ce.drum());for(let k of he){let wt=(k.cart?1.2:.95)+(I?.5:0),De=(k.cart,1.45);k.on&&Math.abs(k.s-_.s)<1.2&&Math.abs(k.x-_.x)<wt&&_.y<k.y+De&&_.y>k.y-1&&(z||_.ram>0&&!k.cart?(wc(k),k.cart&&(xe(k.x,1.2,k.s,18,["#f08a24","#f59a30","#2f7fb5"],5,.26,7),Ce.crate())):_.vy<-1&&_.y>k.y+(k.cart?.9:.45)?(k.cart||wc(k,!0),_.vy=qt.jumpHeld?11:8,_.cut=!1,_.airRam=!0,_.sq=.2):Math.abs(k.s-_.s)<.85&&lr())}for(let k of kt)if(k.t=Math.max(0,k.t-f*3),_.vy<=0&&_.y<=T+.05&&gt>=T-.55&&Math.abs(_.x-k.x)<1.85&&Math.abs(_.s-k.s)<k.hl+.25){let wt=kt.indexOf(k),De=kt[wt+1],fi=De?De.s:122.6,br=De?T:0,Sr=S/27+Math.sqrt(2*(S*S/54+T-br)/34);_.y=T+.02,_.vy=S,_.gr=!1,_.coy=0,_.cut=!1,_.airRam=!0,_.sq=.32,k.t=1,_.aim=(fi-_.s)/Sr,_.vs=_.aim,Ce.drum()}for(let k of ge)k.on&&_.ball<=0&&Math.hypot(k.x-_.x,k.s-_.s)<1.35&&_.y<2&&(k.on=!1,k.m.visible=!1,_.fat++,_.sq=.3,ze(240+_.fat*90,160+_.fat*90,.16,"sine",.5),ke(.08,900,.3),xe(k.x,1,k.s,6,["#5f8f35","#f4ead0"],2,.14,3),_.fat>=3?(_.ball=4.2,_.ram=0,Te=.35,Ce.drum(),zn(),wn("Top gibi oldu!")):wn(_.fat===1?"Ye yavrum, ye!":"Bir tane daha!"));Yt.on&&Math.hypot(Yt.x-_.x,Yt.s-_.s)<1.6&&Math.abs(Yt.y-_.y-.7)<1.8&&(Yt.on=!1,Yt.m.visible=!1,_.key=!0,Ce.bell(),xe(Yt.x,Yt.y,Yt.s,14,["#ffc531","#fff3b8"],3,.15,4),wn(i===1?"Amcanın pantolonunu yuttu!":"Amcanın anahtarını yuttu!"));for(let k of Wt)k.on&&Math.abs(k.s-_.s)<.75&&Math.abs(k.x-_.x)<1.05&&_.y<k.y+.6&&_.y>k.y-1&&(z?(k.on=!1,k.m.visible=!1,xe(k.x,k.y+.4,k.s,14,["#4c7a3a","#e06a8f","#f3e6c2"],5,.24,6),Ce.crate(),Te=.2):lr());if(!qe){for(let k of xt)k.p!=null&&(k.x=Dt[k.p].x),k.on&&Math.abs(k.s-_.s)<1.25&&Math.abs(k.x-_.x)<1.35&&Math.abs(k.y-_.y-.7)<1.6&&(k.on=!1,k.f=.16,Xn++,Ce.simit(),xe(k.x,k.y,k.s,3,["#ffd36b"],1.5,.09,2),Ri());Aa-=f,Aa<0&&(Ta=0);for(let k of Ee)k.on&&Math.hypot(k.x-_.x,k.s-_.s)<1.25&&Math.abs(_.y-k.y)<2&&(k.on=!1,k.m.visible=!1,_.boost=1.9,Ce.pep(),zn(),Te=.3,xe(k.x,1.2+k.y,k.s,16,["#ff5a1f","#ffc531","#e8271c"],4,.2,5),wn("Acı biber!"));for(let k of Jt)k.on&&Math.hypot(k.x-_.x,k.s-_.s)<1.1&&Math.abs(_.y-k.y)<2&&(k.on=!1,k.m.visible=!1,_.shield=!0,Ce.bell(),wn("Nazar boncuğu bir kez korur"),Ri());for(let k of me)k.t=Math.max(0,k.t-f),!k.on&&_.s>k.s&&(k.on=!0,k.t=2.2,ui=k.s,Ca(),Ce.bell(),xe(k.x,k.y+2.4,k.s,12,["#f0b429","#fff3d6"],3,.13,3),wn("Çan çaldı!"));if(!Se&&_.s>St&&(Se=!0,Fe=_.s-n.ara,N.visible=i===1,Te=.6,zn(),wn("Kaç!",1),oi(.8),at.role=""),Se){let k=_.s-Fe;if(Fe+=c(7.5+(k-n.hedef)*.4,6.6,n.hiz)*f,i===2){let wt=Math.floor(Fe/2.3);wt!==Ia&&(Ia=wt,Te=Math.max(Te,.13),ze(85,42,.16,"sine",.55),xe(0,.15,Fe,4,["#e9cf9f","#fff3df"],2.5,.22,2.5))}Te=Math.max(Te,.05),i===1&&(Te=Math.max(Te,.05)),_.s-Fe<vt+n.pay&&(wn(i===1?"Peynir ezdi!":"Teyze yakaladı!"),cr());for(let wt of Ft)wt.on&&wt.s<Fe+vt*.6&&wt.s>St&&(wt.on=!1,wt.m.visible=!1,xe(wt.x,wt.y+.5,wt.s,5,["#c98743","#8a5426"],4,.25,5));for(let wt of Wt)wt.on&&wt.s<Fe+1.6&&wt.s>St&&(wt.on=!1,wt.m.visible=!1,xe(wt.x,.5,wt.s,8,["#4c7a3a","#e06a8f"],4,.2,5));_.s>lt+1.5&&!qe&&Qh()}}}function Kh(){xe(_.x,-4,_.s,20,["#bff0ff","#fff","#58b8ee"],3,.2,9),ke(.4,900,.5)}let La=!1,Da=!1;function jh(){if(!Ot)return;let f=Ot.currentTime;for(let[v,R,I]of[[700,.9,0],[480,1.1,.12]]){let z=Ot.createBufferSource(),G=Ot.createBiquadFilter(),H=Ot.createGain();z.buffer=Be,z.loop=!0,G.type="bandpass",G.Q.value=1.4,G.frequency.setValueAtTime(v*1.5,f+I),G.frequency.exponentialRampToValueAtTime(v*.6,f+I+R),H.gain.setValueAtTime(.001,f+I),H.gain.linearRampToValueAtTime(.3,f+I+.15),H.gain.exponentialRampToValueAtTime(.001,f+I+R),z.connect(G).connect(H).connect(Qe),z.start(f+I),z.stop(f+I+R)}}function Qh(){La=Da=!1,_.ball=_.fat=_.aim=0,_.boost=0,Bt="win",Pc(),a("br").hidden=a("bj").hidden=!0,a("toast").className="",Ye=0,Te=i===1?.9:.3,N.visible=!1,i===1?xe(0,2.5,lt-2,60,["#f6c431","#ffdf72","#d99a17"],7,.6,9):xe(0,1,lt+1,24,["#fff3df","#e9cf9f"],5,.3,4),Ce.crate(),setTimeout(()=>Bt==="win"&&Ce.win(),n.muzik);let f=[1,Xn===xt.length,hi===0];document.querySelectorAll("#st svg").forEach((R,I)=>R.classList.toggle("on",!!f[I])),a("rA").textContent=_.key?"Bulundu":"Saklı kaldı";let v=e.kaydet(i,{yildiz:f,esya:_.key,sure:Ji});a("rT").textContent=Tc(Ji),a("rS").textContent=Xn+"/"+xt.length,a("rK").textContent=Ai,a("rH").textContent=Xn===xt.length?"Bütün simitler senin!":n.bitis,a("rD").textContent=hi,a("rB").textContent=!v||Ji<v?"Yeni en iyi süren":"En iyi süren "+Tc(v),setTimeout(()=>{Bt==="win"&&(a("end").hidden=!1)},n.kart)}let Tc=f=>Math.floor(f/60)+":"+String(Math.floor(f%60)).padStart(2,"0");function Ri(){a("nS").textContent=Xn+"/"+xt.length,a("nK").textContent=Ai,a("nD").textContent=hi,a("naz").hidden=!_.shield}let Ua;function wn(f,v){let R=a("toast");R.textContent=f,R.className=v?"big on":"on",clearTimeout(Ua),Ua=setTimeout(()=>R.className=v?"big":"",v?1100:1900)}let Us=matchMedia("(pointer:coarse)").matches,hr="",tu=[[-5,6,Us?"Keçi kendi koşar, parmağını kaydırıp yönlendir":"Keçi kendi koşar, sol ve sağ okla yönlendir"],[9,16,"Kasalara ve kazlara kendisi toslar"],[20,30,Us?"Zıplamak için ekrana dokun":"Boşluk tuşuyla zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[152,164,Us?"Durmak için parmağını aşağı çekip tut":"Durmak için aşağı oku basılı tut"],[235,245,"Amcaya yakalanma, yanından geç"],[254,262,"Dikenlerden kaç, boşluklarda zıpla"]],eu=Us?[[-5,8,"Sol tarafta parmağını sürükleyip koş"],[10,16,"Tosla düğmesiyle kasaları kır"],[22,30,"Zıpla düğmesiyle boşluğu aş"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]]:[[-5,8,"Ok tuşlarıyla ya da WASD ile koş"],[10,16,"X ya da Shift ile kasalara tosla"],[22,30,"Boşluk tuşuyla zıpla"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]],Ac=[[-5,5,Us?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[9,21,"Teyzenin dolmalarından üç tane ye"],[54,60,"Zıpla!"],[65,73,"El arabasına toslanmaz, boş taraftan geç"],[88,97,"Tenteler zıplatır, sen sağa sola ayarla"],[124,133,"Üç dolma daha, amcaya sürpriz var"],[263,274,"Yüksek masanın yanından geç"],[281,288,"Alçak sofranın üstünden zıpla"]],nu=i===1?tu:Ac,iu=i===1?eu:Ac;function su(){let f=Bt==="play"&&!qe&&(un?nu:iu).find(R=>_.s>=R[0]&&_.s<=R[1]),v=f?f[2]:"";v!==hr&&(hr=v,v&&(a("hint").textContent=v),a("hint").className=v?"on":"")}function ur(){Bn(),a("br").hidden=a("bj").hidden=un,a("end").hidden=a("pause").hidden=!0,a("ui").hidden=!1,Xh(),Bt="play",zn()}a("again").onclick=ur,a("next").hidden=i!==1,a("next").onclick=()=>e.gec(2),a("evh").onclick=a("pzh").onclick=()=>e.harita(),a("rE").textContent=n.esya,a("mu").classList.toggle("off",!!t.sessiz),a("pz").onclick=()=>fr(),a("res").onclick=()=>{Bn(),a("pause").hidden=!0,Bt="play"},a("rst").onclick=ur;function fr(){Bt==="play"&&(Bt="pause",a("pause").hidden=!1,Pc())}document.addEventListener("visibilitychange",()=>{document.hidden&&fr()},r),a("mu").onclick=()=>{t.sessiz=!t.sessiz,Qe&&(Qe.gain.value=t.sessiz?0:.5),a("mu").classList.toggle("off",t.sessiz),a("mu").setAttribute("aria-label",t.sessiz?"Sesi aç":"Sesi kapat")};let Ci=null,Ns=0,Os=0,dr=a("pad"),Pi=a("ring"),Na=a("nub");function Oa(f){un=f;try{localStorage.keci_mod=f?"rahat":"klasik"}catch{}for(let v of document.querySelectorAll("[data-m]"))v.setAttribute("aria-pressed",String(v.dataset.m==="r"===f));qt.tgt=_.x,qt.brake=!1,a("br").hidden=a("bj").hidden=f,hr=""}for(let f of document.querySelectorAll("#oyun [data-m]"))f.onclick=()=>Oa(f.dataset.m==="r");let Rc=0,Fa=0,xg=0,Cc=0,pr=0,mr=0,gr=0,_r=!1;function Pc(){qt.brake=!1,qt.x=qt.y=0,qt.jumpHeld=!1,Ci=null,Pi.className="",Na.style.transform="";for(let f in Fs)Fs[f]=0}dr.addEventListener("pointerdown",f=>{if(f.preventDefault(),Ci!==null){un&&(qt.jump=!0);return}Ci=f.pointerId;try{dr.setPointerCapture(Ci)}catch{}if(un){Rc=gr=f.timeStamp,Fa=Cc=f.clientX,pr=mr=f.clientY,_r=!1;return}Ns=f.clientX,Os=f.clientY,Pi.style.left=Ns+"px",Pi.style.top=Os+"px",Pi.className="on"}),dr.addEventListener("pointermove",f=>{if(f.pointerId!==Ci)return;if(un){let V=f.timeStamp;qt.tgt=c(qt.tgt+(Se?-1:1)*(f.clientX-Fa)*5.8/Math.min(innerWidth*.48,230),-2.9,2.9),Fa=f.clientX,!_r&&mr-f.clientY>30&&(qt.jump=!0,_r=!0,pr=mr=f.clientY,gr=V),V-gr>170&&(gr=V,mr=f.clientY,_r=!1),qt.brake=f.clientY-pr>42;return}let v=f.clientX-Ns,R=f.clientY-Os,I=Math.hypot(v,R),z=46;I>z&&(I>z*1.5&&(Ns+=v*(1-z*1.5/I),Os+=R*(1-z*1.5/I),Pi.style.left=Ns+"px",Pi.style.top=Os+"px"),v*=z/I,R*=z/I),Na.style.transform=`translate(${v}px,${R}px)`;let G=I<7?0:1;qt.x=G*v/z,qt.y=-G*R/z;let H=Math.hypot(qt.x,qt.y);H>.45&&(qt.x/=H,qt.y/=H)});for(let f of["pointerup","pointercancel"])dr.addEventListener(f,v=>{v.pointerId===Ci&&(Ci=null,un&&f==="pointerup"&&v.timeStamp-Rc<350&&Math.hypot(v.clientX-Cc,v.clientY-pr)<14&&(qt.jump=!0),qt.brake=!1,qt.x=qt.y=0,Pi.className="",Na.style.transform="")});let Ic=(f,v,R)=>{let I=a(f);I.addEventListener("pointerdown",z=>{z.preventDefault(),I.classList.add("dn"),v()});for(let z of["pointerup","pointercancel","pointerleave"])I.addEventListener(z,()=>{I.classList.remove("dn"),R&&R()})};Ic("bj",()=>{qt.jump=qt.jumpHeld=!0},()=>qt.jumpHeld=!1),Ic("br",()=>qt.ram=!0);for(let f of["touchstart","touchmove","touchend"])a("ui").addEventListener(f,v=>{v.target.closest(".top")||v.preventDefault()},{passive:!1});let Fs={},Lc=()=>{let f=(...z)=>z.some(G=>Fs[G])?1:0,v=f("ArrowRight","KeyD")-f("ArrowLeft","KeyA"),R=f("ArrowUp","KeyW")-f("ArrowDown","KeyS"),I=Math.hypot(v,R)||1;qt.x=v/I,qt.y=R/I,un&&(qt.x=v,qt.brake=R<0)};addEventListener("keydown",f=>{Bt==="play"&&(/^(Arrow|Space)/.test(f.code)&&f.preventDefault(),!f.repeat&&(Fs[f.code]=1,f.code==="Space"?qt.jump=qt.jumpHeld=!0:f.code==="KeyX"||f.code.startsWith("Shift")?qt.ram=!0:f.code==="Escape"?fr():Lc()))},r),addEventListener("keyup",f=>{Fs[f.code]=0,f.code==="Space"?qt.jumpHeld=!1:Bt==="play"&&!f.code.startsWith("Shift")&&f.code!=="KeyX"&&Lc()},r),addEventListener("blur",()=>fr(),r);let kn=new X,Bs=new X,ji=new X,xr=new X,Vn=0;function Dc(){let f=m.aspect<1,v=li*li*(3-2*li),R=[_.x*.75,Vn+(f?5.4:4.5),-_.s+(f?7.6:7.4)],I=[_.x*.75,Vn+.6,-_.s-4.5],z=[_.x*.6,Vn+(f?6.8:5.2),-_.s-(f?11.5:10.5)],G=[_.x*.6,Vn+.3,-_.s-(f?.6:-.2)];ji.set(l(R[0],z[0],v)+Math.sin(v*Math.PI)*3,l(R[1],z[1],v)+Math.sin(v*Math.PI)*3,l(R[2],z[2],v)),xr.set(l(I[0],G[0],v),l(I[1],G[1],v),l(I[2],G[2],v))}function ru(){Vn=_.y,Dc(),kn.copy(ji),Bs.copy(xr)}let Gn=new nn,Ba=0;function au(f){if(Ba-=f,Ba>0)return;Ba=.12;let v=R=>R>_.s-26&&R<_.s+64;for(let R of[Ft,Wt,Ee,Jt,ge,Mt])for(let I of R)I.m.visible=I.on&&v(I.s);for(let R of he)R.m.visible=(R.on||R.fly>0&&R.fly<1.4)&&v(R.s);for(let R of[It,Dt,kt])for(let I of R)I.m.visible=v(I.s);Yt.m.visible=Yt.on&&v(Yt.s)}function Uc(f){if(li=c(li+(Se?f:-f)/.9,0,1),_.gr||_.y<Vn?Vn=l(Vn,Math.max(_.y,-1),1-Math.exp(-6*f)):Vn=l(Vn,_.y,1-Math.exp(-1.5*f)),Bt==="menu"){let O=.1+Math.sin(oe*.35)*.22;m.position.set(Math.sin(O-.1)*4,2.2,-_.s-Math.cos(O-.1)*(m.aspect<1?7.1:5.2)),m.lookAt(0,m.aspect<1?.6:1.1,-_.s)}else if(Bt==="win"){Ye+=f;{let O=m.aspect<1,ot=i===1?-.85:-1.15,gt=i===1?0:c((Ye-2.3)*2,0,1);kn.lerp(ji.set(ot,2.1,-_.s-(i===1?O?6.2:5.4:l(O?6.9:5.6,O?7.4:6,gt))),1-Math.exp(-4*f)),Bs.lerp(xr.set(ot+(O?0:-1.7),O?i===1?-.55:l(-.7,-.8,gt):1,-_.s),1-Math.exp(-4*f))}m.position.copy(kn),m.lookAt(Bs)}else{Dc();let O=1-Math.exp(-14*f);kn.x=l(kn.x,ji.x,O),kn.y=l(kn.y,ji.y,O),kn.z=l(kn.z,ji.z,O),Bs.lerp(xr,O),m.position.copy(kn),m.lookAt(Bs)}Te=Math.max(0,Te-f*1.3),Te>0&&!Nc&&(m.position.x+=(Math.random()-.5)*Te*.5,m.position.y+=(Math.random()-.5)*Te*.5);{let O=(m.aspect<1?70:52)+(_.boost>0&&Bt==="play"&&!Nc?13:0);Math.abs(m.fov-O)>.05&&(m.fov=l(m.fov,O,1-Math.exp(-7*f)),m.updateProjectionMatrix())}let v=_.boost>0&&Bt==="play",R=Bt==="win"&&Ye>.75&&(i===1||Ye<3.05),I=Bt==="win"&&Ye>.75&&(i===1||Ye<3.3),z=Se&&Bt!=="menu"&&!R||_.ball>0&&Bt==="play";if(i===2&&Bt==="win"&&Ye>3.05&&!Da&&(Da=!0,zn(),setTimeout(()=>Bt==="win"&&oi(.6),300)),hn.visible=z||v,Ls.visible=R,He.visible=!z&&!R&&!v,ar.forEach((O,ot)=>{let gt=(oe*1.5+ot*.25)%1,Rt=ot%2?1:-1;O.visible=z,O.position.set(Rt*(.36+gt*.22),.42+Math.sin(gt*Math.PI)*.22-gt*.25,-.15),O.scale.setScalar(1.2-gt*.6)}),z||v){let O=1+Math.sin(oe*31)*.025;hn.scale.set(O,1/O,1)}if(Yi.visible=He.visible&&!(_.inv>1&&hi)&&!(Bt==="menu"&&Math.sin(oe*.9)>.985),v&&!qe&&f)for(let O=0;O<2;O++)xe(_.x+(Math.random()-.5)*.4,_.y+.5+Math.random()*.4,_.s-.6,1,[["#ff5a1f","#ffc531","#e8271c","#fff3b8"][Math.random()*4|0]],.9,.19,2);let G=_.ball>0&&Bt==="play";a("pep").hidden=!v&&!G,a("pb").style.transform=`scaleX(${G?_.ball/4.2:_.boost/1.9})`,a("pb").style.background=G?"#7fb243":"#ff5a1f";{let O=at.role==="run"&&Bt==="play",ot=O||at.fly>0||at.role==="selam"||Bt==="menu"||Bt==="win"&&!I;if(Bt==="win"){let Nt=1-Math.exp(-5*f);at.x=l(at.x,i===1?-1.75:-2.4,Nt),at.s=l(at.s,_.s-.15,Nt),at.flat=0,at.y=l(at.y,0,Nt),at.rot=0,at.fly=0,I||(at.run+=f*17)}At.visible=!I,Ut.visible=!I,$t.visible=I,J.visible=!(at.fly>1.6),J.position.set(at.x,at.y,-at.s),J.rotation.set(0,at.rot,0),j.rotation.x=at.fly>0?-at.fly*9:O?-.2:0,J.scale.set(1.06*(at.flat>0?1.5:1),1.06*(at.flat>0?at.flat<.25?l(1.25,.1,at.flat/.25):.1:1),1.06*(at.flat>0?1.5:1)),j.position.y=O?Math.abs(Math.sin(at.run))*.14:Math.abs(Math.sin(oe*6))*.03;let gt=Math.sin(oe*(O?22:13))*.16;Kt.forEach((Nt,k)=>{let wt=k?1:-1;Nt.rotation.z=ot?wt*(2.65+gt*wt):wt*(1.25+Math.sin(oe*5)*.2),Nt.rotation.x=ot?0:.55}),jt.forEach((Nt,k)=>Nt.rotation.x=at.fly>0?Math.sin(oe*25+k*3)*.9:O||at.run&&at.role[0]==="b"?Math.sin(at.run+k*Math.PI)*(O?1:.5):0);let Rt=ot?1.35+Math.sin(oe*20)*.05:1;if(At.scale.set(Rt,Rt*(ot?1.2:1),1.1),Ut.scale.set(1,ot?1.35+Math.sin(oe*17)*.2:.25,1),Ut.position.y=ot?-.36:-.27,Vt.position.y=ot?.46+Math.abs(Math.sin(oe*9))*.07:.33,Vt.rotation.z=ot?-.16:0,I){let Nt=Math.min(1,(Ye-.75)*3),k=Math.sin(Ye*4)*.16;Kt[0].rotation.set(0,0,-.35-Math.sin(Ye*2)*.05),Kt[1].rotation.set(.75*Nt,0,(2.72+k)*Nt),j.position.y=0,j.scale.set(1+Math.sin(Ye*2.6)*.02,1+Math.sin(Ye*2.6)*.025,1),$.rotation.x=.08+Math.sin(Ye*2.6)*.06,jt.forEach(wt=>wt.rotation.x=0)}else j.scale.set(1,1,1),$.rotation.x=0;$.rotation.y=O?Math.sin(oe*5)*.25:0}for(let O of Ee)O.on&&(O.m.rotation.y=oe*2.2,O.m.position.y=O.y+1.1+Math.sin(oe*4)*.12);gn.position.set(_.x,_.y,-_.s);let V=(Bt==="menu"||Bt==="win"?Bt==="win"?0:-.1:Math.atan2(-_.dx,_.ds))-_.face;V=Math.atan2(Math.sin(V),Math.cos(V)),_.face+=V*(1-Math.exp(-16*f)),gn.rotation.y=_.face;let it=Bt==="play"?Math.hypot(_.vx,_.vs):0;_.run+=it*f*2.1,_.sq*=Math.exp(-9*f),sn.scale.set(1-_.sq*.6,1+_.sq,1-_.sq*.6);let ut=_.ram>0&&Bt==="play";if(Ds.forEach((O,ot)=>{let gt=ot===0||ot===3?0:Math.PI;O.rotation.x=!_.gr&&Bt==="play"?ot<2?-.9:.9:Math.sin(_.run+gt)*Math.min(1,it/6)*.95}),sn.position.y=_.gr?Math.abs(Math.sin(_.run))*.1*Math.min(1,it/6):0,sn.rotation.x=ut?-.32:_.gr?0:c(_.vy*.025,-.3,.25),Ke.rotation.x=l(Ke.rotation.x,ut?-1:Bt==="win"?R?.14+Math.sin(Ye*2.6)*.1:0:Math.sin(_.run*2)*.07*Math.min(1,it/6),1-Math.exp(-25*f)),Ke.position.z=ut?-.78:-.62,Ke.rotation.z=Bt==="menu"?Math.sin(oe*1.4)*.12:0,Ke.rotation.y=Bt==="menu"?Math.sin(oe*.8)*.25:0,Bt==="win"&&(_.y=Math.max(0,_.y-f*5),_.x=l(_.x,0,1-Math.exp(-5*f)),_.gr=!0,R)){let O=Math.sin(Ye*2.6);if(sn.scale.set(1+O*.03,1+O*.03,1),!La){La=!0,jh();for(let[ot,gt]of[[_.x,1.25],[at.x,1.85]])xe(ot,gt,_.s+.9,5,["#ffffff","#eef8ff"],.7,.16,.6)}}{let O=_.ball>0?1:_.fat*.3;_.fv=l(_.fv,O,1-Math.exp(-(O>_.fv?11:8)*f));let ot=_.fv,gt=.42+ot*.6;if($i.visible=ot>.04,$i.scale.setScalar(gt),$i.position.set(0,.82+ot*.2,.05),Ke.position.y=1.3+ot*.22,Ke.position.z=(ut?-.78:-.62)-ot*.42,Ds.forEach((Rt,Nt)=>{let k=Nt%2?1:-1;Rt.position.set(k*(.22+ot*.5),.52-ot*.02,(Nt<2?-.3:.38)*(1+ot*.4)),Rt.rotation.z=k*ot*.85}),_.ball>0&&Bt==="play"){_.roll+=it*f/1.05;let Rt=-_.roll;sn.rotation.x=Rt,sn.position.set(0,1.02-1.02*Math.cos(Rt)+Math.abs(Math.sin(_.roll))*.16,-1.02*Math.sin(Rt))}else _.roll=0,sn.position.x=sn.position.z=0}qe||(gn.visible=!(_.inv>0&&hi&&Bt==="play"&&Math.sin(oe*40)>.3));let yt=Ra(_.x,_.s);for(let O of kt)Math.abs(_.x-O.x)<1.6&&Math.abs(_.s-O.s)<O.hl&&(yt=T);an.visible=!qe&&yt>-50,an.position.set(_.x,Math.max(yt,_.y>2&&0)+.03,-_.s),yt>-50&&(an.position.y=yt+.03),an.scale.setScalar(c(1.1-(_.y-yt)*.1,.5,1.1)*(1+_.fv*.8)),ye.visible=_.shield&&!qe&&Bt!=="win",ye.position.set(_.x+Math.cos(oe*2.5)*1,_.y+1.5+Math.sin(oe*3)*.15,-_.s+Math.sin(oe*2.5)*1),ye.rotation.y=oe*2,au(f);for(let O of mt)O.rotation.x=oe*.8;for(let O of Dt)O.m.position.x=O.x;for(let O of Ft)O.on&&(O.m.position.y=O.y+.54);for(let O of he)O.on&&(O.m.position.set(O.x,O.y+Math.abs(Math.sin(oe*7+O.ph))*.07,-O.s),O.cart?(O.m.position.y=O.y,O.m.rotation.y=l(O.m.rotation.y,O.dir>0?-1.57:1.57,.12)):(O.m.rotation.y=l(O.m.rotation.y,O.dir>0?-1.1+Math.PI:1.1+Math.PI,.15),O.m.rotation.z=Math.sin(oe*7+O.ph)*.1));for(let O of It){let ot=Math.sin(O.t*14)*O.t*.25;O.m.scale.set(1+ot,1-ot,1+ot)}for(let O of Jt)O.on&&(O.m.rotation.y=Math.sin(oe*2)*.7,O.m.position.y=O.y+1+Math.sin(oe*3)*.12);for(let O of me)O.bell.rotation.z=Math.sin(O.t*14)*O.t*.35;let _t=0;for(let O of xt){if(O.f>0&&(O.f-=f),!O.on&&O.f<=0||Math.abs(O.s-_.s)>62||Bt==="menu")continue;let ot=O.f>0?1-O.f/.16:0;Gn.position.set(l(O.x,_.x,ot),l(O.y+Math.sin(oe*3+O.s)*.07,_.y+1.1,ot),l(-O.s,-_.s-.5,ot)),Gn.rotation.set(0,oe*2.4+O.s*.3,0),Gn.scale.setScalar(Bt==="menu"?0:O.on?1.05:O.f>0?1.05*(1-ot*.6):0),Gn.updateMatrix(),te.setMatrixAt(_t++,Gn.matrix)}te.count=_t,te.instanceMatrix.needsUpdate=!0,Re.forEach((O,ot)=>{O.t>0&&(O.t-=f,O.vy-=16*f,O.x+=O.vx*f,O.y+=O.vy*f,O.s+=O.vs*f,O.r+=f*9),Gn.position.set(O.x,O.y,-O.s),Gn.rotation.set(O.r,O.r*.7,0),Gn.scale.setScalar(O.t>0?O.z*Math.min(1,O.t*4):0),Gn.updateMatrix(),Pn.setMatrixAt(ot,Gn.matrix)}),Pn.instanceMatrix.needsUpdate=!0,N.visible&&(N.position.set(0,vt+Math.abs(Math.sin(oe*9))*.12,-Fe),N.rotation.x=-Fe/vt,Bt==="play"&&Math.random()<.4&&xe((Math.random()-.5)*3,.2,Fe,1,["#e9cf9f"],2,.3,3));for(let O of ge)O.on&&(O.m.rotation.set(0,oe*2,.25),O.m.position.y=1+Math.sin(oe*3.5+O.s)*.12);Yt.on&&(Yt.m.rotation.y=oe*2.5,Yt.m.position.y=Yt.y+Math.sin(oe*3)*.15);for(let O of kt){let ot=Math.sin(O.t*12)*O.t;O.m.position.y=T-ot*.28,O.m.scale.y=1+ot*.3}{let O=2.35,ot=_.s<70?11:124,gt=0,Rt=1.08,Nt=-Math.atan2(_.x-O,_.s-ot),k=!1,wt=0;if(rn.visible=i===2&&(_.s<150||Bt==="win"||Se),Bt==="menu")O=1.55,ot=-.7,Nt=0;else if(Bt==="win"){k=!0;let De=c((Ye-2.5)*2.2,0,1),fi=De*De*(3-2*De);rn.visible=i===2&&De>0,O=-1.2,ot=_.s-.55,gt=l(-2.7,.12,fi),Nt=0}else Se&&(k=!0,Rt=1.95,ot=Fe,rn.userData.x=O=l(rn.userData.x||0,_.x*.5,1-Math.exp(-2*f)),gt=Yh(Fe)+Math.abs(Math.sin(Fe/2.3*Math.PI))*.4,Nt=Math.sin(Fe/2.3*Math.PI)*.1,wt=-.1);W.visible=k,w.visible=!k,rn.scale.setScalar(Rt),rn.position.set(O,gt+(k?0:Math.abs(Math.sin(oe*5))*.06),-ot),rn.rotation.set(wt,Nt,Se&&Bt==="play"?Math.cos(Fe/2.3*Math.PI)*.07:0),Zi.rotation.z=Math.sin(oe*3)*.1,w.rotation.x=.08+Math.sin(oe*4)*.1,w.position.z=-.04-Math.max(0,Math.sin(oe*4))*.12,W.position.y=Bt==="win"?.86:1.16,W.position.z=Bt==="win"?-.1-c((Ye-3.2)*1.5,0,1)*.28:0,Se&&Bt==="play"&&f&&Math.random()<.1&&xe(O,4,ot+1.6,1,["#5f8f35"],1.2,.3,3)}d.position.set(_.x-9,22,-_.s+(li>.5?-9:9)),d.target.position.set(0,0,-_.s-(li>.5?-1:5)),pt.position.z=-_.s,a("bar").style.transform=`scaleX(${c(_.s/lt,0,1)})`,su(),x.render(y,m)}let Nc=matchMedia("(prefers-reduced-motion:reduce)").matches,yr=0,vr=0,za=0,Mr=0;function ou(f){if(Bt!=="play"||t.kBitti||f>.25||(vr+=f,za++,vr<2))return;if(yr=vr/za,vr=za=0,Mr){if(yr>Mr*.9){t.oran=t.oranE,t.kBitti=!0,E();return}Mr=0}let v=Math.min(devicePixelRatio||1,t.oran||2);yr>1/45&&v>1.25&&(t.oranE=v,t.oran=Math.max(1.25,v-.4),Mr=yr,E())}let ka=0,Va=0;function Oc(f){if(o)return;requestAnimationFrame(Oc);let v=(f-ka)/1e3||0,R=Math.min(.05,v);if(ka=f,ou(v),!window.__manual){if(Bt!=="pause")if(Ki>0)Ki-=R;else for(Va+=R;Va>=1/120;)Ec(1/120),Va-=1/120;Wh(),Uc(Bt==="pause"?0:R)}}Oa(un),Ca(),or(),Ri();{let f=[];y.traverse(R=>{R.frustumCulled&&(f.push(R),R.frustumCulled=!1)});let v=[];y.traverse(R=>{R.visible||(v.push(R),R.visible=!0)}),x.render(y,m);for(let R of f)R.frustumCulled=!0;for(let R of v)R.visible=!1}return ur(),ka=performance.now(),requestAnimationFrame(Oc),window.__k={LV:i,bells:me,CHASE:St,oldur:()=>{_.inv=0,_.shield=!1,cr()},dols:ge,awns:kt,tabs:Mt,key:Yt,TZ:rn,cam:m,scene:y,goat:gn,DE:J,A:at,peps:Ee,setMode:Oa,P:_,inp:qt,step:Ec,draw:Uc,start:ur,get:()=>({mode:Bt,chase:Se,cs:Fe,deaths:hi,got:Xn,broke:Ai,time:Ji,dead:qe,cp:ui}),setCp:f=>{ui=f,or()},crates:Ft,geese:he,thorns:Wt,plats:Dt,simits:xt,seg:Pt,R:x},()=>{o=!0,Bt="kapali",s.abort(),clearTimeout(Ua),Qe&&Qe.disconnect(),y.traverse(f=>{f.geometry&&f.geometry.dispose()}),x.dispose(),x.forceContextLoss()}}var we="#2a1830",Uh="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.2L12 17.9l-6.4 3.6L7 14.3l-5.3-5 7.2-.9z",Ti=[{ad:"Köy",x:112,y:655},{ad:"Pazar",x:276,y:545},{ad:"Teyzenin evi",x:112,y:432},{ad:"Yayla",x:272,y:322},{ad:"Düğün",x:150,y:212}],pc="M112 655C190 660 300 625 276 545C255 470 130 515 112 432C98 360 250 395 272 322C290 262 170 280 150 212",mc=(i,t,e,n,s)=>`<g transform="translate(${i} ${t}) scale(${e})" stroke="${we}" stroke-width="3" stroke-linejoin="round"><path d="M-22 -28h44v30h-44z" fill="${n}"/><path d="M-30 -26L0 -52L30 -26Z" fill="${s}"/><path d="M-6 -16h12v18h-12z" fill="#6b3d22"/><path d="M-18 -20h9v9h-9zM9 -20h9v9h-9z" fill="#58b8ee" stroke-width="2"/></g>`,sr=(i,t,e)=>`<path d="M${i} ${t-e}Q${i+13} ${t-e*.4} ${i} ${t-6}Q${i-13} ${t-e*.4} ${i} ${t-e}Z" fill="#3f8f5f" stroke="${we}" stroke-width="3"/><path d="M${i} ${t-8}V${t+3}" stroke="${we}" stroke-width="5"/>`,gc=(i,t,e,n)=>`<g transform="translate(${i} ${t}) scale(${n})" stroke="${we}" stroke-width="3"><path d="M-27 -14V10M27 -14V10"/><path d="M-30 -2h60v13h-60z" fill="#a9713f"/>${[0,1,2,3,4].map(s=>`<path d="M${-30+s*12} -30h12l${((s-2)*1.6+1.6).toFixed(1)} 16a6 6 0 0 1 -13.5 0z" fill="${s%2?"#fff3df":e}" stroke-width="2"/>`).join("")}${[[-16,"#e0452c"],[-4,"#f0a02c"],[8,"#6aa83a"],[19,"#e0452c"]].map(([s,r])=>`<circle cx="${s}" cy="-6" r="6" fill="${r}" stroke-width="2"/>`).join("")}</g>`,_c=(i,t,e,n)=>`<path d="M${i-e} ${t}L${i} ${t-n}L${i+e} ${t}Z" fill="#8a9fb5" stroke="${we}" stroke-width="3" stroke-linejoin="round"/><path d="M${i-e*.36} ${t-n*.64}L${i} ${t-n}L${i+e*.36} ${t-n*.64}L${i+e*.14} ${t-n*.54}L${i} ${t-n*.68}L${i-e*.16} ${t-n*.52}Z" fill="#fff" stroke="${we}" stroke-width="3" stroke-linejoin="round"/>`,Is=(i,t)=>`<path d="${i}" fill="${t}" stroke="${we}" stroke-width="3"/>`;function dg(i,t){let e=Ti[i],n=t.tur,s={bitti:"#ffc531",sirada:"#ff5a5f",kilit:"#b9a98f"}[n],r=e.ad.length*9.6+26,o=t.yildiz.filter(Boolean).length;return`<g class="dg ${n}" data-b="${i+1}" role="button" tabindex="0" aria-label="${i+1}. bölüm ${e.ad}, ${n==="kilit"?"kilitli":o+" yıldız"}" transform="translate(${e.x} ${e.y})">${n==="sirada"?'<circle class="hal" r="49" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 8"/>':""}<circle r="52" fill="transparent"/><ellipse cy="9" rx="38" ry="34" fill="${we}"/><g class="ic"><circle r="36" fill="${s}" stroke="${we}" stroke-width="5"/><path d="M-24 -12A27 27 0 0 1 12 -24" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>${n==="kilit"?`<path d="M-8 -4V-10a8 8 0 0 1 16 0V-4" fill="none" stroke="${we}" stroke-width="5"/><rect x="-14" y="-5" width="28" height="21" rx="4" fill="#fff3d6" stroke="${we}" stroke-width="4"/><circle cy="5" r="3.5" fill="${we}"/>`:`<text y="14" font-size="40" fill="${n==="sirada"?"#fff":we}" text-anchor="middle">${i+1}</text>`}</g><rect x="${-r/2}" y="46" width="${r}" height="27" rx="13" fill="#fff3d6" stroke="${we}" stroke-width="3"/><text y="65" font-size="16" fill="${we}" text-anchor="middle">${e.ad}</text>${n==="kilit"?"":[0,1,2].map(a=>`<path transform="translate(${-39+a*27} ${a===1?-68:-62}) scale(1.05)" d="${Uh}" fill="${a<o?"#ffc531":"#e8dcc0"}" stroke="${we}" stroke-width="2.4" stroke-linejoin="round"/>`).join("")}</g>`}function Nh(i,t,e,n){let s=Ti[t],r=s.x>200,o=s.x+(r?62:-62),a=s.y-25;return`<svg viewBox="0 0 390 760" xmlns="http://www.w3.org/2000/svg"><rect width="390" height="230" fill="#f08a6a"/><circle cx="318" cy="150" r="46" fill="#ffd98a"/>
${Is("M-3 190Q100 130 210 170T393 160V340H-3Z","#c9657a")}${Is("M-3 300Q120 235 230 275T393 250V470H-3Z","#cfe3ea")}${_c(50,320,62,92)}${_c(350,312,46,66)}${_c(116,338,44,60)}${Is("M-3 395Q110 350 220 385T393 365V600H-3Z","#f2b8a0")}${Is("M-3 520Q130 470 250 495T393 470V700H-3Z","#ecc983")}${Is("M-3 620Q120 590 220 615T393 630V763H-3Z","#79ab48")}${Is("M393 668Q300 660 262 700T180 763H250Q290 720 393 712Z","#3fb0cf")}
${mc(36,642,.95,"#fff3df","#c9502f")}${sr(64,742,46)}${sr(26,730,54)}${sr(352,655,44)}${gc(50,560,"#d63d3d",.95)}${gc(140,578,"#1f8f8a",.8)}${gc(352,612,"#7a4fb0",.82)}${mc(212,462,1.35,"#f7d6e0","#c42a6e")}${sr(350,445,52)}${sr(322,452,40)}${mc(255,215,.9,"#fff","#e7a020")}
${Array.from({length:15},(c,l)=>`<path d="M${20+l*25} ${(166-Math.abs(l-7)*2.2).toFixed(1)}h14l-7 15z" fill="${["#d63d3d","#f4d03f","#1f8f8a","#fff"][l%4]}" stroke="${we}" stroke-width="2"/>`).join("")}
<path d="${pc}" fill="none" stroke="${we}" stroke-width="22" stroke-linecap="round"/><path d="${pc}" fill="none" stroke="#fff3d6" stroke-width="14" stroke-linecap="round"/><path d="${pc}" fill="none" stroke="#d9a860" stroke-width="4" stroke-dasharray="2 13" stroke-linecap="round"/>
${Ti.map((c,l)=>dg(l,i(l))).join("")}
<g class="kc" transform="translate(${o} ${a})" pointer-events="none"><clipPath id="kc"><circle r="27"/></clipPath><circle r="31" fill="${we}"/><image href="icon-192.png" x="-29" y="-29" width="58" height="58" clip-path="url(#kc)"/><path d="${r?"M-30 10L-40 18L-22 23Z":"M30 10L40 18L22 23Z"}" fill="${we}"/></g>
<text x="195" y="66" font-size="48" text-anchor="middle" fill="#ffdf3d" stroke="${we}" stroke-width="13" paint-order="stroke" stroke-linejoin="round" transform="rotate(-3 195 60)">KEÇİ KAÇTI!</text>
<g transform="translate(12 90)" role="img" aria-label="${e} yıldız"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${we}" stroke-width="3"/><path transform="translate(7 7)" d="${Uh}" fill="#ffc531" stroke="${we}" stroke-width="2"/><text x="56" y="25" font-size="17" text-anchor="middle" fill="${we}">${e}/15</text></g>
<g transform="translate(294 90)" role="img" aria-label="Amcanın eşyalarından ${n} tanesi bulundu"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${we}" stroke-width="3"/><path d="M12 8h18l3 22h-9l-3-13l-3 13h-9z" fill="#3f5fa8" stroke="${we}" stroke-width="2"/><text x="58" y="25" font-size="17" text-anchor="middle" fill="${we}">${n}/5</text></g></svg>`}var mn=i=>document.getElementById(i),Bh=2,ba={AC:null,sessiz:!1},pg=mn("oyun").innerHTML,Sa=null,wa={};var Oh,xc=!1;try{let i=JSON.parse(localStorage.keci_ilerleme||"{}");i&&typeof i=="object"&&(wa=i)}catch{}var rr=i=>{let t=wa[i]||{};return{yildiz:Array.isArray(t.yildiz)?t.yildiz:[0,0,0],esya:!!t.esya,sure:+t.sure||0}},zh=i=>!!rr(i).yildiz[0],yc=i=>i<=Bh&&(i===1||zh(i-1));function mg(i,t){let e=rr(i),n=e.sure;wa[i]={yildiz:t.yildiz.map((s,r)=>s||e.yildiz[r]?1:0),esya:t.esya||e.esya,sure:n?Math.min(n,t.sure):t.sure};try{localStorage.keci_ilerleme=JSON.stringify(wa)}catch{}return n}function Mc(i){let t=mn("msj");t.textContent=i,t.className="on",clearTimeout(Oh),Oh=setTimeout(()=>t.className="",2200)}function kh(i){try{localStorage.keci_mod=i?"rahat":"klasik"}catch{}for(let t of mn("harita").querySelectorAll("[data-m]"))t.setAttribute("aria-pressed",String(t.dataset.m==="r"===i))}function gg(){let i=0,t=0,e=0;for(let r=1;r<=5;r++)i+=rr(r).yildiz.filter(Boolean).length,rr(r).esya&&t++,yc(r)&&(e=r-1);mn("hs").innerHTML=Nh(r=>({tur:yc(r+1)?zh(r+1)?"bitti":"sirada":"kilit",yildiz:rr(r+1).yildiz}),e,i,t);for(let r of mn("hs").querySelectorAll(".dg"))r.onclick=()=>Fh(+r.dataset.b),r.onkeydown=o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),Fh(+r.dataset.b))};let n=!1;try{n=localStorage.keci_mod==="klasik"}catch{}kh(!n);let s=mn("harita");s.scrollTop=Math.max(0,s.scrollHeight*Ti[e].y/760-s.clientHeight*.6)}function Fh(i){yc(i)?Gh(i):Mc(i>Bh?Ti[i-1].ad+" yakında geliyor":"Önce "+Ti[i-2].ad+" bölümünü bitir")}function Vh(){Sa&&(Sa(),Sa=null),mn("oyun").innerHTML=pg}function Gh(i){if(!xc){xc=!0;try{ba.AC=ba.AC||new(window.AudioContext||window.webkitAudioContext),ba.AC.resume()}catch{}mn("yad").textContent=i+". bölüm: "+Ti[i-1].ad,mn("yuk").hidden=!1,setTimeout(()=>{try{Vh(),mn("oyun").hidden=!1,mn("harita").hidden=!0,Sa=Dh(i,ba,{kaydet:mg,gec:Gh,harita:vc})}catch(t){console.error(t),vc(),Mc("Bölüm açılamadı, tekrar dene")}mn("yuk").hidden=!0,xc=!1},60)}}function vc(){Vh(),mn("oyun").hidden=!0,mn("harita").hidden=!1,gg()}for(let i of mn("harita").querySelectorAll("[data-m]"))i.onclick=()=>{kh(i.dataset.m==="r"),Mc(i.dataset.m==="r"?"Keçi kendi koşar ve toslar":"Koşmak, toslamak ve zıplamak sende")};for(let i of["contextmenu","gesturestart"])document.addEventListener(i,t=>t.preventDefault());vc();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
