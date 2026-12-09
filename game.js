(()=>{var Gu=0,ul=1,Vu=2;var Fh=1,Lc=2,ci=3,Li=0,ln=1,Bn=2;var Ci=0,Os=1,fl=2,dl=3,pl=4,Hu=5,Ji=100,Wu=101,Xu=102,ml=103,gl=104,qu=200,Yu=201,$u=202,Zu=203,$o=204,Zo=205,Ju=206,Ku=207,ju=208,Qu=209,tf=210,ef=211,nf=212,sf=213,rf=214,af=0,of=1,cf=2,xa=3,lf=4,hf=5,uf=6,ff=7,Dc=0,df=1,pf=2,Pi=0,mf=1,gf=2,_f=3,xf=4,yf=5,vf=6;var Bh=300,zs=301,ks=302,Jo=303,Ko=304,Ha=306,jo=1e3,zn=1001,Qo=1002,pn=1003,_l=1004;var go=1005;var In=1006,Mf=1007;var mr=1008;var Ii=1009,bf=1010,Sf=1011,Uc=1012,zh=1013,Ai=1014,Ri=1015,gr=1016,kh=1017,Gh=1018,ji=1020,wf=1021,kn=1023,Tf=1024,Ef=1025,Qi=1026,Gs=1027,Af=1028,Vh=1029,Rf=1030,Hh=1031,Wh=1033,_o=33776,xo=33777,yo=33778,vo=33779,xl=35840,yl=35841,vl=35842,Ml=35843,Xh=36196,bl=37492,Sl=37496,wl=37808,Tl=37809,El=37810,Al=37811,Rl=37812,Cl=37813,Pl=37814,Il=37815,Ll=37816,Dl=37817,Ul=37818,Nl=37819,Ol=37820,Fl=37821,Mo=36492,Bl=36494,zl=36495,Cf=36283,kl=36284,Gl=36285,Vl=36286;var ya=2300,va=2301,bo=2302,Hl=2400,Wl=2401,Xl=2402;var qh=3e3,ts=3001,Pf=3200,If=3201,Yh=0,Lf=1,Ln="",nn="srgb",ui="srgb-linear",Nc="display-p3",Wa="display-p3-linear",Ma="linear",De="srgb",ba="rec709",Sa="p3";var gs=7680;var ql=519,Df=512,Uf=513,Nf=514,$h=515,Of=516,Ff=517,Bf=518,zf=519,Yl=35044;var $l="300 es",tc=1035,hi=2e3,wa=2001,Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,ec=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function vn(i,t,e){return Math.max(t,Math.min(e,i))}function kf(i,t){return(i%t+t)%t}function wo(i,t,e){return(1-e)*i+e*t}function Zl(i){return(i&i-1)===0&&i!==0}function nc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ar(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var de=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],u=n[4],p=n[7],f=n[2],g=n[5],M=n[8],b=s[0],m=s[3],d=s[6],E=s[1],S=s[4],D=s[7],V=s[2],N=s[5],P=s[8];return r[0]=o*b+a*E+l*V,r[3]=o*m+a*S+l*N,r[6]=o*d+a*D+l*P,r[1]=h*b+u*E+p*V,r[4]=h*m+u*S+p*N,r[7]=h*d+u*D+p*P,r[2]=f*b+g*E+M*V,r[5]=f*m+g*S+M*N,r[8]=f*d+g*D+M*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-n*r*u+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=u*o-a*h,f=a*l-u*r,g=h*r-o*l,M=e*p+n*f+s*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/M;return t[0]=p*b,t[1]=(s*h-u*n)*b,t[2]=(a*n-s*o)*b,t[3]=f*b,t[4]=(u*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=g*b,t[7]=(n*l-h*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(To.makeScale(t,e)),this}rotate(t){return this.premultiply(To.makeRotation(-t)),this}translate(t,e){return this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},To=new ue;function Zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=Ta("canvas");return i.style.display="block",i}var Jl={};function dr(i){i in Jl||(Jl[i]=!0,console.warn(i))}var Kl=new ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jl=new ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$r={[ui]:{transfer:Ma,primaries:ba,toReference:i=>i,fromReference:i=>i},[nn]:{transfer:De,primaries:ba,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wa]:{transfer:Ma,primaries:Sa,toReference:i=>i.applyMatrix3(jl),fromReference:i=>i.applyMatrix3(Kl)},[Nc]:{transfer:De,primaries:Sa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(jl),fromReference:i=>i.applyMatrix3(Kl).convertLinearToSRGB()}},Vf=new Set([ui,Wa]),Ae={enabled:!0,_workingColorSpace:ui,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Vf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=$r[t].toReference,s=$r[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return $r[i].primaries},getTransfer:function(i){return i===Ln?Ma:$r[i].transfer}};function Fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Ea=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=Ta("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fs(e[n]/255)*255):e[n]=Fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hf=0,Aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=wr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ao(s[o].image)):r.push(Ao(s[o]))}else r=Ao(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wf=0,Gn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=In,o=mr,a=kn,l=Ii,h=i.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=wr(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===ts?nn:Ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jo:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jo:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===nn?ts:qh}set encoding(t){dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ts?nn:Ln}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Bh;Gn.DEFAULT_ANISOTROPY=1;var Qe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],p=l[8],f=l[1],g=l[5],M=l[9],b=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-b)<.01&&Math.abs(M-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+b)<.1&&Math.abs(M+m)<.1&&Math.abs(h+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,D=(g+1)/2,V=(d+1)/2,N=(u+f)/4,P=(p+b)/4,K=(M+m)/4;return S>D&&S>V?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=N/n,r=P/n):D>V?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=N/s,r=K/s):V<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(V),n=P/r,s=K/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-M)*(m-M)+(p-b)*(p-b)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(m-M)/E,this.y=(p-b)/E,this.z=(f-u)/E,this.w=Math.acos((h+g+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(dr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ts?nn:Ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ra=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sc=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],u=n[s+2],p=n[s+3],f=r[o+0],g=r[o+1],M=r[o+2],b=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=f,t[e+1]=g,t[e+2]=M,t[e+3]=b;return}if(p!==b||l!==f||h!==g||u!==M){let m=1-a,d=l*f+h*g+u*M+p*b,E=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let V=Math.sqrt(S),N=Math.atan2(V,d*E);m=Math.sin(m*N)/V,a=Math.sin(a*N)/V}let D=a*E;if(l=l*m+f*D,h=h*m+g*D,u=u*m+M*D,p=p*m+b*D,m===1-a){let V=1/Math.sqrt(l*l+h*h+u*u+p*p);l*=V,h*=V,u*=V,p*=V}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],u=n[s+3],p=r[o],f=r[o+1],g=r[o+2],M=r[o+3];return t[e]=a*M+u*p+l*g-h*f,t[e+1]=l*M+u*f+h*p-a*g,t[e+2]=h*M+u*g+a*f-l*p,t[e+3]=u*M-a*p-l*f-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),u=a(s/2),p=a(r/2),f=l(n/2),g=l(s/2),M=l(r/2);switch(o){case"XYZ":this._x=f*u*p+h*g*M,this._y=h*g*p-f*u*M,this._z=h*u*M+f*g*p,this._w=h*u*p-f*g*M;break;case"YXZ":this._x=f*u*p+h*g*M,this._y=h*g*p-f*u*M,this._z=h*u*M-f*g*p,this._w=h*u*p+f*g*M;break;case"ZXY":this._x=f*u*p-h*g*M,this._y=h*g*p+f*u*M,this._z=h*u*M+f*g*p,this._w=h*u*p-f*g*M;break;case"ZYX":this._x=f*u*p-h*g*M,this._y=h*g*p+f*u*M,this._z=h*u*M-f*g*p,this._w=h*u*p+f*g*M;break;case"YZX":this._x=f*u*p+h*g*M,this._y=h*g*p+f*u*M,this._z=h*u*M-f*g*p,this._w=h*u*p-f*g*M;break;case"XZY":this._x=f*u*p-h*g*M,this._y=h*g*p-f*u*M,this._z=h*u*M+f*g*p,this._w=h*u*p+f*g*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],u=e[6],p=e[10],f=n+a+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(u-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-n*h,this._z=r*u+o*h+n*l-s*a,this._w=o*u-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),p=Math.sin((1-e)*u)/h,f=Math.sin(e*u)/h;return this._w=o*p+this._w*f,this._x=n*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),u=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*h+o*p-a*u,this.y=n+l*u+a*h-r*p,this.z=s+l*p+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new Y,Ql=new Vn,di=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),Jr.subVectors(this.max,or),xs.subVectors(t.a,or),ys.subVectors(t.b,or),vs.subVectors(t.c,or),bi.subVectors(ys,xs),Si.subVectors(vs,ys),Xi.subVectors(xs,vs);let e=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Xi.z,Xi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Xi.z,0,-Xi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Xi.y,Xi.x,0];return!Co(e,xs,ys,vs,Jr)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,xs,ys,vs,Jr))?!1:(Kr.crossVectors(bi,Si),e=[Kr.x,Kr.y,Kr.z],Co(e,xs,ys,vs,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Nn=new Y,Zr=new di,xs=new Y,ys=new Y,vs=new Y,bi=new Y,Si=new Y,Xi=new Y,or=new Y,Jr=new Y,Kr=new Y,qi=new Y;function Co(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),h=e.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var Xf=new di,cr=new Y,Po=new Y,es=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(Po)),this.expandByPoint(cr.copy(t.center).sub(Po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new Y,Io=new Y,jr=new Y,wi=new Y,Lo=new Y,Qr=new Y,Do=new Y,rc=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Io.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(Io);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jr),a=wi.dot(this.direction),l=-wi.dot(jr),h=wi.lengthSq(),u=Math.abs(1-o*o),p,f,g,M;if(u>0)if(p=o*l-a,f=o*a-l,M=r*u,p>=0)if(f>=-M)if(f<=M){let b=1/u;p*=b,f*=b,g=p*(p+o*f+2*a)+f*(o*p+f+2*l)+h}else f=r,p=Math.max(0,-(o*f+a)),g=-p*p+f*(f+2*l)+h;else f=-r,p=Math.max(0,-(o*f+a)),g=-p*p+f*(f+2*l)+h;else f<=-M?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+h):f<=M?(p=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+h):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+h);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),g=-p*p+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Io).addScaledVector(jr,f),g}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){Lo.subVectors(e,t),Qr.subVectors(n,t),Do.crossVectors(Lo,Qr);let o=this.direction.dot(Do),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,t);let l=a*this.direction.dot(Qr.crossVectors(wi,Qr));if(l<0)return null;let h=a*this.direction.dot(Lo.cross(wi));if(h<0||l+h>o)return null;let u=-a*wi.dot(Do);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class i{constructor(t,e,n,s,r,o,a,l,h,u,p,f,g,M,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,u,p,f,g,M,b,m)}set(t,e,n,s,r,o,a,l,h,u,p,f,g,M,b,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=h,d[6]=u,d[10]=p,d[14]=f,d[3]=g,d[7]=M,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*u,g=o*p,M=a*u,b=a*p;e[0]=l*u,e[4]=-l*p,e[8]=h,e[1]=g+M*h,e[5]=f-b*h,e[9]=-a*l,e[2]=b-f*h,e[6]=M+g*h,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,g=l*p,M=h*u,b=h*p;e[0]=f+b*a,e[4]=M*a-g,e[8]=o*h,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=g*a-M,e[6]=b+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,g=l*p,M=h*u,b=h*p;e[0]=f-b*a,e[4]=-o*p,e[8]=M+g*a,e[1]=g+M*a,e[5]=o*u,e[9]=b-f*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,g=o*p,M=a*u,b=a*p;e[0]=l*u,e[4]=M*h-g,e[8]=f*h+b,e[1]=l*p,e[5]=b*h+f,e[9]=g*h-M,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,g=o*h,M=a*l,b=a*h;e[0]=l*u,e[4]=b-f*p,e[8]=M*p+g,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=g*p+M,e[10]=f-b*p}else if(t.order==="XZY"){let f=o*l,g=o*h,M=a*l,b=a*h;e[0]=l*u,e[4]=-p,e[8]=h*u,e[1]=f*p+b,e[5]=o*u,e[9]=g*p-M,e[2]=M*p-g,e[6]=a*u,e[10]=b*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Yf)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ti.crossVectors(n,Sn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ti.crossVectors(n,Sn)),Ti.normalize(),ta.crossVectors(Sn,Ti),s[0]=Ti.x,s[4]=ta.x,s[8]=Sn.x,s[1]=Ti.y,s[5]=ta.y,s[9]=Sn.y,s[2]=Ti.z,s[6]=ta.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],u=n[1],p=n[5],f=n[9],g=n[13],M=n[2],b=n[6],m=n[10],d=n[14],E=n[3],S=n[7],D=n[11],V=n[15],N=s[0],P=s[4],K=s[8],w=s[12],R=s[1],O=s[5],$=s[9],j=s[13],k=s[2],q=s[6],L=s[10],tt=s[14],ot=s[3],it=s[7],W=s[11],ht=s[15];return r[0]=o*N+a*R+l*k+h*ot,r[4]=o*P+a*O+l*q+h*it,r[8]=o*K+a*$+l*L+h*W,r[12]=o*w+a*j+l*tt+h*ht,r[1]=u*N+p*R+f*k+g*ot,r[5]=u*P+p*O+f*q+g*it,r[9]=u*K+p*$+f*L+g*W,r[13]=u*w+p*j+f*tt+g*ht,r[2]=M*N+b*R+m*k+d*ot,r[6]=M*P+b*O+m*q+d*it,r[10]=M*K+b*$+m*L+d*W,r[14]=M*w+b*j+m*tt+d*ht,r[3]=E*N+S*R+D*k+V*ot,r[7]=E*P+S*O+D*q+V*it,r[11]=E*K+S*$+D*L+V*W,r[15]=E*w+S*j+D*tt+V*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],u=t[2],p=t[6],f=t[10],g=t[14],M=t[3],b=t[7],m=t[11],d=t[15];return M*(+r*l*p-s*h*p-r*a*f+n*h*f+s*a*g-n*l*g)+b*(+e*l*g-e*h*f+r*o*f-s*o*g+s*h*u-r*l*u)+m*(+e*h*p-e*a*g-r*o*p+n*o*g+r*a*u-n*h*u)+d*(-s*a*u-e*l*p+e*a*f+s*o*p-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=t[9],f=t[10],g=t[11],M=t[12],b=t[13],m=t[14],d=t[15],E=p*m*h-b*f*h+b*l*g-a*m*g-p*l*d+a*f*d,S=M*f*h-u*m*h-M*l*g+o*m*g+u*l*d-o*f*d,D=u*b*h-M*p*h+M*a*g-o*b*g-u*a*d+o*p*d,V=M*p*l-u*b*l-M*a*f+o*b*f+u*a*m-o*p*m,N=e*E+n*S+s*D+r*V;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/N;return t[0]=E*P,t[1]=(b*f*r-p*m*r-b*s*g+n*m*g+p*s*d-n*f*d)*P,t[2]=(a*m*r-b*l*r+b*s*h-n*m*h-a*s*d+n*l*d)*P,t[3]=(p*l*r-a*f*r-p*s*h+n*f*h+a*s*g-n*l*g)*P,t[4]=S*P,t[5]=(u*m*r-M*f*r+M*s*g-e*m*g-u*s*d+e*f*d)*P,t[6]=(M*l*r-o*m*r-M*s*h+e*m*h+o*s*d-e*l*d)*P,t[7]=(o*f*r-u*l*r+u*s*h-e*f*h-o*s*g+e*l*g)*P,t[8]=D*P,t[9]=(M*p*r-u*b*r-M*n*g+e*b*g+u*n*d-e*p*d)*P,t[10]=(o*b*r-M*a*r+M*n*h-e*b*h-o*n*d+e*a*d)*P,t[11]=(u*a*r-o*p*r-u*n*h+e*p*h+o*n*g-e*a*g)*P,t[12]=V*P,t[13]=(u*b*s-M*p*s+M*n*f-e*b*f-u*n*m+e*p*m)*P,t[14]=(M*a*s-o*b*s-M*n*l+e*b*l+o*n*m-e*a*m)*P,t[15]=(o*p*s-u*a*s+u*n*l-e*p*l-o*n*f+e*a*f)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+n,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,u=o+o,p=a+a,f=r*h,g=r*u,M=r*p,b=o*u,m=o*p,d=a*p,E=l*h,S=l*u,D=l*p,V=n.x,N=n.y,P=n.z;return s[0]=(1-(b+d))*V,s[1]=(g+D)*V,s[2]=(M-S)*V,s[3]=0,s[4]=(g-D)*N,s[5]=(1-(f+d))*N,s[6]=(m+E)*N,s[7]=0,s[8]=(M+S)*P,s[9]=(m-E)*P,s[10]=(1-(f+b))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let h=1/r,u=1/o,p=1/a;return On.elements[0]*=h,On.elements[1]*=h,On.elements[2]*=h,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=p,On.elements[9]*=p,On.elements[10]*=p,e.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),g,M;if(a===hi)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===wa)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi){let l=this.elements,h=1/(e-t),u=1/(n-s),p=1/(o-r),f=(e+t)*h,g=(n+s)*u,M,b;if(a===hi)M=(o+r)*p,b=-2*p;else if(a===wa)M=r*p,b=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=b,l[14]=-M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new Y,On=new Ge,qf=new Y(0,0,0),Yf=new Y(1,1,1),Ti=new Y,ta=new Y,Sn=new Y,th=new Ge,eh=new Vn,Vs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],p=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vs.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,nh=new Y,bs=new Vn,ri=new Ge,ea=new Y,lr=new Y,Zf=new Y,Jf=new Vn,ih=new Y(1,0,0),sh=new Y(0,1,0),rh=new Y(0,0,1),Kf={type:"added"},jf={type:"removed"},rn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Vs,n=new Vn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new ue}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(lr,ea,this.up):ri.lookAt(ea,lr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ri),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Kf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),u=o(t.images),p=o(t.shapes),f=o(t.skeletons),g=o(t.animations),M=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),M.length>0&&(n.nodes=M)}return n.object=s,n;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new Y(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new Y,ai=new Y,Uo=new Y,oi=new Y,Ss=new Y,ws=new Y,ah=new Y,No=new Y,Oo=new Y,Fo=new Y,na=!1,Ds=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ai.subVectors(n,e),Uo.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ai),l=Fn.dot(Uo),h=ai.dot(ai),u=ai.dot(Uo),p=o*h-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,g=(h*l-a*u)*f,M=(o*u-a*l)*f;return r.set(1-g-M,M,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getUV(t,e,n,s,r,o,a,l){return na===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),na=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ai.subVectors(t,e),Fn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return na===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),na=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),ws.subVectors(r,n),No.subVectors(t,n);let l=Ss.dot(No),h=ws.dot(No);if(l<=0&&h<=0)return e.copy(n);Oo.subVectors(t,s);let u=Ss.dot(Oo),p=ws.dot(Oo);if(u>=0&&p<=u)return e.copy(s);let f=l*p-u*h;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ss,o);Fo.subVectors(t,r);let g=Ss.dot(Fo),M=ws.dot(Fo);if(M>=0&&g<=M)return e.copy(r);let b=g*h-l*M;if(b<=0&&h>=0&&M<=0)return a=h/(h-M),e.copy(n).addScaledVector(ws,a);let m=u*M-g*p;if(m<=0&&p-u>=0&&g-M>=0)return ah.subVectors(r,s),a=(p-u)/(p-u+(g-M)),e.copy(s).addScaledVector(ah,a);let d=1/(m+b+f);return o=b*d,a=f*d,e.copy(n).addScaledVector(Ss,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Bo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=kf(t,1),e=vn(e,0,1),n=vn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bo(o,r,t+1/3),this.g=Bo(o,r,t),this.b=Bo(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Ae.fromWorkingColorSpace(cn.copy(this),t),Math.round(vn(cn.r*255,0,255))*65536+Math.round(vn(cn.g*255,0,255))*256+Math.round(vn(cn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let p=o-a;switch(h=u<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=nn){Ae.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(ia);let n=wo(Ei.h,ia.h,e),s=wo(Ei.s,ia.s,e),r=wo(Ei.l,ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new fe;fe.NAMES=Jh;var Qf=0,ns=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=Os,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Zo,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Zo&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pi=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new Y,sa=new de,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ar(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yl&&(t.usage=this.usage),t}};var Pa=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ia=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var td=0,Pn=new Ge,zo=new rn,Ts=new Y,wn=new di,hr=new di,je=new Y,Mn=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?Ia:Pa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return zo.lookAt(t),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(wn.min,hr.min),wn.expandByPoint(je),je.addVectors(wn.max,hr.max),wn.expandByPoint(je)):(wn.expandByPoint(hr.min),wn.expandByPoint(hr.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)je.fromBufferAttribute(a,h),l&&(Ts.fromBufferAttribute(t,h),je.add(Ts)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],u=[];for(let R=0;R<a;R++)h[R]=new Y,u[R]=new Y;let p=new Y,f=new Y,g=new Y,M=new de,b=new de,m=new de,d=new Y,E=new Y;function S(R,O,$){p.fromArray(s,R*3),f.fromArray(s,O*3),g.fromArray(s,$*3),M.fromArray(o,R*2),b.fromArray(o,O*2),m.fromArray(o,$*2),f.sub(p),g.sub(p),b.sub(M),m.sub(M);let j=1/(b.x*m.y-m.x*b.y);isFinite(j)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(g,-b.y).multiplyScalar(j),E.copy(g).multiplyScalar(b.x).addScaledVector(f,-m.x).multiplyScalar(j),h[R].add(d),h[O].add(d),h[$].add(d),u[R].add(E),u[O].add(E),u[$].add(E))}let D=this.groups;D.length===0&&(D=[{start:0,count:n.length}]);for(let R=0,O=D.length;R<O;++R){let $=D[R],j=$.start,k=$.count;for(let q=j,L=j+k;q<L;q+=3)S(n[q+0],n[q+1],n[q+2])}let V=new Y,N=new Y,P=new Y,K=new Y;function w(R){P.fromArray(r,R*3),K.copy(P);let O=h[R];V.copy(O),V.sub(P.multiplyScalar(P.dot(O))).normalize(),N.crossVectors(K,O);let j=N.dot(u[R])<0?-1:1;l[R*4]=V.x,l[R*4+1]=V.y,l[R*4+2]=V.z,l[R*4+3]=j}for(let R=0,O=D.length;R<O;++R){let $=D[R],j=$.start,k=$.count;for(let q=j,L=j+k;q<L;q+=3)w(n[q+0]),w(n[q+1]),w(n[q+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,h=new Y,u=new Y,p=new Y;if(t)for(let f=0,g=t.count;f<g;f+=3){let M=t.getX(f+0),b=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(n,M),l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,m),a.add(u),l.add(u),h.add(u),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,p=a.normalized,f=new h.constructor(l.length*u),g=0,M=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?g=l[b]*a.data.stride+a.offset:g=l[b]*u;for(let d=0;d<u;d++)f[M++]=h[g++]}return new sn(f,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,p=h.length;u<p;u++){let f=h[u],g=t(f,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let p=0,f=h.length;p<f;p++){let g=h[p];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],p=r[h];for(let f=0,g=p.length;f<g;f++)u.push(p[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let p=o[h];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oh=new Ge,Yi=new rc,ra=new es,ch=new Y,Es=new Y,As=new Y,Rs=new Y,ko=new Y,aa=new Y,oa=new de,ca=new de,la=new de,lh=new Y,hh=new Y,uh=new Y,ha=new Y,ua=new Y,Be=class extends rn{constructor(t=new Mn,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){aa.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],p=r[l];u!==0&&(ko.fromBufferAttribute(p,t),o?aa.addScaledVector(ko,u):aa.addScaledVector(ko.sub(e),u))}e.add(aa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(ra.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ra,ch)===null||Yi.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(oh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,b=f.length;M<b;M++){let m=f[M],d=o[m.materialIndex],E=Math.max(m.start,g.start),S=Math.min(a.count,Math.min(m.start+m.count,g.start+g.count));for(let D=E,V=S;D<V;D+=3){let N=a.getX(D),P=a.getX(D+1),K=a.getX(D+2);s=fa(this,d,t,n,h,u,p,N,P,K),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let M=Math.max(0,g.start),b=Math.min(a.count,g.start+g.count);for(let m=M,d=b;m<d;m+=3){let E=a.getX(m),S=a.getX(m+1),D=a.getX(m+2);s=fa(this,o,t,n,h,u,p,E,S,D),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let M=0,b=f.length;M<b;M++){let m=f[M],d=o[m.materialIndex],E=Math.max(m.start,g.start),S=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let D=E,V=S;D<V;D+=3){let N=D,P=D+1,K=D+2;s=fa(this,d,t,n,h,u,p,N,P,K),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let M=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let m=M,d=b;m<d;m+=3){let E=m,S=m+1,D=m+2;s=fa(this,o,t,n,h,u,p,E,S,D),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ed(i,t,e,n,s,r,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Li,a),l===null)return null;ua.copy(a),ua.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ua);return h<e.near||h>e.far?null:{distance:h,point:ua.clone(),object:i}}function fa(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Es),i.getVertexPosition(l,As),i.getVertexPosition(h,Rs);let u=ed(i,t,e,n,Es,As,Rs,ha);if(u){s&&(oa.fromBufferAttribute(s,a),ca.fromBufferAttribute(s,l),la.fromBufferAttribute(s,h),u.uv=Ds.getInterpolation(ha,Es,As,Rs,oa,ca,la,new de)),r&&(oa.fromBufferAttribute(r,a),ca.fromBufferAttribute(r,l),la.fromBufferAttribute(r,h),u.uv1=Ds.getInterpolation(ha,Es,As,Rs,oa,ca,la,new de),u.uv2=u.uv1),o&&(lh.fromBufferAttribute(o,a),hh.fromBufferAttribute(o,l),uh.fromBufferAttribute(o,h),u.normal=Ds.getInterpolation(ha,Es,As,Rs,lh,hh,uh,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new Y,materialIndex:0};Ds.getNormal(Es,As,Rs,p.normal),u.face=p}return u}var is=class i extends Mn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],p=[],f=0,g=0;M("z","y","x",-1,-1,n,e,t,o,r,0),M("z","y","x",1,-1,n,e,-t,o,r,1),M("x","z","y",1,1,t,n,e,s,o,2),M("x","z","y",1,-1,t,n,-e,s,o,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(p,2));function M(b,m,d,E,S,D,V,N,P,K,w){let R=D/P,O=V/K,$=D/2,j=V/2,k=N/2,q=P+1,L=K+1,tt=0,ot=0,it=new Y;for(let W=0;W<L;W++){let ht=W*O-j;for(let wt=0;wt<q;wt++){let et=wt*R-$;it[b]=et*E,it[m]=ht*S,it[d]=k,h.push(it.x,it.y,it.z),it[b]=0,it[m]=0,it[d]=N>0?1:-1,u.push(it.x,it.y,it.z),p.push(wt/P),p.push(1-W/K),tt+=1}}for(let W=0;W<K;W++)for(let ht=0;ht<P;ht++){let wt=f+ht+q*W,et=f+ht+q*(W+1),ut=f+(ht+1)+q*(W+1),Et=f+(ht+1)+q*W;l.push(wt,et,Et),l.push(et,ut,Et),ot+=6}a.addGroup(g,ot,w),g+=ot,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function nd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kh(i){return i.getRenderTarget()===null?i.outputColorSpace:Ae.workingColorSpace}var id={clone:Hs,merge:dn},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},La=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mn=class extends La{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(So*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Ps=1,ac=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Cs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new mn(Cs,Ps,t,e);r.layers=this.layers,this.add(r);let o=new mn(Cs,Ps,t,e);o.layers=this.layers,this.add(o);let a=new mn(Cs,Ps,t,e);a.layers=this.layers,this.add(a);let l=new mn(Cs,Ps,t,e);l.layers=this.layers,this.add(l);let h=new mn(Cs,Ps,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(p,f,g),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},Da=class extends Gn{constructor(t,e,n,s,r,o,a,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oc=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(dr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ts?nn:Ln),this.texture=new Da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new is(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ci});r.uniforms.tEquirect.value=e;let o=new Be(s,r),a=e.minFilter;return e.minFilter===mr&&(e.minFilter=In),new ac(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Go=new Y,ad=new Y,od=new ue,li=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Go.subVectors(n,e).cross(ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Go),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||od.getNormalMatrix(t),s=this.coplanarPoint(Go).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new es,da=new Y,_r=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],u=s[5],p=s[6],f=s[7],g=s[8],M=s[9],b=s[10],m=s[11],d=s[12],E=s[13],S=s[14],D=s[15];if(n[0].setComponents(l-r,f-h,m-g,D-d).normalize(),n[1].setComponents(l+r,f+h,m+g,D+d).normalize(),n[2].setComponents(l+o,f+u,m+M,D+E).normalize(),n[3].setComponents(l-o,f-u,m-M,D-E).normalize(),n[4].setComponents(l-a,f-p,m-b,D-S).normalize(),e===hi)n[5].setComponents(l+a,f+p,m+b,D+S).normalize();else if(e===wa)n[5].setComponents(a,p,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,u){let p=h.array,f=h.usage,g=p.byteLength,M=i.createBuffer();i.bindBuffer(u,M),i.bufferData(u,p,f),h.onUploadCallback();let b;if(p instanceof Float32Array)b=i.FLOAT;else if(p instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)b=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else b=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)b=i.SHORT;else if(p instanceof Uint32Array)b=i.UNSIGNED_INT;else if(p instanceof Int32Array)b=i.INT;else if(p instanceof Int8Array)b=i.BYTE;else if(p instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:M,type:b,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:g}}function r(h,u,p){let f=u.array,g=u._updateRange,M=u.updateRanges;if(i.bindBuffer(p,h),g.count===-1&&M.length===0&&i.bufferSubData(p,0,f),M.length!==0){for(let b=0,m=M.length;b<m;b++){let d=M[b];e?i.bufferSubData(p,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(p,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}g.count!==-1&&(e?i.bufferSubData(p,g.offset*f.BYTES_PER_ELEMENT,f,g.offset,g.count):i.bufferSubData(p,g.offset*f.BYTES_PER_ELEMENT,f.subarray(g.offset,g.offset+g.count)),g.count=-1),u.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);u&&(i.deleteBuffer(u.buffer),n.delete(h))}function l(h,u){if(h.isGLBufferAttribute){let f=n.get(h);(!f||f.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let p=n.get(h);if(p===void 0)n.set(h,s(h,u));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,u),p.version=h.version}}return{get:o,remove:a,update:l}}var xr=class i extends Mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,u=l+1,p=t/a,f=e/l,g=[],M=[],b=[],m=[];for(let d=0;d<u;d++){let E=d*f-o;for(let S=0;S<h;S++){let D=S*p-r;M.push(D,-E,0),b.push(0,0,1),m.push(S/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<a;E++){let S=E+h*d,D=E+h*(d+1),V=E+1+h*(d+1),N=E+1+h*d;g.push(S,D,N),g.push(D,V,N)}this.setIndex(g),this.setAttribute("position",new Ue(M,3)),this.setAttribute("normal",new Ue(b,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ld=`#ifdef USE_ALPHAHASH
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
#endif`,fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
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
} // validated`,bd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
} // validated`,Dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`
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
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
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
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,lp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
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
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cp=`#ifndef FLAT_SHADED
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
#endif`,Ip=`#ifdef USE_NORMALMAP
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
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,lm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`#include <common>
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
}`,mm=`#if DEPTH_PACKING == 3200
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
}`,gm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,bm=`#include <common>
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
}`,wm=`#define LAMBERT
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
}`,Tm=`#define LAMBERT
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
}`,Em=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Cm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Lm=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
}`,Um=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,zm=`uniform vec3 color;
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
}`,km=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:ld,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:fd,alphatest_fragment:dd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:yd,beginnormal_vertex:vd,bsdfs:Md,iridescence_fragment:bd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Ad,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Pd,color_vertex:Id,common:Ld,cube_uv_reflection_fragment:Dd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:Od,emissivemap_fragment:Fd,emissivemap_pars_fragment:Bd,colorspace_fragment:zd,colorspace_pars_fragment:kd,envmap_fragment:Gd,envmap_common_pars_fragment:Vd,envmap_pars_fragment:Hd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:np,envmap_vertex:Xd,fog_vertex:qd,fog_pars_vertex:Yd,fog_fragment:$d,fog_pars_fragment:Zd,gradientmap_pars_fragment:Jd,lightmap_fragment:Kd,lightmap_pars_fragment:jd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:tp,lights_pars_begin:ep,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:cp,lights_fragment_begin:lp,lights_fragment_maps:hp,lights_fragment_end:up,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:_p,map_particle_fragment:xp,map_particle_pars_fragment:yp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:Mp,morphcolor_vertex:bp,morphnormal_vertex:Sp,morphtarget_pars_vertex:wp,morphtarget_vertex:Tp,normal_fragment_begin:Ep,normal_fragment_maps:Ap,normal_pars_fragment:Rp,normal_pars_vertex:Cp,normal_vertex:Pp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Np,opaque_fragment:Op,packing:Fp,premultiplied_alpha_fragment:Bp,project_vertex:zp,dithering_fragment:kp,dithering_pars_fragment:Gp,roughnessmap_fragment:Vp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Wp,shadowmap_pars_vertex:Xp,shadowmap_vertex:qp,shadowmask_pars_fragment:Yp,skinbase_vertex:$p,skinning_pars_vertex:Zp,skinning_vertex:Jp,skinnormal_vertex:Kp,specularmap_fragment:jp,specularmap_pars_fragment:Qp,tonemapping_fragment:tm,tonemapping_pars_fragment:em,transmission_fragment:nm,transmission_pars_fragment:im,uv_pars_fragment:sm,uv_pars_vertex:rm,uv_vertex:am,worldpos_vertex:om,background_vert:cm,background_frag:lm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:fm,cube_frag:dm,depth_vert:pm,depth_frag:mm,distanceRGBA_vert:gm,distanceRGBA_frag:_m,equirect_vert:xm,equirect_frag:ym,linedashed_vert:vm,linedashed_frag:Mm,meshbasic_vert:bm,meshbasic_frag:Sm,meshlambert_vert:wm,meshlambert_frag:Tm,meshmatcap_vert:Em,meshmatcap_frag:Am,meshnormal_vert:Rm,meshnormal_frag:Cm,meshphong_vert:Pm,meshphong_frag:Im,meshphysical_vert:Lm,meshphysical_frag:Dm,meshtoon_vert:Um,meshtoon_frag:Nm,points_vert:Om,points_frag:Fm,shadow_vert:Bm,shadow_frag:zm,sprite_vert:km,sprite_frag:Gm},Tt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Jn={basic:{uniforms:dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new fe(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:dn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:dn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new fe(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:dn([Tt.points,Tt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:dn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:dn([Tt.common,Tt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:dn([Tt.sprite,Tt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:dn([Tt.common,Tt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:dn([Tt.lights,Tt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Jn.physical={uniforms:dn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var pa={r:0,b:0,g:0};function Vm(i,t,e,n,s,r,o){let a=new fe(0),l=r===!0?0:1,h,u,p=null,f=0,g=null;function M(m,d){let E=!1,S=d.isScene===!0?d.background:null;S&&S.isTexture&&(S=(d.backgroundBlurriness>0?e:t).get(S)),S===null?b(a,l):S&&S.isColor&&(b(S,1),E=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),S&&(S.isCubeTexture||S.mapping===Ha)?(u===void 0&&(u=new Be(new is(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Hs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(V,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=Ae.getTransfer(S.colorSpace)!==De,(p!==S||f!==S.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,p=S,f=S.version,g=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Be(new xr(2,2),new mi({name:"BackgroundMaterial",uniforms:Hs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Ae.getTransfer(S.colorSpace)!==De,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||f!==S.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,p=S,f=S.version,g=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function b(m,d){m.getRGB(pa,Kh(i)),n.buffers.color.setClear(pa.r,pa.g,pa.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),l=d,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,b(a,l)},render:M}}function Hm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),h=l,u=!1;function p(k,q,L,tt,ot){let it=!1;if(o){let W=b(tt,L,q);h!==W&&(h=W,g(h.object)),it=d(k,tt,L,ot),it&&E(k,tt,L,ot)}else{let W=q.wireframe===!0;(h.geometry!==tt.id||h.program!==L.id||h.wireframe!==W)&&(h.geometry=tt.id,h.program=L.id,h.wireframe=W,it=!0)}ot!==null&&e.update(ot,i.ELEMENT_ARRAY_BUFFER),(it||u)&&(u=!1,K(k,q,L,tt),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ot).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(k){return n.isWebGL2?i.bindVertexArray(k):r.bindVertexArrayOES(k)}function M(k){return n.isWebGL2?i.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function b(k,q,L){let tt=L.wireframe===!0,ot=a[k.id];ot===void 0&&(ot={},a[k.id]=ot);let it=ot[q.id];it===void 0&&(it={},ot[q.id]=it);let W=it[tt];return W===void 0&&(W=m(f()),it[tt]=W),W}function m(k){let q=[],L=[],tt=[];for(let ot=0;ot<s;ot++)q[ot]=0,L[ot]=0,tt[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:L,attributeDivisors:tt,object:k,attributes:{},index:null}}function d(k,q,L,tt){let ot=h.attributes,it=q.attributes,W=0,ht=L.getAttributes();for(let wt in ht)if(ht[wt].location>=0){let ut=ot[wt],Et=it[wt];if(Et===void 0&&(wt==="instanceMatrix"&&k.instanceMatrix&&(Et=k.instanceMatrix),wt==="instanceColor"&&k.instanceColor&&(Et=k.instanceColor)),ut===void 0||ut.attribute!==Et||Et&&ut.data!==Et.data)return!0;W++}return h.attributesNum!==W||h.index!==tt}function E(k,q,L,tt){let ot={},it=q.attributes,W=0,ht=L.getAttributes();for(let wt in ht)if(ht[wt].location>=0){let ut=it[wt];ut===void 0&&(wt==="instanceMatrix"&&k.instanceMatrix&&(ut=k.instanceMatrix),wt==="instanceColor"&&k.instanceColor&&(ut=k.instanceColor));let Et={};Et.attribute=ut,ut&&ut.data&&(Et.data=ut.data),ot[wt]=Et,W++}h.attributes=ot,h.attributesNum=W,h.index=tt}function S(){let k=h.newAttributes;for(let q=0,L=k.length;q<L;q++)k[q]=0}function D(k){V(k,0)}function V(k,q){let L=h.newAttributes,tt=h.enabledAttributes,ot=h.attributeDivisors;L[k]=1,tt[k]===0&&(i.enableVertexAttribArray(k),tt[k]=1),ot[k]!==q&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,q),ot[k]=q)}function N(){let k=h.newAttributes,q=h.enabledAttributes;for(let L=0,tt=q.length;L<tt;L++)q[L]!==k[L]&&(i.disableVertexAttribArray(L),q[L]=0)}function P(k,q,L,tt,ot,it,W){W===!0?i.vertexAttribIPointer(k,q,L,ot,it):i.vertexAttribPointer(k,q,L,tt,ot,it)}function K(k,q,L,tt){if(n.isWebGL2===!1&&(k.isInstancedMesh||tt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;S();let ot=tt.attributes,it=L.getAttributes(),W=q.defaultAttributeValues;for(let ht in it){let wt=it[ht];if(wt.location>=0){let et=ot[ht];if(et===void 0&&(ht==="instanceMatrix"&&k.instanceMatrix&&(et=k.instanceMatrix),ht==="instanceColor"&&k.instanceColor&&(et=k.instanceColor)),et!==void 0){let ut=et.normalized,Et=et.itemSize,Pt=e.get(et);if(Pt===void 0)continue;let Nt=Pt.buffer,re=Pt.type,ae=Pt.bytesPerElement,Kt=n.isWebGL2===!0&&(re===i.INT||re===i.UNSIGNED_INT||et.gpuType===zh);if(et.isInterleavedBufferAttribute){let pe=et.data,st=pe.stride,tn=et.offset;if(pe.isInstancedInterleavedBuffer){for(let Wt=0;Wt<wt.locationSize;Wt++)V(wt.location+Wt,pe.meshPerAttribute);k.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Wt=0;Wt<wt.locationSize;Wt++)D(wt.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let Wt=0;Wt<wt.locationSize;Wt++)P(wt.location+Wt,Et/wt.locationSize,re,ut,st*ae,(tn+Et/wt.locationSize*Wt)*ae,Kt)}else{if(et.isInstancedBufferAttribute){for(let pe=0;pe<wt.locationSize;pe++)V(wt.location+pe,et.meshPerAttribute);k.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let pe=0;pe<wt.locationSize;pe++)D(wt.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let pe=0;pe<wt.locationSize;pe++)P(wt.location+pe,Et/wt.locationSize,re,ut,Et*ae,Et/wt.locationSize*pe*ae,Kt)}}else if(W!==void 0){let ut=W[ht];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(wt.location,ut);break;case 3:i.vertexAttrib3fv(wt.location,ut);break;case 4:i.vertexAttrib4fv(wt.location,ut);break;default:i.vertexAttrib1fv(wt.location,ut)}}}}N()}function w(){$();for(let k in a){let q=a[k];for(let L in q){let tt=q[L];for(let ot in tt)M(tt[ot].object),delete tt[ot];delete q[L]}delete a[k]}}function R(k){if(a[k.id]===void 0)return;let q=a[k.id];for(let L in q){let tt=q[L];for(let ot in tt)M(tt[ot].object),delete tt[ot];delete q[L]}delete a[k.id]}function O(k){for(let q in a){let L=a[q];if(L[k.id]===void 0)continue;let tt=L[k.id];for(let ot in tt)M(tt[ot].object),delete tt[ot];delete L[k.id]}}function $(){j(),u=!0,h!==l&&(h=l,g(h.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:$,resetDefaultState:j,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:O,initAttributes:S,enableAttribute:D,disableUnusedAttributes:N}}function Wm(i,t,e,n){let s=n.isWebGL2,r;function o(u){r=u}function a(u,p){i.drawArrays(r,u,p),e.update(p,r,1)}function l(u,p,f){if(f===0)return;let g,M;if(s)g=i,M="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),M="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[M](r,u,p,f),e.update(p,r,f)}function h(u,p,f){if(f===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let M=0;M<f;M++)this.render(u[M],p[M]);else{g.multiDrawArraysWEBGL(r,u,0,p,0,f);let M=0;for(let b=0;b<f;b++)M+=p[b];e.update(M,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function Xm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),b=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=f>0,D=o||t.has("OES_texture_float"),V=S&&D,N=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:M,maxAttributes:b,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:E,vertexTextures:S,floatFragmentTextures:D,floatVertexTextures:V,maxSamples:N}}function qm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new li,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||n!==0||s;return s=f,n=p.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=u(p,f,0)},this.setState=function(p,f,g){let M=p.clippingPlanes,b=p.clipIntersection,m=p.clipShadows,d=i.get(p);if(!s||M===null||M.length===0||r&&!m)r?u(null):h();else{let E=r?0:n,S=E*4,D=d.clippingState||null;l.value=D,D=u(M,f,S,g);for(let V=0;V!==S;++V)D[V]=e[V];d.clippingState=D,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,f,g,M){let b=p!==null?p.length:0,m=null;if(b!==0){if(m=l.value,M!==!0||m===null){let d=g+b*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,D=g;S!==b;++S,D+=4)o.copy(p[S]).applyMatrix4(E,a),o.normal.toArray(m,D),m[D+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}function Ym(i){let t=new WeakMap;function e(o,a){return a===Jo?o.mapping=zs:a===Ko&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jo||a===Ko)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new oc(l.height/2);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ua=class extends La{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=4,fh=[.125,.215,.35,.446,.526,.582],Ki=20,Vo=new Ua,dh=new fe,Ho=null,Wo=0,Xo=0,Zi=(1+Math.sqrt(5))/2,Is=1/Zi,ph=[new Y(1,1,1),new Y(-1,1,1),new Y(1,1,-1),new Y(-1,1,-1),new Y(0,Zi,Is),new Y(0,Zi,-Is),new Y(Is,0,Zi),new Y(-Is,0,Zi),new Y(Zi,Is,0),new Y(-Zi,Is,0)],Na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ho=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ho,Wo,Xo),t.scissorTest=!1,ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ho=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:gr,format:kn,colorSpace:ui,depthBuffer:!1},s=mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(r)),this._blurMaterial=Zm(r,t,e)}return s}_compileMaterial(t){let e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,Vo)}_sceneToCubeUV(t,e,n,s){let a=new mn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(dh),u.toneMapping=Pi,u.autoClear=!1;let g=new pi({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),M=new Be(new is,g),b=!1,m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,b=!0):(g.color.copy(dh),b=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(a.up.set(0,l[d],0),a.lookAt(h[d],0,0)):E===1?(a.up.set(0,0,l[d]),a.lookAt(0,h[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,h[d]));let S=this._cubeSize;ma(s,E*S,d>2?S:0,S,S),u.setRenderTarget(s),b&&u.render(M,a),u.render(t,a)}M.geometry.dispose(),M.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ma(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Vo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ph[(s-1)%ph.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new Be(this._lodPlanes[s],h),f=h.uniforms,g=this._sizeLods[n]-1,M=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Ki-1),b=r/M,m=isFinite(r)?1+Math.floor(u*b):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let d=[],E=0;for(let P=0;P<Ki;++P){let K=P/b,w=Math.exp(-K*K/2);d.push(w),P===0?E+=w:P<m&&(E+=2*w)}for(let P=0;P<d.length;P++)d[P]=d[P]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=M,f.mipInt.value=S-n;let D=this._sizeLods[s],V=3*D*(s>S-Us?s-S+Us:0),N=4*(this._cubeSize-D);ma(e,V,N,3*D,2*D),l.setRenderTarget(e),l.render(p,Vo)}};function $m(i){let t=[],e=[],n=[],s=i,r=i-Us+1+fh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Us?l=fh[o-i+Us-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),u=-h,p=1+h,f=[u,u,p,u,p,p,u,u,p,p,u,p],g=6,M=6,b=3,m=2,d=1,E=new Float32Array(b*M*g),S=new Float32Array(m*M*g),D=new Float32Array(d*M*g);for(let N=0;N<g;N++){let P=N%3*2/3-1,K=N>2?0:-1,w=[P,K,0,P+2/3,K,0,P+2/3,K+1,0,P,K,0,P+2/3,K+1,0,P,K+1,0];E.set(w,b*M*N),S.set(f,m*M*N);let R=[N,N,N,N,N,N];D.set(R,d*M*N)}let V=new Mn;V.setAttribute("position",new sn(E,b)),V.setAttribute("uv",new sn(S,m)),V.setAttribute("faceIndex",new sn(D,d)),t.push(V),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mh(i,t,e){let n=new fi(i,t,e);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ma(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zm(i,t,e){let n=new Float32Array(Ki),s=new Y(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function gh(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function _h(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function Jm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===Jo||l===Ko,u=l===zs||l===ks;if(h||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let p=t.get(a);return e===null&&(e=new Na(i)),p=h?e.fromEquirectangular(a,p):e.fromCubemap(a,p),t.set(a,p),p.texture}else{if(t.has(a))return t.get(a).texture;{let p=a.image;if(h&&p&&p.height>0||u&&p&&s(p)){e===null&&(e=new Na(i));let f=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Km(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jm(i,t,e,n){let s={},r=new WeakMap;function o(p){let f=p.target;f.index!==null&&t.remove(f.index);for(let M in f.attributes)t.remove(f.attributes[M]);for(let M in f.morphAttributes){let b=f.morphAttributes[M];for(let m=0,d=b.length;m<d;m++)t.remove(b[m])}f.removeEventListener("dispose",o),delete s[f.id];let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(p,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(p){let f=p.attributes;for(let M in f)t.update(f[M],i.ARRAY_BUFFER);let g=p.morphAttributes;for(let M in g){let b=g[M];for(let m=0,d=b.length;m<d;m++)t.update(b[m],i.ARRAY_BUFFER)}}function h(p){let f=[],g=p.index,M=p.attributes.position,b=0;if(g!==null){let E=g.array;b=g.version;for(let S=0,D=E.length;S<D;S+=3){let V=E[S+0],N=E[S+1],P=E[S+2];f.push(V,N,N,P,P,V)}}else if(M!==void 0){let E=M.array;b=M.version;for(let S=0,D=E.length/3-1;S<D;S+=3){let V=S+0,N=S+1,P=S+2;f.push(V,N,N,P,P,V)}}else return;let m=new(Zh(f)?Ia:Pa)(f,1);m.version=b;let d=r.get(p);d&&t.remove(d),r.set(p,m)}function u(p){let f=r.get(p);if(f){let g=p.index;g!==null&&f.version<g.version&&h(p)}else h(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:u}}function Qm(i,t,e,n){let s=n.isWebGL2,r;function o(g){r=g}let a,l;function h(g){a=g.type,l=g.bytesPerElement}function u(g,M){i.drawElements(r,M,a,g*l),e.update(M,r,1)}function p(g,M,b){if(b===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,M,a,g*l,b),e.update(M,r,b)}function f(g,M,b){if(b===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<b;d++)this.render(g[d]/l,M[d]);else{m.multiDrawElementsWEBGL(r,M,0,a,g,0,b);let d=0;for(let E=0;E<b;E++)d+=M[E];e.update(d,r,1)}}this.setMode=o,this.setIndex=h,this.render=u,this.renderInstances=p,this.renderMultiDraw=f}function t0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e0(i,t){return i[0]-t[0]}function n0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function i0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Qe,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,u,p){let f=h.morphTargetInfluences;if(t.isWebGL2===!0){let g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,M=g!==void 0?g.length:0,b=r.get(u);if(b===void 0||b.count!==M){let k=function(){$.dispose(),r.delete(u),u.removeEventListener("dispose",k)};b!==void 0&&b.texture.dispose();let E=u.morphAttributes.position!==void 0,S=u.morphAttributes.normal!==void 0,D=u.morphAttributes.color!==void 0,V=u.morphAttributes.position||[],N=u.morphAttributes.normal||[],P=u.morphAttributes.color||[],K=0;E===!0&&(K=1),S===!0&&(K=2),D===!0&&(K=3);let w=u.attributes.position.count*K,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let O=new Float32Array(w*R*4*M),$=new Ra(O,w,R,M);$.type=Ri,$.needsUpdate=!0;let j=K*4;for(let q=0;q<M;q++){let L=V[q],tt=N[q],ot=P[q],it=w*R*4*q;for(let W=0;W<L.count;W++){let ht=W*j;E===!0&&(o.fromBufferAttribute(L,W),O[it+ht+0]=o.x,O[it+ht+1]=o.y,O[it+ht+2]=o.z,O[it+ht+3]=0),S===!0&&(o.fromBufferAttribute(tt,W),O[it+ht+4]=o.x,O[it+ht+5]=o.y,O[it+ht+6]=o.z,O[it+ht+7]=0),D===!0&&(o.fromBufferAttribute(ot,W),O[it+ht+8]=o.x,O[it+ht+9]=o.y,O[it+ht+10]=o.z,O[it+ht+11]=ot.itemSize===4?o.w:1)}}b={count:M,texture:$,size:new de(w,R)},r.set(u,b),u.addEventListener("dispose",k)}let m=0;for(let E=0;E<f.length;E++)m+=f[E];let d=u.morphTargetsRelative?1:1-m;p.getUniforms().setValue(i,"morphTargetBaseInfluence",d),p.getUniforms().setValue(i,"morphTargetInfluences",f),p.getUniforms().setValue(i,"morphTargetsTexture",b.texture,e),p.getUniforms().setValue(i,"morphTargetsTextureSize",b.size)}else{let g=f===void 0?0:f.length,M=n[u.id];if(M===void 0||M.length!==g){M=[];for(let S=0;S<g;S++)M[S]=[S,0];n[u.id]=M}for(let S=0;S<g;S++){let D=M[S];D[0]=S,D[1]=f[S]}M.sort(n0);for(let S=0;S<8;S++)S<g&&M[S][1]?(a[S][0]=M[S][0],a[S][1]=M[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(e0);let b=u.morphAttributes.position,m=u.morphAttributes.normal,d=0;for(let S=0;S<8;S++){let D=a[S],V=D[0],N=D[1];V!==Number.MAX_SAFE_INTEGER&&N?(b&&u.getAttribute("morphTarget"+S)!==b[V]&&u.setAttribute("morphTarget"+S,b[V]),m&&u.getAttribute("morphNormal"+S)!==m[V]&&u.setAttribute("morphNormal"+S,m[V]),s[S]=N,d+=N):(b&&u.hasAttribute("morphTarget"+S)===!0&&u.deleteAttribute("morphTarget"+S),m&&u.hasAttribute("morphNormal"+S)===!0&&u.deleteAttribute("morphNormal"+S),s[S]=0)}let E=u.morphTargetsRelative?1:1-d;p.getUniforms().setValue(i,"morphTargetBaseInfluence",E),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function s0(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,u=l.geometry,p=t.get(l,u);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return p}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Oa=class extends Gn{constructor(t,e,n,s,r,o,a,l,h,u){if(u=u!==void 0?u:Qi,u!==Qi&&u!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Qi&&(n=Ai),n===void 0&&u===Gs&&(n=ji),super(null,s,r,o,a,l,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qh=new Gn,tu=new Oa(1,1);tu.compareFunction=$h;var eu=new Ra,nu=new sc,iu=new Da,xh=[],yh=[],vh=new Float32Array(16),Mh=new Float32Array(9),bh=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xa(i,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function l0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;bh.set(n),i.uniformMatrix2fv(this.addr,!1,bh),Je(e,n)}}function h0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Mh.set(n),i.uniformMatrix3fv(this.addr,!1,Mh),Je(e,n)}}function u0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;vh.set(n),i.uniformMatrix4fv(this.addr,!1,vh),Je(e,n)}}function f0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function g0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function v0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?tu:Qh;e.setTexture2D(t||r,s)}function M0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nu,s)}function b0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||iu,s)}function S0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||eu,s)}function w0(i){switch(i){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return c0;case 35674:return l0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return d0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return _0;case 36295:return x0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return S0}}function T0(i,t){i.uniform1fv(this.addr,t)}function E0(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function A0(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function R0(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function C0(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P0(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I0(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L0(i,t){i.uniform1iv(this.addr,t)}function D0(i,t){i.uniform2iv(this.addr,t)}function U0(i,t){i.uniform3iv(this.addr,t)}function N0(i,t){i.uniform4iv(this.addr,t)}function O0(i,t){i.uniform1uiv(this.addr,t)}function F0(i,t){i.uniform2uiv(this.addr,t)}function B0(i,t){i.uniform3uiv(this.addr,t)}function z0(i,t){i.uniform4uiv(this.addr,t)}function k0(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qh,r[o])}function G0(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nu,r[o])}function V0(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||iu,r[o])}function H0(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||eu,r[o])}function W0(i){switch(i){case 5126:return T0;case 35664:return E0;case 35665:return A0;case 35666:return R0;case 35674:return C0;case 35675:return P0;case 35676:return I0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return U0;case 35669:case 35673:return N0;case 5125:return O0;case 36294:return F0;case 36295:return B0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return H0}}var cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w0(e.type)}},lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W0(e.type)}},hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qo=/(\w+)(\])?(\[|\.)?/g;function Sh(i,t){i.seq.push(t),i.map[t.id]=t}function X0(i,t,e){let n=i.name,s=n.length;for(qo.lastIndex=0;;){let r=qo.exec(n),o=qo.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Sh(e,h===void 0?new cc(a,i,t):new lc(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new hc(a),Sh(e,p)),e=p}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);X0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function wh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q0=37297,Y0=0;function $0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Z0(i){let t=Ae.getPrimaries(Ae.workingColorSpace),e=Ae.getPrimaries(i),n;switch(t===e?n="":t===Sa&&e===ba?n="LinearDisplayP3ToLinearSRGB":t===ba&&e===Sa&&(n="LinearSRGBToLinearDisplayP3"),i){case ui:case Wa:return[n,"LinearTransferOETF"];case nn:case Nc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Th(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$0(i.getShaderSource(t),o)}else return s}function J0(i,t){let e=Z0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function K0(i,t){let e;switch(t){case mf:e="Linear";break;case gf:e="Reinhard";break;case _f:e="OptimizedCineon";break;case xf:e="ACESFilmic";break;case vf:e="AgX";break;case yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function j0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ns).join(`
`)}function Q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ns).join(`
`)}function tg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ns(i){return i!==""}function Eh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ah(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(ng,sg)}var ig=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function sg(i,t){let e=le[t];if(e===void 0){let n=ig.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(rg,ag)}function ag(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ch(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function og(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case ks:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dc:t="ENVMAP_BLENDING_MULTIPLY";break;case df:t="ENVMAP_BLENDING_MIX";break;case pf:t="ENVMAP_BLENDING_ADD";break}return t}function ug(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=og(e),h=cg(e),u=lg(e),p=hg(e),f=ug(e),g=e.isWebGL2?"":j0(e),M=Q0(e),b=tg(r),m=s.createProgram(),d,E,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Ns).join(`
`),d.length>0&&(d+=`
`),E=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Ns).join(`
`),E.length>0&&(E+=`
`)):(d=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),E=[g,Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?le.tonemapping_pars_fragment:"",e.toneMapping!==Pi?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,J0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),o=uc(o),o=Eh(o,e),o=Ah(o,e),a=uc(a),a=Eh(a,e),a=Ah(a,e),o=Rh(o),a=Rh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let D=S+d+o,V=S+E+a,N=wh(s,s.VERTEX_SHADER,D),P=wh(s,s.FRAGMENT_SHADER,V);s.attachShader(m,N),s.attachShader(m,P),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function K($){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(m).trim(),k=s.getShaderInfoLog(N).trim(),q=s.getShaderInfoLog(P).trim(),L=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,N,P);else{let ot=Th(s,N,"vertex"),it=Th(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+ot+`
`+it)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(k===""||q==="")&&(tt=!1);tt&&($.diagnostics={runnable:L,programLog:j,vertexShader:{log:k,prefix:d},fragmentShader:{log:q,prefix:E}})}s.deleteShader(N),s.deleteShader(P),w=new Bs(s,m),R=eg(s,m)}let w;this.getUniforms=function(){return w===void 0&&K(this),w};let R;this.getAttributes=function(){return R===void 0&&K(this),R};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,q0)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=N,this.fragmentShader=P,this}var dg=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dc(t),e.set(t,n)),n}},dc=class{constructor(t){this.id=dg++,this.code=t,this.usedTimes=0}};function pg(i,t,e,n,s,r,o){let a=new Ca,l=new fc,h=[],u=s.isWebGL2,p=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return w===0?"uv":`uv${w}`}function m(w,R,O,$,j){let k=$.fog,q=j.geometry,L=w.isMeshStandardMaterial?$.environment:null,tt=(w.isMeshStandardMaterial?e:t).get(w.envMap||L),ot=tt&&tt.mapping===Ha?tt.image.height:null,it=M[w.type];w.precision!==null&&(g=s.getMaxPrecision(w.precision),g!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",g,"instead."));let W=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ht=W!==void 0?W.length:0,wt=0;q.morphAttributes.position!==void 0&&(wt=1),q.morphAttributes.normal!==void 0&&(wt=2),q.morphAttributes.color!==void 0&&(wt=3);let et,ut,Et,Pt;if(it){let en=Jn[it];et=en.vertexShader,ut=en.fragmentShader}else et=w.vertexShader,ut=w.fragmentShader,l.update(w),Et=l.getVertexShaderID(w),Pt=l.getFragmentShaderID(w);let Nt=i.getRenderTarget(),re=j.isInstancedMesh===!0,ae=j.isBatchedMesh===!0,Kt=!!w.map,pe=!!w.matcap,st=!!tt,tn=!!w.aoMap,Wt=!!w.lightMap,ee=!!w.bumpMap,zt=!!w.normalMap,Le=!!w.displacementMap,ce=!!w.emissiveMap,C=!!w.metalnessMap,T=!!w.roughnessMap,Q=w.anisotropy>0,_t=w.clearcoat>0,gt=w.iridescence>0,xt=w.sheen>0,kt=w.transmission>0,Rt=Q&&!!w.anisotropyMap,Lt=_t&&!!w.clearcoatMap,$t=_t&&!!w.clearcoatNormalMap,ne=_t&&!!w.clearcoatRoughnessMap,pt=gt&&!!w.iridescenceMap,ie=gt&&!!w.iridescenceThicknessMap,he=xt&&!!w.sheenColorMap,Qt=xt&&!!w.sheenRoughnessMap,Vt=!!w.specularMap,Ut=!!w.specularColorMap,oe=!!w.specularIntensityMap,ve=kt&&!!w.transmissionMap,Ne=kt&&!!w.thicknessMap,Ht=!!w.gradientMap,St=!!w.alphaMap,H=w.alphaTest>0,Mt=!!w.alphaHash,At=!!w.extensions,Gt=!!q.attributes.uv1,Xt=!!q.attributes.uv2,Me=!!q.attributes.uv3,ge=Pi;return w.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ge=i.toneMapping),{isWebGL2:u,shaderID:it,shaderType:w.type,shaderName:w.name,vertexShader:et,fragmentShader:ut,defines:w.defines,customVertexShaderID:Et,customFragmentShaderID:Pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:g,batching:ae,instancing:re,instancingColor:re&&j.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ui,map:Kt,matcap:pe,envMap:st,envMapMode:st&&tt.mapping,envMapCubeUVHeight:ot,aoMap:tn,lightMap:Wt,bumpMap:ee,normalMap:zt,displacementMap:f&&Le,emissiveMap:ce,normalMapObjectSpace:zt&&w.normalMapType===Lf,normalMapTangentSpace:zt&&w.normalMapType===Yh,metalnessMap:C,roughnessMap:T,anisotropy:Q,anisotropyMap:Rt,clearcoat:_t,clearcoatMap:Lt,clearcoatNormalMap:$t,clearcoatRoughnessMap:ne,iridescence:gt,iridescenceMap:pt,iridescenceThicknessMap:ie,sheen:xt,sheenColorMap:he,sheenRoughnessMap:Qt,specularMap:Vt,specularColorMap:Ut,specularIntensityMap:oe,transmission:kt,transmissionMap:ve,thicknessMap:Ne,gradientMap:Ht,opaque:w.transparent===!1&&w.blending===Os,alphaMap:St,alphaTest:H,alphaHash:Mt,combine:w.combine,mapUv:Kt&&b(w.map.channel),aoMapUv:tn&&b(w.aoMap.channel),lightMapUv:Wt&&b(w.lightMap.channel),bumpMapUv:ee&&b(w.bumpMap.channel),normalMapUv:zt&&b(w.normalMap.channel),displacementMapUv:Le&&b(w.displacementMap.channel),emissiveMapUv:ce&&b(w.emissiveMap.channel),metalnessMapUv:C&&b(w.metalnessMap.channel),roughnessMapUv:T&&b(w.roughnessMap.channel),anisotropyMapUv:Rt&&b(w.anisotropyMap.channel),clearcoatMapUv:Lt&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:he&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&b(w.sheenRoughnessMap.channel),specularMapUv:Vt&&b(w.specularMap.channel),specularColorMapUv:Ut&&b(w.specularColorMap.channel),specularIntensityMapUv:oe&&b(w.specularIntensityMap.channel),transmissionMapUv:ve&&b(w.transmissionMap.channel),thicknessMapUv:Ne&&b(w.thicknessMap.channel),alphaMapUv:St&&b(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(zt||Q),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,vertexUv1s:Gt,vertexUv2s:Xt,vertexUv3s:Me,pointsUvs:j.isPoints===!0&&!!q.attributes.uv&&(Kt||St),fog:!!k,useFog:w.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:j.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:wt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Kt&&w.map.isVideoTexture===!0&&Ae.getTransfer(w.map.colorSpace)===De,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bn,flipSided:w.side===ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:At&&w.extensions.derivatives===!0,extensionFragDepth:At&&w.extensions.fragDepth===!0,extensionDrawBuffers:At&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:At&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:At&&w.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function d(w){let R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(let O in w.defines)R.push(O),R.push(w.defines[O]);return w.isRawShaderMaterial===!1&&(E(R,w),S(R,w),R.push(i.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function E(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function S(w,R){a.disableAll(),R.isWebGL2&&a.enable(0),R.supportsVertexTextures&&a.enable(1),R.instancing&&a.enable(2),R.instancingColor&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),w.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.skinning&&a.enable(4),R.morphTargets&&a.enable(5),R.morphNormals&&a.enable(6),R.morphColors&&a.enable(7),R.premultipliedAlpha&&a.enable(8),R.shadowMapEnabled&&a.enable(9),R.useLegacyLights&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function D(w){let R=M[w.type],O;if(R){let $=Jn[R];O=id.clone($.uniforms)}else O=w.uniforms;return O}function V(w,R){let O;for(let $=0,j=h.length;$<j;$++){let k=h[$];if(k.cacheKey===R){O=k,++O.usedTimes;break}}return O===void 0&&(O=new fg(i,R,w,r),h.push(O)),O}function N(w){if(--w.usedTimes===0){let R=h.indexOf(w);h[R]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function K(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:D,acquireProgram:V,releaseProgram:N,releaseShaderCache:P,programs:h,dispose:K}}function mg(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function gg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ph(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ih(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,f,g,M,b,m){let d=i[t];return d===void 0?(d={id:p.id,object:p,geometry:f,material:g,groupOrder:M,renderOrder:p.renderOrder,z:b,group:m},i[t]=d):(d.id=p.id,d.object=p,d.geometry=f,d.material=g,d.groupOrder=M,d.renderOrder=p.renderOrder,d.z=b,d.group=m),t++,d}function a(p,f,g,M,b,m){let d=o(p,f,g,M,b,m);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):e.push(d)}function l(p,f,g,M,b,m){let d=o(p,f,g,M,b,m);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function h(p,f){e.length>1&&e.sort(p||gg),n.length>1&&n.sort(f||Ph),s.length>1&&s.sort(f||Ph)}function u(){for(let p=t,f=i.length;p<f;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function _g(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ih,i.set(n,[o])):s>=r.length?(o=new Ih,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new fe};break;case"SpotLight":e={position:new Y,direction:new Y,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vg=0;function Mg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bg(i,t){let e=new xg,n=yg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new Y);let r=new Y,o=new Ge,a=new Ge;function l(u,p){let f=0,g=0,M=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let b=0,m=0,d=0,E=0,S=0,D=0,V=0,N=0,P=0,K=0,w=0;u.sort(Mg);let R=p===!0?Math.PI:1;for(let $=0,j=u.length;$<j;$++){let k=u[$],q=k.color,L=k.intensity,tt=k.distance,ot=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)f+=q.r*L*R,g+=q.g*L*R,M+=q.b*L*R;else if(k.isLightProbe){for(let it=0;it<9;it++)s.probe[it].addScaledVector(k.sh.coefficients[it],L);w++}else if(k.isDirectionalLight){let it=e.get(k);if(it.color.copy(k.color).multiplyScalar(k.intensity*R),k.castShadow){let W=k.shadow,ht=n.get(k);ht.shadowBias=W.bias,ht.shadowNormalBias=W.normalBias,ht.shadowRadius=W.radius,ht.shadowMapSize=W.mapSize,s.directionalShadow[b]=ht,s.directionalShadowMap[b]=ot,s.directionalShadowMatrix[b]=k.shadow.matrix,D++}s.directional[b]=it,b++}else if(k.isSpotLight){let it=e.get(k);it.position.setFromMatrixPosition(k.matrixWorld),it.color.copy(q).multiplyScalar(L*R),it.distance=tt,it.coneCos=Math.cos(k.angle),it.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),it.decay=k.decay,s.spot[d]=it;let W=k.shadow;if(k.map&&(s.spotLightMap[P]=k.map,P++,W.updateMatrices(k),k.castShadow&&K++),s.spotLightMatrix[d]=W.matrix,k.castShadow){let ht=n.get(k);ht.shadowBias=W.bias,ht.shadowNormalBias=W.normalBias,ht.shadowRadius=W.radius,ht.shadowMapSize=W.mapSize,s.spotShadow[d]=ht,s.spotShadowMap[d]=ot,N++}d++}else if(k.isRectAreaLight){let it=e.get(k);it.color.copy(q).multiplyScalar(L),it.halfWidth.set(k.width*.5,0,0),it.halfHeight.set(0,k.height*.5,0),s.rectArea[E]=it,E++}else if(k.isPointLight){let it=e.get(k);if(it.color.copy(k.color).multiplyScalar(k.intensity*R),it.distance=k.distance,it.decay=k.decay,k.castShadow){let W=k.shadow,ht=n.get(k);ht.shadowBias=W.bias,ht.shadowNormalBias=W.normalBias,ht.shadowRadius=W.radius,ht.shadowMapSize=W.mapSize,ht.shadowCameraNear=W.camera.near,ht.shadowCameraFar=W.camera.far,s.pointShadow[m]=ht,s.pointShadowMap[m]=ot,s.pointShadowMatrix[m]=k.shadow.matrix,V++}s.point[m]=it,m++}else if(k.isHemisphereLight){let it=e.get(k);it.skyColor.copy(k.color).multiplyScalar(L*R),it.groundColor.copy(k.groundColor).multiplyScalar(L*R),s.hemi[S]=it,S++}}E>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=g,s.ambient[2]=M;let O=s.hash;(O.directionalLength!==b||O.pointLength!==m||O.spotLength!==d||O.rectAreaLength!==E||O.hemiLength!==S||O.numDirectionalShadows!==D||O.numPointShadows!==V||O.numSpotShadows!==N||O.numSpotMaps!==P||O.numLightProbes!==w)&&(s.directional.length=b,s.spot.length=d,s.rectArea.length=E,s.point.length=m,s.hemi.length=S,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.pointShadow.length=V,s.pointShadowMap.length=V,s.spotShadow.length=N,s.spotShadowMap.length=N,s.directionalShadowMatrix.length=D,s.pointShadowMatrix.length=V,s.spotLightMatrix.length=N+P-K,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=K,s.numLightProbes=w,O.directionalLength=b,O.pointLength=m,O.spotLength=d,O.rectAreaLength=E,O.hemiLength=S,O.numDirectionalShadows=D,O.numPointShadows=V,O.numSpotShadows=N,O.numSpotMaps=P,O.numLightProbes=w,s.version=vg++)}function h(u,p){let f=0,g=0,M=0,b=0,m=0,d=p.matrixWorldInverse;for(let E=0,S=u.length;E<S;E++){let D=u[E];if(D.isDirectionalLight){let V=s.directional[f];V.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),V.direction.sub(r),V.direction.transformDirection(d),f++}else if(D.isSpotLight){let V=s.spot[M];V.position.setFromMatrixPosition(D.matrixWorld),V.position.applyMatrix4(d),V.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),V.direction.sub(r),V.direction.transformDirection(d),M++}else if(D.isRectAreaLight){let V=s.rectArea[b];V.position.setFromMatrixPosition(D.matrixWorld),V.position.applyMatrix4(d),a.identity(),o.copy(D.matrixWorld),o.premultiply(d),a.extractRotation(o),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),V.halfWidth.applyMatrix4(a),V.halfHeight.applyMatrix4(a),b++}else if(D.isPointLight){let V=s.point[g];V.position.setFromMatrixPosition(D.matrixWorld),V.position.applyMatrix4(d),g++}else if(D.isHemisphereLight){let V=s.hemi[m];V.direction.setFromMatrixPosition(D.matrixWorld),V.direction.transformDirection(d),m++}}}return{setup:l,setupView:h,state:s}}function Lh(i,t){let e=new bg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(p){n.push(p)}function a(p){s.push(p)}function l(p){e.setup(n,p)}function h(p){e.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Sg(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Lh(i,t),e.set(r,[l])):o>=a.length?(l=new Lh(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var pc=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mc=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wg=`void main() {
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
}`;function Eg(i,t,e){let n=new _r,s=new de,r=new de,o=new Qe,a=new pc({depthPacking:If}),l=new mc,h={},u=e.maxTextureSize,p={[Li]:ln,[ln]:Li,[Bn]:Bn},f=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:wg,fragmentShader:Tg}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let M=new Mn;M.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Be(M,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let d=this.type;this.render=function(N,P,K){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||N.length===0)return;let w=i.getRenderTarget(),R=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Ci),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let j=d!==ci&&this.type===ci,k=d===ci&&this.type!==ci;for(let q=0,L=N.length;q<L;q++){let tt=N[q],ot=tt.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let it=ot.getFrameExtents();if(s.multiply(it),r.copy(ot.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,ot.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,ot.mapSize.y=r.y)),ot.map===null||j===!0||k===!0){let ht=this.type!==ci?{minFilter:pn,magFilter:pn}:{};ot.map!==null&&ot.map.dispose(),ot.map=new fi(s.x,s.y,ht),ot.map.texture.name=tt.name+".shadowMap",ot.camera.updateProjectionMatrix()}i.setRenderTarget(ot.map),i.clear();let W=ot.getViewportCount();for(let ht=0;ht<W;ht++){let wt=ot.getViewport(ht);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),$.viewport(o),ot.updateMatrices(tt,ht),n=ot.getFrustum(),D(P,K,ot.camera,tt,this.type)}ot.isPointLightShadow!==!0&&this.type===ci&&E(ot,K),ot.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,R,O)};function E(N,P){let K=t.update(b);f.defines.VSM_SAMPLES!==N.blurSamples&&(f.defines.VSM_SAMPLES=N.blurSamples,g.defines.VSM_SAMPLES=N.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new fi(s.x,s.y)),f.uniforms.shadow_pass.value=N.map.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(P,null,K,f,b,null),g.uniforms.shadow_pass.value=N.mapPass.texture,g.uniforms.resolution.value=N.mapSize,g.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(P,null,K,g,b,null)}function S(N,P,K,w){let R=null,O=K.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(O!==void 0)R=O;else if(R=K.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let $=R.uuid,j=P.uuid,k=h[$];k===void 0&&(k={},h[$]=k);let q=k[j];q===void 0&&(q=R.clone(),k[j]=q,P.addEventListener("dispose",V)),R=q}if(R.visible=P.visible,R.wireframe=P.wireframe,w===ci?R.side=P.shadowSide!==null?P.shadowSide:P.side:R.side=P.shadowSide!==null?P.shadowSide:p[P.side],R.alphaMap=P.alphaMap,R.alphaTest=P.alphaTest,R.map=P.map,R.clipShadows=P.clipShadows,R.clippingPlanes=P.clippingPlanes,R.clipIntersection=P.clipIntersection,R.displacementMap=P.displacementMap,R.displacementScale=P.displacementScale,R.displacementBias=P.displacementBias,R.wireframeLinewidth=P.wireframeLinewidth,R.linewidth=P.linewidth,K.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let $=i.properties.get(R);$.light=K}return R}function D(N,P,K,w,R){if(N.visible===!1)return;if(N.layers.test(P.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&R===ci)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,N.matrixWorld);let j=t.update(N),k=N.material;if(Array.isArray(k)){let q=j.groups;for(let L=0,tt=q.length;L<tt;L++){let ot=q[L],it=k[ot.materialIndex];if(it&&it.visible){let W=S(N,it,w,R);N.onBeforeShadow(i,N,P,K,j,W,ot),i.renderBufferDirect(K,null,j,W,N,ot),N.onAfterShadow(i,N,P,K,j,W,ot)}}}else if(k.visible){let q=S(N,k,w,R);N.onBeforeShadow(i,N,P,K,j,q,null),i.renderBufferDirect(K,null,j,q,N,null),N.onAfterShadow(i,N,P,K,j,q,null)}}let $=N.children;for(let j=0,k=$.length;j<k;j++)D($[j],P,K,w,R)}function V(N){N.target.removeEventListener("dispose",V);for(let K in h){let w=h[K],R=N.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function Ag(i,t,e){let n=e.isWebGL2;function s(){let H=!1,Mt=new Qe,At=null,Gt=new Qe(0,0,0,0);return{setMask:function(Xt){At!==Xt&&!H&&(i.colorMask(Xt,Xt,Xt,Xt),At=Xt)},setLocked:function(Xt){H=Xt},setClear:function(Xt,Me,ge,ze,en){en===!0&&(Xt*=ze,Me*=ze,ge*=ze),Mt.set(Xt,Me,ge,ze),Gt.equals(Mt)===!1&&(i.clearColor(Xt,Me,ge,ze),Gt.copy(Mt))},reset:function(){H=!1,At=null,Gt.set(-1,0,0,0)}}}function r(){let H=!1,Mt=null,At=null,Gt=null;return{setTest:function(Xt){Xt?ae(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(Xt){Mt!==Xt&&!H&&(i.depthMask(Xt),Mt=Xt)},setFunc:function(Xt){if(At!==Xt){switch(Xt){case af:i.depthFunc(i.NEVER);break;case of:i.depthFunc(i.ALWAYS);break;case cf:i.depthFunc(i.LESS);break;case xa:i.depthFunc(i.LEQUAL);break;case lf:i.depthFunc(i.EQUAL);break;case hf:i.depthFunc(i.GEQUAL);break;case uf:i.depthFunc(i.GREATER);break;case ff:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Xt}},setLocked:function(Xt){H=Xt},setClear:function(Xt){Gt!==Xt&&(i.clearDepth(Xt),Gt=Xt)},reset:function(){H=!1,Mt=null,At=null,Gt=null}}}function o(){let H=!1,Mt=null,At=null,Gt=null,Xt=null,Me=null,ge=null,ze=null,en=null;return{setTest:function(_e){H||(_e?ae(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(_e){Mt!==_e&&!H&&(i.stencilMask(_e),Mt=_e)},setFunc:function(_e,Ce,Ve){(At!==_e||Gt!==Ce||Xt!==Ve)&&(i.stencilFunc(_e,Ce,Ve),At=_e,Gt=Ce,Xt=Ve)},setOp:function(_e,Ce,Ve){(Me!==_e||ge!==Ce||ze!==Ve)&&(i.stencilOp(_e,Ce,Ve),Me=_e,ge=Ce,ze=Ve)},setLocked:function(_e){H=_e},setClear:function(_e){en!==_e&&(i.clearStencil(_e),en=_e)},reset:function(){H=!1,Mt=null,At=null,Gt=null,Xt=null,Me=null,ge=null,ze=null,en=null}}}let a=new s,l=new r,h=new o,u=new WeakMap,p=new WeakMap,f={},g={},M=new WeakMap,b=[],m=null,d=!1,E=null,S=null,D=null,V=null,N=null,P=null,K=null,w=new fe(0,0,0),R=0,O=!1,$=null,j=null,k=null,q=null,L=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,it=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),ot=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),ot=it>=2);let ht=null,wt={},et=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Et=new Qe().fromArray(et),Pt=new Qe().fromArray(ut);function Nt(H,Mt,At,Gt){let Xt=new Uint8Array(4),Me=i.createTexture();i.bindTexture(H,Me),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<At;ge++)n&&(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)?i.texImage3D(Mt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(Mt+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return Me}let re={};re[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(re[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),ae(i.DEPTH_TEST),l.setFunc(xa),ce(!1),C(ul),ae(i.CULL_FACE),zt(Ci);function ae(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function Kt(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function pe(H,Mt){return g[H]!==Mt?(i.bindFramebuffer(H,Mt),g[H]=Mt,n&&(H===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=Mt),H===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=Mt)),!0):!1}function st(H,Mt){let At=b,Gt=!1;if(H)if(At=M.get(Mt),At===void 0&&(At=[],M.set(Mt,At)),H.isWebGLMultipleRenderTargets){let Xt=H.texture;if(At.length!==Xt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,ge=Xt.length;Me<ge;Me++)At[Me]=i.COLOR_ATTACHMENT0+Me;At.length=Xt.length,Gt=!0}}else At[0]!==i.COLOR_ATTACHMENT0&&(At[0]=i.COLOR_ATTACHMENT0,Gt=!0);else At[0]!==i.BACK&&(At[0]=i.BACK,Gt=!0);Gt&&(e.isWebGL2?i.drawBuffers(At):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(At))}function tn(H){return m!==H?(i.useProgram(H),m=H,!0):!1}let Wt={[Ji]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};if(n)Wt[ml]=i.MIN,Wt[gl]=i.MAX;else{let H=t.get("EXT_blend_minmax");H!==null&&(Wt[ml]=H.MIN_EXT,Wt[gl]=H.MAX_EXT)}let ee={[qu]:i.ZERO,[Yu]:i.ONE,[$u]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[Zo]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(H,Mt,At,Gt,Xt,Me,ge,ze,en,_e){if(H===Ci){d===!0&&(Kt(i.BLEND),d=!1);return}if(d===!1&&(ae(i.BLEND),d=!0),H!==Hu){if(H!==E||_e!==O){if((S!==Ji||N!==Ji)&&(i.blendEquation(i.FUNC_ADD),S=Ji,N=Ji),_e)switch(H){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}D=null,V=null,P=null,K=null,w.set(0,0,0),R=0,E=H,O=_e}return}Xt=Xt||Mt,Me=Me||At,ge=ge||Gt,(Mt!==S||Xt!==N)&&(i.blendEquationSeparate(Wt[Mt],Wt[Xt]),S=Mt,N=Xt),(At!==D||Gt!==V||Me!==P||ge!==K)&&(i.blendFuncSeparate(ee[At],ee[Gt],ee[Me],ee[ge]),D=At,V=Gt,P=Me,K=ge),(ze.equals(w)===!1||en!==R)&&(i.blendColor(ze.r,ze.g,ze.b,en),w.copy(ze),R=en),E=H,O=!1}function Le(H,Mt){H.side===Bn?Kt(i.CULL_FACE):ae(i.CULL_FACE);let At=H.side===ln;Mt&&(At=!At),ce(At),H.blending===Os&&H.transparent===!1?zt(Ci):zt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);let Gt=H.stencilWrite;h.setTest(Gt),Gt&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Q(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(H){$!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),$=H)}function C(H){H!==Gu?(ae(i.CULL_FACE),H!==j&&(H===ul?i.cullFace(i.BACK):H===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),j=H}function T(H){H!==k&&(ot&&i.lineWidth(H),k=H)}function Q(H,Mt,At){H?(ae(i.POLYGON_OFFSET_FILL),(q!==Mt||L!==At)&&(i.polygonOffset(Mt,At),q=Mt,L=At)):Kt(i.POLYGON_OFFSET_FILL)}function _t(H){H?ae(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function gt(H){H===void 0&&(H=i.TEXTURE0+tt-1),ht!==H&&(i.activeTexture(H),ht=H)}function xt(H,Mt,At){At===void 0&&(ht===null?At=i.TEXTURE0+tt-1:At=ht);let Gt=wt[At];Gt===void 0&&(Gt={type:void 0,texture:void 0},wt[At]=Gt),(Gt.type!==H||Gt.texture!==Mt)&&(ht!==At&&(i.activeTexture(At),ht=At),i.bindTexture(H,Mt||re[H]),Gt.type=H,Gt.texture=Mt)}function kt(){let H=wt[ht];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $t(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(H){Et.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Et.copy(H))}function ve(H){Pt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Pt.copy(H))}function Ne(H,Mt){let At=p.get(Mt);At===void 0&&(At=new WeakMap,p.set(Mt,At));let Gt=At.get(H);Gt===void 0&&(Gt=i.getUniformBlockIndex(Mt,H.name),At.set(H,Gt))}function Ht(H,Mt){let Gt=p.get(Mt).get(H);u.get(Mt)!==Gt&&(i.uniformBlockBinding(Mt,Gt,H.__bindingPointIndex),u.set(Mt,Gt))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ht=null,wt={},g={},M=new WeakMap,b=[],m=null,d=!1,E=null,S=null,D=null,V=null,N=null,P=null,K=null,w=new fe(0,0,0),R=0,O=!1,$=null,j=null,k=null,q=null,L=null,Et.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:ae,disable:Kt,bindFramebuffer:pe,drawBuffers:st,useProgram:tn,setBlending:zt,setMaterial:Le,setFlipSided:ce,setCullFace:C,setLineWidth:T,setPolygonOffset:Q,setScissorTest:_t,activeTexture:gt,bindTexture:xt,unbindTexture:kt,compressedTexImage2D:Rt,compressedTexImage3D:Lt,texImage2D:Vt,texImage3D:Ut,updateUBOMapping:Ne,uniformBlockBinding:Ht,texStorage2D:he,texStorage3D:Qt,texSubImage2D:$t,texSubImage3D:ne,compressedTexSubImage2D:pt,compressedTexSubImage3D:ie,scissor:oe,viewport:ve,reset:St}}function Rg(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,p,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(C,T){return g?new OffscreenCanvas(C,T):Ta("canvas")}function b(C,T,Q,_t){let gt=1;if((C.width>_t||C.height>_t)&&(gt=_t/Math.max(C.width,C.height)),gt<1||T===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let xt=T?nc:Math.floor,kt=xt(gt*C.width),Rt=xt(gt*C.height);p===void 0&&(p=M(kt,Rt));let Lt=Q?M(kt,Rt):p;return Lt.width=kt,Lt.height=Rt,Lt.getContext("2d").drawImage(C,0,0,kt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+kt+"x"+Rt+")."),Lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function m(C){return Zl(C.width)&&Zl(C.height)}function d(C){return a?!1:C.wrapS!==zn||C.wrapT!==zn||C.minFilter!==pn&&C.minFilter!==In}function E(C,T){return C.generateMipmaps&&T&&C.minFilter!==pn&&C.minFilter!==In}function S(C){i.generateMipmap(C)}function D(C,T,Q,_t,gt=!1){if(a===!1)return T;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xt=T;if(T===i.RED&&(Q===i.FLOAT&&(xt=i.R32F),Q===i.HALF_FLOAT&&(xt=i.R16F),Q===i.UNSIGNED_BYTE&&(xt=i.R8)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(xt=i.R8UI),Q===i.UNSIGNED_SHORT&&(xt=i.R16UI),Q===i.UNSIGNED_INT&&(xt=i.R32UI),Q===i.BYTE&&(xt=i.R8I),Q===i.SHORT&&(xt=i.R16I),Q===i.INT&&(xt=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(xt=i.RG32F),Q===i.HALF_FLOAT&&(xt=i.RG16F),Q===i.UNSIGNED_BYTE&&(xt=i.RG8)),T===i.RGBA){let kt=gt?Ma:Ae.getTransfer(_t);Q===i.FLOAT&&(xt=i.RGBA32F),Q===i.HALF_FLOAT&&(xt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(xt=kt===De?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(xt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(xt=i.RGB5_A1)}return(xt===i.R16F||xt===i.R32F||xt===i.RG16F||xt===i.RG32F||xt===i.RGBA16F||xt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function V(C,T,Q){return E(C,Q)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==In?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function N(C){return C===pn||C===_l||C===go?i.NEAREST:i.LINEAR}function P(C){let T=C.target;T.removeEventListener("dispose",P),w(T),T.isVideoTexture&&u.delete(T)}function K(C){let T=C.target;T.removeEventListener("dispose",K),O(T)}function w(C){let T=n.get(C);if(T.__webglInit===void 0)return;let Q=C.source,_t=f.get(Q);if(_t){let gt=_t[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&R(C),Object.keys(_t).length===0&&f.delete(Q)}n.remove(C)}function R(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let Q=C.source,_t=f.get(Q);delete _t[T.__cacheKey],o.memory.textures--}function O(C){let T=C.texture,Q=n.get(C),_t=n.get(T);if(_t.__webglTexture!==void 0&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(Q.__webglFramebuffer[gt]))for(let xt=0;xt<Q.__webglFramebuffer[gt].length;xt++)i.deleteFramebuffer(Q.__webglFramebuffer[gt][xt]);else i.deleteFramebuffer(Q.__webglFramebuffer[gt]);Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer[gt])}else{if(Array.isArray(Q.__webglFramebuffer))for(let gt=0;gt<Q.__webglFramebuffer.length;gt++)i.deleteFramebuffer(Q.__webglFramebuffer[gt]);else i.deleteFramebuffer(Q.__webglFramebuffer);if(Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer),Q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Q.__webglMultisampledFramebuffer),Q.__webglColorRenderbuffer)for(let gt=0;gt<Q.__webglColorRenderbuffer.length;gt++)Q.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(Q.__webglColorRenderbuffer[gt]);Q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Q.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let gt=0,xt=T.length;gt<xt;gt++){let kt=n.get(T[gt]);kt.__webglTexture&&(i.deleteTexture(kt.__webglTexture),o.memory.textures--),n.remove(T[gt])}n.remove(T),n.remove(C)}let $=0;function j(){$=0}function k(){let C=$;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function q(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function L(C,T){let Q=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){let _t=C.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Et(Q,C,T);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function tt(C,T){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){Et(Q,C,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function ot(C,T){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){Et(Q,C,T);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function it(C,T){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){Pt(Q,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let W={[jo]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},ht={[pn]:i.NEAREST,[_l]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Mf]:i.LINEAR_MIPMAP_NEAREST,[mr]:i.LINEAR_MIPMAP_LINEAR},wt={[Df]:i.NEVER,[zf]:i.ALWAYS,[Uf]:i.LESS,[$h]:i.LEQUAL,[Nf]:i.EQUAL,[Bf]:i.GEQUAL,[Of]:i.GREATER,[Ff]:i.NOTEQUAL};function et(C,T,Q){if(Q?(i.texParameteri(C,i.TEXTURE_WRAP_S,W[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,W[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,W[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[T.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(T.wrapS!==zn||T.wrapT!==zn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,N(T.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,N(T.minFilter)),T.minFilter!==pn&&T.minFilter!==In&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let _t=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===pn||T.minFilter!==go&&T.minFilter!==mr||T.type===Ri&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===gr&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(i.texParameterf(C,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function ut(C,T){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P));let _t=T.source,gt=f.get(_t);gt===void 0&&(gt={},f.set(_t,gt));let xt=q(T);if(xt!==C.__cacheKey){gt[xt]===void 0&&(gt[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),gt[xt].usedTimes++;let kt=gt[C.__cacheKey];kt!==void 0&&(gt[C.__cacheKey].usedTimes--,kt.usedTimes===0&&R(T)),C.__cacheKey=xt,C.__webglTexture=gt[xt].texture}return Q}function Et(C,T,Q){let _t=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=i.TEXTURE_3D);let gt=ut(C,T),xt=T.source;e.bindTexture(_t,C.__webglTexture,i.TEXTURE0+Q);let kt=n.get(xt);if(xt.version!==kt.__version||gt===!0){e.activeTexture(i.TEXTURE0+Q);let Rt=Ae.getPrimaries(Ae.workingColorSpace),Lt=T.colorSpace===Ln?null:Ae.getPrimaries(T.colorSpace),$t=T.colorSpace===Ln||Rt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ne=d(T)&&m(T.image)===!1,pt=b(T.image,ne,!1,s.maxTextureSize);pt=ce(T,pt);let ie=m(pt)||a,he=r.convert(T.format,T.colorSpace),Qt=r.convert(T.type),Vt=D(T.internalFormat,he,Qt,T.colorSpace,T.isVideoTexture);et(_t,T,ie);let Ut,oe=T.mipmaps,ve=a&&T.isVideoTexture!==!0&&Vt!==Xh,Ne=kt.__version===void 0||gt===!0,Ht=V(T,pt,ie);if(T.isDepthTexture)Vt=i.DEPTH_COMPONENT,a?T.type===Ri?Vt=i.DEPTH_COMPONENT32F:T.type===Ai?Vt=i.DEPTH_COMPONENT24:T.type===ji?Vt=i.DEPTH24_STENCIL8:Vt=i.DEPTH_COMPONENT16:T.type===Ri&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Qi&&Vt===i.DEPTH_COMPONENT&&T.type!==Uc&&T.type!==Ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Ai,Qt=r.convert(T.type)),T.format===Gs&&Vt===i.DEPTH_COMPONENT&&(Vt=i.DEPTH_STENCIL,T.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=ji,Qt=r.convert(T.type))),Ne&&(ve?e.texStorage2D(i.TEXTURE_2D,1,Vt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,pt.width,pt.height,0,he,Qt,null));else if(T.isDataTexture)if(oe.length>0&&ie){ve&&Ne&&e.texStorage2D(i.TEXTURE_2D,Ht,Vt,oe[0].width,oe[0].height);for(let St=0,H=oe.length;St<H;St++)Ut=oe[St],ve?e.texSubImage2D(i.TEXTURE_2D,St,0,0,Ut.width,Ut.height,he,Qt,Ut.data):e.texImage2D(i.TEXTURE_2D,St,Vt,Ut.width,Ut.height,0,he,Qt,Ut.data);T.generateMipmaps=!1}else ve?(Ne&&e.texStorage2D(i.TEXTURE_2D,Ht,Vt,pt.width,pt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,he,Qt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,pt.width,pt.height,0,he,Qt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&Ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,Vt,oe[0].width,oe[0].height,pt.depth);for(let St=0,H=oe.length;St<H;St++)Ut=oe[St],T.format!==kn?he!==null?ve?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Ut.width,Ut.height,pt.depth,he,Ut.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,Vt,Ut.width,Ut.height,pt.depth,0,Ut.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Ut.width,Ut.height,pt.depth,he,Qt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,Vt,Ut.width,Ut.height,pt.depth,0,he,Qt,Ut.data)}else{ve&&Ne&&e.texStorage2D(i.TEXTURE_2D,Ht,Vt,oe[0].width,oe[0].height);for(let St=0,H=oe.length;St<H;St++)Ut=oe[St],T.format!==kn?he!==null?ve?e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,Ut.width,Ut.height,he,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,St,Vt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?e.texSubImage2D(i.TEXTURE_2D,St,0,0,Ut.width,Ut.height,he,Qt,Ut.data):e.texImage2D(i.TEXTURE_2D,St,Vt,Ut.width,Ut.height,0,he,Qt,Ut.data)}else if(T.isDataArrayTexture)ve?(Ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,Vt,pt.width,pt.height,pt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,he,Qt,pt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,pt.width,pt.height,pt.depth,0,he,Qt,pt.data);else if(T.isData3DTexture)ve?(Ne&&e.texStorage3D(i.TEXTURE_3D,Ht,Vt,pt.width,pt.height,pt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,he,Qt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,pt.width,pt.height,pt.depth,0,he,Qt,pt.data);else if(T.isFramebufferTexture){if(Ne)if(ve)e.texStorage2D(i.TEXTURE_2D,Ht,Vt,pt.width,pt.height);else{let St=pt.width,H=pt.height;for(let Mt=0;Mt<Ht;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Vt,St,H,0,he,Qt,null),St>>=1,H>>=1}}else if(oe.length>0&&ie){ve&&Ne&&e.texStorage2D(i.TEXTURE_2D,Ht,Vt,oe[0].width,oe[0].height);for(let St=0,H=oe.length;St<H;St++)Ut=oe[St],ve?e.texSubImage2D(i.TEXTURE_2D,St,0,0,he,Qt,Ut):e.texImage2D(i.TEXTURE_2D,St,Vt,he,Qt,Ut);T.generateMipmaps=!1}else ve?(Ne&&e.texStorage2D(i.TEXTURE_2D,Ht,Vt,pt.width,pt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Qt,pt)):e.texImage2D(i.TEXTURE_2D,0,Vt,he,Qt,pt);E(T,ie)&&S(_t),kt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Pt(C,T,Q){if(T.image.length!==6)return;let _t=ut(C,T),gt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Q);let xt=n.get(gt);if(gt.version!==xt.__version||_t===!0){e.activeTexture(i.TEXTURE0+Q);let kt=Ae.getPrimaries(Ae.workingColorSpace),Rt=T.colorSpace===Ln?null:Ae.getPrimaries(T.colorSpace),Lt=T.colorSpace===Ln||kt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let $t=T.isCompressedTexture||T.image[0].isCompressedTexture,ne=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let St=0;St<6;St++)!$t&&!ne?pt[St]=b(T.image[St],!1,!0,s.maxCubemapSize):pt[St]=ne?T.image[St].image:T.image[St],pt[St]=ce(T,pt[St]);let ie=pt[0],he=m(ie)||a,Qt=r.convert(T.format,T.colorSpace),Vt=r.convert(T.type),Ut=D(T.internalFormat,Qt,Vt,T.colorSpace),oe=a&&T.isVideoTexture!==!0,ve=xt.__version===void 0||_t===!0,Ne=V(T,ie,he);et(i.TEXTURE_CUBE_MAP,T,he);let Ht;if($t){oe&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ut,ie.width,ie.height);for(let St=0;St<6;St++){Ht=pt[St].mipmaps;for(let H=0;H<Ht.length;H++){let Mt=Ht[H];T.format!==kn?Qt!==null?oe?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,H,0,0,Mt.width,Mt.height,Qt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,H,Ut,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,H,0,0,Mt.width,Mt.height,Qt,Vt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,H,Ut,Mt.width,Mt.height,0,Qt,Vt,Mt.data)}}}else{Ht=T.mipmaps,oe&&ve&&(Ht.length>0&&Ne++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ut,pt[0].width,pt[0].height));for(let St=0;St<6;St++)if(ne){oe?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,pt[St].width,pt[St].height,Qt,Vt,pt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Ut,pt[St].width,pt[St].height,0,Qt,Vt,pt[St].data);for(let H=0;H<Ht.length;H++){let At=Ht[H].image[St].image;oe?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,H+1,0,0,At.width,At.height,Qt,Vt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,H+1,Ut,At.width,At.height,0,Qt,Vt,At.data)}}else{oe?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Qt,Vt,pt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Ut,Qt,Vt,pt[St]);for(let H=0;H<Ht.length;H++){let Mt=Ht[H];oe?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,H+1,0,0,Qt,Vt,Mt.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,H+1,Ut,Qt,Vt,Mt.image[St])}}}E(T,he)&&S(i.TEXTURE_CUBE_MAP),xt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Nt(C,T,Q,_t,gt,xt){let kt=r.convert(Q.format,Q.colorSpace),Rt=r.convert(Q.type),Lt=D(Q.internalFormat,kt,Rt,Q.colorSpace);if(!n.get(T).__hasExternalTextures){let ne=Math.max(1,T.width>>xt),pt=Math.max(1,T.height>>xt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,xt,Lt,ne,pt,T.depth,0,kt,Rt,null):e.texImage2D(gt,xt,Lt,ne,pt,0,kt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),zt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,gt,n.get(Q).__webglTexture,0,ee(T)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,gt,n.get(Q).__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(C,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer&&!T.stencilBuffer){let _t=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Q||zt(T)){let gt=T.depthTexture;gt&&gt.isDepthTexture&&(gt.type===Ri?_t=i.DEPTH_COMPONENT32F:gt.type===Ai&&(_t=i.DEPTH_COMPONENT24));let xt=ee(T);zt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,_t,T.width,T.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,_t,T.width,T.height)}else i.renderbufferStorage(i.RENDERBUFFER,_t,T.width,T.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(T.depthBuffer&&T.stencilBuffer){let _t=ee(T);Q&&zt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,i.DEPTH24_STENCIL8,T.width,T.height):zt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,i.DEPTH24_STENCIL8,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let _t=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let gt=0;gt<_t.length;gt++){let xt=_t[gt],kt=r.convert(xt.format,xt.colorSpace),Rt=r.convert(xt.type),Lt=D(xt.internalFormat,kt,Rt,xt.colorSpace),$t=ee(T);Q&&zt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Lt,T.width,T.height):zt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,Lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);let _t=n.get(T.depthTexture).__webglTexture,gt=ee(T);if(T.depthTexture.format===Qi)zt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(T.depthTexture.format===Gs)zt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function Kt(C){let T=n.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");ae(T.__webglFramebuffer,C)}else if(Q){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]=i.createRenderbuffer(),re(T.__webglDepthbuffer[_t],C,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=i.createRenderbuffer(),re(T.__webglDepthbuffer,C,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(C,T,Q){let _t=n.get(C);T!==void 0&&Nt(_t.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Kt(C)}function st(C){let T=C.texture,Q=n.get(C),_t=n.get(T);C.addEventListener("dispose",K),C.isWebGLMultipleRenderTargets!==!0&&(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=T.version,o.memory.textures++);let gt=C.isWebGLCubeRenderTarget===!0,xt=C.isWebGLMultipleRenderTargets===!0,kt=m(C)||a;if(gt){Q.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(a&&T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[Rt]=[];for(let Lt=0;Lt<T.mipmaps.length;Lt++)Q.__webglFramebuffer[Rt][Lt]=i.createFramebuffer()}else Q.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)Q.__webglFramebuffer[Rt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(xt)if(s.drawBuffers){let Rt=C.texture;for(let Lt=0,$t=Rt.length;Lt<$t;Lt++){let ne=n.get(Rt[Lt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&zt(C)===!1){let Rt=xt?T:[T];Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Rt.length;Lt++){let $t=Rt[Lt];Q.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Lt]);let ne=r.convert($t.format,$t.colorSpace),pt=r.convert($t.type),ie=D($t.internalFormat,ne,pt,$t.colorSpace,C.isXRRenderTarget===!0),he=ee(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),re(Q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),et(i.TEXTURE_CUBE_MAP,T,kt);for(let Rt=0;Rt<6;Rt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let Lt=0;Lt<T.mipmaps.length;Lt++)Nt(Q.__webglFramebuffer[Rt][Lt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Lt);else Nt(Q.__webglFramebuffer[Rt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);E(T,kt)&&S(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){let Rt=C.texture;for(let Lt=0,$t=Rt.length;Lt<$t;Lt++){let ne=Rt[Lt],pt=n.get(ne);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),et(i.TEXTURE_2D,ne,kt),Nt(Q.__webglFramebuffer,C,ne,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,0),E(ne,kt)&&S(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?Rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Rt,_t.__webglTexture),et(Rt,T,kt),a&&T.mipmaps&&T.mipmaps.length>0)for(let Lt=0;Lt<T.mipmaps.length;Lt++)Nt(Q.__webglFramebuffer[Lt],C,T,i.COLOR_ATTACHMENT0,Rt,Lt);else Nt(Q.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,Rt,0);E(T,kt)&&S(Rt),e.unbindTexture()}C.depthBuffer&&Kt(C)}function tn(C){let T=m(C)||a,Q=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let _t=0,gt=Q.length;_t<gt;_t++){let xt=Q[_t];if(E(xt,T)){let kt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Rt=n.get(xt).__webglTexture;e.bindTexture(kt,Rt),S(kt),e.unbindTexture()}}}function Wt(C){if(a&&C.samples>0&&zt(C)===!1){let T=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],Q=C.width,_t=C.height,gt=i.COLOR_BUFFER_BIT,xt=[],kt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(C),Lt=C.isWebGLMultipleRenderTargets===!0;if(Lt)for(let $t=0;$t<T.length;$t++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let $t=0;$t<T.length;$t++){xt.push(i.COLOR_ATTACHMENT0+$t),C.depthBuffer&&xt.push(kt);let ne=Rt.__ignoreDepthValues!==void 0?Rt.__ignoreDepthValues:!1;if(ne===!1&&(C.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),Lt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[$t]),ne===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[kt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[kt])),Lt){let pt=n.get(T[$t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,Q,_t,0,0,Q,_t,gt,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let $t=0;$t<T.length;$t++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[$t]);let ne=n.get(T[$t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}}function ee(C){return Math.min(s.maxSamples,C.samples)}function zt(C){let T=n.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function ce(C,T){let Q=C.colorSpace,_t=C.format,gt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===tc||Q!==ui&&Q!==Ln&&(Ae.getTransfer(Q)===De?a===!1?t.has("EXT_sRGB")===!0&&_t===kn?(C.format=tc,C.minFilter=In,C.generateMipmaps=!1):T=Ea.sRGBToLinear(T):(_t!==kn||gt!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}this.allocateTextureUnit=k,this.resetTextureUnits=j,this.setTexture2D=L,this.setTexture2DArray=tt,this.setTexture3D=ot,this.setTextureCube=it,this.rebindTextures=pe,this.setupRenderTarget=st,this.updateRenderTargetMipmap=tn,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=zt}function Cg(i,t,e){let n=e.isWebGL2;function s(r,o=Ln){let a,l=Ae.getTransfer(o);if(r===Ii)return i.UNSIGNED_BYTE;if(r===kh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Gh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===bf)return i.BYTE;if(r===Sf)return i.SHORT;if(r===Uc)return i.UNSIGNED_SHORT;if(r===zh)return i.INT;if(r===Ai)return i.UNSIGNED_INT;if(r===Ri)return i.FLOAT;if(r===gr)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===wf)return i.ALPHA;if(r===kn)return i.RGBA;if(r===Tf)return i.LUMINANCE;if(r===Ef)return i.LUMINANCE_ALPHA;if(r===Qi)return i.DEPTH_COMPONENT;if(r===Gs)return i.DEPTH_STENCIL;if(r===tc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Af)return i.RED;if(r===Vh)return i.RED_INTEGER;if(r===Rf)return i.RG;if(r===Hh)return i.RG_INTEGER;if(r===Wh)return i.RGBA_INTEGER;if(r===_o||r===xo||r===yo||r===vo)if(l===De)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===_o)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===yo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===_o)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===yo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xl||r===yl||r===vl||r===Ml)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===xl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===bl||r===Sl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===bl)return l===De?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Sl)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===wl||r===Tl||r===El||r===Al||r===Rl||r===Cl||r===Pl||r===Il||r===Ll||r===Dl||r===Ul||r===Nl||r===Ol||r===Fl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===wl)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Tl)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===El)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Al)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Rl)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Cl)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Pl)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Il)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ll)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dl)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ul)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Nl)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ol)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Fl)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Mo||r===Bl||r===zl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Mo)return l===De?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Bl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Cf||r===kl||r===Gl||r===Vl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Mo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===kl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Gl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Vl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ji?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var gc=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ye=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),d=this._getHandJoint(h,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],f=u.position.distanceTo(p.position),g=.02,M=.005;h.inputState.pinching&&f>g+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=g-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_c=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,p=null,f=null,g=null,M=null,b=e.getContextAttributes(),m=null,d=null,E=[],S=[],D=new de,V=null,N=new mn;N.layers.enable(1),N.viewport=new Qe;let P=new mn;P.layers.enable(2),P.viewport=new Qe;let K=[N,P],w=new gc;w.layers.enable(1),w.layers.enable(2);let R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ut=E[et];return ut===void 0&&(ut=new pr,E[et]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(et){let ut=E[et];return ut===void 0&&(ut=new pr,E[et]=ut),ut.getGripSpace()},this.getHand=function(et){let ut=E[et];return ut===void 0&&(ut=new pr,E[et]=ut),ut.getHandSpace()};function $(et){let ut=S.indexOf(et.inputSource);if(ut===-1)return;let Et=E[ut];Et!==void 0&&(Et.update(et.inputSource,et.frame,h||o),Et.dispatchEvent({type:et.type,data:et.inputSource}))}function j(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",k);for(let et=0;et<E.length;et++){let ut=S[et];ut!==null&&(S[et]=null,E[et].disconnect(ut))}R=null,O=null,t.setRenderTarget(m),g=null,f=null,p=null,s=null,d=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(V),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(et){h=et},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",j),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),V=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ut={antialias:s.renderState.layers===void 0?b.antialias:!0,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),d=new fi(g.framebufferWidth,g.framebufferHeight,{format:kn,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil})}else{let ut=null,Et=null,Pt=null;b.depth&&(Pt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=b.stencil?Gs:Qi,Et=b.stencil?ji:Ai);let Nt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};p=new XRWebGLBinding(s,e),f=p.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new fi(f.textureWidth,f.textureHeight,{format:kn,type:Ii,depthTexture:new Oa(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0});let re=t.properties.get(d);re.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(et){for(let ut=0;ut<et.removed.length;ut++){let Et=et.removed[ut],Pt=S.indexOf(Et);Pt>=0&&(S[Pt]=null,E[Pt].disconnect(Et))}for(let ut=0;ut<et.added.length;ut++){let Et=et.added[ut],Pt=S.indexOf(Et);if(Pt===-1){for(let re=0;re<E.length;re++)if(re>=S.length){S.push(Et),Pt=re;break}else if(S[re]===null){S[re]=Et,Pt=re;break}if(Pt===-1)break}let Nt=E[Pt];Nt&&Nt.connect(Et)}}let q=new Y,L=new Y;function tt(et,ut,Et){q.setFromMatrixPosition(ut.matrixWorld),L.setFromMatrixPosition(Et.matrixWorld);let Pt=q.distanceTo(L),Nt=ut.projectionMatrix.elements,re=Et.projectionMatrix.elements,ae=Nt[14]/(Nt[10]-1),Kt=Nt[14]/(Nt[10]+1),pe=(Nt[9]+1)/Nt[5],st=(Nt[9]-1)/Nt[5],tn=(Nt[8]-1)/Nt[0],Wt=(re[8]+1)/re[0],ee=ae*tn,zt=ae*Wt,Le=Pt/(-tn+Wt),ce=Le*-tn;ut.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(ce),et.translateZ(Le),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert();let C=ae+Le,T=Kt+Le,Q=ee-ce,_t=zt+(Pt-ce),gt=pe*Kt/T*C,xt=st*Kt/T*C;et.projectionMatrix.makePerspective(Q,_t,gt,xt,C,T),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}function ot(et,ut){ut===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ut.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;w.near=P.near=N.near=et.near,w.far=P.far=N.far=et.far,(R!==w.near||O!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,O=w.far);let ut=et.parent,Et=w.cameras;ot(w,ut);for(let Pt=0;Pt<Et.length;Pt++)ot(Et[Pt],ut);Et.length===2?tt(w,N,P):w.projectionMatrix.copy(N.projectionMatrix),it(et,w,ut)};function it(et,ut,Et){Et===null?et.matrix.copy(ut.matrixWorld):(et.matrix.copy(Et.matrixWorld),et.matrix.invert(),et.matrix.multiply(ut.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ut.projectionMatrix),et.projectionMatrixInverse.copy(ut.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ec*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=et)};let W=null;function ht(et,ut){if(u=ut.getViewerPose(h||o),M=ut,u!==null){let Et=u.views;g!==null&&(t.setRenderTargetFramebuffer(d,g.framebuffer),t.setRenderTarget(d));let Pt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,Pt=!0);for(let Nt=0;Nt<Et.length;Nt++){let re=Et[Nt],ae=null;if(g!==null)ae=g.getViewport(re);else{let pe=p.getViewSubImage(f,re);ae=pe.viewport,Nt===0&&(t.setRenderTargetTextures(d,pe.colorTexture,f.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(d))}let Kt=K[Nt];Kt===void 0&&(Kt=new mn,Kt.layers.enable(Nt),Kt.viewport=new Qe,K[Nt]=Kt),Kt.matrix.fromArray(re.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(re.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ae.x,ae.y,ae.width,ae.height),Nt===0&&(w.matrix.copy(Kt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Pt===!0&&w.cameras.push(Kt)}}for(let Et=0;Et<E.length;Et++){let Pt=S[Et],Nt=E[Et];Pt!==null&&Nt!==void 0&&Nt.update(Pt,ut,h||o)}W&&W(et,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),M=null}let wt=new jh;wt.setAnimationLoop(ht),this.setAnimationLoop=function(et){W=et},this.dispose=function(){}}};function Ig(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Kh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,S,D){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&g(m,d,D)):d.isMeshMatcapMaterial?(r(m,d),M(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),b(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,E,S):d.isSpriteMaterial?h(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d).envMap;if(E&&(m.envMap.value=E,m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let S=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*S,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function M(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lg(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,S){let D=S.program;n.uniformBlockBinding(E,D)}function h(E,S){let D=s[E.id];D===void 0&&(M(E),D=u(E),s[E.id]=D,E.addEventListener("dispose",m));let V=S.program;n.updateUBOMapping(E,V);let N=t.render.frame;r[E.id]!==N&&(f(E),r[E.id]=N)}function u(E){let S=p();E.__bindingPointIndex=S;let D=i.createBuffer(),V=E.__size,N=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,V,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,D),D}function p(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let S=s[E.id],D=E.uniforms,V=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let N=0,P=D.length;N<P;N++){let K=Array.isArray(D[N])?D[N]:[D[N]];for(let w=0,R=K.length;w<R;w++){let O=K[w];if(g(O,N,w,V)===!0){let $=O.__offset,j=Array.isArray(O.value)?O.value:[O.value],k=0;for(let q=0;q<j.length;q++){let L=j[q],tt=b(L);typeof L=="number"||typeof L=="boolean"?(O.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,$+k,O.__data)):L.isMatrix3?(O.__data[0]=L.elements[0],O.__data[1]=L.elements[1],O.__data[2]=L.elements[2],O.__data[3]=0,O.__data[4]=L.elements[3],O.__data[5]=L.elements[4],O.__data[6]=L.elements[5],O.__data[7]=0,O.__data[8]=L.elements[6],O.__data[9]=L.elements[7],O.__data[10]=L.elements[8],O.__data[11]=0):(L.toArray(O.__data,k),k+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(E,S,D,V){let N=E.value,P=S+"_"+D;if(V[P]===void 0)return typeof N=="number"||typeof N=="boolean"?V[P]=N:V[P]=N.clone(),!0;{let K=V[P];if(typeof N=="number"||typeof N=="boolean"){if(K!==N)return V[P]=N,!0}else if(K.equals(N)===!1)return K.copy(N),!0}return!1}function M(E){let S=E.uniforms,D=0,V=16;for(let P=0,K=S.length;P<K;P++){let w=Array.isArray(S[P])?S[P]:[S[P]];for(let R=0,O=w.length;R<O;R++){let $=w[R],j=Array.isArray($.value)?$.value:[$.value];for(let k=0,q=j.length;k<q;k++){let L=j[k],tt=b(L),ot=D%V;ot!==0&&V-ot<tt.boundary&&(D+=V-ot),$.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=D,D+=tt.storage}}}let N=D%V;return N>0&&(D+=V-N),E.__size=D,E.__cache={},this}function b(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let D=o.indexOf(S.__bindingPointIndex);o.splice(D,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:h,dispose:d}}var yr=class{constructor(t={}){let{canvas:e=Gf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let g=new Uint32Array(4),M=new Int32Array(4),b=null,m=null,d=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this._useLegacyLights=!1,this.toneMapping=Pi,this.toneMappingExposure=1;let S=this,D=!1,V=0,N=0,P=null,K=-1,w=null,R=new Qe,O=new Qe,$=null,j=new fe(0),k=0,q=e.width,L=e.height,tt=1,ot=null,it=null,W=new Qe(0,0,q,L),ht=new Qe(0,0,q,L),wt=!1,et=new _r,ut=!1,Et=!1,Pt=null,Nt=new Ge,re=new de,ae=new Y,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function pe(){return P===null?tt:1}let st=n;function tn(A,Z){for(let rt=0;rt<A.length;rt++){let nt=A[rt],J=e.getContext(nt,Z);if(J!==null)return J}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),st===null){let Z=["webgl2","webgl","experimental-webgl"];if(S.isWebGL1Renderer===!0&&Z.shift(),st=tn(Z,A),st===null)throw tn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&st instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),st.getShaderPrecisionFormat===void 0&&(st.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Wt,ee,zt,Le,ce,C,T,Q,_t,gt,xt,kt,Rt,Lt,$t,ne,pt,ie,he,Qt,Vt,Ut,oe,ve;function Ne(){Wt=new Km(st),ee=new Xm(st,Wt,t),Wt.init(ee),Ut=new Cg(st,Wt,ee),zt=new Ag(st,Wt,ee),Le=new t0(st),ce=new mg,C=new Rg(st,Wt,zt,ce,ee,Ut,Le),T=new Ym(S),Q=new Jm(S),_t=new cd(st,ee),oe=new Hm(st,Wt,_t,ee),gt=new jm(st,_t,Le,oe),xt=new s0(st,gt,_t,Le),he=new i0(st,ee,C),ne=new qm(ce),kt=new pg(S,T,Q,Wt,ee,oe,ne),Rt=new Ig(S,ce),Lt=new _g,$t=new Sg(Wt,ee),ie=new Vm(S,T,Q,zt,xt,f,l),pt=new Eg(S,xt,ee),ve=new Lg(st,Le,ee,zt),Qt=new Wm(st,Wt,Le,ee),Vt=new Qm(st,Wt,Le,ee),Le.programs=kt.programs,S.capabilities=ee,S.extensions=Wt,S.properties=ce,S.renderLists=Lt,S.shadowMap=pt,S.state=zt,S.info=Le}Ne();let Ht=new _c(S,st);this.xr=Ht,this.getContext=function(){return st},this.getContextAttributes=function(){return st.getContextAttributes()},this.forceContextLoss=function(){let A=Wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(A){A!==void 0&&(tt=A,this.setSize(q,L,!1))},this.getSize=function(A){return A.set(q,L)},this.setSize=function(A,Z,rt=!0){if(Ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,L=Z,e.width=Math.floor(A*tt),e.height=Math.floor(Z*tt),rt===!0&&(e.style.width=A+"px",e.style.height=Z+"px"),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(q*tt,L*tt).floor()},this.setDrawingBufferSize=function(A,Z,rt){q=A,L=Z,tt=rt,e.width=Math.floor(A*rt),e.height=Math.floor(Z*rt),this.setViewport(0,0,A,Z)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(W)},this.setViewport=function(A,Z,rt,nt){A.isVector4?W.set(A.x,A.y,A.z,A.w):W.set(A,Z,rt,nt),zt.viewport(R.copy(W).multiplyScalar(tt).floor())},this.getScissor=function(A){return A.copy(ht)},this.setScissor=function(A,Z,rt,nt){A.isVector4?ht.set(A.x,A.y,A.z,A.w):ht.set(A,Z,rt,nt),zt.scissor(O.copy(ht).multiplyScalar(tt).floor())},this.getScissorTest=function(){return wt},this.setScissorTest=function(A){zt.setScissorTest(wt=A)},this.setOpaqueSort=function(A){ot=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(A=!0,Z=!0,rt=!0){let nt=0;if(A){let J=!1;if(P!==null){let bt=P.texture.format;J=bt===Wh||bt===Hh||bt===Vh}if(J){let bt=P.texture.type,Bt=bt===Ii||bt===Ai||bt===Uc||bt===ji||bt===kh||bt===Gh,qt=ie.getClearColor(),Zt=ie.getClearAlpha(),Dt=qt.r,jt=qt.g,Jt=qt.b;Bt?(g[0]=Dt,g[1]=jt,g[2]=Jt,g[3]=Zt,st.clearBufferuiv(st.COLOR,0,g)):(M[0]=Dt,M[1]=jt,M[2]=Jt,M[3]=Zt,st.clearBufferiv(st.COLOR,0,M))}else nt|=st.COLOR_BUFFER_BIT}Z&&(nt|=st.DEPTH_BUFFER_BIT),rt&&(nt|=st.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Lt.dispose(),$t.dispose(),ce.dispose(),T.dispose(),Q.dispose(),xt.dispose(),oe.dispose(),ve.dispose(),kt.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",en),Ht.removeEventListener("sessionend",_e),Pt&&(Pt.dispose(),Pt=null),Ce.stop()};function St(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let A=Le.autoReset,Z=pt.enabled,rt=pt.autoUpdate,nt=pt.needsUpdate,J=pt.type;Ne(),Le.autoReset=A,pt.enabled=Z,pt.autoUpdate=rt,pt.needsUpdate=nt,pt.type=J}function Mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function At(A){let Z=A.target;Z.removeEventListener("dispose",At),Gt(Z)}function Gt(A){Xt(A),ce.remove(A)}function Xt(A){let Z=ce.get(A).programs;Z!==void 0&&(Z.forEach(function(rt){kt.releaseProgram(rt)}),A.isShaderMaterial&&kt.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,rt,nt,J,bt){Z===null&&(Z=Kt);let Bt=J.isMesh&&J.matrixWorld.determinant()<0,qt=Zs(A,Z,rt,nt,J);zt.setMaterial(nt,Bt);let Zt=rt.index,Dt=1;if(nt.wireframe===!0){if(Zt=gt.getWireframeAttribute(rt),Zt===void 0)return;Dt=2}let jt=rt.drawRange,Jt=rt.attributes.position,be=jt.start*Dt,Oe=(jt.start+jt.count)*Dt;bt!==null&&(be=Math.max(be,bt.start*Dt),Oe=Math.min(Oe,(bt.start+bt.count)*Dt)),Zt!==null?(be=Math.max(be,0),Oe=Math.min(Oe,Zt.count)):Jt!=null&&(be=Math.max(be,0),Oe=Math.min(Oe,Jt.count));let we=Oe-be;if(we<0||we===1/0)return;oe.setup(J,nt,qt,rt,Zt);let He,Te=Qt;if(Zt!==null&&(He=_t.get(Zt),Te=Vt,Te.setIndex(He)),J.isMesh)nt.wireframe===!0?(zt.setLineWidth(nt.wireframeLinewidth*pe()),Te.setMode(st.LINES)):Te.setMode(st.TRIANGLES);else if(J.isLine){let te=nt.linewidth;te===void 0&&(te=1),zt.setLineWidth(te*pe()),J.isLineSegments?Te.setMode(st.LINES):J.isLineLoop?Te.setMode(st.LINE_LOOP):Te.setMode(st.LINE_STRIP)}else J.isPoints?Te.setMode(st.POINTS):J.isSprite&&Te.setMode(st.TRIANGLES);if(J.isBatchedMesh)Te.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)Te.renderInstances(be,we,J.count);else if(rt.isInstancedBufferGeometry){let te=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Kn=Math.min(rt.instanceCount,te);Te.renderInstances(be,we,Kn)}else Te.render(be,we)};function Me(A,Z,rt){A.transparent===!0&&A.side===Bn&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,Rn(A,Z,rt),A.side=Li,A.needsUpdate=!0,Rn(A,Z,rt),A.side=Bn):Rn(A,Z,rt)}this.compile=function(A,Z,rt=null){rt===null&&(rt=A),m=$t.get(rt),m.init(),E.push(m),rt.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),A!==rt&&A.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights(S._useLegacyLights);let nt=new Set;return A.traverse(function(J){let bt=J.material;if(bt)if(Array.isArray(bt))for(let Bt=0;Bt<bt.length;Bt++){let qt=bt[Bt];Me(qt,rt,J),nt.add(qt)}else Me(bt,rt,J),nt.add(bt)}),E.pop(),m=null,nt},this.compileAsync=function(A,Z,rt=null){let nt=this.compile(A,Z,rt);return new Promise(J=>{function bt(){if(nt.forEach(function(Bt){ce.get(Bt).currentProgram.isReady()&&nt.delete(Bt)}),nt.size===0){J(A);return}setTimeout(bt,10)}Wt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ge=null;function ze(A){ge&&ge(A)}function en(){Ce.stop()}function _e(){Ce.start()}let Ce=new jh;Ce.setAnimationLoop(ze),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(A){ge=A,Ht.setAnimationLoop(A),A===null?Ce.stop():Ce.start()},Ht.addEventListener("sessionstart",en),Ht.addEventListener("sessionend",_e),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ht.enabled===!0&&Ht.isPresenting===!0&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(Z),Z=Ht.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,Z,P),m=$t.get(A,E.length),m.init(),E.push(m),Nt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),et.setFromProjectionMatrix(Nt),Et=this.localClippingEnabled,ut=ne.init(this.clippingPlanes,Et),b=Lt.get(A,d.length),b.init(),d.push(b),Ve(A,Z,0,S.sortObjects),b.finish(),S.sortObjects===!0&&b.sort(ot,it),this.info.render.frame++,ut===!0&&ne.beginShadows();let rt=m.state.shadowsArray;if(pt.render(rt,A,Z),ut===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(b,A),m.setupLights(S._useLegacyLights),Z.isArrayCamera){let nt=Z.cameras;for(let J=0,bt=nt.length;J<bt;J++){let Bt=nt[J];bn(b,A,Bt,Bt.viewport)}}else bn(b,A,Z);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(S,A,Z),oe.resetDefaultState(),K=-1,w=null,E.pop(),E.length>0?m=E[E.length-1]:m=null,d.pop(),d.length>0?b=d[d.length-1]:b=null};function Ve(A,Z,rt,nt){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||et.intersectsSprite(A)){nt&&ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Nt);let Bt=xt.update(A),qt=A.material;qt.visible&&b.push(A,Bt,qt,rt,ae.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||et.intersectsObject(A))){let Bt=xt.update(A),qt=A.material;if(nt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ae.copy(A.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ae.copy(Bt.boundingSphere.center)),ae.applyMatrix4(A.matrixWorld).applyMatrix4(Nt)),Array.isArray(qt)){let Zt=Bt.groups;for(let Dt=0,jt=Zt.length;Dt<jt;Dt++){let Jt=Zt[Dt],be=qt[Jt.materialIndex];be&&be.visible&&b.push(A,Bt,be,rt,ae.z,Jt)}}else qt.visible&&b.push(A,Bt,qt,rt,ae.z,null)}}let bt=A.children;for(let Bt=0,qt=bt.length;Bt<qt;Bt++)Ve(bt[Bt],Z,rt,nt)}function bn(A,Z,rt,nt){let J=A.opaque,bt=A.transmissive,Bt=A.transparent;m.setupLightsView(rt),ut===!0&&ne.setGlobalState(S.clippingPlanes,rt),bt.length>0&&gi(J,bt,Z,rt),nt&&zt.viewport(R.copy(nt)),J.length>0&&An(J,Z,rt),bt.length>0&&An(bt,Z,rt),Bt.length>0&&An(Bt,Z,rt),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function gi(A,Z,rt,nt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;let bt=ee.isWebGL2;Pt===null&&(Pt=new fi(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")?gr:Ii,minFilter:mr,samples:bt?4:0})),S.getDrawingBufferSize(re),bt?Pt.setSize(re.x,re.y):Pt.setSize(nc(re.x),nc(re.y));let Bt=S.getRenderTarget();S.setRenderTarget(Pt),S.getClearColor(j),k=S.getClearAlpha(),k<1&&S.setClearColor(16777215,.5),S.clear();let qt=S.toneMapping;S.toneMapping=Pi,An(A,rt,nt),C.updateMultisampleRenderTarget(Pt),C.updateRenderTargetMipmap(Pt);let Zt=!1;for(let Dt=0,jt=Z.length;Dt<jt;Dt++){let Jt=Z[Dt],be=Jt.object,Oe=Jt.geometry,we=Jt.material,He=Jt.group;if(we.side===Bn&&be.layers.test(nt.layers)){let Te=we.side;we.side=ln,we.needsUpdate=!0,$s(be,rt,nt,Oe,we,He),we.side=Te,we.needsUpdate=!0,Zt=!0}}Zt===!0&&(C.updateMultisampleRenderTarget(Pt),C.updateRenderTargetMipmap(Pt)),S.setRenderTarget(Bt),S.setClearColor(j,k),S.toneMapping=qt}function An(A,Z,rt){let nt=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,bt=A.length;J<bt;J++){let Bt=A[J],qt=Bt.object,Zt=Bt.geometry,Dt=nt===null?Bt.material:nt,jt=Bt.group;qt.layers.test(rt.layers)&&$s(qt,Z,rt,Zt,Dt,jt)}}function $s(A,Z,rt,nt,J,bt){A.onBeforeRender(S,Z,rt,nt,J,bt),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(S,Z,rt,nt,A,bt),J.transparent===!0&&J.side===Bn&&J.forceSinglePass===!1?(J.side=ln,J.needsUpdate=!0,S.renderBufferDirect(rt,Z,nt,J,A,bt),J.side=Li,J.needsUpdate=!0,S.renderBufferDirect(rt,Z,nt,J,A,bt),J.side=Bn):S.renderBufferDirect(rt,Z,nt,J,A,bt),A.onAfterRender(S,Z,rt,nt,J,bt)}function Rn(A,Z,rt){Z.isScene!==!0&&(Z=Kt);let nt=ce.get(A),J=m.state.lights,bt=m.state.shadowsArray,Bt=J.state.version,qt=kt.getParameters(A,J.state,bt,Z,rt),Zt=kt.getProgramCacheKey(qt),Dt=nt.programs;nt.environment=A.isMeshStandardMaterial?Z.environment:null,nt.fog=Z.fog,nt.envMap=(A.isMeshStandardMaterial?Q:T).get(A.envMap||nt.environment),Dt===void 0&&(A.addEventListener("dispose",At),Dt=new Map,nt.programs=Dt);let jt=Dt.get(Zt);if(jt!==void 0){if(nt.currentProgram===jt&&nt.lightsStateVersion===Bt)return Dn(A,qt),jt}else qt.uniforms=kt.getUniforms(A),A.onBuild(rt,qt,S),A.onBeforeCompile(qt,S),jt=kt.acquireProgram(qt,Zt),Dt.set(Zt,jt),nt.uniforms=qt.uniforms;let Jt=nt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Jt.clippingPlanes=ne.uniform),Dn(A,qt),nt.needsLights=Js(A),nt.lightsStateVersion=Bt,nt.needsLights&&(Jt.ambientLightColor.value=J.state.ambient,Jt.lightProbe.value=J.state.probe,Jt.directionalLights.value=J.state.directional,Jt.directionalLightShadows.value=J.state.directionalShadow,Jt.spotLights.value=J.state.spot,Jt.spotLightShadows.value=J.state.spotShadow,Jt.rectAreaLights.value=J.state.rectArea,Jt.ltc_1.value=J.state.rectAreaLTC1,Jt.ltc_2.value=J.state.rectAreaLTC2,Jt.pointLights.value=J.state.point,Jt.pointLightShadows.value=J.state.pointShadow,Jt.hemisphereLights.value=J.state.hemi,Jt.directionalShadowMap.value=J.state.directionalShadowMap,Jt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Jt.spotShadowMap.value=J.state.spotShadowMap,Jt.spotLightMatrix.value=J.state.spotLightMatrix,Jt.spotLightMap.value=J.state.spotLightMap,Jt.pointShadowMap.value=J.state.pointShadowMap,Jt.pointShadowMatrix.value=J.state.pointShadowMatrix),nt.currentProgram=jt,nt.uniformsList=null,jt}function Pe(A){if(A.uniformsList===null){let Z=A.currentProgram.getUniforms();A.uniformsList=Bs.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function Dn(A,Z){let rt=ce.get(A);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function Zs(A,Z,rt,nt,J){Z.isScene!==!0&&(Z=Kt),C.resetTextureUnits();let bt=Z.fog,Bt=nt.isMeshStandardMaterial?Z.environment:null,qt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ui,Zt=(nt.isMeshStandardMaterial?Q:T).get(nt.envMap||Bt),Dt=nt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,jt=!!rt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Jt=!!rt.morphAttributes.position,be=!!rt.morphAttributes.normal,Oe=!!rt.morphAttributes.color,we=Pi;nt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(we=S.toneMapping);let He=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Te=He!==void 0?He.length:0,te=ce.get(nt),Kn=m.state.lights;if(ut===!0&&(Et===!0||A!==w)){let Ke=A===w&&nt.id===K;ne.setState(nt,A,Ke)}let Ie=!1;nt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Kn.state.version||te.outputColorSpace!==qt||J.isBatchedMesh&&te.batching===!1||!J.isBatchedMesh&&te.batching===!0||J.isInstancedMesh&&te.instancing===!1||!J.isInstancedMesh&&te.instancing===!0||J.isSkinnedMesh&&te.skinning===!1||!J.isSkinnedMesh&&te.skinning===!0||J.isInstancedMesh&&te.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&te.instancingColor===!1&&J.instanceColor!==null||te.envMap!==Zt||nt.fog===!0&&te.fog!==bt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==ne.numPlanes||te.numIntersection!==ne.numIntersection)||te.vertexAlphas!==Dt||te.vertexTangents!==jt||te.morphTargets!==Jt||te.morphNormals!==be||te.morphColors!==Oe||te.toneMapping!==we||ee.isWebGL2===!0&&te.morphTargetsCount!==Te)&&(Ie=!0):(Ie=!0,te.__version=nt.version);let Cn=te.currentProgram;Ie===!0&&(Cn=Rn(nt,Z,J));let Oi=!1,jn=!1,mt=!1,We=Cn.getUniforms(),hn=te.uniforms;if(zt.useProgram(Cn.program)&&(Oi=!0,jn=!0,mt=!0),nt.id!==K&&(K=nt.id,jn=!0),Oi||w!==A){We.setValue(st,"projectionMatrix",A.projectionMatrix),We.setValue(st,"viewMatrix",A.matrixWorldInverse);let Ke=We.map.cameraPosition;Ke!==void 0&&Ke.setValue(st,ae.setFromMatrixPosition(A.matrixWorld)),ee.logarithmicDepthBuffer&&We.setValue(st,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&We.setValue(st,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,jn=!0,mt=!0)}if(J.isSkinnedMesh){We.setOptional(st,J,"bindMatrix"),We.setOptional(st,J,"bindMatrixInverse");let Ke=J.skeleton;Ke&&(ee.floatVertexTextures?(Ke.boneTexture===null&&Ke.computeBoneTexture(),We.setValue(st,"boneTexture",Ke.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(We.setOptional(st,J,"batchingTexture"),We.setValue(st,"batchingTexture",J._matricesTexture,C));let Wn=rt.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0&&ee.isWebGL2===!0)&&he.update(J,rt,Cn),(jn||te.receiveShadow!==J.receiveShadow)&&(te.receiveShadow=J.receiveShadow,We.setValue(st,"receiveShadow",J.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(hn.envMap.value=Zt,hn.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),jn&&(We.setValue(st,"toneMappingExposure",S.toneMappingExposure),te.needsLights&&_i(hn,mt),bt&&nt.fog===!0&&Rt.refreshFogUniforms(hn,bt),Rt.refreshMaterialUniforms(hn,nt,tt,L,Pt),Bs.upload(st,Pe(te),hn,C)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Bs.upload(st,Pe(te),hn,C),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&We.setValue(st,"center",J.center),We.setValue(st,"modelViewMatrix",J.modelViewMatrix),We.setValue(st,"normalMatrix",J.normalMatrix),We.setValue(st,"modelMatrix",J.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Ke=nt.uniformsGroups;for(let Xn=0,cs=Ke.length;Xn<cs;Xn++)if(ee.isWebGL2){let Un=Ke[Xn];ve.update(Un,Cn),ve.bind(Un,Cn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Cn}function _i(A,Z){A.ambientLightColor.needsUpdate=Z,A.lightProbe.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function Js(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,Z,rt){ce.get(A.texture).__webglTexture=Z,ce.get(A.depthTexture).__webglTexture=rt;let nt=ce.get(A);nt.__hasExternalTextures=!0,nt.__hasExternalTextures&&(nt.__autoAllocateDepthBuffer=rt===void 0,nt.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,Z){let rt=ce.get(A);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(A,Z=0,rt=0){P=A,V=Z,N=rt;let nt=!0,J=null,bt=!1,Bt=!1;if(A){let Zt=ce.get(A);Zt.__useDefaultFramebuffer!==void 0?(zt.bindFramebuffer(st.FRAMEBUFFER,null),nt=!1):Zt.__webglFramebuffer===void 0?C.setupRenderTarget(A):Zt.__hasExternalTextures&&C.rebindTextures(A,ce.get(A.texture).__webglTexture,ce.get(A.depthTexture).__webglTexture);let Dt=A.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Bt=!0);let jt=ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(jt[Z])?J=jt[Z][rt]:J=jt[Z],bt=!0):ee.isWebGL2&&A.samples>0&&C.useMultisampledRTT(A)===!1?J=ce.get(A).__webglMultisampledFramebuffer:Array.isArray(jt)?J=jt[rt]:J=jt,R.copy(A.viewport),O.copy(A.scissor),$=A.scissorTest}else R.copy(W).multiplyScalar(tt).floor(),O.copy(ht).multiplyScalar(tt).floor(),$=wt;if(zt.bindFramebuffer(st.FRAMEBUFFER,J)&&ee.drawBuffers&&nt&&zt.drawBuffers(A,J),zt.viewport(R),zt.scissor(O),zt.setScissorTest($),bt){let Zt=ce.get(A.texture);st.framebufferTexture2D(st.FRAMEBUFFER,st.COLOR_ATTACHMENT0,st.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt.__webglTexture,rt)}else if(Bt){let Zt=ce.get(A.texture),Dt=Z||0;st.framebufferTextureLayer(st.FRAMEBUFFER,st.COLOR_ATTACHMENT0,Zt.__webglTexture,rt||0,Dt)}K=-1},this.readRenderTargetPixels=function(A,Z,rt,nt,J,bt,Bt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(qt=qt[Bt]),qt){zt.bindFramebuffer(st.FRAMEBUFFER,qt);try{let Zt=A.texture,Dt=Zt.format,jt=Zt.type;if(Dt!==kn&&Ut.convert(Dt)!==st.getParameter(st.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Jt=jt===gr&&(Wt.has("EXT_color_buffer_half_float")||ee.isWebGL2&&Wt.has("EXT_color_buffer_float"));if(jt!==Ii&&Ut.convert(jt)!==st.getParameter(st.IMPLEMENTATION_COLOR_READ_TYPE)&&!(jt===Ri&&(ee.isWebGL2||Wt.has("OES_texture_float")||Wt.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-nt&&rt>=0&&rt<=A.height-J&&st.readPixels(Z,rt,nt,J,Ut.convert(Dt),Ut.convert(jt),bt)}finally{let Zt=P!==null?ce.get(P).__webglFramebuffer:null;zt.bindFramebuffer(st.FRAMEBUFFER,Zt)}}},this.copyFramebufferToTexture=function(A,Z,rt=0){let nt=Math.pow(2,-rt),J=Math.floor(Z.image.width*nt),bt=Math.floor(Z.image.height*nt);C.setTexture2D(Z,0),st.copyTexSubImage2D(st.TEXTURE_2D,rt,0,0,A.x,A.y,J,bt),zt.unbindTexture()},this.copyTextureToTexture=function(A,Z,rt,nt=0){let J=Z.image.width,bt=Z.image.height,Bt=Ut.convert(rt.format),qt=Ut.convert(rt.type);C.setTexture2D(rt,0),st.pixelStorei(st.UNPACK_FLIP_Y_WEBGL,rt.flipY),st.pixelStorei(st.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),st.pixelStorei(st.UNPACK_ALIGNMENT,rt.unpackAlignment),Z.isDataTexture?st.texSubImage2D(st.TEXTURE_2D,nt,A.x,A.y,J,bt,Bt,qt,Z.image.data):Z.isCompressedTexture?st.compressedTexSubImage2D(st.TEXTURE_2D,nt,A.x,A.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Bt,Z.mipmaps[0].data):st.texSubImage2D(st.TEXTURE_2D,nt,A.x,A.y,Bt,qt,Z.image),nt===0&&rt.generateMipmaps&&st.generateMipmap(st.TEXTURE_2D),zt.unbindTexture()},this.copyTextureToTexture3D=function(A,Z,rt,nt,J=0){if(S.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let bt=A.max.x-A.min.x+1,Bt=A.max.y-A.min.y+1,qt=A.max.z-A.min.z+1,Zt=Ut.convert(nt.format),Dt=Ut.convert(nt.type),jt;if(nt.isData3DTexture)C.setTexture3D(nt,0),jt=st.TEXTURE_3D;else if(nt.isDataArrayTexture||nt.isCompressedArrayTexture)C.setTexture2DArray(nt,0),jt=st.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}st.pixelStorei(st.UNPACK_FLIP_Y_WEBGL,nt.flipY),st.pixelStorei(st.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),st.pixelStorei(st.UNPACK_ALIGNMENT,nt.unpackAlignment);let Jt=st.getParameter(st.UNPACK_ROW_LENGTH),be=st.getParameter(st.UNPACK_IMAGE_HEIGHT),Oe=st.getParameter(st.UNPACK_SKIP_PIXELS),we=st.getParameter(st.UNPACK_SKIP_ROWS),He=st.getParameter(st.UNPACK_SKIP_IMAGES),Te=rt.isCompressedTexture?rt.mipmaps[J]:rt.image;st.pixelStorei(st.UNPACK_ROW_LENGTH,Te.width),st.pixelStorei(st.UNPACK_IMAGE_HEIGHT,Te.height),st.pixelStorei(st.UNPACK_SKIP_PIXELS,A.min.x),st.pixelStorei(st.UNPACK_SKIP_ROWS,A.min.y),st.pixelStorei(st.UNPACK_SKIP_IMAGES,A.min.z),rt.isDataTexture||rt.isData3DTexture?st.texSubImage3D(jt,J,Z.x,Z.y,Z.z,bt,Bt,qt,Zt,Dt,Te.data):rt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),st.compressedTexSubImage3D(jt,J,Z.x,Z.y,Z.z,bt,Bt,qt,Zt,Te.data)):st.texSubImage3D(jt,J,Z.x,Z.y,Z.z,bt,Bt,qt,Zt,Dt,Te),st.pixelStorei(st.UNPACK_ROW_LENGTH,Jt),st.pixelStorei(st.UNPACK_IMAGE_HEIGHT,be),st.pixelStorei(st.UNPACK_SKIP_PIXELS,Oe),st.pixelStorei(st.UNPACK_SKIP_ROWS,we),st.pixelStorei(st.UNPACK_SKIP_IMAGES,He),J===0&&nt.generateMipmaps&&st.generateMipmap(jt),zt.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),zt.unbindTexture()},this.resetState=function(){V=0,N=0,P=null,zt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Nc?"display-p3":"srgb",e.unpackColorSpace=Ae.workingColorSpace===Wa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===nn?ts:qh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ts?nn:ui}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},xc=class extends yr{};xc.prototype.isWebGL1Renderer=!0;var Fa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ba=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var vr=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Ge,Dh=new Ge,ga=[],Uh=new di,Dg=new Ge,ur=new Be,fr=new es,Mr=class extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Uh.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Uh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),fr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Dh.multiplyMatrices(n,Ls),ur.matrixWorld=Dh,ur.raycast(t,ga);for(let o=0,a=ga.length;o<a;o++){let l=ga[o];l.instanceId=r,l.object=this,e.push(l)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var za=class i extends Mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new Y,u=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let g=n+p/e*s;h.x=t*Math.cos(g),h.y=t*Math.sin(g),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class i extends Mn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],f=[],g=[],M=0,b=[],m=n/2,d=0;E(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(g,2));function E(){let D=new Y,V=new Y,N=0,P=(e-t)/n;for(let K=0;K<=r;K++){let w=[],R=K/r,O=R*(e-t)+t;for(let $=0;$<=s;$++){let j=$/s,k=j*l+a,q=Math.sin(k),L=Math.cos(k);V.x=O*q,V.y=-R*n+m,V.z=O*L,p.push(V.x,V.y,V.z),D.set(q,P,L).normalize(),f.push(D.x,D.y,D.z),g.push(j,1-R),w.push(M++)}b.push(w)}for(let K=0;K<s;K++)for(let w=0;w<r;w++){let R=b[w][K],O=b[w+1][K],$=b[w+1][K+1],j=b[w][K+1];u.push(R,O,j),u.push(O,$,j),N+=6}h.addGroup(d,N,0),d+=N}function S(D){let V=M,N=new de,P=new Y,K=0,w=D===!0?t:e,R=D===!0?1:-1;for(let $=1;$<=s;$++)p.push(0,m*R,0),f.push(0,R,0),g.push(.5,.5),M++;let O=M;for(let $=0;$<=s;$++){let k=$/s*l+a,q=Math.cos(k),L=Math.sin(k);P.x=w*L,P.y=m*R,P.z=w*q,p.push(P.x,P.y,P.z),f.push(0,R,0),N.x=q*.5+.5,N.y=L*.5*R+.5,g.push(N.x,N.y),M++}for(let $=0;$<s;$++){let j=V+$,k=O+$;D===!0?u.push(k,k+1,j):u.push(k+1,k,j),K+=3}h.addGroup(d,K,D===!0?1:2),d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},br=class i extends Tn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yc=class i extends Mn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(r.slice(),3)),this.setAttribute("uv",new Ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let S=new Y,D=new Y,V=new Y;for(let N=0;N<e.length;N+=3)g(e[N+0],S),g(e[N+1],D),g(e[N+2],V),l(S,D,V,E)}function l(E,S,D,V){let N=V+1,P=[];for(let K=0;K<=N;K++){P[K]=[];let w=E.clone().lerp(D,K/N),R=S.clone().lerp(D,K/N),O=N-K;for(let $=0;$<=O;$++)$===0&&K===N?P[K][$]=w:P[K][$]=w.clone().lerp(R,$/O)}for(let K=0;K<N;K++)for(let w=0;w<2*(N-K)-1;w++){let R=Math.floor(w/2);w%2===0?(f(P[K][R+1]),f(P[K+1][R]),f(P[K][R])):(f(P[K][R+1]),f(P[K+1][R+1]),f(P[K+1][R]))}}function h(E){let S=new Y;for(let D=0;D<r.length;D+=3)S.x=r[D+0],S.y=r[D+1],S.z=r[D+2],S.normalize().multiplyScalar(E),r[D+0]=S.x,r[D+1]=S.y,r[D+2]=S.z}function u(){let E=new Y;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let D=m(E)/2/Math.PI+.5,V=d(E)/Math.PI+.5;o.push(D,1-V)}M(),p()}function p(){for(let E=0;E<o.length;E+=6){let S=o[E+0],D=o[E+2],V=o[E+4],N=Math.max(S,D,V),P=Math.min(S,D,V);N>.9&&P<.1&&(S<.2&&(o[E+0]+=1),D<.2&&(o[E+2]+=1),V<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function g(E,S){let D=E*3;S.x=t[D+0],S.y=t[D+1],S.z=t[D+2]}function M(){let E=new Y,S=new Y,D=new Y,V=new Y,N=new de,P=new de,K=new de;for(let w=0,R=0;w<r.length;w+=9,R+=6){E.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),D.set(r[w+6],r[w+7],r[w+8]),N.set(o[R+0],o[R+1]),P.set(o[R+2],o[R+3]),K.set(o[R+4],o[R+5]),V.copy(E).add(S).add(D).divideScalar(3);let O=m(V);b(N,R+0,E,O),b(P,R+2,S,O),b(K,R+4,D,O)}}function b(E,S,D,V){V<0&&E.x===1&&(o[S]=E.x-1),D.x===0&&D.z===0&&(o[S]=V/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ws=class i extends yc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ss=class i extends Mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,u=[],p=new Y,f=new Y,g=[],M=[],b=[],m=[];for(let d=0;d<=n;d++){let E=[],S=d/n,D=0;d===0&&o===0?D=.5/e:d===n&&l===Math.PI&&(D=-.5/e);for(let V=0;V<=e;V++){let N=V/e;p.x=-t*Math.cos(s+N*r)*Math.sin(o+S*a),p.y=t*Math.cos(o+S*a),p.z=t*Math.sin(s+N*r)*Math.sin(o+S*a),M.push(p.x,p.y,p.z),f.copy(p).normalize(),b.push(f.x,f.y,f.z),m.push(N+D,1-S),E.push(h++)}u.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let S=u[d][E+1],D=u[d][E],V=u[d+1][E],N=u[d+1][E+1];(d!==0||o>0)&&g.push(S,D,N),(d!==n-1||l<Math.PI)&&g.push(D,V,N)}this.setIndex(g),this.setAttribute("position",new Ue(M,3)),this.setAttribute("normal",new Ue(b,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var En=class i extends Mn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],h=[],u=new Y,p=new Y,f=new Y;for(let g=0;g<=n;g++)for(let M=0;M<=s;M++){let b=M/s*r,m=g/n*Math.PI*2;p.x=(t+e*Math.cos(m))*Math.cos(b),p.y=(t+e*Math.cos(m))*Math.sin(b),p.z=e*Math.sin(m),a.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),f.subVectors(p,u).normalize(),l.push(f.x,f.y,f.z),h.push(M/s),h.push(g/n)}for(let g=1;g<=n;g++)for(let M=1;M<=s;M++){let b=(s+1)*g+M-1,m=(s+1)*(g-1)+M-1,d=(s+1)*(g-1)+M,E=(s+1)*g+M;o.push(b,m,E),o.push(m,d,E)}this.setIndex(o),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var rs=class extends ns{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _a(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wl:r=t,a=2*e-n;break;case Xl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:o=t,l=2*n-e;break;case Xl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,M=(n-e)/(s-e),b=M*M,m=b*M,d=-f*m+2*f*b-f*M,E=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*M+1,S=(-1-g)*m+(1.5+g)*b+.5*M,D=g*m-g*b;for(let V=0;V!==a;++V)r[V]=d*o[u+V]+E*o[h+V]+S*o[l+V]+D*o[p+V];return r}},Mc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(n-e)/(s-e),p=1-u;for(let f=0;f!==a;++f)r[f]=o[h+f]*p+o[l+f]*u;return r}},bc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_a(e,this.TimeBufferType),this.values=_a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_a(t.times,Array),values:_a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case va:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ug(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)l=!0;else{let p=a*n,f=p-n,g=p+n;for(let M=0;M!==n;++M){let b=e[p+M];if(b!==e[f+M]||b!==e[g+M]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[p+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=va;var as=class extends Hn{};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ya;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Hn{};Sc.prototype.ValueTypeName="color";var wc=class extends Hn{};wc.prototype.ValueTypeName="number";var Tc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Vn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Sr=class extends Hn{InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.DefaultInterpolation=va;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Hn{};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ya;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Hn{};Ec.prototype.ValueTypeName="vector";var Ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=h.length;p<f;p+=2){let g=h[p],M=h[p+1];if(g.global&&(g.lastIndex=0),g.test(u))return M}return null}}},Ng=new Ac,Rc=class{constructor(t){this.manager=t!==void 0?t:Ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ga=class extends ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yo=new Ge,Nh=new Y,Oh=new Y,Cc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),Oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oh),e.updateMatrixWorld(),Yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pc=class extends Cc{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fc="\\[\\]\\.:\\/",Og=new RegExp("["+Fc+"]","g"),Bc="[^"+Fc+"]",Fg="[^"+Fc.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",Bc),zg=/(WCOD+)?/.source.replace("WCOD",Fg),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Vg=new RegExp("^"+Bg+zg+kg+Gg+"$"),Hg=["material","materials","bones","map"],Ic=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(t){let e=Vg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Ic;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function zc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Mn,h=0;for(let u=0;u<i.length;++u){let p=i[u],f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(p.morphAttributes[g])}if(t){let g;if(e)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,g,u),h+=g}}if(e){let u=0,p=[];for(let f=0;f<i.length;++f){let g=i[f].index;for(let M=0;M<g.count;++M)p.push(g.getX(M)+u);u+=i[f].attributes.position.count}l.setIndex(p)}for(let u in r){let p=su(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(let u in o){let p=o[u][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<p;++f){let g=[];for(let b=0;b<o[u].length;++b)g.push(o[u][b][f]);let M=su(g);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(M)}}return l}function su(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let o=new t(r),a=0;for(let h=0;h<i.length;++h)o.set(i[h].array,a),a+=i[h].array.length;let l=new sn(o,e,n);return s!==void 0&&(l.gpuType=s),l}var kc=(i,t,e)=>i+(t-i)*e;function ru(){let n=[[-12,30,3.2,0],[33,58,3.2,0],[58,66,3.2,.8],[66,74,3.2,1.6],[74,84,3.2,2.4],[86.5,110,3.2,.8],[116,136,3.2,0],[139,165,3.2,0],[185.5,205,3.2,0],[207.5,214,1.2,0],[216.5,226,1.1,0],[228,285,3.2,0],[288,312,3.2,0],[315,345,3.2,0],[348,400,3.2,0]],s=[[169,0],[175,1],[181,2]].map(([m,d])=>({s:m,ph:d,x:0,hw:1.4,hl:2})),r=[],o=[],a=[],l=[],h=[[0,108.4,.8],[0,155,0]],u=[[2.2,47,0],[-2.2,200,0],[0,240,0]],p=[[-2.6,90,.8],[-2.6,119,0],[-2.6,162,0],[-2.6,188,0],[-2.6,238,0],[0,320,0]],f=(m,d,E=0,S=1)=>{for(let D=0;D<S;D++)r.push([m,E+D*1.1,d])},g=(m,d,E,S,D,V=0,N=0)=>{for(let P=0;P<D;P++){let K=D>1?P/(D-1):0;o.push([kc(m,E,K),V+.75+Math.sin(K*Math.PI)*N,kc(d,S,K)])}},M=(m,d,E,S,D,V,N)=>{for(let P=0;P<N;P++){let K=kc(D,V,N>1?P/(N-1):0),w=(K-m)/E,R=S/27;o.push([0,d+.75+(w<R?S*w-13.5*w*w:S*S/54-17*(w-R)**2),K,1])}};g(0,5,0,11,4),f(-1.2,16),f(0,16,0,2),f(1.2,16),M(29.4,0,7.3,10.6,30.4,33,3),a.push([0,42,0,2],[0,52,0,2.2]),g(-2,38,2,48,5),f(-2.3,55,0,2),f(2.3,55),g(0,60,0,82,8,1.4),f(2.2,70,1.6),f(-2.2,79,2.4,2),M(83.4,2.4,7.3,10.6,84.4,87.2,3),l.push([-1.6,96,.8],[1.6,103,.8]),g(1.6,93.5,1.6,97.5,3,.8),g(-1.6,101.5,-1.6,105,3,.8),M(107.6,1.7,7.3,16.2,109,115,5),f(-1.2,126,0,2),f(1.2,126,0,2),a.push([0,131,0,2]),M(135.4,0,9,10.6,136.4,138.8,3),a.push([-1,145,0,1.6],[1,150,0,1.8]),f(-2.4,143,0,3),f(2.4,148,0,2),M(154.2,.9,7.3,16.2,155.6,161.4,6),l.push([-2,159.5,0],[2,159.5,0]),s.forEach((m,d)=>o.push([0,.8,m.s+.8,0,d]));for(let m of[-2.75,-1.65,-.55,.55,1.65,2.75])f(m,194,0,2);g(0,189,0,192,3),a.push([0,201,0,2]),g(0,209,0,213,3),M(213.4,0,7.3,10.6,214.4,216.6,2),g(0,219.5,0,224.5,3),M(225.4,0,7.3,10.6,226.4,228.4,2),g(0,231,0,236,3),f(2.3,234,0,2),g(0,254,0,262,5),l.push([-1.9,268,0]),g(1.6,265.5,1.6,270,4),l.push([1.9,277,0]),g(-1.6,276,-1.6,280.5,4),M(284.4,0,8.2,10.6,285.4,288.2,3);for(let m of[-2.75,-1.65,-.55,.55,1.65,2.75])f(m,298);l.push([0,306,0]),g(-2.2,303,-2.2,308,4),M(311.4,0,8.2,10.6,312.4,315.2,3),l.push([-2.1,328,0],[-.3,328,0]),g(2.1,323.5,2.1,328,4),l.push([2.1,337,0],[.3,337,0]),g(-2.1,335.5,-2.1,340,4),M(344.4,0,8.2,10.6,345.4,348.4,3);for(let m of[-2.75,-1.65,-.55,.55,1.65,2.75])f(m,357,0,2);l.push([-1.9,366,0]),g(0,368,0,377,6);let b=[[0,36,0],[0,118,0],[0,318.5,0]];for(let m of[-.55,.55])f(m,47);for(let m of o)if(!m[3]&&m[4]==null)for(let d of n)m[2]>d[0]-.5&&m[2]<d[1]+.5&&Math.abs(m[0])<=d[2]&&(m[1]=Math.max(m[1],d[3]+.75));return{W:3.2,END:380,CHASE:250,seg:n,plats:s,crateDef:r,simitDef:o,geeseDef:a,thornDef:l,drumDef:h,nazarDef:u,bellDef:p,pepDef:b,awnDef:[],dolDef:[],tabDef:[],AY:.9,AV:13,keyDef:[2.7,112.6,6.7]}}var Ui=(i,t,e)=>i+(t-i)*e;function au(){let n=[[-12,60,3.2,0],[63,84,3.2,0],[84,88,3.2,.8],[88,94,3.2,1.6],[120.5,172,3.2,0],[175,200,3.2,0],[220.5,296,3.2,0],[299,322,3.2,0],[325,362,3.2,0],[365.3,420,3.2,0]],s=[[204,0],[210,1],[216,2]].map(([O,$])=>({s:O,ph:$,x:0,hw:1.4,hl:2,d:0})),r=[[0,97.6,3.5],[-1.4,104.4,2],[1.4,111,2],[0,117.2,2]],o=.9,a=13,l=[],h=[],u=[],p=[],f=[],g=[],M=[[-2.1,181.5,0]],b=[[2.2,81,0],[0,255,0]],m=[[0,226,0]],d=[[-2.6,64.5,0],[-2.6,121.8,0],[-2.6,176,0],[-2.6,222,0],[-2.6,251,0],[0,327,0]],E=[-2.1,187,4.9],S=(O,$,j=0,k=1,q=0)=>{for(let L=0;L<k;L++)l.push([O,j+L*1.1,$,q])},D=(O,$=1)=>{for(let j of[-2.75,-1.65,-.55,.55,1.65,2.75])S(j,O,0,$)},V=(O,$=4)=>{for(let j=0;j<$;j++)for(let k=0;k<=j;k++)S((k-j/2)*1.4,O+j*1.35,0,1,1)},N=(O,$,j,k,q,L=0)=>{for(let tt=0;tt<q;tt++){let ot=q>1?tt/(q-1):0;h.push([Ui(O,j,ot),L+.75,Ui($,k,ot)])}},P=(O,$)=>{let j=$/27;return O<j?$*O-13.5*O*O:$*$/54-17*(O-j)**2},K=(O,$,j,k,q,L,tt,ot=0,it=ot)=>{for(let W=0;W<tt;W++){let ht=Ui(q,L,tt>1?W/(tt-1):0);h.push([Ui(ot,it,tt>1?W/(tt-1):0),$+.75+P((ht-O)/j,k),ht,1])}},w=(O,$,j,k=0)=>u.push([O,$,0,j,0]),R=(O,$=1.9)=>u.push([0,O,0,$,1]);N(0,6,0,11,3),f.push([0,14],[1.5,18],[0,22]),V(27),w(-1,36,1.2),w(1,39,1.2),N(-1.8,34,1.8,42,5),D(46,2),N(0,49,0,54,4),K(59.4,0,7.3,10.6,60.4,63,3),R(71),R(79),N(0,66.2,0,67.6,2),N(0,74.4,0,75.8,2),N(0,82,0,83.4,2),N(0,85.5,0,92,3,1.6);for(let O=0;O<3;O++){let $=r[O],j=r[O+1],k=a/27+Math.sqrt(a*a/27/34),q=O?$[1]:$[1]-1.5,L=(j[1]-q)/k;K(q,o,L,a,Ui(q,j[1],.25),Ui(q,j[1],.75),3,Ui($[0],j[0],.25),Ui($[0],j[0],.75))}f.push([0,127],[-1.5,131],[0,135]),V(149),w(-1.5,159,.8),w(0,161,1),w(1.5,163,.8),D(145,1),N(0,154,0,157,2),N(0,165,0,170,3),K(171.4,0,7.3,10.6,172.4,175,3),R(186,1.8),R(194,1.9),N(0,178,0,180,2),N(0,190.4,0,191.6,2),N(0,197,0,198,2),s.forEach((O,$)=>h.push([0,.8,O.s+.8,0,$])),D(231,2),p.push([-1.6,236.5,0],[0,239.5,0]),w(0,243,2),N(1.7,235,1.7,240,3),N(0,246,0,250,3),N(0,266,0,269,3),g.push([-1.55,279,1],[0,288.3,0],[1.55,316.5,1],[0,338.5,1],[1.3,345,1],[0,353,0],[-1.4,383,1]),N(1.7,276.5,1.7,281,3),K(286.6,0,8.2,10.6,287.2,290,3),K(295.4,0,8.2,10.6,296.4,299.2,3),N(0,304,0,307,3),D(309),N(-1.7,314.5,-1.7,318,3),K(321.4,0,8.2,10.6,322.4,325.2,3),N(-2.1,343,-2.1,347,3),K(351.3,0,8.2,10.6,352,354.6,3),K(361.4,0,8.2,10.6,362.4,365.4,3),D(375,2),N(1.7,381,1.7,385,3),N(0,389,0,393,3);for(let O of h)if(!O[3]&&O[4]==null)for(let $ of n)O[2]>$[0]-.5&&O[2]<$[1]+.5&&(O[1]=Math.max(O[1],$[3]+.75));return{W:3.2,END:396,CHASE:262,seg:n,plats:s,crateDef:l,simitDef:h,geeseDef:u,thornDef:p,drumDef:M,nazarDef:b,bellDef:d,pepDef:m,awnDef:r,dolDef:f,tabDef:g,AY:o,AV:a,keyDef:E}}var qa=(i,t,e)=>i+(t-i)*e;function ou(){let n=[[-12,58,3.2,0],[61,104,3.2,0],[107.5,150,3.2,0],[170.5,222,3.2,0],[225.5,292,3.2,0],[295,320,3.2,0],[323,352,3.2,0],[355.3,420,3.2,0]],s=[[154,0],[160,1],[166,2]].map(([j,k])=>({s:j,ph:k,x:0,hw:1.4,hl:2,d:0})),r=[[38,44,1.95,.95,3.4],[47,53,-1.95,.95,3.4],[180,186,-1.95,.95,3.4],[189,195,1.95,.95,3.4],[257,263,1.95,.95,3.4]],o=[[66,100],[198,220]],a=[67,199],l=[[1.2,32],[-.6,175.5],[0,252]],h=[],u=[],p=[],f=[],g=[],M=[],b=[],m=[[0,114,0]],d=[[2.2,110,0],[-1.8,254.5,0]],E=[[0,124.5,0]],S=[[-2.6,63,0],[-2.6,109,0],[-2.6,172,0],[-2.6,227,0],[-2.6,264.5,0],[0,325,0]],D=[1.95,193.5,4.5],V=(j,k,q=0,L=1)=>{for(let tt=0;tt<L;tt++)h.push([j,q+tt*1.1,k,0])},N=(j,k=1)=>{for(let q of[-2.75,-1.65,-.55,.55,1.65,2.75])V(q,j,0,k)},P=(j,k,q,L,tt,ot=0,it)=>{for(let W=0;W<tt;W++){let ht=tt>1?W/(tt-1):0;u.push([qa(j,q,ht),ot+.75,qa(k,L,ht),it])}},K=(j,k)=>{let q=k/27;return j<q?k*j-13.5*j*j:k*k/54-17*(j-q)**2},w=(j,k,q,L,tt,ot,it,W=0,ht=W)=>{for(let wt=0;wt<it;wt++){let et=qa(tt,ot,it>1?wt/(it-1):0);u.push([qa(W,ht,it>1?wt/(it-1):0),k+.75+K((et-j)/q,L),et,1])}},R=(j,k,q)=>p.push([j,k,0,q,0]),O=(j,k=1.9)=>p.push([0,j,0,k,1]);P(0,5,0,10,3),V(-1.2,16),V(0,16,0,2),V(1.2,16),P(0,19,0,24,3),P(1.95,39,1.95,43,3,3.4,1),P(-1.95,49.5,-1.95,52.5,3,3.4,1),w(57.4,0,7.3,10.6,58.4,61,3),P(0,63,0,65,2),V(-1.5,72),V(1.5,76),V(-1.5,80),V(1.5,83),P(-1.5,70,1.5,78,4),f.push([-1.6,84,0],[1.6,90.5,0],[-1.6,97,0]),P(1.6,83,1.6,85,2),P(-1.6,89.5,-1.6,91.5,2),P(1.6,96,1.6,98,2),w(103.4,0,7.3,10.6,104.4,107,3),P(0,109.5,0,112,2),w(114,.9,7.3,16.2,115.5,121.5,5),P(0,127,0,131,3),R(0,139,1.8),N(144),P(0,134,0,137,2),P(0,146.5,0,148.5,2),s.forEach((j,k)=>u.push([0,.8,j.s+.8,0,k])),P(0,171.5,0,173,2),P(-1.95,181,-1.95,185,3,3.4,1),P(1.95,192,1.95,194.5,2,3.4,1);for(let j of[202,207,212])V(j%2?1.5:-1.5,j);f.push([-1.6,204,0],[1.6,210.5,0],[-1.6,217,0]),P(1.6,203,1.6,205,2),P(-1.6,209.5,-1.6,211.5,2),P(1.6,216,1.6,218,2),w(221.4,0,7.3,10.6,222.4,225,3),O(234.5),O(242,1.8),P(0,230.5,0,231.5,2),P(0,238.1,0,239.1,2),R(0,248,1.6),P(0,250,0,251,2),P(1.95,258,1.95,262,3,3.4,1),M.push([-1.55,277,1],[0,284.5,0],[1.55,305,1],[0,333.5,1],[1.4,339.5,1],[0,344.5,0],[-1.4,383,1]),f.push([-1.9,300,0],[2,362,0],[.3,362,0]),N(311),N(370,2),P(0,268,0,271,3),P(1.7,275.5,1.7,279,3),w(282.8,0,8.2,10.6,283.4,286.2,3),w(291.4,0,8.2,10.6,292.4,294.6,3),P(1.6,297.5,1.6,300.5,3),P(-1.7,303.5,-1.7,307,3),P(0,313,0,317,3),w(319.4,0,8.2,10.6,320.4,323.2,3),P(-2.1,331.5,-2.1,335,3),P(-1.9,338,-1.9,341,3),w(343,0,8.2,10.6,343.6,346.4,3),w(351.4,0,8.2,10.6,352.4,354.4,3),P(-2,360.5,-2,364,3),P(1.7,381,1.7,385,3),P(0,389,0,395,4);let $=n.concat(r.map(j=>[j[0],j[1],j[3],j[4],j[2]]));for(let j of u)if(!j[3]&&j[4]==null){let k=-99;for(let q of $)j[2]>q[0]-.5&&j[2]<q[1]+.5&&Math.abs(j[0]-(q[4]||0))<=q[2]+.2&&(k=Math.max(k,q[3]));k>-50&&(j[1]=Math.max(j[1],k+.75))}return{W:3.2,END:400,CHASE:268,seg:n,plats:s,crateDef:h,simitDef:u,geeseDef:p,thornDef:f,drumDef:m,nazarDef:d,bellDef:S,pepDef:E,awnDef:b,dolDef:g,tabDef:M,AY:.9,AV:13,keyDef:D,raf:r,kay:o,cekDef:a,lokDef:l}}var Xg={1:{ad:"Köy",gok:"#8fd0ee",sis:["#bfe0e6",32,88],gun:["#fff0cf",2.5],esya:"Amcanın pantolonu",bitis:"Köyden kurtuldu!",ara:13,hedef:9.5,hiz:12,pay:.35,muzik:1900,kart:2700},3:{ad:"Teyzenin evi",gok:"#f0cfa6",sis:["#efcfa8",30,92],gun:["#fff1d6",2.5],esya:"Amcanın gözlüğü",bitis:"Evden kurtuldu!",ara:12,hedef:8,hiz:12.4,pay:.35,muzik:4e3,kart:4900},2:{ad:"Pazar",gok:"#8ccbe0",sis:["#f3dcb4",34,92],gun:["#ffe0a8",2.8],esya:"Amcanın anahtarı",bitis:"Pazardan kurtuldu!",ara:11,hedef:7.4,hiz:12.6,pay:.2,muzik:3900,kart:4700}};function cu(i,t,e){let n=Xg[i],s=new AbortController,r={signal:s.signal},o=!1,a=c=>document.getElementById(c),l=(c,x,v)=>Math.max(x,Math.min(v,c)),h=(c,x,v)=>c+(x-c)*v,u=7,p=()=>(u=u*16807%2147483647,u/2147483647),f=(c,x)=>c+p()*(x-c),g=c=>c[Math.floor(p()*c.length)],M=new yr({canvas:a("c"),antialias:!0,powerPreference:"high-performance"});M.shadowMap.enabled=!0,M.shadowMap.type=Lc;let b=new Ba;b.background=new fe(n.gok),b.fog=new Fa(...n.sis);let m=new mn(60,1,.1,260);b.add(new Ga("#e2f4ff","#b98a5a",1.7));let d=new Va(...n.gun);d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-13,right:13,top:20,bottom:-20,near:1,far:60}),d.shadow.bias=-.0015,d.shadow.normalBias=.03,b.add(d,d.target);function E(){let c=innerWidth,x=innerHeight;M.setPixelRatio(Math.min(devicePixelRatio||1,t.oran||2)),M.setSize(c,x,!1),m.aspect=c/x,m.fov=c<x?70:52,m.updateProjectionMatrix()}addEventListener("resize",E,r),E();let S=new rs({vertexColors:!0}),D=new Ge,V=new Vn,N=new Vs,P=new Y,K=new Y,w=new fe,R=new pi({color:"#2a1830",side:ln});class O{constructor(x=0){this.l=[],this.o=[],this.ol=x}nl(...x){let v=this.ol;return this.ol=-1,this.add(...x),this.ol=v,this}add(x,v,y=0,I=0,U=0,F=[0,0,0],G=[1,1,1]){let X=Math.max(...G);if(x===L?x=X<.075?$:X<.14?j:X<.3?k:L:x===it?X<.25&&(x=$):x===W&&Math.max(G[0],G[2])<.2&&(x=q),x=x.index?x.toNonIndexed():x.clone(),x.deleteAttribute("uv"),x.applyMatrix4(D.compose(P.set(y,I,U),V.setFromEuler(N.set(...F)),K.set(...G))),this.ol||x.computeVertexNormals(),this.ol>0){let lt=x.clone(),vt=lt.attributes.position,z=x.attributes.position.count&&this.tor;for(let at=0;at<vt.count;at++){let yt=P.set(vt.getX(at)-y,vt.getY(at)-I,vt.getZ(at)-U).normalize();z&&yt.fromBufferAttribute(lt.attributes.normal,at),vt.setXYZ(at,vt.getX(at)+yt.x*this.ol,vt.getY(at)+yt.y*this.ol,vt.getZ(at)+yt.z*this.ol)}lt.deleteAttribute("normal"),this.o.push(lt)}w.set(v);let ct=x.attributes.position.count,dt=new Float32Array(ct*3);for(let lt=0;lt<ct;lt++)dt.set([w.r,w.g,w.b],lt*3);return x.setAttribute("color",new sn(dt,3)),this.l.push(x),this}box(x,v,y,I,U,F,G,X){return this.add(tt,x,U,F,G,X,[v,y,I])}geo(){return zc(this.l)}mesh(x=!0,v=!1){let y=new Be(this.geo(),S);return y.castShadow=x,y.receiveShadow=v,this.o.length&&y.add(new Be(zc(this.o),R)),y}}let $=new Ws(1,0),j=new ss(1,8,6),k=new ss(1,12,8),q=new Tn(1,1,1,7),L=new ss(1,17,12),tt=new is(1,1,1),ot=new Ws(1,2),it=new Ws(1,1),W=new Tn(1,1,1,14),ht=new br(1,1,10),wt=new br(1,1,4),{W:et,END:ut,CHASE:Et,seg:Pt,plats:Nt,crateDef:re,simitDef:ae,geeseDef:Kt,thornDef:pe,drumDef:st,nazarDef:tn,bellDef:Wt,pepDef:ee,awnDef:zt,dolDef:Le,tabDef:ce,AY:C,AV:T,keyDef:Q,raf:_t=[],kay:gt=[],cekDef:xt=[],lokDef:kt=[]}=(i===1?ru:i===2?au:ou)(),Rt=Pt.concat(_t.map(c=>[c[0],c[1],c[3],c[4],c[2]])),Lt=c=>gt.some(x=>c>=x[0]&&c<=x[1]),$t=[];if(i===1){let c=v=>{let y=0;for(let I of Pt)v>I[0]-4&&v<I[1]+4&&(y=Math.max(y,I[3]));return y+.35},x=v=>v<130?0:v<Et-6?1:2;for(let v=-20;v<410;v+=20){let y=new O,I=U=>U>=v&&U<v+20;for(let[U,F,G,X]of Pt){let ct=Math.max(U,v),dt=Math.min(F,v+20);if(dt<=ct)continue;let lt=dt-ct,vt=-(ct+dt)/2,z=x((ct+dt)/2);if(G<2){y.box("#7a4a25",G*2,.35,lt,0,X-.18,vt);for(let at=ct+.4;at<dt;at+=.8)y.box(g(["#b67a42","#a96d38","#c48a50"]),G*2+.2,.1,.68,0,X-.04,-at);continue}y.box(["#a9794c","#8b7a5c","#c98d58"][z],G*2,8,lt,0,X-4.1,vt);for(let at=ct;at<dt-.05;at+=1.6){let yt=Math.min(1.6,dt-at);for(let Ot=0;Ot<4;Ot++)y.box(g([["#e2c48e","#d9b87e","#e9cf9f"],["#cfc6a4","#c3bb98","#d9d2b4"],["#eec28e","#e5b57d","#f4cf9f"]][z]),1.54,.12,yt-.06,-2.4+Ot*1.6,X-.06,-(at+yt/2))}I(F-.01)&&F<395&&y.box("#fff3d6",G*2,.14,.3,0,X-.05,-(F-.15)),I(U)&&U>0&&y.box("#fff3d6",G*2,.14,.3,0,X-.05,-(U+.15))}for(let U=v;U<v+20;U+=5){let F=c(U+2.5),G=x(U);for(let X of[-1,1]){if(G===1){if(y.box("#79ab48",1.9,9,5.02,X*(et+1),F-4.5,-(U+2.5)),y.box(X<0?"#3fb0cf":"#79ab48",(X<0,4.6),9,5.02,X*(et+4.25),F-(X<0?5.1:4.5),-(U+2.5)),y.box("#6f9f42",20,9,5.02,X*(et+16.5),F-4.4,-(U+2.5)),X<0)for(let ct=0;ct<3;ct++)y.box("#c9f0f7",f(.5,1.3),.03,.09,-(et+f(2.6,5.9)),F-.585,-(U+f(0,5)))}else y.box(["#6f9f42","","#d8995f"][G],26,9,5.02,X*(et+13.05),F-4.5,-(U+2.5));if(G===1){for(let ct of[.4,2.5,4.6])y.box("#8d5a35",.2,1,.2,X*(et+.35),F+.4,-(U+ct));for(let ct of[.35,.72])y.box("#a9713f",.1,.14,5,X*(et+.35),F+ct,-(U+2.5))}else y.box(["#8f8371","","#b97947"][G],.5,.5,4.8,X*(et+.35),F+.2,-(U+2.5));if(G===2)for(let dt=0;dt<2;dt++){let lt=X*f(5.6,14),vt=f(3.5,8),z=f(.9,1.7),at=-(U+f(0,5));y.add(ht,g(["#e7b483","#dda470","#f0c496"]),lt,F+vt*.6,at,[0,f(0,3),0],[z*1.5,vt*1.25,z*1.5]),y.add(ht,"#8c5a3e",lt,F+vt*1.12,at,[0,0,0],[z*.85,z*1.3,z*.85]),p()<.5&&y.box("#5c3322",.5,.8,.2,lt-X*z*.75,F+vt*.3,at,[0,X*1.57,0])}}}for(let U=v;U<v+20;U+=6.6)for(let F of[-1,1]){let G=c(U),X=x(U),ct=F*f(7,7.8),dt=-(U+3);if(X===0)if(p()<.62){let lt=f(2.6,3.8);y.box(g(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,lt,4.4,ct,G+lt/2,dt),y.box("#8d5a35",4.1,.3,4.5,ct,G+lt*.52,dt),y.add(wt,g(["#c9502f","#b9452b","#d4613a"]),ct,G+lt+.75,dt,[0,.785,0],[3.7,1.5,3.7]);for(let vt of[-1.1,1.1])y.box("#3c6f8a",.12,.9,.75,ct-F*2.02,G+lt*.76,dt+vt),y.box("#2f8f83",.14,1,.28,ct-F*2.04,G+lt*.76,dt+vt+.52);y.box("#6b3d22",.12,1.4,.9,ct-F*2.02,G+.7,dt)}else for(let lt=0;lt<2;lt++){let vt=F*f(4.8,8),z=dt+f(-2.4,2.4),at=f(1.4,2.2);y.add(W,"#7c5232",vt,G+at/2,z,[0,0,0],[.2,at,.2]),y.add(it,g(["#4f8d38","#63a244","#3f7c3a"]),vt,G+at+.8,z,[0,f(0,3),0],[1.2,1.3,1.2]),y.add(it,"#7ab555",vt-.3,G+at+1.5,z,[0,0,0],[.7,.7,.7])}if(X===1){let lt=(z,at,yt)=>{if(yt===0)y.add(W,"#75503f",z,G+.6,at,[0,0,0],[.16,1.4,.16]),y.add(it,"#3f8f5f",z,G+3.4,at,[0,f(0,3),0],[.75,2.7,.75]),y.add(it,"#57a873",z-.12,G+4,at+.1,[0,0,0],[.5,1.8,.5]);else{y.add(W,"#7c5232",z,G+1,at,[0,0,.08],[.24,2.2,.24]),y.add(it,"#8dbb4e",z,G+2.7,at,[0,0,0],[1.5,1,1.5]);for(let Ot=0;Ot<9;Ot++){let B=Ot*.7;y.add(it,Ot%2?"#a3cc5e":"#7fae45",z+Math.cos(B)*1.25,G+1.75,at+Math.sin(B)*1.25,[0,0,0],[.28,1.05,.28])}}},vt=(z,at,yt)=>{for(let Ot=0;Ot<4;Ot++){let B=f(-.25,.25),ft=f(.8,1.3);y.box("#5f9440",.05,ft,.05,z+B,yt+ft/2,at+f(-.2,.2),[0,0,B*.5]),Ot%2&&y.add(it,"#7a4a25",z+B*1.2,yt+ft,at,[0,0,0],[.07,.2,.07])}};if(F<0){for(let z=0;z<3;z++)vt(-(et+f(1.7,2.1)),dt+f(-3,3),G-.2);y.add(it,"#a8a69a",-(et+f(2.8,5.6)),G-.6,dt+f(-3,3),[0,f(0,3),0],[f(.3,.6),.32,f(.3,.6)]),lt(-f(10.6,12.5),dt,p()<.5?0:1),p()<.6&&lt(-f(13,16),dt+2,0)}else{let z=p();if(z<.4){let at=f(5.2,6.6);y.add(W,"#e8bd4e",at,G+.75,dt,[0,0,1.57],[.75,1.2,.75]),y.add(W,"#c9952f",at,G+.75,dt,[0,0,1.57],[.5,1.22,.5]),lt(f(8.5,10),dt+1,0)}else lt(f(5.8,7.5),dt+f(-1,1),z<.7?1:0);for(let at=0;at<5;at++)y.add(it,g(["#ffffff","#ffd84a","#ff8fb0","#e0452c"]),et+f(.9,3.6),G+.14,dt+f(-3,3),[0,0,0],[.1,.1,.1])}}}b.add(y.mesh(!0,!0))}for(let v of[152,207]){let y=new O,I=-12.2,U=-v;y.box("#b9b2a0",6,3.4,6,I,1.7,U);for(let ct=0;ct<26;ct++)y.box(g(["#a49d8b","#cbc5b4","#958e7d"]),.07,.34,.62,I+3.02,f(.3,3.2),U+f(-2.7,2.7));y.box("#fff3df",6.1,2.2,6.1,I,4.4,U);for(let ct of[-2.95,0,2.95])y.box("#7a4a25",.14,2.2,.24,I+3.06,4.4,U+ct);y.box("#7a4a25",.14,.24,6.2,I+3.06,3.4,U),y.add(wt,"#c9502f",I,7,U,[0,.785,0],[5.3,3,5.3]);for(let ct of[-1.5,1.5])y.box("#3c6f8a",.16,1,.9,I+3.08,4.5,U+ct);y.box("#6b3d22",2.6,.3,.3,I+3.6,2,U),b.add(y.mesh(!0,!0));let F=new O,G=2.35;for(let ct of[-.5,.5]){for(let dt=0;dt<16;dt++){let lt=dt/16*6.283;F.box("#8d5a35",.16,.24,.95,ct,Math.cos(lt)*G,Math.sin(lt)*G,[lt,0,0])}for(let dt=0;dt<4;dt++)F.box("#7a4a25",.12,G*2,.18,ct,0,0,[dt*.785,0,0])}for(let ct=0;ct<16;ct++){let dt=ct/16*6.283;F.box("#a9713f",1.15,.62,.09,0,Math.cos(dt)*(G+.12),Math.sin(dt)*(G+.12),[dt,0,0])}F.add(W,"#5c3322",0,0,0,[0,0,1.57],[.3,1.5,.3]);let X=F.mesh(!0,!0);X.position.set(I+4.2,1.75,U),b.add(X),$t.push(X)}}else if(i===2){let c=y=>{let I=0;for(let U of Pt)y>U[0]-4&&y<U[1]+4&&(I=Math.max(I,U[3]));return I+.35},x=y=>1,v=y=>y<90?0:y<Et-8?1:2;for(let y=-20;y<410;y+=20){let I=new O,U=F=>F>=y&&F<y+20;for(let[F,G,X,ct]of Pt){let dt=Math.max(F,y),lt=Math.min(G,y+20);if(lt<=dt)continue;let vt=lt-dt,z=-(dt+lt)/2,at=x((dt+lt)/2);if(X<2){I.box("#7a4a25",X*2,.35,vt,0,ct-.18,z);for(let Ot=dt+.4;Ot<lt;Ot+=.8)I.box(g(["#b67a42","#a96d38","#c48a50"]),X*2+.2,.1,.68,0,ct-.04,-Ot);continue}let yt=v((dt+lt)/2);I.box(["#b98a55","#7f8fa0","#b5673f"][yt],X*2,8,vt,0,ct-4.1,z);for(let Ot=dt;Ot<lt-.05;Ot+=1.6){let B=Math.min(1.6,lt-Ot);for(let ft=0;ft<4;ft++)I.box(g([["#ecd09a","#e3c288","#f2dcae"],["#c9d3d6","#bac7cd","#d8dfdf"],["#d98e62","#e3a077","#cf8055"]][yt]),1.54,.12,B-.06,-2.4+ft*1.6,ct-.06,-(Ot+B/2))}U(G-.01)&&G<395&&I.box("#fff3d6",X*2,.14,.3,0,ct-.05,-(G-.15)),U(F)&&F>0&&I.box("#fff3d6",X*2,.14,.3,0,ct-.05,-(F+.15))}for(let F=y;F<y+20;F+=5){let G=c(F+2.5),X=x(F);for(let ct of[-1,1])if(I.box(["#c79a62","#93a0aa","#a65f3c"][v(F)],26,9,5.02,ct*(et+13.05),G-4.5,-(F+2.5)),I.box(["#8f8371","#efe0bd","#b97947"][X],.5,.5,4.8,ct*(et+.35),G+.2,-(F+2.5)),X===2)for(let lt=0;lt<2;lt++){let vt=ct*f(5.6,14),z=f(3.5,8),at=f(.9,1.7),yt=-(F+f(0,5));I.add(ht,g(["#e7b483","#dda470","#f0c496"]),vt,G+z*.6,yt,[0,f(0,3),0],[at*1.5,z*1.25,at*1.5]),I.add(ht,"#8c5a3e",vt,G+z*1.12,yt,[0,0,0],[at*.85,at*1.3,at*.85]),p()<.5&&I.box("#5c3322",.5,.8,.2,vt-ct*at*.75,G+z*.3,yt,[0,ct*1.57,0])}}for(let F=y;F<y+20;F+=6.6)for(let G of[-1,1]){let X=c(F),ct=x(F),dt=G*f(7,7.8),lt=-(F+3);if(ct===0)if(p()<.62){let vt=f(2.6,3.8);I.box(g(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,vt,4.4,dt,X+vt/2,lt),I.box("#8d5a35",4.1,.3,4.5,dt,X+vt*.52,lt),I.add(wt,g(["#c9502f","#b9452b","#d4613a"]),dt,X+vt+.75,lt,[0,.785,0],[3.7,1.5,3.7]);for(let z of[-1.1,1.1])I.box("#3c6f8a",.12,.9,.75,dt-G*2.02,X+vt*.76,lt+z),I.box("#2f8f83",.14,1,.28,dt-G*2.04,X+vt*.76,lt+z+.52);I.box("#6b3d22",.12,1.4,.9,dt-G*2.02,X+.7,lt)}else for(let vt=0;vt<2;vt++){let z=G*f(4.8,8),at=lt+f(-2.4,2.4),yt=f(1.4,2.2);I.add(W,"#7c5232",z,X+yt/2,at,[0,0,0],[.2,yt,.2]),I.add(it,g(["#4f8d38","#63a244","#3f7c3a"]),z,X+yt+.8,at,[0,f(0,3),0],[1.2,1.3,1.2]),I.add(it,"#7ab555",z-.3,X+yt+1.5,at,[0,0,0],[.7,.7,.7])}if(ct===1){let vt=g(["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"]),z=G*5.3;for(let yt of[-2,2])for(let Ot of[-1,1])I.add(W,"#7a4a25",z+Ot,X+1.3,lt+yt,[0,0,0],[.08,2.6,.08]);for(let yt=0;yt<6;yt++)I.box(yt%2?"#fff3df":vt,2.9,.12,.76,z,X+2.75,lt-1.9+yt*.76,[0,0,G*.22]);I.box("#8d5a35",1.5,.9,4,z,X+.45,lt);for(let yt=0;yt<9;yt++)I.add(it,g(["#e0452c","#f0a02c","#6aa83a","#f4d03f","#8d3b72"]),z-G*f(-.4,.55),X+1.05,lt+f(-1.7,1.7),[0,0,0],[.24,.24,.24]);{let yt=f(5,8);I.box(g(["#f2c9a8","#fff3df","#e9b98a","#f5d77f","#a9d3cf","#eeb0a0"]),4,yt,6.5,G*9.2,X+yt/2-.5,lt);for(let Ot of[-1.7,0,1.7])I.box("#3c6f8a",.1,1.1,.8,G*7.17,X+3.6,lt+Ot),I.box("#fff3df",.16,.16,1.1,G*7.15,X+2.95,lt+Ot);I.box("#b9452b",4.5,.35,6.7,G*9.2,X+yt-.4,lt)}let at=(yt,Ot,B)=>{let ft=p()<.5,Ft=g(["#f0b184","#f6c19b","#e3a377"]);I.add(W,g(["#4a5573","#5a3f86","#3f5fa8","#6b4a3a"]),yt,X+.35,Ot,[0,0,0],[.26,.7,.24]),I.add(it,B,yt,X+1,Ot,[0,0,0],[.36,.46,.32]),I.add(it,Ft,yt,X+1.65,Ot,[0,0,0],[.26,.28,.26]),I.add(it,g(ft?["#c42a6e","#e7a020","#3f9c8f","#fff3df"]:["#5b6b54","#3a2a22","#d9772e"]),yt+(yt>0?.07:-.07),X+1.76,Ot,[0,0,0],[.31,ft?.31:.2,.31])};at(G*6.4,lt+f(-1,1),g(["#ffffff","#e7a020","#8fc7e8","#d63d3d"])),p()<.7&&at(G*4.15,lt+f(-2.6,2.6),g(["#ffc531","#5b6788","#3f9c8f","#ee8fa8","#8a4b32"]))}}{let F=-(y+10);for(let G=0;G<19;G++){let X=-9+G,ct=12-(1-(X/9)**2)*1.2;I.add(wt,["#d63d3d","#f4d03f","#1f8f8a","#fff3df"][G%4],X,ct-.3,F,[Math.PI,.785,0],[.4,.75,.08]),I.box("#2a1830",1.02,.04,.04,X,ct+.06,F)}}b.add(I.mesh(!0,!0))}}if(i===3){let c=[],x=(v,y)=>{};for(let v=-20;v<420;v+=20){let y=new O,I=U=>U>=v&&U<v+20;for(let[U,F,G,X]of Pt){let ct=Math.max(U,v),dt=Math.min(F,v+20);if(dt<=ct)continue;let lt=dt-ct,vt=-(ct+dt)/2;y.box("#8d5a35",G*2+.5,.5,lt,0,X-.27,vt),y.box("#6b3d22",G*2+.7,.16,lt,0,X-.56,vt);let z=ct;for(;z<dt-.01;){let at=Lt(z+.01),yt=Math.min(dt,(()=>{let ft=dt;for(let Ft of gt)!at&&Ft[0]>z&&Ft[0]<ft&&(ft=Ft[0]),at&&Ft[0]<=z&&Ft[1]>z&&Ft[1]<ft&&(ft=Ft[1]);return ft})()),Ot=yt-z,B=-(z+yt)/2;if(at){y.box("#4f86c9",G*2+.36,.07,Ot,0,X-.03,B);for(let ft=z+.6;ft<yt-.3;ft+=1.25)for(let Ft=0;Ft<4;Ft++){let fn=-2.4+Ft*1.6+((ft*7|0)%2?.8:0);fn>2.8||(y.add($,"#ffffff",fn,X+.01,-ft,[0,0,0],[.2,.03,.2]),y.add($,"#ffd84a",fn,X+.03,-ft,[0,0,0],[.07,.02,.07]))}for(let ft=z+.3;ft<yt;ft+=3.1)y.box("#a9cbf2",.18,.02,2.3,-1.6+(ft*3|0)%3*1.6,X+.015,-ft,[0,.5,0]);for(let ft of[-1,1])y.box("#3d6fae",.06,.55,Ot,ft*(G+.2),X-.28,B)}else{y.box("#fbf5ea",G*2+.36,.07,Ot,0,X-.03,B);for(let ft=z+.4;ft<yt;ft+=2.2)y.add($,"#efe3cf",((ft*13|0)%5-2)*1.2,X+.005,-ft,[0,0,0],[.35,.02,.35]);for(let ft of[-1,1]){y.box("#fbf5ea",.06,.62,Ot,ft*(G+.2),X-.32,B);for(let Ft=z+.3;Ft<yt;Ft+=.62)y.add($,"#fbf5ea",ft*(G+.21),X-.66,-Ft,[0,0,0],[.2,.13,.07])}}z=yt}I(F-.01)&&F<415&&y.box("#fbf5ea",G*2+.36,.62,.06,0,X-.32,-(F+.18)),I(U)&&U>0&&y.box("#fbf5ea",G*2+.36,.62,.06,0,X-.32,-(U-.18));for(let at=Math.ceil((ct-U)/13)*13+U+.9;at<dt;at+=13)if(at<F-.5)for(let yt of[-1,1])y.add(W,"#7a4a25",yt*(G-.3),X-2.6,-at,[0,0,0],[.3,4,.3]),y.add(L,"#8d5a35",yt*(G-.3),X-1.2,-at,[0,0,0],[.42,.3,.42]),y.add(L,"#8d5a35",yt*(G-.3),X-3.4,-at,[0,0,0],[.38,.26,.38]);for(let at of[F-.6])if(I(at)&&F<415)for(let yt of[-1,1])y.add(W,"#7a4a25",yt*(G-.3),X-2.6,-at,[0,0,0],[.3,4,.3])}y.box("#b5483a",9,.04,20,0,-4.56,-(v+10));for(let U=0;U<6;U++)y.box(U%2?"#f2c35c":"#2f5f8f",9.02,.05,.5,0,-4.55,-(v+1.7+U*3.3));for(let U of[-1,1])y.box("#f2c35c",.4,.05,20,U*4.2,-4.55,-(v+10));for(let U=v;U<v+20;U+=1)y.box(U%2?"#a46a3c":"#ad7444",.05,.02,1,f(-14,14),-4.585,-U);for(let U of[-1,1]){y.box("#f2c6a0",.6,26,20,U*16,8,-(v+10));for(let F=v+.75;F<v+20;F+=1.5)y.box("#e8b48b",.62,26,.35,U*16,8,-F);y.box("#6b3d22",.7,.9,20,U*15.9,-4.1,-(v+10)),y.box("#fbf5ea",.7,.5,20,U*15.9,9.2,-(v+10))}if(v%40===0){let U=-(v+10),F=15.6;y.box("#ffffff",.4,6.4,5.4,F,3.4,U),y.box("#9fd3ee",.42,5.6,4.6,F,3.4,U),y.box("#ffffff",.44,5.6,.25,F,3.4,U),y.box("#ffffff",.44,.25,4.6,F,3.4,U);for(let G of[-1,1]){y.box("#c9302c",.3,7.4,1.6,F-.35,3.2,U+G*3);for(let X=0;X<3;X++)y.box("#a3241f",.32,7.4,.18,F-.37,3.2,U+G*3-.55+X*.55)}y.box("#d4a64a",.5,.3,8,F-.45,7.1,U)}if(v%40===20){let U=-(v+10),F=-15.6;y.box("#c9952f",.3,3.6,4.6,F,4.4,U),y.box(g(["#79ab48","#8fc7e8","#e08c66"]),.34,3,4,F,4.4,U),y.add(wt,"#f2f2f2",F+.2,4.6,U,[0,0,1.57],[1.1,.3,1.6]),y.add(L,"#ffd84a",F+.2,5.4,U+1.1,[0,0,0],[.04,.35,.35])}if(v%60===0){let U=-(v+4),F=-12.6;y.box("#7a4a25",3,9.5,6,F,.15,U);for(let G of[-1.4,1.4]){y.box("#cfe6ee",.1,4.6,2.5,F+1.52,1.6,U+G);for(let X=0;X<3;X++)y.add(W,"#ffffff",F+1.2,.4+X*1.4,U+G,[0,0,1.57],[.5,.06,.5])}y.box("#5c3322",3.4,.5,6.4,F,5.1,U)}for(let U=v+2;U<v+20;U+=9)for(let F of[-1,1]){let G=U+(F>0?4.5:0);if(F>0&&G<30||F<0&&G>Et-12)continue;let X=F*(et+1.6),ct=-G;y.box("#7a4a25",2.3,.24,2.3,X,-1.2,ct),y.box("#c9302c",2.1,.18,2.1,X,-1,ct);for(let dt of[-1,1])for(let lt of[-1,1])y.box("#6b3d22",.2,3.4,.2,X+dt*1,-2.9,ct+lt*1);for(let dt of[-1,1])y.box("#6b3d22",.22,4.3,.22,X+F*1,1.1,ct+dt*1);for(let dt of[.6,1.6,2.6])y.box("#8d5a35",.18,.32,2.2,X+F*1,dt,ct);y.add(L,"#8d5a35",X+F*1,3.3,ct+1,[0,0,0],[.2,.2,.2]),y.add(L,"#8d5a35",X+F*1,3.3,ct-1,[0,0,0],[.2,.2,.2])}b.add(y.mesh(!0,!0))}for(let[v,y,I,U,F]of _t){let G=new O(.03),X=y-v,ct=-(v+y)/2,dt=Math.round(F/.42);for(let lt=0;lt<dt;lt++){let vt=lt*F/dt;G.add(tt,"#b5773a",I,vt+F/dt*.3,ct,[0,0,0],[U*2+.06,F/dt*.6,X+.06]),G.add(tt,"#e7a43c",I,vt+F/dt*.75,ct,[0,0,0],[U*2-.04,F/dt*.42,X-.04])}G.nl(tt,"#d18a2e",I,F-.03,ct,[0,0,0],[U*2-.1,.06,X-.1]);for(let lt=v+.4;lt<y-.2;lt+=.7)for(let vt=-1;vt<=1;vt++)G.nl($,"#7fae45",I+vt*U*.6,F+.02,-lt-(vt&1)*.35,[0,0,0],[.07,.03,.07]);b.add(G.mesh(!0,!0))}for(let v of xt){let y=new O(.02);y.box("#c9302c",et*2+.4,.05,.16,0,.02,-v);for(let I=0;I<14;I++)y.add($,"#ffd84a",-et+I*et/6.5,.07,-v,[0,0,0],[.11,.08,.11]),y.add(ht,"#c9302c",-et+I*et/6.5,-.22,-v,[Math.PI,0,0],[.07,.3,.07]);b.add(y.mesh(!1,!1))}}{let c=new O;for(let x of[-1,1])c.box("#f6dfba",1.5,6,2,x*3.4,3,-ut),c.add(wt,"#c9502f",x*3.4,6.6,-ut,[0,.785,0],[1.4,1.4,1.4]);c.box("#f6dfba",6,1.5,1.6,0,5.2,-ut);for(let x=0;x<8;x++)for(let v=0;v<3;v++)c.box((x+v)%2?"#2a1830":"#ffffff",.72,.05,.5,-2.52+x*.72,.01,-ut-.9-v*.5);for(let x=0;x<9;x++)c.box(["#d63d3d","#f4d03f","#1f8f8a"][x%3],.45,.6,.08,-2.2+x*.55,4.2,-ut+.9,[0,0,.785]);b.add(c.mesh(!0,!0))}let ne=new Be(new xr(300,620),new rs({color:"#2f9dbb"}));ne.rotation.x=-Math.PI/2,ne.position.set(0,-4.6,-190),b.add(ne);let pt=new ye;{let c=new O;for(let y=0;y<30;y++){let I=y/30*6.283,U=f(16,34);c.add(ht,g(["#8fb9c4","#9cc4cb","#85aebd"]),Math.cos(I)*120,U/2-9,Math.sin(I)*120,[0,f(0,3),0],[22,U,22])}let x=new Be(c.geo(),new pi({vertexColors:!0,fog:!1}));pt.add(x);let v=new O;for(let y=0;y<12;y++){let I=f(0,6.28),U=f(32,50);for(let F=0;F<3;F++)v.add(it,"#ffffff",Math.cos(I+F*.07)*110,U+(F==1?2:0),Math.sin(I+F*.07)*110,[0,0,0],[8,3.4,5])}pt.add(new Be(v.geo(),new pi({color:"#fff",fog:!1})))}b.add(pt),i===3&&(ne.material.color.set("#b07a48"),pt.visible=!1);let ie=(c,x,v,y)=>(c.position.set(x,v,-y),b.add(c),c),he=(()=>{let c=new O;c.box("#c98743",1,1,1,0,0,0);for(let x of[-1,1])for(let v of[-1,1])c.box("#8a5426",1.08,.16,.16,0,x*.46,v*.46),c.box("#8a5426",.16,1.08,.16,x*.46,0,v*.46),c.box("#8a5426",.16,.16,1.08,x*.46,v*.46,0);for(let x of[-1,1])c.box("#a96a32",.14,1.15,.04,0,0,x*.51,[0,0,.785]),c.box("#a96a32",.04,1.15,.14,x*.51,0,0,[.785,0,0]);return c.geo()})(),Qt=(()=>{let c=new O;return c.add(L,"#d97a45",0,-.12,0,[0,0,0],[.5,.44,.5]),c.add(W,"#d97a45",0,.3,0,[0,0,0],[.2,.3,.2]),c.add(W,"#b85c2e",0,.47,0,[0,0,0],[.3,.1,.3]),c.add(W,"#fff3df",0,-.06,0,[0,0,0],[.505,.1,.505]),c.add(W,"#1f8f8a",0,-.2,0,[0,0,0],[.5,.06,.5]),c.add(W,"#b85c2e",0,-.5,0,[0,0,0],[.28,.08,.28]),c.geo()})(),Vt=(()=>{let c=new O;for(let x=0;x<6;x++){let v=-.42+x*.17,y=Math.sin(x*1.9)*.05;c.add(W,"#fbfaf5",y,v,0,[0,0,0],[.5,.11,.5]),c.add(W,"#3f6fb5",y,v+.03,0,[0,0,0],[.505,.025,.505])}return c.add(W,"#3f6fb5",.02,.46,0,[0,0,0],[.38,.01,.38]),c.add(W,"#fbfaf5",.02,.47,0,[0,0,0],[.3,.01,.3]),c.geo()})(),Ut=(()=>{let c=new O,x="#f0a23a",v="#c9701e",y="#fff1dc";c.add(L,x,0,.52,.05,[0,0,0],[.34,.31,.55]);for(let I of[-.18,.08,.32])c.add(L,v,0,.58,I,[0,0,0],[.345,.28,.06]);c.add(L,y,0,.4,-.1,[0,0,0],[.24,.2,.3]),c.add(L,x,0,.98,-.46,[0,0,0],[.3,.27,.27]),c.add(L,y,0,.9,-.68,[0,0,0],[.15,.1,.08]),c.add(L,"#ee8f9a",0,.95,-.74,[0,0,0],[.045,.03,.03]);for(let I of[-1,1])c.add(ht,x,I*.16,1.22,-.42,[0,0,-I*.25],[.11,.22,.08]),c.add(ht,"#ee8f9a",I*.16,1.2,-.47,[0,0,-I*.25],[.06,.14,.03]),c.add(L,"#ffffff",I*.11,1.03,-.68,[0,0,0],[.07,.085,.04]),c.add(L,"#2a1830",I*.11,1.03,-.715,[0,0,0],[.03,.07,.02]),c.add(tt,"#2a1830",I*.25,.9,-.7,[0,I*.3,0],[.22,.012,.012]);for(let[I,U]of[[-.16,-.3],[.16,-.3],[-.16,.35],[.16,.35]])c.add(W,x,I,.17,U,[0,0,0],[.08,.34,.08]),c.add(L,y,I,.03,U-.03,[0,0,0],[.09,.05,.11]);for(let I=0;I<7;I++){let U=I/6;c.add(L,I>4?v:x,0,.55+U*.8,.58+Math.sin(U*2.4)*.26,[0,0,0],[.075,.075,.075])}return c.geo()})(),oe=(()=>{let c=new O,x="#c9952f";c.box(x,1,.08,1.5,0,1,-.35),c.box(x,1,.08,1.5,0,.45,-.35);for(let v of[-1,1])for(let y of[-1,1])c.box("#a3781f",.07,.95,.07,v*.45,.55,-.35+y*.7);for(let v of[-1,1])for(let y of[-1,1])c.add(W,"#33303f",v*.45,.1,-.35+y*.7,[0,0,1.57],[.1,.06,.1]);for(let[v,y]of[[-.25,-.75],[.25,-.75],[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])c.add(W,"#ffffff",v,1.05,y-.35+.35,[0,0,0],[.15,.02,.15]),c.add(W,"#b8321f",v,1.16,y,[0,0,0],[.07,.2,.07]),c.add(W,"#e9f4f7",v,1.3,y,[0,0,0],[.085,.1,.085]);for(let v=0;v<5;v++)c.add($,"#ffffff",f(-.3,.3),.55,-.35+f(-.6,.6),[0,0,0],[.12,.06,.12]);return c.geo()})(),ve=(()=>{let c=new O,x="#c7ccd3";c.add(W,x,0,.3,0,[0,0,0],[.6,.55,.6]),c.add(L,x,0,.57,0,[0,0,0],[.6,.14,.6]),c.add(W,x,.62,.5,0,[0,0,-.9],[.07,.5,.07]),c.add(tt,"#3a2a22",-.66,.45,0,[0,0,0],[.12,.4,.12]),c.add(L,"#ffffff",0,.86,0,[0,0,0],[.33,.27,.33]);for(let v of[0,2.1,4.2])c.add(L,"#e0452c",Math.cos(v)*.31,.88,Math.sin(v)*.31,[0,-v,0],[.03,.07,.07]);return c.add(L,"#e0452c",0,1.14,0,[0,0,0],[.07,.07,.07]),c.add(W,"#ffffff",.36,.86,0,[0,0,-1.1],[.045,.25,.045]),c.geo()})(),Ne=(()=>{let c=new O;c.add(L,"#c9302c",0,.45,0,[0,0,0],[.98,.42,.98]);for(let x of[-.45,0,.45])c.add(L,"#ffd84a",0,.47,x,[0,0,0],[.99,.4,.07]);for(let x of[-.22,.22])c.add(L,"#2f5f8f",0,.47,x,[0,0,0],[.995,.39,.05]);for(let x of[-1,1])for(let v of[-1,1])c.add(L,"#ffd84a",x*.75,.45,v*.75,[0,0,0],[.12,.12,.12]);return c.geo()})(),Ht=re.map(([c,x,v,y])=>{let I=new Be(y?Qt:i===3?Vt:he,S);return I.castShadow=I.receiveShadow=!0,ie(I,c,x+.54,v),{x:c,y:x,y0:x,s:v,m:I,kd:y,on:!0,vy:0,pop:0}}),St=(()=>{let c=new O;c.add(ot,"#fffdf5",0,.5,0,[0,0,0],[.36,.34,.52]),c.add(ht,"#fffdf5",0,.66,.5,[1.1,0,0],[.2,.5,.2]),c.add(W,"#fffdf5",0,.95,-.36,[-.15,0,0],[.11,.75,.11]),c.add(ot,"#fffdf5",0,1.35,-.42,[0,0,0],[.19,.18,.21]),c.add(ht,"#f08a24",0,1.31,-.7,[-1.57,0,0],[.1,.34,.1]);for(let x of[-1,1])c.add(ot,"#222",x*.14,1.42,-.54,[0,0,0],[.045,.06,.045]),c.box("#222",.16,.04,.05,x*.12,1.52,-.56,[0,0,x*.5]),c.add(ot,"#e3e6e4",x*.34,.56,.06,[0,0,0],[.09,.22,.38]),c.box("#f08a24",.07,.25,.07,x*.15,.12,0),c.box("#f08a24",.18,.05,.26,x*.15,.03,-.07);return c.geo()})(),H=(()=>{let c=new O;c.box("#2f7fb5",1,.5,1.5,0,.75,-.35),c.box("#245f8a",1.1,.1,1.6,0,1,-.35);for(let x of[-1,1])c.add(W,"#33303f",x*.56,.36,-.45,[0,0,1.57],[.36,.12,.36]),c.add(W,"#f4d03f",x*.62,.36,-.45,[0,0,1.57],[.14,.06,.14]),c.box("#7a4a25",.08,.08,.8,x*.36,.85,.65);for(let x=0;x<22;x++)c.add(it,g(["#f08a24","#f59a30","#e87a1a"]),f(-.38,.38),1.1+f(0,.3),-.35+f(-.6,.6),[0,0,0],[.19,.19,.19]);c.add(W,"#4a5573",0,.4,1.25,[0,0,0],[.27,.8,.24]),c.add(L,"#ffffff",0,1.1,1.22,[0,0,0],[.38,.45,.32]),c.add(L,"#f0b184",0,1.8,1.2,[0,0,0],[.29,.31,.29]),c.add(L,"#3a2a22",0,1.95,1.27,[0,0,0],[.31,.22,.3]),c.box("#3a2a22",.34,.08,.08,0,1.7,.92);for(let x of[-1,1])c.add(L,"#ffffff",x*.36,1.15,.95,[1.2,0,0],[.1,.3,.1]),c.add(L,"#222",x*.1,1.84,.92,[0,0,0],[.04,.05,.03]);return c.geo()})(),Mt=Kt.map(([c,x,v,y,I],U)=>{let F=new Be(I?i===3?oe:H:i===3?Ut:St,S);return F.castShadow=!0,ie(F,c,v,x),{x:c,x0:c,y:v,s:x,a:y,m:F,cart:I,ph:U*1.3,on:!0,fly:0}}),At=(()=>{let c=new O;c.add(it,"#4c7a3a",0,.4,0,[0,0,0],[.75,.5,.6]);for(let x=0;x<22;x++){let v=f(0,6.28),y=f(.1,1.3),I=Math.cos(y);c.add(ht,x%3?"#f3e6c2":"#e06a8f",Math.cos(v)*I*.75,.4+Math.sin(y)*.5,Math.sin(v)*I*.62,[Math.sin(v)*(1.57-y),0,-Math.cos(v)*(1.57-y)],[.07,.45,.07])}return c.geo()})(),Gt=pe.map(([c,x,v])=>{let y=new Be(i===3?ve:At,S);return y.castShadow=!0,ie(y,c,v,x),i!==3&&y.scale.set(1.25,1,1.1),{x:c,s:x,y:v,m:y,on:!0}}),Xt=(()=>{let c=new O;c.add(W,"#c93b32",0,.4,0,[0,0,0],[.85,.7,.85]),c.add(W,"#fff3d6",0,.78,0,[0,0,0],[.82,.08,.82]);for(let x of[.08,.72])c.add(W,"#e7a020",0,x,0,[0,0,0],[.92,.12,.92]);for(let x=0;x<12;x++){let v=x/12*6.283;c.box("#fff3d6",.05,.66,.05,Math.cos(v)*.87,.4,Math.sin(v)*.87,[0,-v,(x%2,0)])}return c.geo()})(),Me=st.map(([c,x,v])=>{let y=new Be(i===3?Ne:Xt,S);return y.castShadow=!0,ie(y,c,v,x),{x:c,s:x,y:v,m:y,t:0}}),ge=tn.map(([c,x,v])=>{let y=new O;y.add(W,"#1746a8",0,0,0,[1.57,0,0],[.5,.14,.5]),y.add(W,"#ffffff",0,0,0,[1.57,0,0],[.35,.18,.35]),y.add(W,"#58b8ee",0,0,0,[1.57,0,0],[.24,.22,.24]),y.add(W,"#101828",0,0,0,[1.57,0,0],[.11,.26,.11]);let I=y.mesh();return ie(I,c,v+1,x),{x:c,s:x,y:v,m:I,on:!0}}),ze=Wt.map(([c,x,v])=>{let y=new O;y.box("#7a4a25",.18,2.6,.18,-.6,1.3,0),y.box("#7a4a25",.18,2.6,.18,.6,1.3,0),y.box("#8d5a35",1.6,.2,.26,0,2.6,0);let I=new ye;I.add(y.mesh());let U=new O;U.add(new Tn(.16,.42,.6,14),"#f0b429",0,-.45,0),U.add(ot,"#f0b429",0,-.16,0,[0,0,0],[.17,.14,.17]),U.add(ot,"#8a5a12",0,-.8,0,[0,0,0],[.1,.1,.1]);let F=U.mesh();return F.position.y=2.5,F.scale.setScalar(1.35),I.add(F),ie(I,c,v,x),c===0&&I.scale.set(4.4,1.75,1.5),c===0&&F.scale.set(1.35/2.5,1.35,1.35),{x:c,s:x,y:v,bell:F,on:!1,t:0}});for(let c of Nt){let x=new O;if(i===3){x.add(W,"#a85d2e",0,-.16,0,[0,0,0],[1.6,.1,2.1]),x.add(W,"#d0873f",0,-.1,0,[0,0,0],[1.5,.1,2]),x.add(W,"#e9a65a",0,-.045,0,[0,0,0],[1.05,.02,1.4]);for(let v=0;v<12;v++){let y=v/12*6.283;x.add($,"#a85d2e",Math.cos(y)*1.25,-.04,Math.sin(y)*1.68,[0,0,0],[.09,.03,.09])}}else for(let v=0;v<5;v++)x.box(v%2?"#b67a42":"#c98d52",2.8,.25,.76,0,-.13,-1.6+v*.8);if(i!==3)for(let v of[-1,1])x.box("#d63d3d",.16,.34,4.1,v*1.4,-.13,0);c.m=x.mesh(!0,!0),ie(c.m,0,0,c.s)}let en=(()=>{let c=new O;c.add(new En(.3,.115,7,16),"#d98324");for(let x=0;x<16;x++){let v=x/16*6.283;c.add(it,"#ffeec2",Math.cos(v)*(.3+(x%2?.05:-.05)),Math.sin(v)*(.3+(x%2?.05:-.05)),x%4<2?.1:-.1,[0,0,0],[.03,.04,.03])}return c.geo()})(),_e=new Mr(en,S,ae.length);_e.frustumCulled=!1,b.add(_e);let Ce=ae.map(([c,x,v,,y])=>({x:c,y:x,s:v,p:y,on:!0,f:0})),Ve=new ye,bn=2.7;if(i===1){let c=new O;c.add(new Tn(bn,bn,2.6,30),"#f6c431",0,0,0,[0,0,1.57]);for(let x of[-1,1]){c.add(new Tn(bn*.9,bn*.9,.1,30),"#ffdf72",x*1.32,0,0,[0,0,1.57]);for(let[v,y,I]of[[1.2,.6,.42],[-.8,1.1,.5],[-1,-1,.34],[.7,-1.3,.46],[0,0,.3]])c.add(new Tn(I,I,.12,12),"#d99a17",x*1.37,v,y,[0,0,1.57])}for(let x=0;x<11;x++){let v=x/11*6.283;c.add(it,"#d99a17",(x%3-1)*.75,Math.cos(v)*bn,Math.sin(v)*bn,[v,0,0],[.38,.09,.38])}Ve.add(c.mesh())}Ve.visible=!1,b.add(Ve);let gi=ce.map(([c,x,v],y)=>{let I=new O(.028),U=v?i===3?1.2:1.3:2.95,F=v?i===3?1.15:.85:.7,G=v?1.05:.42;if(i===3){if(v){I.add(W,"#c7ccd3",0,.95,0,[0,0,0],[1.15,1.9,1.15]),I.add(W,"#aeb5be",0,1.92,0,[0,0,0],[1.2,.1,1.2]),I.add(L,"#3a2a22",0,2.05,0,[0,0,0],[.2,.14,.2]);for(let vt of[-1,1])I.add(tt,"#3a2a22",vt*1.25,1.55,0,[0,0,0],[.3,.14,.5]);I.add(W,"#c9302c",0,.95,0,[0,0,0],[1.16,.25,1.16])}else{I.box("#c9302c",5.9,.16,1.4,0,.08,0);for(let vt of[-2.2,-1.1,0,1.1,2.2])I.box("#ffffff",.18,.17,1.42,vt,.08,0);for(let vt=0;vt<7;vt++){let z=-2.5+vt*.83;if(I.add(W,"#ffffff",z,.18,0,[0,0,0],[.36,.06,.36]),I.add(W,"#3f6fb5",z,.185,0,[0,0,0],[.365,.02,.365]),vt%2)for(let[at,yt]of[[-.12,0],[.12,0],[0,.12]])I.add(L,"#5f8f35",z+at,.29,yt,[0,.4,0],[.17,.07,.08]);else I.add(wt,"#d99a3c",z,.32,0,[0,.5,0],[.22,.18,.22])}}let lt=I.mesh(!0,!0);return ie(lt,c,0,x),{x:c,s:x,hi:v,hw:U,hd:F,h:v?2.05:.55,m:lt,on:!0}}let X=(lt,vt,z,at)=>{for(let yt=0;yt<5;yt++){let Ot=yt*1.257;I.nl(L,"#ff8fb0",lt+Math.cos(Ot)*.07,vt+(at?Math.sin(Ot)*.07:0),z+(at?0:Math.sin(Ot)*.07),[0,0,0],[.05,at?.05:.02,at?.02:.05])}I.nl(L,"#ffd84a",lt,vt,z,[0,0,0],[.035,.035,.035])};I.add(tt,"#fffaf0",0,G/2,0,[0,0,0],[U*2,G,F*2]);for(let lt of[-1,1]){for(let vt=0;vt<U*2/.36;vt++)I.nl(L,"#ee3f5c",-U+.18+vt*.36,.06,lt*F,[0,0,0],[.17,.09,.03]);for(let vt=0;vt<Math.floor(U*2/.6);vt++)X(-U+.35+vt*.6,G*.62,lt*(F+.015),1)}let ct=(lt,vt,z)=>{if(I.add(W,"#ffffff",lt,G+.04,vt,[0,0,0],[.33,.05,.33]),z===0)for(let[at,yt,Ot]of[[-.1,.13,-.08],[.1,.13,-.08],[0,.13,.1],[0,.25,0]])I.add(L,"#5f8f35",lt+at,G+yt,vt+Ot,[0,.4,0],[.18,.075,.085]);else if(z===1)for(let[at,yt,Ot]of[[-.11,.12,0],[.11,.12,0],[0,.24,0]])I.add(wt,"#d99a3c",lt+at,G+yt,vt+Ot,[0,.5,0],[.17,.2,.17]);else I.add(L,"#e0452c",lt,G+.08,vt,[0,0,0],[.24,.12,.24])};if(v){for(let lt of[-.85,0,.85])ct(lt,-.45,(y+Math.round(lt+1))%3);I.add(W,"#d63d3d",-.5,G+.42,.3,[0,0,0],[.42,.7,.42]),I.add(W,"#fff3df",-.5,G+.8,.3,[0,0,0],[.45,.08,.45]),I.add(L,"#2a1830",-.5,G+.89,.3,[0,0,0],[.07,.07,.07]),I.add(W,"#1f8f8a",.5,G+.3,.3,[0,0,0],[.4,.46,.4]),I.add(W,"#e7a020",.5,G+.72,.3,[0,0,0],[.33,.4,.33]),I.add(L,"#e7a020",.5,G+.95,.3,[0,0,0],[.32,.14,.32])}else for(let lt=0;lt<7;lt++)ct(-2.5+lt*.83,lt%2?.22:-.2,lt%3);let dt=I.mesh(!0,!0);return ie(dt,c,0,x),{x:c,s:x,hi:v,hw:U,hd:F,h:v?2.15:.6,m:dt,on:!0}}),An=zt.map(([c,x,v],y)=>{let I=new O,U=["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"][y],F=Math.round(v*2/.5);for(let X=0;X<5;X++)I.box(X%2?"#fff3df":U,.64,.14,v*2,-1.28+X*.64,-.07,0);for(let X of[-1,1]){for(let ct=0;ct<5;ct++)I.add(it,ct%2?"#fff3df":U,-1.28+ct*.64,-.16,X*v,[0,0,0],[.32,.22,.07]);for(let ct of[-1,1])I.add(W,"#7a4a25",ct*1.4,-3.2,X*(v-.2),[0,0,0],[.09,6,.09])}let G=I.mesh(!0,!0);return ie(G,c,C,x),{x:c,s:x,hl:v,m:G,t:0}}),$s=(c=>{let x=new O(.03);x.add(L,"#5f8f35",0,0,0,[0,0,0],[.46,.21,.22]);for(let v of[-.22,0,.22])x.nl(L,"#456f24",v,0,0,[0,0,.25],[.025,.205,.215]);return x.nl(L,"#f4ead0",.42,0,0,[0,0,0],[.07,.12,.13]),x.nl(L,"#f4ead0",-.42,0,0,[0,0,0],[.07,.12,.13]),x}),Rn=Le.map(([c,x])=>{let v=$s().mesh();return ie(v,c,1,x),v.scale.setScalar(1.45),{x:c,s:x,y:0,m:v,on:!0}}),Pe=(()=>{let c=new O(.03);if(i===1){c.add(tt,"#3f5fa8",0,.35,0,[0,0,0],[.62,.22,.26]),c.add(tt,"#2f4680",0,.47,0,[0,0,0],[.66,.08,.3]);for(let v of[-1,1])c.add(tt,"#3f5fa8",v*.19,-.12,0,[0,0,v*.07],[.27,.85,.24]),c.add(tt,"#8da7e0",v*.22,-.54,0,[0,0,v*.07],[.3,.08,.27]);c.nl(tt,"#e7a020",-.2,-.05,-.135,[0,0,0],[.16,.16,.02])}else if(i===3){c.tor=1;for(let v of[-1,1])c.add(new En(.24,.055,8,20),"#3a2a22",v*.3,0,0);c.tor=0,c.add(tt,"#3a2a22",0,.05,0,[0,0,0],[.16,.06,.06]);for(let v of[-1,1])c.nl(W,"#bfe6ff",v*.3,0,0,[1.57,0,0],[.2,.02,.2]),c.add(tt,"#3a2a22",v*.53,.05,.28,[0,0,0],[.05,.05,.58])}else{c.tor=1,c.add(new En(.24,.08,10,20),"#ffc531",0,.35,0),c.tor=0,c.add(W,"#ffc531",0,-.2,0,[0,0,0],[.075,.7,.075]);for(let v of[-.28,-.48])c.add(tt,"#ffc531",.15,v,0,[0,0,0],[.22,.1,.1])}let x=c.mesh();return ie(x,Q[0],Q[2],Q[1]),x.scale.setScalar(1.3),{x:Q[0],s:Q[1],y:Q[2],m:x,on:!0}})(),Dn="#fff4df",Zs="#ecd6b8",_i="#c9773f",Js=new ye,A=new ye,Z=new ye,rt=[],nt=new ye,J=new ye,bt=new ye,Bt=new ye;nt.add(J);{let c=new O(.028);c.add(L,Dn,0,.8,.05,[0,0,0],[.43,.41,.6]);for(let[G,X,ct,dt]of[[0,1.06,-.22,.2],[.26,.98,.42,.17],[-.27,.98,.42,.17],[.3,.95,-.1,.17],[0,.98,.56,.18]])c.add(L,Dn,G,X,ct,[0,0,0],[dt,dt*.85,dt]);c.nl(L,_i,-.17,1,.16,[0,0,0],[.28,.235,.32]),c.nl(L,_i,.33,.82,.3,[0,0,0],[.13,.19,.2]),c.nl(L,Zs,0,.58,.05,[0,0,0],[.34,.21,.5]),c.add(L,Dn,0,1.1,.68,[.7,0,0],[.1,.2,.1]),c.add(W,Dn,0,1.02,-.46,[-.5,0,0],[.19,.5,.19]),c.tor=1,c.add(new En(.23,.06,8,18),"#e23c3c",0,1.04,-.5,[1.1,0,0]),c.tor=0,c.add(L,"#ffc531",0,.82,-.72,[0,0,0],[.12,.13,.12]),c.nl(L,"#c9861b",0,.71,-.74,[0,0,0],[.05,.05,.05]),J.add(c.mesh());let x=new O(.026);x.add(L,Dn,0,.12,0,[0,0,0],[.34,.35,.33]),x.nl(L,_i,-.17,.18,-.12,[0,0,0],[.2,.25,.235]),x.add(L,"#f9d9c2",0,-.08,-.27,[0,0,0],[.33,.2,.24]);let v=new O(.026),y=new O(.026),I=new O(.02);v.nl(tt,"#2a1830",0,-.15,-.485,[0,0,0],[.2,.025,.03]);for(let G of[-1,1]){x.nl(L,"#2a1830",G*.1,-.02,-.485,[0,0,0],[.032,.045,.025]),v.nl(L,"#2a1830",G*.11,-.135,-.48,[0,0,0],[.02,.03,.02]),v.add(L,"#fff9d6",G*.175,.2,-.25,[0,0,0],[.155,.155,.13]),v.nl(L,"#2a1830",G*.17,.165,-.365,[0,0,0],[.06,.04,.025]),y.add(L,"#fffdf0",G*.2,.26,-.26,[0,0,0],[.2,.235,.14]),y.nl(L,"#2a1830",G*.17,.24,-.395,[0,0,0],[.038,.045,.02]),y.nl(tt,"#2a1830",G*.21,.55,-.3,[0,0,-G*.45],[.24,.05,.05]),I.nl(L,G<0?"#b9672f":"#f2dfc0",G*.175,.2,-.25,[0,0,0],[.16,.16,.13]),I.nl(new En(.1,.021,8,16,Math.PI),"#2a1830",G*.175,.215,-.375,[0,0,Math.PI]),I.nl(L,"#f59a8a",G*.27,.02,-.4,[0,0,0],[.075,.045,.03]),x.add(L,G<0?_i:Dn,G*.47,.1,.04,[0,0,-G*.35],[.22,.1,.1]),x.nl(L,"#f0a79a",G*.48,.09,-.03,[0,0,-G*.35],[.15,.055,.05]);for(let X=0;X<9;X++){let ct=X/8,dt=.1*(1-ct*.72);x.add(L,X%2?"#a98d74":"#8f7460",G*(.13+Math.sin(ct*1.5)*.42),.42+Math.sin(ct*2)*.3,.02+ct*.06,[0,0,0],[dt,dt,dt])}}for(let[G,X]of[[0,.47],[-.12,.42],[.12,.42]])x.add(L,"#fffaf0",G,X,-.13,[0,0,0],[.1,.09,.1]);x.add(ht,Zs,0,-.34,-.27,[Math.PI,0,0],[.08,.26,.08]),y.add(L,"#6d1830",0,-.17,-.43,[0,0,0],[.15,.13,.09]),y.nl(tt,"#ffffff",0,-.085,-.505,[0,0,0],[.15,.05,.03]),y.nl(L,"#f0707a",0,-.235,-.485,[0,0,0],[.08,.045,.04]),I.nl(new En(.13,.02,8,18,Math.PI),"#2a1830",0,-.1,-.5,[0,0,Math.PI]);for(let[G,X]of[[v,Js],[y,A],[I,Z]])X.add(G.mesh()),bt.add(X);for(let G=0;G<4;G++){let X=new O(.015);X.add(L,"#7fd4f5",0,0,0,[0,0,0],[.05,.075,.045]),X.add(ht,"#7fd4f5",0,.085,0,[0,0,0],[.036,.1,.036]);let ct=X.mesh(!1);rt.push(ct),A.add(ct)}bt.add(x.mesh());let U=new ss(1,20,8,0,Math.PI*2,0,Math.PI*.47),F=new O(-1);for(let G of[-1,1])F.add(U,"#2a1830",G*.175,.192,-.25,[-.1,0,0],[.17,.17,.146]),F.add(U,G<0?"#a85d2e":"#e3c9a6",G*.175,.212,-.25,[-.1,0,0],[.178,.178,.156]);Bt.add(F.mesh()),bt.add(Bt),bt.position.set(0,1.3,-.62),J.add(bt)}let qt=[[-.22,-.3],[.22,-.3],[-.22,.38],[.22,.38]].map(([c,x])=>{let v=new O(.024);v.add(W,Dn,0,-.2,0,[0,0,0],[.11,.42,.11]),v.add(W,"#4a3440",0,-.44,0,[0,0,0],[.12,.13,.12]);let y=v.mesh();return y.position.set(c,.52,x),J.add(y),y}),Zt=(()=>{let c=new O(.03);return c.add(L,Dn,0,0,0),c.nl(L,_i,-.45,.55,.35,[0,0,0],[.52,.5,.5]),c.nl(L,_i,.6,-.2,.45,[0,0,0],[.42,.46,.42]),c.nl(L,Zs,0,-.3,-.1,[0,0,0],[.8,.72,.8]),c.mesh()})();J.add(Zt),b.add(nt),nt.scale.setScalar(1.05);let Dt=new ye,jt=new ye,Jt=new ye,be=new ye;{let c=new O(.03),x="#f6c19b";c.add(new Tn(.34,.5,.62,20),"#5a3f86",0,.52,0),c.nl(new Tn(.485,.5,.05,20),"#ffd84a",0,.28,0);for(let U of[-1,1])c.add(L,"#7b2d3e",U*.2,.1,-.1,[0,0,0],[.16,.1,.24]);c.add(L,"#3f9c8f",0,1.15,0,[0,0,0],[.46,.46,.37]);for(let U of[.95,1.13,1.31])c.nl(L,"#ffd84a",0,U,-.375,[0,0,0],[.035,.035,.02]);c.add(L,"#3f9c8f",-.47,1.08,-.04,[0,0,-.5],[.12,.32,.12]),c.add(L,x,-.62,.82,-.08,[0,0,0],[.11,.11,.11]),Dt.add(c.mesh());let v=new O(.03);v.add(L,"#c42a6e",0,.02,.06,[0,0,0],[.45,.47,.4]),v.add(L,"#c42a6e",0,-.42,-.12,[0,0,0],[.15,.11,.12]),v.add(L,x,0,0,-.13,[0,0,0],[.34,.36,.29]);for(let U=0;U<13;U++){let F=U/13*6.283;for(let G=0;G<4;G++){let X=G*1.57;v.nl(L,U%2?"#ffffff":"#ffe08a",Math.cos(F)*.4+Math.cos(X)*.035,.04+Math.sin(F)*.41+Math.sin(X)*.035,-.13+U%3*.04,[0,0,0],[.035,.035,.03])}}for(let U of[-1,1])v.nl(new En(.075,.02,8,14,Math.PI),"#2a1830",U*.13,.06,-.4,[0,0,0]),v.nl(tt,"#7a4a35",U*.14,.2,-.385,[0,0,-U*.15],[.15,.035,.03]),v.nl(L,"#f08f7a",U*.21,-.07,-.37,[0,0,0],[.07,.05,.04]);v.add(L,"#eda27c",0,-.02,-.43,[0,0,0],[.075,.07,.06]),v.nl(new En(.1,.02,8,14,Math.PI),"#2a1830",0,-.11,-.41,[0,0,Math.PI]),v.nl(L,"#5c3322",-.19,-.17,-.36,[0,0,0],[.022,.022,.02]),jt.add(v.mesh()),jt.position.y=1.85,Dt.add(jt);let y=new O(.026);y.add(L,"#3f9c8f",0,-.04,-.22,[1.25,0,0],[.12,.34,.12]),y.add(L,x,0,-.02,-.55,[0,0,0],[.11,.11,.11]),y.add(W,"#ffffff",0,.1,-.72,[0,0,0],[.42,.05,.42]);for(let[U,F,G]of[[-.15,.2,-.62],[.14,.2,-.62],[0,.2,-.82],[0,.34,-.7]])y.add(L,"#5f8f35",U,F,G,[0,.3,0],[.2,.09,.1]);Jt.add(y.mesh()),Jt.position.set(.34,1.25,0),Dt.add(Jt);let I=new O(.03);I.add(W,"#d63d3d",0,0,-.85,[0,0,0],[.56,.6,.56]),I.add(W,"#fff3df",0,.3,-.85,[0,0,0],[.6,.07,.6]);for(let U=0;U<9;U++){let F=U*.698;I.nl(L,"#ffffff",Math.cos(F)*.56,-.03,-.85+Math.sin(F)*.56,[0,0,0],[.055,.055,.055])}for(let U=0;U<9;U++){let F=U*.9,G=U<6?.33:.12;I.add(L,"#5f8f35",Math.cos(F)*G,.38+(U<6?0:.14),-.85+Math.sin(F)*G,[0,F,0],[.23,.1,.11])}for(let U of[-1,1])I.add(tt,"#2a1830",U*.64,.12,-.85,[0,0,0],[.16,.09,.26]),I.add(L,"#3f9c8f",U*.56,-.02,-.32,[1.35,0,U*.1],[.13,.42,.13]),I.add(L,x,U*.64,.06,-.74,[0,0,0],[.12,.12,.12]);be.add(I.mesh()),be.position.y=1.16,Dt.add(be)}Dt.scale.setScalar(1.08),b.add(Dt);let Oe=new ye,we=new ye,He=new ye,Te=new ye,te=new ye,Kn=new ye,Ie=new ye;Oe.add(we);let Cn="#f0b184",Oi,jn;{let c=new O(.03);c.add(L,"#8a4b32",0,1.22,0,[0,0,0],[.46,.5,.34]),c.nl(L,"#8fc7e8",0,1.22,-.05,[0,0,0],[.17,.49,.335]);for(let F of[-.07,.07])c.nl(L,"#6dabd2",F,1.22,-.06,[0,0,0],[.016,.47,.335]);for(let F of[1.05,1.25,1.43])c.nl(L,"#2a1830",0,F,-.385+(F>1.4?.04:0),[0,0,0],[.026,.026,.02]);c.add(W,"#ffffff",0,.82,0,[0,0,0],[.4,.22,.31]);for(let F of[-1,1])c.add(W,"#ffffff",F*.2,.66,0,[0,0,0],[.21,.26,.25]);for(let F=0;F<10;F++){let G=F/10*6.283;c.nl(L,"#ee3f5c",Math.cos(G)*.4,.84,Math.sin(G)*.31,[0,0,0],[.05,.05,.05])}for(let F of[-1,1])for(let G=0;G<6;G++){let X=G/6*6.283+.5;c.nl(L,"#ee3f5c",F*.2+Math.cos(X)*.205,.66,Math.sin(X)*.245,[0,0,0],[.045,.045,.045])}we.add(c.mesh());let x=new O(.03);x.add(L,Cn,0,0,0,[0,0,0],[.36,.42,.34]);for(let F of[-1,1])x.add(L,Cn,F*.37,-.02,.03,[0,0,0],[.09,.12,.07]),x.nl(L,"#e8e4ea",F*.31,.1,.06,[0,0,0],[.08,.14,.16]),x.add(L,"#f4f1f5",F*.23,-.13,-.33,[0,0,F*.28],[.27,.1,.1]);x.add(L,"#e08c66",0,-.01,-.39,[0,0,0],[.13,.12,.12]),He.add(x.mesh());let v=new O(.024);for(let F of[-1,1])v.add(L,"#ffffff",F*.15,0,0,[0,0,0],[.14,.17,.1]),v.nl(L,"#2a1830",F*.14,-.01,-.095,[0,0,0],[.035,.045,.02]);Te.add(v.mesh()),Te.position.set(0,.14,-.28),He.add(Te);let y=new O(.02);for(let F of[-1,1])y.nl(new En(.095,.022,8,16,Math.PI),"#2a1830",F*.15,.12,-.345,[0,0,Math.PI]),y.nl(L,"#ee8f72",F*.26,-.02,-.25,[0,0,0],[.07,.05,.04]);y.nl(new En(.11,.022,8,16,Math.PI),"#2a1830",0,-.235,-.335,[0,0,Math.PI]),Ie.add(y.mesh(!1)),He.add(Ie);let I=new O(.02);I.add(L,"#6d1830",0,0,0,[0,0,0],[.15,.17,.08]),I.nl(L,"#f0707a",0,-.08,-.05,[0,0,0],[.09,.06,.05]),te.add(I.mesh()),te.position.set(0,-.3,-.25),He.add(te);let U=new O(.03);U.add(L,"#5b6b54",0,.04,.02,[0,0,0],[.43,.19,.42]);for(let F of[-.2,0,.2])U.nl(L,"#46543f",F,.05,.02,[0,0,0],[.015,.185-Math.abs(F)*.1,.415-Math.abs(F)*.2]),U.nl(L,"#46543f",0,.05,.02+F,[0,0,0],[.42-Math.abs(F)*.2,.185-Math.abs(F)*.1,.015]);U.add(L,"#46543f",0,-.03,-.36,[.15,0,0],[.28,.045,.17]),Kn.add(U.mesh()),Kn.position.y=.33,He.add(Kn),He.position.y=1.98,we.add(He),Oi=[-1,1].map(F=>{let G=new O(.026);G.add(L,"#8fc7e8",0,-.27,0,[0,0,0],[.115,.34,.115]),G.add(L,Cn,0,-.64,0,[0,0,0],[.125,.13,.12]);let X=G.mesh();return X.position.set(F*.41,1.5,0),we.add(X),X}),jn=[-1,1].map(F=>{let G=new O(.024);G.add(W,Cn,0,-.2,0,[0,0,0],[.085,.36,.085]),G.add(W,"#ffffff",0,-.38,0,[0,0,0],[.1,.14,.1]),G.add(L,"#33303f",0,-.5,-.07,[0,0,0],[.13,.09,.21]);let X=G.mesh();return X.position.set(F*.19,.6,0),we.add(X),X})}b.add(Oe),Oe.scale.setScalar(1.06);let mt={x:0,y:0,s:0,role:"",fly:0,vy:0,vx:0,rot:Math.PI,run:0,seen:!1},We=[],hn=ee.map(([c,x,v])=>{let y=new O(.03);for(let U=0;U<8;U++){let F=U/7,G=.2*(1-F*.85);y.add(L,"#e8271c",Math.sin(F*1.7)*.22-.1,.28-F*.72,0,[0,0,0],[G,G*1.1,G])}y.add(L,"#3f8f3a",-.1,.42,0,[0,0,0],[.17,.07,.17]),y.add(W,"#3f8f3a",-.07,.55,0,[0,0,-.3],[.04,.2,.04]),y.nl(L,"#ff9a8c",-.17,.22,-.17,[0,0,.2],[.035,.1,.03]);let I=y.mesh();return ie(I,c,v+1.05,x),I.scale.setScalar(1.25),{x:c,s:x,y:v,m:I,on:!0}}),Wn=new Be(new za(.52,20),new pi({color:"#3a2413",transparent:!0,opacity:.38,depthWrite:!1}));Wn.rotation.x=-Math.PI/2,b.add(Wn);let Ke=ge[0].m.clone();Ke.scale.setScalar(.6),b.add(Ke);let Xn=kt.map(([c,x])=>{let v=new O(.03);v.add(W,"#ffffff",0,-.28,0,[0,0,0],[.5,.04,.5]);for(let[I,U,F]of[[-.17,0,0],[.17,0,0],[0,.3,0]]){v.add(tt,"#ff8fb6",I,U,F,[0,.3,0],[.3,.3,.3]);for(let G=0;G<4;G++)v.nl($,"#ffffff",I+f(-.12,.12),U+.15,F+f(-.12,.12),[0,0,0],[.05,.02,.05])}let y=v.mesh();return ie(y,c,1,x),y.scale.setScalar(1.3),{x:c,s:x,y:0,m:y,on:!0}}),cs=xt.map(c=>({s:c,on:!1})),Un=new ye,Fi=new ye,Ks=[];if(i===3){let c=new O(.03);c.add(W,"#ffffff",0,.28,0,[0,0,0],[.42,.56,.42]),c.add(W,"#ff8fb6",0,.3,0,[0,0,0],[.425,.2,.425]),c.add(W,"#7a4a25",0,.3,0,[0,0,0],[.43,.04,.43]),Un.add(c.mesh());let x=new O(.03);x.add(W,"#ff8fb6",0,0,0,[0,0,0],[.46,.07,.46]),x.add(L,"#ffffff",0,.06,0,[0,0,0],[.12,.05,.12]),Fi.add(x.mesh()),Fi.position.y=.6,Un.add(Fi),ie(Un,.55,0,ut+2.45);for(let v=0;v<4;v++){let y=$s().mesh();y.scale.setScalar(1.15),y.visible=!1,b.add(y),Ks.push({m:y,vx:0,vy:0,vs:0,x:0,y:0,s:0})}}let js=new ye,Bi=new ye,ls=[];if(i===3){let c=new O(.03);c.add(W,"#d63d3d",0,0,0,[1.57,0,0],[1,2.4,1]),c.add(L,"#d63d3d",0,0,-1.2,[0,0,0],[1,1,.4]),c.add(W,"#2a2a33",0,.95,0,[0,0,0],[.12,.3,.12]),c.add(tt,"#2a2a33",0,1.12,0,[0,0,0],[.9,.14,.14]);for(let I of[-1,1])for(let U of[-1,1])c.add(W,"#2a2a33",I*.75,-.85,U*.8,[0,0,1.57],[.3,.2,.3]);c.add(W,"#c7ccd3",0,0,-1.45,[1.57,0,0],[.35,.3,.35]),js.add(c.mesh()),js.visible=!1,b.add(js);let x=new O(.03);x.add(tt,"#6d7480",0,.2,0,[0,0,0],[3.4,.3,.8]),x.add(tt,"#d63d3d",0,.37,0,[0,0,0],[3.42,.08,.5]),x.add(tt,"#2a2a33",0,.03,.05,[0,0,0],[3.3,.08,.5]),x.add(W,"#9aa3ad",0,.75,.25,[-.5,0,0],[.2,.8,.2]),Bi.add(x.mesh()),Bi.visible=!1,b.add(Bi);let v=new Tn(1,1,1,9,1,!0),y=new rs({color:"#8d96a1",side:Bn});for(let I=0;I<12;I++){let U=new Be(v,y);U.visible=!1,b.add(U),ls.push(U)}}let Qs=160,Qn=new Mr(tt,new rs,Qs);Qn.frustumCulled=!1,b.add(Qn);let Ka=Array.from({length:Qs},()=>({t:0,x:0,y:0,s:0,vx:0,vy:0,vs:0,r:0,z:.1})),xi=0;for(let c=0;c<Qs;c++)Qn.setColorAt(c,w.set("#fff"));function me(c,x,v,y,I,U=5,F=.2,G=4){for(let X=0;X<y;X++){let ct=Ka[xi];ct.t=ct.l=.4+Math.random()*.45,ct.x=c,ct.y=x,ct.s=v,ct.vx=(Math.random()-.5)*U*2,ct.vs=(Math.random()-.3)*U*2,ct.vy=Math.random()*G+1,ct.z=F*(.5+Math.random()),ct.r=Math.random()*6,Qn.setColorAt(xi,w.set(I[X%I.length])),xi=(xi+1)%Qs}Qn.instanceColor.needsUpdate=!0}let It,un,tr;function $c(){if(It){It.resume();return}try{It=t.AC||(t.AC=new(window.AudioContext||window.webkitAudioContext)),It.resume(),un=It.createGain(),un.gain.value=t.sessiz?0:.5,un.connect(It.destination),tr=It.createBuffer(1,It.sampleRate*.5,It.sampleRate);let c=tr.getChannelData(0);for(let x=0;x<c.length;x++)c[x]=Math.random()*2-1;yi=It.currentTime+.1}catch{}}function qe(c,x,v,y="square",I=.2,U=0){if(!It)return;let F=U||It.currentTime,G=It.createOscillator(),X=It.createGain();G.type=y,G.frequency.setValueAtTime(c,F),G.frequency.exponentialRampToValueAtTime(x,F+v),X.gain.setValueAtTime(I,F),X.gain.exponentialRampToValueAtTime(.001,F+v),G.connect(X).connect(un),G.start(F),G.stop(F+v)}function ti(c,x,v=.4,y=0){if(!It)return;let I=y||It.currentTime,U=It.createBufferSource(),F=It.createBiquadFilter(),G=It.createGain();U.buffer=tr,F.type="bandpass",F.frequency.value=x,G.gain.setValueAtTime(v,I),G.gain.exponentialRampToValueAtTime(.001,I+c),U.connect(F).connect(G).connect(un),U.start(I),U.stop(I+c)}function hs(){if(!It)return;let c=It.currentTime,x=It.createOscillator(),v=It.createOscillator(),y=It.createGain(),I=It.createBiquadFilter(),U=It.createGain();x.type="sawtooth",x.frequency.setValueAtTime(430,c),x.frequency.linearRampToValueAtTime(340,c+.55),v.frequency.value=17,y.gain.value=38,v.connect(y).connect(x.frequency),I.type="bandpass",I.frequency.value=1150,I.Q.value=1.6,U.gain.setValueAtTime(.001,c),U.gain.linearRampToValueAtTime(.4,c+.05),U.gain.exponentialRampToValueAtTime(.001,c+.6),x.connect(I).connect(U).connect(un),x.start(c),v.start(c),x.stop(c+.62),v.stop(c+.62)}function us(c=.7){if(!It)return;let x=It.currentTime,v=It.createOscillator(),y=It.createOscillator(),I=It.createGain(),U=It.createBiquadFilter(),F=It.createGain();v.type="sawtooth",v.frequency.setValueAtTime(165,x),v.frequency.linearRampToValueAtTime(235,x+c*.3),v.frequency.linearRampToValueAtTime(150,x+c),y.frequency.value=7,I.gain.value=12,y.connect(I).connect(v.frequency),U.type="bandpass",U.frequency.setValueAtTime(520,x),U.frequency.linearRampToValueAtTime(760,x+c*.4),U.Q.value=2,F.gain.setValueAtTime(.001,x),F.gain.linearRampToValueAtTime(.5,x+.07),F.gain.exponentialRampToValueAtTime(.001,x+c),v.connect(U).connect(F).connect(un),v.start(x),y.start(x),v.stop(x+c),y.stop(x+c)}let xu=()=>{if(!It)return;let c=It.currentTime,x=It.createOscillator(),v=It.createBiquadFilter(),y=It.createGain();x.type="sawtooth",x.frequency.setValueAtTime(520,c),x.frequency.linearRampToValueAtTime(880,c+.18),x.frequency.linearRampToValueAtTime(560,c+.45),v.type="bandpass",v.frequency.value=1300,v.Q.value=2.5,y.gain.setValueAtTime(.001,c),y.gain.linearRampToValueAtTime(.45,c+.05),y.gain.exponentialRampToValueAtTime(.001,c+.5),x.connect(v).connect(y).connect(un),x.start(c),x.stop(c+.52)},zi=null;function yu(){if(!It||zi)return;let c=It.createBufferSource(),x=It.createBiquadFilter(),v=It.createOscillator(),y=It.createGain();c.buffer=tr,c.loop=!0,x.type="bandpass",x.frequency.value=900,x.Q.value=.6,v.type="sawtooth",v.frequency.value=96;let I=It.createGain();I.gain.value=.05,y.gain.value=0,y.gain.setTargetAtTime(.22,It.currentTime,.2),c.connect(x).connect(y),v.connect(I).connect(y),y.connect(un),c.start(),v.start(),zi={n:c,o:v,g:y}}function Ar(){if(!zi)return;let c=zi;zi=null;try{c.g.gain.setTargetAtTime(0,It.currentTime,.08),setTimeout(()=>{try{c.n.stop(),c.o.stop()}catch{}},400)}catch{}}let ke={pep:()=>{ti(.5,1500,.35),qe(180,760,.5,"sawtooth",.12),qe(90,380,.5,"triangle",.3)},jump:()=>qe(260,620,.16,"triangle",.3),ram:()=>{ti(.16,700,.35),qe(190,90,.16,"sawtooth",.12)},crate:()=>{ti(.2,420,.9),qe(150,60,.14,"square",.2)},simit:()=>{let c=[0,2,4,7,9,12][Qa%6];Qa++,to=1,qe(620*2**(c/12),640*2**(c/12),.11,"triangle",.24)},bell:()=>{for(let c of[880,1320,2210])qe(c,c*.99,1.1,"sine",.17)},drum:()=>{qe(190,60,.35,"sine",.9),ti(.08,1200,.3)},hit:()=>{qe(320,70,.35,"sawtooth",.25)},goose:()=>{qe(520,300,.12,"sawtooth",.2),It&&qe(480,260,.16,"sawtooth",.2,It.currentTime+.13)},win:()=>{[0,4,7,12,7,12].forEach((c,x)=>It&&qe(440*2**(c/12),440*2**(c/12),.28,"triangle",.3,It.currentTime+x*.13))}},yi=0,ja=0,Qa=0,to=0,vu=[0,-1,1,4,5,4,1,0,-1,5,-1,7,5,4,5,4,1,-1,7,-1,8,7,5,4,5,7,-1,4,5,4,1,0,1,0,-1,-1];function Mu(){if(!(!It||It.state!=="running"||Ct!=="play"))for(yi<It.currentTime-.3&&(yi=It.currentTime+.05);yi<It.currentTime+.15;){let c=Se?.135:.165,x=ja%9;x===0||x===4?qe(120,50,.2,"sine",.42,yi):(x===2||x===6||x===7)&&ti(.05,2600,.16,yi);let v=vu[ja%36];v>=0&&qe(293.7*2**((v+(Se?2:0))/12),293.7*2**((v+(Se?2:0))/12)*1.003,c*1.5,"sawtooth",.045,yi),yi+=c,ja++}}let _={x:0,y:0,s:0,vx:0,vy:0,vs:0,gr:!0,coy:0,buf:0,ram:0,rcd:0,airRam:!0,face:0,shield:!1,boost:0,lok:0,dj:!1,fat:0,ball:0,fv:0,roll:0,aim:0,key:!1,inv:0,sq:0,run:0,dx:0,ds:1},Ct="menu",Se=!1,xe=0,ei=0,fs=0,vi=0,ni=0,ki=0,Mi=0,_n=null,Ye=0,Gi=0,Ee=0,se=0,$e=0,Jg=0,Yt={x:0,y:0,jump:!1,jumpHeld:!1,ram:!1,tgt:0,brake:!1},an=!0;try{an=localStorage.keci_mod!=="klasik"}catch{}let qn=(c,x)=>{let v=-99;for(let y of Rt)x>=y[0]&&x<=y[1]&&Math.abs(c-(y[4]||0))<=y[2]+.2&&(v=Math.max(v,y[3]));return v},Zc=(c,x)=>Nt.find(v=>Math.abs(c-v.x)<v.hw+.2&&Math.abs(x-v.s)<v.hl+.15),eo=(c,x)=>Math.max(qn(c,x),qn(c,x-.22),qn(c,x+.22),Zc(c,x)?0:-99);function no(){_n={c:Ht.map(c=>c.on),g:Mt.map(c=>c.on),s:Ce.map(c=>c.on),n:ge.map(c=>c.on),t:Gt.map(c=>c.on),p:hn.map(c=>c.on),d:Rn.map(c=>c.on),k:Pe.on,tb:gi.map(c=>c.on),lk:Xn.map(c=>c.on),ck:cs.map(c=>c.on),got:ni,broke:ki}}function Jc(){Ht.forEach((c,x)=>{c.on=_n.c[x],c.y=c.y0,c.vy=0,c.m.visible=c.on}),Mt.forEach((c,x)=>{c.on=_n.g[x],c.fly=0,c.m.visible=c.on,c.m.rotation.set(0,0,0),c.m.position.set(c.x,c.y,-c.s)}),Ce.forEach((c,x)=>c.on=_n.s[x]),ge.forEach((c,x)=>{c.on=_n.n[x],c.m.visible=c.on}),Gt.forEach((c,x)=>{c.on=_n.t[x],c.m.visible=c.on}),hn.forEach((c,x)=>{c.on=_n.p[x],c.m.visible=c.on}),Rn.forEach((c,x)=>{c.on=_n.d[x],c.m.visible=c.on}),gi.forEach((c,x)=>{c.on=_n.tb[x],c.m.visible=c.on}),Xn.forEach((c,x)=>{c.on=_n.lk[x],c.m.visible=c.on}),cs.forEach((c,x)=>c.on=_n.ck[x]),Ht.forEach(c=>c.pop=0),Pe.on=_n.k,Pe.m.visible=Pe.on,_.key=!Pe.on,ni=_n.got,ki=_n.broke,Vi()}function Rr(){mt.role="",_.boost=_.ball=_.fat=_.aim=_.lok=0,_.dj=!1,Ar(),mt.flat=0,io=0,We.length=0,Yt.tgt=0,Yt.brake=!1,Object.assign(_,{x:0,y:eo(0,Mi)+.02,s:Mi,vx:0,vy:0,vs:0,ram:0,rcd:0,inv:1.5,gr:!0,sq:0,dx:0,ds:1,face:0,buf:0}),Se=Mi>Et,xe=Mi-13,Ve.visible=i===1&&Se,ei=Se?1:0,Ye=0,nt.visible=!0,Lr="",Ou()}function bu(){Ht.forEach(c=>c.on=!0),Mt.forEach(c=>c.on=!0),Ce.forEach(c=>c.on=!0),ge.forEach(c=>c.on=!0),Gt.forEach(c=>c.on=!0),hn.forEach(c=>c.on=!0),Rn.forEach(c=>c.on=!0),Pe.on=!0,gi.forEach(c=>c.on=!0),Xn.forEach(c=>c.on=!0),cs.forEach(c=>c.on=!1),ze.forEach(c=>c.on=!1),ni=ki=vi=fs=0,Mi=0,_.shield=!1,no(),Jc(),Rr()}function Cr(c){Ye||Ct!=="play"||(Ar(),vi++,Ye=.85,Ee=.5,_.shield=!1,ke.hit(),hs(),c||me(_.x,_.y+.8,_.s,22,["#fffaf0","#f1e6d3","#d63d3d"],5,.22,6),nt.visible=!1,Vi())}function Pr(){_.inv>0||Ye||_.ball>0||(_.shield?(_.shield=!1,_.inv=1.4,Ee=.3,ke.hit(),me(_.x,_.y+1.2,_.s,12,["#1746a8","#fff","#58b8ee"],4,.15),_.vy=6,Vi()):Cr())}function Ir(c){c.on=!1,c.m.visible=!1,ki++,me(c.x,c.y+.5,c.s,11,i===3?["#ffffff","#3f6fb5","#e9e2d0"]:c.kd?["#d97a45","#b85c2e","#fff3df","#1f8f8a"]:["#c98743","#8a5426","#e0a765"],4.5,.28,6),ke.crate(),Ee=Math.max(Ee,.16),Gi=.035,Vi()}function Kc(c,x){if(i===3){c.fly=.01,c.on=!1,c.vx=_.x<c.x?4:-4,c.up=x?3:11,me(c.x,c.y+.7,c.s,10,c.cart?["#c9952f","#b8321f","#ffffff"]:["#f0a23a","#fff1dc"],3,.14,4),c.cart?ke.crate():xu(),Ee=Math.max(Ee,.15),Gi=.04;return}c.fly=.01,c.on=!1,c.vx=_.x<c.x?4:-4,c.up=x?3:11,me(c.x,c.y+.7,c.s,10,["#fff","#f3f3ee"],3,.14,4),ke.goose(),Ee=Math.max(Ee,.15),Gi=.04}let Su=()=>Se?"run":i===3?_.s<60?"selam":"b1":i===1?_.s<20?"selam":_.s<150?"b1":"b2":_.s<60?"selam":"b1",wu=c=>{for(let x=1;x<Pt.length;x++)if(c>Pt[x-1][1]-1&&c<Pt[x][0]+1&&Pt[x][0]>Et)return Math.sin((c-Pt[x-1][1]+1)/(Pt[x][0]-Pt[x-1][1]+2)*Math.PI)*1.7;return 0};function Tu(c){let x=Su();if(x!==mt.role){mt.role=x,mt.fly=mt.flat=0,mt.seen=!1;let y=(i===1?{selam:[2.1,5.5],b1:[0,124],b2:[0,245],run:[_.x,xe+5]}:i===3?{selam:[2.1,5.5],b1:[0,132],run:[_.x,_.s-4]}:{selam:[-2.1,5.5],b1:[0,142],run:[_.x,_.s-4]})[x];mt.x=y[0],mt.s=y[1],mt.y=0,mt.rot=x==="run"?0:Math.PI}if(mt.fly>0){mt.fly+=c,mt.x+=mt.vx*c,mt.s+=9*c,mt.vy-=20*c,mt.y+=mt.vy*c;return}if(mt.flat>0){mt.flat-=c;return}if(x==="run"){We[Math.round(_.s*4)]=[_.x,_.y],mt.s=i===1?l(mt.s+Math.max(5,8.2+(_.s-5-mt.s)*1.4)*c,xe+3.5,_.s-2.4):l(mt.s+Math.max(5,8.2+(_.s-2.7-mt.s)*3)*c,xe+2.8,_.s-1.9);let y=We[Math.round(mt.s*4)];mt.x=h(mt.x,y?y[0]:_.x,1-Math.exp(-9*c)),mt.y=h(mt.y,y?y[1]:Math.max(0,qn(0,mt.s)),1-Math.exp(-18*c)),mt.run+=c*17;return}let v=mt.s-_.s;if(x==="selam"){mt.rot=h(mt.rot,v>0?Math.PI:.15,1-Math.exp(-7*c)),v<0&&!mt.seen&&(mt.seen=!0,Ct==="play"&&us(.8));return}if(v>0&&v<13){mt.seen||(mt.seen=!0,us(.5));let y=l(_.x*.7-mt.x,-1,1)*1.7*c;mt.x+=y,mt.run+=Math.abs(y)*7}v<-.5&&(mt.rot=h(mt.rot,0,1-Math.exp(-7*c))),!Ye&&Math.abs(v)<(_.ball>0?1.5:.85)&&Math.abs(mt.x-_.x)<(_.ball>0?1.6:.95)&&_.y<mt.y+1.9&&(_.ball>0?(mt.flat=2.6,Ee=.4,Gi=.06,us(.9),ke.drum(),me(mt.x,.4,mt.s,12,["#ee3f5c","#fff","#8fc7e8"],4,.16,4),xn("Amca yufka oldu!")):_.ram>0||_.boost>0?(mt.fly=.01,mt.vy=11,mt.vx=_.x<=mt.x?2.5:-2.5,Ee=.35,Gi=.06,us(1.1),ke.crate(),me(mt.x,mt.y+1.3,mt.s,16,["#ee3f5c","#fff","#8fc7e8"],4,.18,6),xn("Amca uçtu!")):_.inv<=0&&(_.shield||xn("Amca yakaladı!"),Pr()))}function Eu(){if(!It)return;let c=It.currentTime,x=It.createOscillator(),v=It.createOscillator(),y=It.createGain(),I=It.createBiquadFilter(),U=It.createGain();x.type="sawtooth",x.frequency.setValueAtTime(95,c),x.frequency.linearRampToValueAtTime(125,c+.2),x.frequency.linearRampToValueAtTime(62,c+.75),v.type="square",v.frequency.value=27,y.gain.value=22,v.connect(y).connect(x.frequency),I.type="bandpass",I.frequency.setValueAtTime(620,c),I.frequency.linearRampToValueAtTime(880,c+.25),I.frequency.linearRampToValueAtTime(480,c+.75),I.Q.value=1.3,U.gain.setValueAtTime(.001,c),U.gain.linearRampToValueAtTime(.8,c+.05),U.gain.setValueAtTime(.8,c+.5),U.gain.exponentialRampToValueAtTime(.001,c+.8),x.connect(I).connect(U).connect(un),x.start(c),v.start(c),x.stop(c+.82),v.stop(c+.82)}let io=0;function Au(){for(let c of gi)if(c.on){if(Se&&c.s<xe+1.6){c.on=!1,c.m.visible=!1,me(c.x,.8,c.s,16,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.24,7),ke.crate();continue}Math.abs(c.s-_.s)<c.hd+.35&&Math.abs(c.x-_.x)<c.hw+.32&&_.y<c.h&&(_.ball>0||_.boost>0?(c.on=!1,c.m.visible=!1,me(c.x,.8,c.s,20,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.26,7),ke.crate(),Ee=.25):Pr())}}function jc(c){se+=c;for(let B of Nt){let ft=B.x;B.x=Math.sin(se*1.15+B.ph)*1.5,B.d=B.x-ft}for(let B of Ht)if(B.on&&B.y0>0&&Math.abs(B.s-_.s)<30){let ft=B.y0>0?-99:0;ft=qn(B.x,B.s);for(let Ft of Ht)Ft!==B&&Ft.on&&Ft.s===B.s&&Ft.x===B.x&&Ft.y<B.y&&(ft=Math.max(ft,Ft.y+1.1));B.y>ft+.001?(B.vy-=28*c,B.y=Math.max(ft,B.y+B.vy*c)):B.vy=0}for(let B of Mt)if(B.on){let ft=B.x;B.x=B.x0+Math.sin(se*1.3+B.ph)*B.a,B.dir=B.x-ft}else B.fly>0&&B.fly<1.4&&(B.fly+=c,B.m.position.x+=B.vx*c,B.m.position.z-=12*c,B.m.position.y+=B.up*c,B.up-=20*c,B.m.rotation.x-=14*c,B.fly>=1.4&&(B.m.visible=!1));if(Ct==="menu"&&(mt.x=-1.5,mt.s=-.9,mt.y=0,mt.rot=Math.PI*0),Ct!=="play")return;if(Ye){Ye-=c,Ye<=0&&(Jc(),Rr());return}if(fs+=c,Tu(c),Ye)return;_.boost=Math.max(0,_.boost-c),_.lok=Math.max(0,_.lok-c);let x=_.boost>0,v=_.ball>0;_.ball=Math.max(0,_.ball-c),v&&!_.ball&&(_.fat=0,_.inv=Math.max(_.inv,.5),Eu(),Ee=.3,me(_.x,_.y+1.3,_.s+1.2,14,["#b8e06a","#e6f5b8","#8fbf4d"],2.4,.3,2),xn("Geeeğk!"));let y=_.ball>0,I=x||y;if(Au(),Ye)return;_.inv-=c,_.rcd-=c,_.buf-=c,_.coy-=c,Yt.jump&&(_.buf=.15,Yt.jump=!1);let U=Yt.x,F=Yt.y;Se&&(U=-U,F=1);let G=an?0:Math.min(1,Math.hypot(U,F)),X=x?12.4:y?9:Se?8.2:_.fat?7:7.6,ct=U*X,dt=F*X;if(Se&&(ct=U*7,dt=X),an){Yt.tgt=l(Yt.tgt+U*7*c,-2.9,2.9);let B=Yt.tgt-_.x;ct=l(B*11,x?-12:-8.5,x?12:8.5);let ft=i===3&&_.gr&&Lt(_.s);if(dt=Yt.brake&&!Se&&!I?0:Se||I?X:_.fat?6.9:ft?7.8:7.3,F=dt?1:0,_.dx=0,_.ds=1,Math.abs(B)>.25){let Ft=Math.hypot(ct,7.3);_.dx=ct/Ft*.8,_.ds=Math.sqrt(1-_.dx*_.dx)}dt&&!I&&_.rcd<=0&&_.ram<=0&&(Ht.some(Ft=>Ft.on&&Ft.s>_.s&&Ft.s-_.s<2.1&&Math.abs(Ft.x-_.x)<1&&_.y<Ft.y+1&&_.y+1.3>Ft.y)||Mt.some(Ft=>Ft.on&&!Ft.cart&&Ft.s>_.s&&Ft.s-_.s<2.3&&Math.abs(Ft.x-_.x)<1.5&&Math.abs(Ft.y-_.y)<1))&&(Yt.ram=!0)}if(!an&&(G>.12||Se)){let B=Math.hypot(ct,dt)||1;_.dx=ct/B,_.ds=dt/B}if(_.aim&&(_.gr?_.aim=0:dt=_.aim),Yt.ram&&(Yt.ram=!1,!y&&!_.aim&&_.rcd<=0&&(_.gr||_.airRam)&&(_.ram=.3,_.rcd=an?.36:.5,_.gr||(_.airRam=!1,_.vy=Math.max(_.vy,1.5)),ke.ram(),me(_.x,_.y+.2,_.s,6,["#f3e2c0","#fff"],2,.16,2))),_.ram>0)_.ram-=c,_.vx=_.dx*(Se?11.5:13.5),_.vs=_.ds*(Se?11.5:13.5);else{let B=1-Math.exp(-(_.gr?i===3&&Lt(_.s)?3:16:9)*c);_.vx=h(_.vx,ct,B),_.vs=h(_.vs,dt,B)}if(_.buf>0&&_.coy>0){let B=_.lok>0;_.vy=B?14.6:10.6,_.gr=!1,_.coy=0,_.buf=0,_.sq=B?.4:.22,_.cut=!B,B?(qe(420,1260,.3,"triangle",.3),me(_.x,_.y+.2,_.s,10,["#ff8fb6","#ffffff"],2.4,.15,1.5)):ke.jump(),me(_.x,_.y+.1,_.s,5,["#f3e2c0"],2,.13,1.5)}_.cut&&!an&&!Yt.jumpHeld&&_.vy>5&&(_.vy=5,_.cut=!1),_.vy-=(_.vy<0?34:27)*c,_.vy=Math.max(_.vy,-24);let lt=_.gr&&Zc(_.x,_.s);lt&&(_.x+=lt.d,Yt.tgt+=lt.d);let vt=l(_.x+_.vx*c,-2.9,2.9);qn(vt,_.s)<=_.y+.3&&(_.x=vt);let z=Math.max(-6,_.s+_.vs*c);qn(_.x,z+.2*Math.sign(_.vs))<=_.y+.3?_.s=z:!_.gr&&_.vy<0&&qn(_.x,z+.2)<=_.y+.85&&_.vs>0&&(_.s=z+.1,_.y=qn(_.x,z+.2)+.01,_.vy=0);let at=_.y;_.y+=_.vy*c;for(let B of Ht){if(!B.on||Math.abs(B.s-_.s)>2.2)continue;let ft=.95-Math.abs(B.x-_.x),Ft=.95-Math.abs(B.s-_.s),fn=B.y+1.08;if((_.ram>0||I)&&_.y<fn&&_.y+1.3>B.y){let ms=B.x-_.x,Yr=B.s-_.s;if(Math.abs(ms)<(y?1.5:1.05)&&Math.abs(Yr)<(y?1.8:1.35)&&ms*_.dx+Yr*_.ds>-.5){Ir(B);continue}}ft>0&&Ft>0&&_.y<fn&&_.y+1.3>B.y&&(_.vy<=0&&at>=fn-.4?(Ir(B),_.y=fn,_.vy=Yt.jumpHeld?11:7.5,_.cut=!1,_.sq=.2,_.airRam=!0,_.gr=!1):_.vy>0&&_.y+1.3-B.y<.35?(_.vy=-1,Ir(B)):ft<Ft?_.x+=B.x>_.x?-ft:ft:_.s+=B.s>_.s?-Ft:Ft)}let yt=eo(_.x,_.s),Ot=_.gr;if(_.gr=!1,_.vy<=0&&_.y<=yt+.02&&at>=yt-.45&&(_.y=yt,!Ot&&_.vy<-6&&(_.sq=-.22,me(_.x,_.y+.1,_.s,5,["#f3e2c0"],2,.12,1.5)),_.vy=0,_.gr=!0,_.coy=.12,_.airRam=!0,_.dj=!1),_.y<-4.2){Ru(),Cr(!0);return}for(let B of Me)B.t=Math.max(0,B.t-c*3),Math.hypot(B.x-_.x,B.s-_.s)<1.2&&_.y<B.y+.95&&_.y>B.y-.2&&_.vy<=0&&(_.y=B.y+.9,_.vy=16.2,_.cut=!1,_.gr=!1,_.coy=0,_.airRam=!0,_.sq=.35,B.t=1,ke.drum());for(let B of Mt){let ft=(B.cart?1.2:.95)+(y?.5:0),Ft=(B.cart,1.45);B.on&&Math.abs(B.s-_.s)<1.2&&Math.abs(B.x-_.x)<ft&&_.y<B.y+Ft&&_.y>B.y-1&&(I||_.ram>0&&!B.cart?(Kc(B),B.cart&&(me(B.x,1.2,B.s,18,["#f08a24","#f59a30","#2f7fb5"],5,.26,7),ke.crate())):_.vy<-1&&_.y>B.y+(B.cart?.9:.45)?(B.cart||Kc(B,!0),_.vy=Yt.jumpHeld?11:8,_.cut=!1,_.airRam=!0,_.sq=.2):Math.abs(B.s-_.s)<.85&&Pr())}for(let B of An)if(B.t=Math.max(0,B.t-c*3),_.vy<=0&&_.y<=C+.05&&at>=C-.55&&Math.abs(_.x-B.x)<1.85&&Math.abs(_.s-B.s)<B.hl+.25){let ft=An.indexOf(B),Ft=An[ft+1],fn=Ft?Ft.s:122.6,ms=Ft?C:0,Yr=T/27+Math.sqrt(2*(T*T/54+C-ms)/34);_.y=C+.02,_.vy=T,_.gr=!1,_.coy=0,_.cut=!1,_.airRam=!0,_.sq=.32,B.t=1,_.aim=(fn-_.s)/Yr,_.vs=_.aim,ke.drum()}for(let B of Xn)if(B.on&&Math.hypot(B.x-_.x,B.s-_.s)<1.35&&_.y<2.2){B.on=!1,B.m.visible=!1,_.lok=3.4;for(let ft of[880,1175,1568])qe(ft,ft,.25,"triangle",.18);me(B.x,1.2,B.s,12,["#ff8fb6","#ffffff"],3,.14,3),xn("Lokum! Süper zıplama")}for(let B of cs)if(!B.on&&_.s>B.s&&_.s<B.s+3){B.on=!0,Ee=.35,ti(.5,500,.6),xn("Örtü çekildi!");for(let ft of Ht)ft.on&&ft.s>B.s&&ft.s<B.s+24&&(ft.pop=.12+(ft.s-B.s)/26)}for(let B of Ht)B.on&&B.pop>0&&(B.pop-=c,B.pop<=0&&(B.pop=0,Ir(B),me(B.x,B.y+1,B.s,8,["#ffffff","#3f6fb5"],2,.2,10)));for(let B of Rn)B.on&&_.ball<=0&&Math.hypot(B.x-_.x,B.s-_.s)<1.35&&_.y<2&&(B.on=!1,B.m.visible=!1,_.fat++,_.sq=.3,qe(240+_.fat*90,160+_.fat*90,.16,"sine",.5),ti(.08,900,.3),me(B.x,1,B.s,6,["#5f8f35","#f4ead0"],2,.14,3),_.fat>=3?(_.ball=4.2,_.ram=0,Ee=.35,ke.drum(),hs(),xn("Top gibi oldu!")):xn(_.fat===1?"Ye yavrum, ye!":"Bir tane daha!"));Pe.on&&Math.hypot(Pe.x-_.x,Pe.s-_.s)<1.6&&Math.abs(Pe.y-_.y-.7)<1.8&&(Pe.on=!1,Pe.m.visible=!1,_.key=!0,ke.bell(),me(Pe.x,Pe.y,Pe.s,14,["#ffc531","#fff3b8"],3,.15,4),xn(i===1?"Amcanın pantolonunu yuttu!":i===3?"Amcanın gözlüğünü yuttu!":"Amcanın anahtarını yuttu!"));for(let B of Gt)B.on&&Math.abs(B.s-_.s)<.75&&Math.abs(B.x-_.x)<1.05&&_.y<B.y+.6&&_.y>B.y-1&&(I?(B.on=!1,B.m.visible=!1,me(B.x,B.y+.4,B.s,14,["#4c7a3a","#e06a8f","#f3e6c2"],5,.24,6),ke.crate(),Ee=.2):Pr());if(!Ye){for(let B of Ce)B.p!=null&&(B.x=Nt[B.p].x),B.on&&Math.abs(B.s-_.s)<1.25&&Math.abs(B.x-_.x)<1.35&&Math.abs(B.y-_.y-.7)<1.6&&(B.on=!1,B.f=.16,ni++,ke.simit(),me(B.x,B.y,B.s,3,["#ffd36b"],1.5,.09,2),Vi());to-=c,to<0&&(Qa=0);for(let B of hn)B.on&&Math.hypot(B.x-_.x,B.s-_.s)<1.25&&Math.abs(_.y-B.y)<2&&(B.on=!1,B.m.visible=!1,_.boost=1.9,ke.pep(),hs(),Ee=.3,me(B.x,1.2+B.y,B.s,16,["#ff5a1f","#ffc531","#e8271c"],4,.2,5),xn("Acı biber!"));for(let B of ge)B.on&&Math.hypot(B.x-_.x,B.s-_.s)<1.1&&Math.abs(_.y-B.y)<2&&(B.on=!1,B.m.visible=!1,_.shield=!0,ke.bell(),xn("Nazar boncuğu bir kez korur"),Vi());for(let B of ze)B.t=Math.max(0,B.t-c),!B.on&&_.s>B.s&&(B.on=!0,B.t=2.2,Mi=B.s,no(),ke.bell(),me(B.x,B.y+2.4,B.s,12,["#f0b429","#fff3d6"],3,.13,3),xn("Çan çaldı!"));if(!Se&&_.s>Et&&(Se=!0,xe=_.s-n.ara,Ve.visible=i===1,Ee=.6,hs(),xn("Kaç!",1),us(.8),mt.role="",i===3&&yu()),Se){let B=_.s-xe;if(xe+=l(7.5+(B-n.hedef)*.4,6.6,n.hiz)*c,i===2){let ft=Math.floor(xe/2.3);ft!==io&&(io=ft,Ee=Math.max(Ee,.13),qe(85,42,.16,"sine",.55),me(0,.15,xe,4,["#e9cf9f","#fff3df"],2.5,.22,2.5))}if(Ee=Math.max(Ee,.05),i===1&&(Ee=Math.max(Ee,.05)),_.s-xe<bn+n.pay&&(xn(i===1?"Peynir ezdi!":i===3?"Süpürge çekti!":"Teyze yakaladı!"),Cr()),i===3&&!Ye){let ft=_.s-xe;ft<7.5&&(_.s-=(7.5-ft)*.3*c)}for(let ft of Ht)ft.on&&ft.s<xe+bn*.6&&ft.s>Et&&(ft.on=!1,ft.m.visible=!1,me(ft.x,ft.y+.5,ft.s,5,["#c98743","#8a5426"],4,.25,5));for(let ft of Gt)ft.on&&ft.s<xe+1.6&&ft.s>Et&&(ft.on=!1,ft.m.visible=!1,me(ft.x,.5,ft.s,8,["#4c7a3a","#e06a8f"],4,.2,5));_.s>ut+1.5&&!Ye&&Pu()}}}function Ru(){me(_.x,-4,_.s,20,["#bff0ff","#fff","#58b8ee"],3,.2,9),ti(.4,900,.5)}let so=!1,ro=!1;function Cu(){if(!It)return;let c=It.currentTime;for(let[x,v,y]of[[700,.9,0],[480,1.1,.12]]){let I=It.createBufferSource(),U=It.createBiquadFilter(),F=It.createGain();I.buffer=tr,I.loop=!0,U.type="bandpass",U.Q.value=1.4,U.frequency.setValueAtTime(x*1.5,c+y),U.frequency.exponentialRampToValueAtTime(x*.6,c+y+v),F.gain.setValueAtTime(.001,c+y),F.gain.linearRampToValueAtTime(.3,c+y+.15),F.gain.exponentialRampToValueAtTime(.001,c+y+v),I.connect(U).connect(F).connect(un),I.start(c+y),I.stop(c+y+v)}}function Pu(){Ar(),so=ro=!1,_.ball=_.fat=_.aim=_.lok=0,_.boost=0,Ct="win",sl(),a("br").hidden=a("bj").hidden=!0,a("toast").className="",$e=0,Ee=i===1?.9:.3,Ve.visible=!1,i===3?me(0,1,ut+1,18,["#fff3df","#ffffff"],5,.3,4):i===1?me(0,2.5,ut-2,60,["#f6c431","#ffdf72","#d99a17"],7,.6,9):i===2&&me(0,1,ut+1,24,["#fff3df","#e9cf9f"],5,.3,4),ke.crate(),setTimeout(()=>Ct==="win"&&ke.win(),n.muzik);let c=[1,ni===Ce.length,vi===0];document.querySelectorAll("#st svg").forEach((v,y)=>v.classList.toggle("on",!!c[y])),a("rA").textContent=_.key?"Bulundu":"Saklı kaldı",a("next").hidden=!(e.acik&&e.acik(i+1));let x=e.kaydet(i,{yildiz:c,esya:_.key,sure:fs});a("rT").textContent=Qc(fs),a("rS").textContent=ni+"/"+Ce.length,a("rK").textContent=ki,a("rH").textContent=ni===Ce.length?"Bütün simitler senin!":n.bitis,a("rD").textContent=vi,a("rB").textContent=!x||fs<x?"Yeni en iyi süren":"En iyi süren "+Qc(x),setTimeout(()=>{Ct==="win"&&(a("end").hidden=!1)},n.kart)}let Qc=c=>Math.floor(c/60)+":"+String(Math.floor(c%60)).padStart(2,"0");function Vi(){a("nS").textContent=ni+"/"+Ce.length,a("nK").textContent=ki,a("nD").textContent=vi,a("naz").hidden=!_.shield}let ao;function xn(c,x){let v=a("toast");v.textContent=c,v.className=x?"big on":"on",clearTimeout(ao),ao=setTimeout(()=>v.className=x?"big":"",x?1100:1900)}let ds=matchMedia("(pointer:coarse)").matches,Lr="",Iu=[[-5,6,ds?"Keçi kendi koşar, parmağını kaydırıp yönlendir":"Keçi kendi koşar, sol ve sağ okla yönlendir"],[9,16,"Kasalara ve kazlara kendisi toslar"],[20,30,ds?"Zıplamak için ekrana dokun":"Boşluk tuşuyla zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[152,164,ds?"Durmak için parmağını aşağı çekip tut":"Durmak için aşağı oku basılı tut"],[235,245,"Amcaya yakalanma, yanından geç"],[254,262,"Dikenlerden kaç, boşluklarda zıpla"]],Lu=ds?[[-5,8,"Sol tarafta parmağını sürükleyip koş"],[10,16,"Tosla düğmesiyle kasaları kır"],[22,30,"Zıpla düğmesiyle boşluğu aş"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]]:[[-5,8,"Ok tuşlarıyla ya da WASD ile koş"],[10,16,"X ya da Shift ile kasalara tosla"],[22,30,"Boşluk tuşuyla zıpla"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]],tl=[[-5,5,ds?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[9,21,"Teyzenin dolmalarından üç tane ye"],[54,60,"Zıpla!"],[65,73,"El arabasına toslanmaz, boş taraftan geç"],[88,97,"Tenteler zıplatır, sen sağa sola ayarla"],[124,133,"Üç dolma daha, amcaya sürpriz var"],[263,274,"Yüksek masanın yanından geç"],[281,288,"Alçak sofranın üstünden zıpla"]],el=[[-5,5,ds?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[28,32,"Lokum ye, süper zıpla"],[33,38,"Baklava kulesine zıpla"],[63,70,"Muşamba kaygan, erken dön"],[112,114,"Mindere bas, zıpla"],[150,153,"Bakır tepsilere zıpla"],[228,231,"Çay arabasına toslanmaz, üstünden atla"],[268,274,"Süpürgeden kaç, tencerelerin yanından geç"],[278.5,284.3,"Tabak sırasının üstünden zıpla"],[304.5,310.5,an?"Tabak yığınlarına kendisi toslar":"Tabak yığınlarına tosla"]],Du=i===1?Iu:i===3?el:tl,Uu=i===1?Lu:i===3?el:tl;function Nu(){let c=Ct==="play"&&!Ye&&(an?Du:Uu).find(v=>_.s>=v[0]&&_.s<=v[1]),x=c?c[2]:"";x!==Lr&&(Lr=x,x&&(a("hint").textContent=x),a("hint").className=x?"on":"")}function Dr(){$c(),a("br").hidden=a("bj").hidden=an,a("end").hidden=a("pause").hidden=!0,a("ui").hidden=!1,bu(),Ct="play",hs()}a("again").onclick=Dr,a("next").hidden=!0,a("next").onclick=()=>e.gec(i+1),a("evh").onclick=a("pzh").onclick=()=>e.harita(),a("rE").textContent=n.esya,a("mu").classList.toggle("off",!!t.sessiz),a("pz").onclick=()=>Ur(),a("res").onclick=()=>{$c(),a("pause").hidden=!0,Ct="play"},a("rst").onclick=Dr;function Ur(){Ct==="play"&&(Ct="pause",a("pause").hidden=!1,sl())}document.addEventListener("visibilitychange",()=>{document.hidden&&Ur()},r),a("mu").onclick=()=>{t.sessiz=!t.sessiz,un&&(un.gain.value=t.sessiz?0:.5),a("mu").classList.toggle("off",t.sessiz),a("mu").setAttribute("aria-label",t.sessiz?"Sesi aç":"Sesi kapat")};let Hi=null,er=0,nr=0,Nr=a("pad"),Wi=a("ring"),oo=a("nub");function co(c){an=c;try{localStorage.keci_mod=c?"rahat":"klasik"}catch{}for(let x of document.querySelectorAll("[data-m]"))x.setAttribute("aria-pressed",String(x.dataset.m==="r"===c));Yt.tgt=_.x,Yt.brake=!1,a("br").hidden=a("bj").hidden=c,Lr=""}for(let c of document.querySelectorAll("#oyun [data-m]"))c.onclick=()=>co(c.dataset.m==="r");let nl=0,lo=0,Kg=0,il=0,Or=0,Fr=0,Br=0,zr=!1;function sl(){Yt.brake=!1,Yt.x=Yt.y=0,Yt.jumpHeld=!1,Hi=null,Wi.className="",oo.style.transform="";for(let c in ir)ir[c]=0}Nr.addEventListener("pointerdown",c=>{if(c.preventDefault(),Hi!==null){an&&(Yt.jump=!0);return}Hi=c.pointerId;try{Nr.setPointerCapture(Hi)}catch{}if(an){nl=Br=c.timeStamp,lo=il=c.clientX,Or=Fr=c.clientY,zr=!1;return}er=c.clientX,nr=c.clientY,Wi.style.left=er+"px",Wi.style.top=nr+"px",Wi.className="on"}),Nr.addEventListener("pointermove",c=>{if(c.pointerId!==Hi)return;if(an){let G=c.timeStamp;Yt.tgt=l(Yt.tgt+(Se?-1:1)*(c.clientX-lo)*5.8/Math.min(innerWidth*.48,230),-2.9,2.9),lo=c.clientX,!zr&&Fr-c.clientY>30&&(Yt.jump=!0,zr=!0,Or=Fr=c.clientY,Br=G),G-Br>170&&(Br=G,Fr=c.clientY,zr=!1),Yt.brake=c.clientY-Or>42;return}let x=c.clientX-er,v=c.clientY-nr,y=Math.hypot(x,v),I=46;y>I&&(y>I*1.5&&(er+=x*(1-I*1.5/y),nr+=v*(1-I*1.5/y),Wi.style.left=er+"px",Wi.style.top=nr+"px"),x*=I/y,v*=I/y),oo.style.transform=`translate(${x}px,${v}px)`;let U=y<7?0:1;Yt.x=U*x/I,Yt.y=-U*v/I;let F=Math.hypot(Yt.x,Yt.y);F>.45&&(Yt.x/=F,Yt.y/=F)});for(let c of["pointerup","pointercancel"])Nr.addEventListener(c,x=>{x.pointerId===Hi&&(Hi=null,an&&c==="pointerup"&&x.timeStamp-nl<350&&Math.hypot(x.clientX-il,x.clientY-Or)<14&&(Yt.jump=!0),Yt.brake=!1,Yt.x=Yt.y=0,Wi.className="",oo.style.transform="")});let rl=(c,x,v)=>{let y=a(c);y.addEventListener("pointerdown",I=>{I.preventDefault(),y.classList.add("dn"),x()});for(let I of["pointerup","pointercancel","pointerleave"])y.addEventListener(I,()=>{y.classList.remove("dn"),v&&v()})};rl("bj",()=>{Yt.jump=Yt.jumpHeld=!0},()=>Yt.jumpHeld=!1),rl("br",()=>Yt.ram=!0);for(let c of["touchstart","touchmove","touchend"])a("ui").addEventListener(c,x=>{x.target.closest(".top")||x.preventDefault()},{passive:!1});let ir={},al=()=>{let c=(...I)=>I.some(U=>ir[U])?1:0,x=c("ArrowRight","KeyD")-c("ArrowLeft","KeyA"),v=c("ArrowUp","KeyW")-c("ArrowDown","KeyS"),y=Math.hypot(x,v)||1;Yt.x=x/y,Yt.y=v/y,an&&(Yt.x=x,Yt.brake=v<0)};addEventListener("keydown",c=>{Ct==="play"&&(/^(Arrow|Space)/.test(c.code)&&c.preventDefault(),!c.repeat&&(ir[c.code]=1,c.code==="Space"?Yt.jump=Yt.jumpHeld=!0:c.code==="KeyX"||c.code.startsWith("Shift")?Yt.ram=!0:c.code==="Escape"?Ur():al()))},r),addEventListener("keyup",c=>{ir[c.code]=0,c.code==="Space"?Yt.jumpHeld=!1:Ct==="play"&&!c.code.startsWith("Shift")&&c.code!=="KeyX"&&al()},r),addEventListener("blur",()=>Ur(),r);let Yn=new Y,sr=new Y,ps=new Y,kr=new Y,$n=0;function ol(){let c=m.aspect<1,x=ei*ei*(3-2*ei),v=[_.x*.75,$n+(c?5.4:4.5),-_.s+(c?7.6:7.4)],y=[_.x*.75,$n+.6,-_.s-4.5],I=[_.x*.6,$n+(c?6.8:5.2),-_.s-(c?11.5:10.5)],U=[_.x*.6,$n+.3,-_.s-(c?.6:-.2)];ps.set(h(v[0],I[0],x)+Math.sin(x*Math.PI)*3,h(v[1],I[1],x)+Math.sin(x*Math.PI)*3,h(v[2],I[2],x)),kr.set(h(y[0],U[0],x),h(y[1],U[1],x),h(y[2],U[2],x))}function Ou(){$n=_.y,ol(),Yn.copy(ps),sr.copy(kr)}let Zn=new rn,ho=0;function Fu(c){if(ho-=c,ho>0)return;ho=.12;let x=v=>v>_.s-26&&v<_.s+64;for(let v of[Ht,Gt,hn,ge,Rn,gi])for(let y of v)y.m.visible=y.on&&x(y.s);for(let v of Mt)v.m.visible=(v.on||v.fly>0&&v.fly<1.4)&&x(v.s);for(let v of[Me,Nt,An])for(let y of v)y.m.visible=x(y.s);Pe.m.visible=Pe.on&&x(Pe.s)}let jg=new Vn,Bu=new Y(0,1,0),Gr=new Y,Vr=new Y,Hr=new Y,uo=new Y,rr=new Y;function zu(c){if(i!==3)return;for(let v of Xn)v.on&&(v.m.rotation.y=se*2,v.m.position.y=1+Math.sin(se*3+v.s)*.14);if(Ct==="play"&&c)for(let v of Gt)v.on&&v.m.visible&&Math.abs(v.s-_.s)<30&&Math.random()<.06&&me(v.x+.1,1.25,v.s,1,["#ffffff"],.3,.22,1.4);let x=Se&&(Ct==="play"||Ct==="pause");js.visible=Bi.visible=x;for(let v of ls)v.visible=x;if(Ct==="play"||Ct==="pause")if(!Se&&_.s<75)Dt.visible=!0,Jt.visible=!0,be.visible=!1,Dt.scale.setScalar(3.2),Dt.position.set(6.3,-4.6+Math.abs(Math.sin(se*2))*.06,-16),Dt.rotation.set(0,-Math.atan2(_.x-6.3,_.s-16)*.5-.6,0);else if(x){Dt.visible=!0,Jt.visible=be.visible=!1,Dt.scale.setScalar(3.2),Dt.position.set(-6.4,-4.6+Math.abs(Math.sin(xe*.9))*.15,-(xe-2.6)),Dt.rotation.set(0,-.55,Math.sin(xe*.9)*.04);let v=h(Bi.position.x,_.x*.35,1-Math.exp(-3*c));Bi.position.set(v,0,-xe),Bi.rotation.z=Math.sin(se*30)*.015,js.position.set(-8.2,-3.6,-(xe-7.5)),Gr.set(-8.2,-3.2,-(xe-8.9)),Vr.set(-4.3,2.4,-(xe-1.4)),Hr.set(v,.95,-(xe-.35));for(let y=0;y<ls.length;y++){let I=(F,G)=>{let X=1-F;return G.set(X*X*Gr.x+2*X*F*Vr.x+F*F*Hr.x,X*X*Gr.y+2*X*F*Vr.y+F*F*Hr.y,X*X*Gr.z+2*X*F*Vr.z+F*F*Hr.z)};I(y/ls.length,uo),I((y+1)/ls.length,rr);let U=ls[y];U.position.copy(uo).add(rr).multiplyScalar(.5),rr.sub(uo),U.scale.set(.19,rr.length()+.04,.19),U.quaternion.setFromUnitVectors(Bu,rr.normalize())}if(Ct==="play"&&c&&Math.random()<.7){let y=Ka[xi];y.t=y.l=.5,y.x=(Math.random()-.5)*5.6,y.y=.15+Math.random()*.5,y.s=xe+1.5+Math.random()*5,y.vx=(v-y.x)*1.6,y.vy=1.5,y.vs=-9,y.z=.07+Math.random()*.06,y.r=0,Qn.setColorAt(xi,w.set(["#ffffff","#f2e6cf","#d9a860"][Math.random()*3|0])),xi=(xi+1)%Qs,Qn.instanceColor.needsUpdate=!0}zi&&zi.g.gain.setTargetAtTime(Ct==="play"?.22:0,It.currentTime,.05)}else Dt.visible=!1;if(Ct==="win"){let v=$e;if(v>2.15&&v<3.4&&(bt.rotation.x=h(bt.rotation.x,.42,1-Math.exp(-8*c))),v>2.55){let y=Math.min(1,(v-2.55)*2.2);if(Fi.position.set(y*.4,.6+Math.sin(y*Math.PI)*1.1,y*.2),Fi.rotation.set(y*2.4,0,-y*1.2),!Un.userData.p){Un.userData.p=1,ti(.12,1800,.4),qe(300,900,.25,"triangle",.25);for(let I=0;I<Ks.length;I++){let U=Ks[I];U.x=Un.position.x,U.y=.7,U.s=-Un.position.z,U.vx=(I-1.5)*1.1,U.vy=7.5+I%2*1.6,U.vs=.3+Math.random()*.9,U.m.visible=!0}}}for(let y of Ks)y.m.visible&&(y.vy-=16*c,y.x+=y.vx*c,y.y+=y.vy*c,y.s+=y.vs*c,y.y<.16?(y.y=.16,y.vy=0,y.vx*=.8,y.vs*=.8):y.m.rotation.x+=c*9,y.m.position.set(y.x,y.y,-y.s),y.m.rotation.y+=c*3)}else{Un.userData.p=0,Fi.position.set(0,.6,0),Fi.rotation.set(0,0,0);for(let v of Ks)v.m.visible=!1}}function cl(c){if(ei=l(ei+(Se?c:-c)/.9,0,1),_.gr||_.y<$n?$n=h($n,Math.max(_.y,-1),1-Math.exp(-6*c)):$n=h($n,_.y,1-Math.exp(-1.5*c)),Ct==="menu"){let z=.1+Math.sin(se*.35)*.22;m.position.set(Math.sin(z-.1)*4,2.2,-_.s-Math.cos(z-.1)*(m.aspect<1?7.1:5.2)),m.lookAt(0,m.aspect<1?.6:1.1,-_.s)}else if(Ct==="win"){$e+=c;{let z=m.aspect<1,at=i!==2?-.85:-1.15,yt=i!==2?0:l(($e-2.3)*2,0,1);Yn.lerp(ps.set(at,2.1,-_.s-(i!==2?z?6.2:5.4:h(z?6.9:5.6,z?7.4:6,yt))),1-Math.exp(-4*c)),sr.lerp(kr.set(at+(z?0:-1.7),z?i!==2?-.55:h(-.7,-.8,yt):1,-_.s),1-Math.exp(-4*c))}m.position.copy(Yn),m.lookAt(sr)}else{ol();let z=1-Math.exp(-14*c);Yn.x=h(Yn.x,ps.x,z),Yn.y=h(Yn.y,ps.y,z),Yn.z=h(Yn.z,ps.z,z),sr.lerp(kr,z),m.position.copy(Yn),m.lookAt(sr)}Ee=Math.max(0,Ee-c*1.3),Ee>0&&!ll&&(m.position.x+=(Math.random()-.5)*Ee*.5,m.position.y+=(Math.random()-.5)*Ee*.5);{let z=(m.aspect<1?70:52)+(_.boost>0&&Ct==="play"&&!ll?13:0);Math.abs(m.fov-z)>.05&&(m.fov=h(m.fov,z,1-Math.exp(-7*c)),m.updateProjectionMatrix())}let x=_.boost>0&&Ct==="play",v=Ct==="win"&&$e>.75&&(i===1||$e<(i===3?2.8:3.05)),y=Ct==="win"&&$e>.75&&(i===1||$e<(i===3?2.9:3.3)),I=Se&&Ct!=="menu"&&!v||_.ball>0&&Ct==="play";if(i>1&&Ct==="win"&&$e>(i===3?2.8:3.05)&&!ro&&(ro=!0,hs(),setTimeout(()=>Ct==="win"&&us(.6),300)),A.visible=I||x,Z.visible=v,Js.visible=!I&&!v&&!x,rt.forEach((z,at)=>{let yt=(se*1.5+at*.25)%1,Ot=at%2?1:-1;z.visible=I,z.position.set(Ot*(.36+yt*.22),.42+Math.sin(yt*Math.PI)*.22-yt*.25,-.15),z.scale.setScalar(1.2-yt*.6)}),I||x){let z=1+Math.sin(se*31)*.025;A.scale.set(z,1/z,1)}if(Bt.visible=Js.visible&&!(_.inv>1&&vi)&&!(Ct==="menu"&&Math.sin(se*.9)>.985),x&&!Ye&&c)for(let z=0;z<2;z++)me(_.x+(Math.random()-.5)*.4,_.y+.5+Math.random()*.4,_.s-.6,1,[["#ff5a1f","#ffc531","#e8271c","#fff3b8"][Math.random()*4|0]],.9,.19,2);let U=_.ball>0&&Ct==="play",F=_.lok>0&&Ct==="play"&&!x&&!U;a("pep").hidden=!x&&!U&&!F,a("pb").style.transform=`scaleX(${U?_.ball/4.2:F?_.lok/3.4:_.boost/1.9})`,a("pb").style.background=U?"#7fb243":F?"#ff7fb0":"#ff5a1f";{let z=mt.role==="run"&&Ct==="play",at=z||mt.fly>0||mt.role==="selam"||Ct==="menu"||Ct==="win"&&!y;if(Ct==="win"){let B=1-Math.exp(-5*c);mt.x=h(mt.x,i===2?-2.4:-1.75,B),mt.s=h(mt.s,_.s-.15,B),mt.flat=0,mt.y=h(mt.y,0,B),mt.rot=0,mt.fly=0,y||(mt.run+=c*17)}Te.visible=!y,te.visible=!y,Ie.visible=y,Oe.visible=!(mt.fly>1.6)&&!(i===3&&Se&&ei<.85&&Ct==="play"),Oe.position.set(mt.x,mt.y,-mt.s),Oe.rotation.set(0,mt.rot,0),we.rotation.x=mt.fly>0?-mt.fly*9:z?-.2:0,Oe.scale.set(1.06*(mt.flat>0?1.5:1),1.06*(mt.flat>0?mt.flat<.25?h(1.25,.1,mt.flat/.25):.1:1),1.06*(mt.flat>0?1.5:1)),i===3&&(Oe.scale.x*=1.22,Oe.scale.z*=1.22),we.position.y=z?Math.abs(Math.sin(mt.run))*.14:Math.abs(Math.sin(se*6))*.03;let yt=Math.sin(se*(z?22:13))*.16;Oi.forEach((B,ft)=>{let Ft=ft?1:-1;B.rotation.z=at?Ft*(2.65+yt*Ft):Ft*(1.25+Math.sin(se*5)*.2),B.rotation.x=at?0:.55}),jn.forEach((B,ft)=>B.rotation.x=mt.fly>0?Math.sin(se*25+ft*3)*.9:z||mt.run&&mt.role[0]==="b"?Math.sin(mt.run+ft*Math.PI)*(z?1:.5):0);let Ot=at?1.35+Math.sin(se*20)*.05:1;if(Te.scale.set(Ot,Ot*(at?1.2:1),1.1),te.scale.set(1,at?1.35+Math.sin(se*17)*.2:.25,1),te.position.y=at?-.36:-.27,Kn.position.y=at?.46+Math.abs(Math.sin(se*9))*.07:.33,Kn.rotation.z=at?-.16:0,y){let B=Math.min(1,($e-.75)*3),ft=Math.sin($e*4)*.16;Oi[0].rotation.set(0,0,-.35-Math.sin($e*2)*.05),Oi[1].rotation.set(.75*B,0,(2.72+ft)*B),we.position.y=0,we.scale.set(1+Math.sin($e*2.6)*.02,1+Math.sin($e*2.6)*.025,1),He.rotation.x=.08+Math.sin($e*2.6)*.06,jn.forEach(Ft=>Ft.rotation.x=0)}else we.scale.set(1,1,1),He.rotation.x=0;He.rotation.y=z?Math.sin(se*5)*.25:0}for(let z of hn)z.on&&(z.m.rotation.y=se*2.2,z.m.position.y=z.y+1.1+Math.sin(se*4)*.12);nt.position.set(_.x,_.y,-_.s);let X=(Ct==="menu"||Ct==="win"?Ct==="win"?0:-.1:Math.atan2(-_.dx,_.ds))-_.face;X=Math.atan2(Math.sin(X),Math.cos(X)),_.face+=X*(1-Math.exp(-16*c)),nt.rotation.y=_.face;let ct=Ct==="play"?Math.hypot(_.vx,_.vs):0;_.run+=ct*c*2.1,_.sq*=Math.exp(-9*c),J.scale.set(1-_.sq*.6,1+_.sq,1-_.sq*.6);let dt=_.ram>0&&Ct==="play";if(qt.forEach((z,at)=>{let yt=at===0||at===3?0:Math.PI;z.rotation.x=!_.gr&&Ct==="play"?at<2?-.9:.9:Math.sin(_.run+yt)*Math.min(1,ct/6)*.95}),J.position.y=_.gr?Math.abs(Math.sin(_.run))*.1*Math.min(1,ct/6):0,J.rotation.x=dt?-.32:_.gr?0:l(_.vy*.025,-.3,.25),bt.rotation.x=h(bt.rotation.x,dt?-1:Ct==="win"?v?.14+Math.sin($e*2.6)*.1:0:Math.sin(_.run*2)*.07*Math.min(1,ct/6),1-Math.exp(-25*c)),bt.position.z=dt?-.78:-.62,bt.rotation.z=Ct==="menu"?Math.sin(se*1.4)*.12:0,bt.rotation.y=Ct==="menu"?Math.sin(se*.8)*.25:0,Ct==="win"&&(_.y=Math.max(0,_.y-c*5),_.x=h(_.x,0,1-Math.exp(-5*c)),_.gr=!0,v)){let z=Math.sin($e*2.6);if(J.scale.set(1+z*.03,1+z*.03,1),!so){so=!0,Cu();for(let[at,yt]of[[_.x,1.25],[mt.x,1.85]])me(at,yt,_.s+.9,5,["#ffffff","#eef8ff"],.7,.16,.6)}}{let z=_.ball>0?1:_.fat*.3;_.fv=h(_.fv,z,1-Math.exp(-(z>_.fv?11:8)*c));let at=_.fv,yt=.42+at*.6;if(Zt.visible=at>.04,Zt.scale.setScalar(yt),Zt.position.set(0,.82+at*.2,.05),bt.position.y=1.3+at*.22,bt.position.z=(dt?-.78:-.62)-at*.42,qt.forEach((Ot,B)=>{let ft=B%2?1:-1;Ot.position.set(ft*(.22+at*.5),.52-at*.02,(B<2?-.3:.38)*(1+at*.4)),Ot.rotation.z=ft*at*.85}),_.ball>0&&Ct==="play"){_.roll+=ct*c/1.05;let Ot=-_.roll;J.rotation.x=Ot,J.position.set(0,1.02-1.02*Math.cos(Ot)+Math.abs(Math.sin(_.roll))*.16,-1.02*Math.sin(Ot))}else _.roll=0,J.position.x=J.position.z=0}Ye||(nt.visible=!(_.inv>0&&vi&&Ct==="play"&&Math.sin(se*40)>.3));let lt=eo(_.x,_.s);for(let z of An)Math.abs(_.x-z.x)<1.6&&Math.abs(_.s-z.s)<z.hl&&(lt=C);Wn.visible=!Ye&&lt>-50,Wn.position.set(_.x,Math.max(lt,_.y>2&&0)+.03,-_.s),lt>-50&&(Wn.position.y=lt+.03),Wn.scale.setScalar(l(1.1-(_.y-lt)*.1,.5,1.1)*(1+_.fv*.8)),Ke.visible=_.shield&&!Ye&&Ct!=="win",Ke.position.set(_.x+Math.cos(se*2.5)*1,_.y+1.5+Math.sin(se*3)*.15,-_.s+Math.sin(se*2.5)*1),Ke.rotation.y=se*2,Fu(c);for(let z of $t)z.rotation.x=se*.8;for(let z of Nt)z.m.position.x=z.x;for(let z of Ht)z.on&&(z.m.position.y=z.y+.54);for(let z of Mt)z.on&&(z.m.position.set(z.x,z.y+Math.abs(Math.sin(se*7+z.ph))*.07,-z.s),z.cart?(z.m.position.y=z.y,z.m.rotation.y=h(z.m.rotation.y,z.dir>0?-1.57:1.57,.12)):(z.m.rotation.y=h(z.m.rotation.y,z.dir>0?-1.1+Math.PI:1.1+Math.PI,.15),z.m.rotation.z=Math.sin(se*7+z.ph)*.1));for(let z of Me){let at=Math.sin(z.t*14)*z.t*.25;z.m.scale.set(1+at,1-at,1+at)}for(let z of ge)z.on&&(z.m.rotation.y=Math.sin(se*2)*.7,z.m.position.y=z.y+1+Math.sin(se*3)*.12);for(let z of ze)z.bell.rotation.z=Math.sin(z.t*14)*z.t*.35;let vt=0;for(let z of Ce){if(z.f>0&&(z.f-=c),!z.on&&z.f<=0||Math.abs(z.s-_.s)>62||Ct==="menu")continue;let at=z.f>0?1-z.f/.16:0;Zn.position.set(h(z.x,_.x,at),h(z.y+Math.sin(se*3+z.s)*.07,_.y+1.1,at),h(-z.s,-_.s-.5,at)),Zn.rotation.set(0,se*2.4+z.s*.3,0),Zn.scale.setScalar(Ct==="menu"?0:z.on?1.05:z.f>0?1.05*(1-at*.6):0),Zn.updateMatrix(),_e.setMatrixAt(vt++,Zn.matrix)}_e.count=vt,_e.instanceMatrix.needsUpdate=!0,Ka.forEach((z,at)=>{z.t>0&&(z.t-=c,z.vy-=16*c,z.x+=z.vx*c,z.y+=z.vy*c,z.s+=z.vs*c,z.r+=c*9),Zn.position.set(z.x,z.y,-z.s),Zn.rotation.set(z.r,z.r*.7,0),Zn.scale.setScalar(z.t>0?z.z*Math.min(1,z.t*4):0),Zn.updateMatrix(),Qn.setMatrixAt(at,Zn.matrix)}),Qn.instanceMatrix.needsUpdate=!0,Ve.visible&&(Ve.position.set(0,bn+Math.abs(Math.sin(se*9))*.12,-xe),Ve.rotation.x=-xe/bn,Ct==="play"&&Math.random()<.4&&me((Math.random()-.5)*3,.2,xe,1,["#e9cf9f"],2,.3,3));for(let z of Rn)z.on&&(z.m.rotation.set(0,se*2,.25),z.m.position.y=1+Math.sin(se*3.5+z.s)*.12);Pe.on&&(Pe.m.rotation.y=se*2.5,Pe.m.position.y=Pe.y+Math.sin(se*3)*.15);for(let z of An){let at=Math.sin(z.t*12)*z.t;z.m.position.y=C-at*.28,z.m.scale.y=1+at*.3}{let z=2.35,at=_.s<70?11:124,yt=0,Ot=1.08,B=-Math.atan2(_.x-z,_.s-at),ft=!1,Ft=0;if(Dt.visible=i===2&&(_.s<150||Ct==="win"||Se),i===3&&(Dt.visible=!1),Ct==="menu")z=1.55,at=-.7,B=0;else if(Ct==="win"){ft=!0;let fn=l(($e-2.5)*2.2,0,1),ms=fn*fn*(3-2*fn);Dt.visible=i===2&&fn>0,z=-1.2,at=_.s-.55,yt=h(-2.7,.12,ms),B=0}else Se&&(ft=!0,Ot=1.95,at=xe,Dt.userData.x=z=h(Dt.userData.x||0,_.x*.5,1-Math.exp(-2*c)),yt=wu(xe)+Math.abs(Math.sin(xe/2.3*Math.PI))*.4,B=Math.sin(xe/2.3*Math.PI)*.1,Ft=-.1);be.visible=ft,Jt.visible=!ft,Dt.scale.setScalar(Ot),Dt.position.set(z,yt+(ft?0:Math.abs(Math.sin(se*5))*.06),-at),Dt.rotation.set(Ft,B,Se&&Ct==="play"?Math.cos(xe/2.3*Math.PI)*.07:0),jt.rotation.z=Math.sin(se*3)*.1,Jt.rotation.x=.08+Math.sin(se*4)*.1,Jt.position.z=-.04-Math.max(0,Math.sin(se*4))*.12,be.position.y=Ct==="win"?.86:1.16,be.position.z=Ct==="win"?-.1-l(($e-3.2)*1.5,0,1)*.28:0,Se&&Ct==="play"&&c&&Math.random()<.1&&me(z,4,at+1.6,1,["#5f8f35"],1.2,.3,3)}zu(c),d.position.set(_.x-9,22,-_.s+(ei>.5?-9:9)),d.target.position.set(0,0,-_.s-(ei>.5?-1:5)),pt.position.z=-_.s,a("bar").style.transform=`scaleX(${l(_.s/ut,0,1)})`,Nu(),M.render(b,m)}let ll=matchMedia("(prefers-reduced-motion:reduce)").matches,Wr=0,Xr=0,fo=0,qr=0;function ku(c){if(Ct!=="play"||t.kBitti||c>.25||(Xr+=c,fo++,Xr<2))return;if(Wr=Xr/fo,Xr=fo=0,qr){if(Wr>qr*.9){t.oran=t.oranE,t.kBitti=!0,E();return}qr=0}let x=Math.min(devicePixelRatio||1,t.oran||2);Wr>1/45&&x>1.25&&(t.oranE=x,t.oran=Math.max(1.25,x-.4),qr=Wr,E())}let po=0,mo=0;function hl(c){if(o)return;requestAnimationFrame(hl);let x=(c-po)/1e3||0,v=Math.min(.05,x);if(po=c,ku(x),!window.__manual){if(Ct!=="pause")if(Gi>0)Gi-=v;else for(mo+=v;mo>=1/120;)jc(1/120),mo-=1/120;Mu(),cl(Ct==="pause"?0:v)}}co(an),no(),Rr(),Vi();{let c=[];b.traverse(v=>{v.frustumCulled&&(c.push(v),v.frustumCulled=!1)});let x=[];b.traverse(v=>{v.visible||(x.push(v),v.visible=!0)}),M.render(b,m);for(let v of c)v.frustumCulled=!0;for(let v of x)v.visible=!1}return Dr(),po=performance.now(),requestAnimationFrame(hl),window.__k={LV:i,loks:Xn,raf:_t,kay:gt,ZEM:Rt,floorAt:qn,bells:ze,CHASE:Et,oldur:()=>{_.inv=0,_.shield=!1,Cr()},dols:Rn,awns:An,tabs:gi,key:Pe,TZ:Dt,cam:m,scene:b,goat:nt,DE:Oe,A:mt,peps:hn,setMode:co,P:_,inp:Yt,step:jc,draw:cl,start:Dr,get:()=>({mode:Ct,chase:Se,cs:xe,deaths:vi,got:ni,broke:ki,time:fs,dead:Ye,cp:Mi}),setCp:c=>{Mi=c,Rr()},crates:Ht,geese:Mt,thorns:Gt,plats:Nt,simits:Ce,seg:Pt,R:M},()=>{o=!0,Ct="kapali",Ar(),s.abort(),clearTimeout(ao),un&&un.disconnect(),b.traverse(c=>{c.geometry&&c.geometry.dispose()}),M.dispose(),M.forceContextLoss()}}var Re="#2a1830",lu="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.2L12 17.9l-6.4 3.6L7 14.3l-5.3-5 7.2-.9z",Ni=[{ad:"Köy",x:112,y:655},{ad:"Pazar",x:276,y:545},{ad:"Teyzenin evi",x:112,y:432},{ad:"Yayla",x:272,y:322},{ad:"Düğün",x:150,y:212}],Gc="M112 655C190 660 300 625 276 545C255 470 130 515 112 432C98 360 250 395 272 322C290 262 170 280 150 212",Vc=(i,t,e,n,s)=>`<g transform="translate(${i} ${t}) scale(${e})" stroke="${Re}" stroke-width="3" stroke-linejoin="round"><path d="M-22 -28h44v30h-44z" fill="${n}"/><path d="M-30 -26L0 -52L30 -26Z" fill="${s}"/><path d="M-6 -16h12v18h-12z" fill="#6b3d22"/><path d="M-18 -20h9v9h-9zM9 -20h9v9h-9z" fill="#58b8ee" stroke-width="2"/></g>`,Tr=(i,t,e)=>`<path d="M${i} ${t-e}Q${i+13} ${t-e*.4} ${i} ${t-6}Q${i-13} ${t-e*.4} ${i} ${t-e}Z" fill="#3f8f5f" stroke="${Re}" stroke-width="3"/><path d="M${i} ${t-8}V${t+3}" stroke="${Re}" stroke-width="5"/>`,Hc=(i,t,e,n)=>`<g transform="translate(${i} ${t}) scale(${n})" stroke="${Re}" stroke-width="3"><path d="M-27 -14V10M27 -14V10"/><path d="M-30 -2h60v13h-60z" fill="#a9713f"/>${[0,1,2,3,4].map(s=>`<path d="M${-30+s*12} -30h12l${((s-2)*1.6+1.6).toFixed(1)} 16a6 6 0 0 1 -13.5 0z" fill="${s%2?"#fff3df":e}" stroke-width="2"/>`).join("")}${[[-16,"#e0452c"],[-4,"#f0a02c"],[8,"#6aa83a"],[19,"#e0452c"]].map(([s,r])=>`<circle cx="${s}" cy="-6" r="6" fill="${r}" stroke-width="2"/>`).join("")}</g>`,Wc=(i,t,e,n)=>`<path d="M${i-e} ${t}L${i} ${t-n}L${i+e} ${t}Z" fill="#8a9fb5" stroke="${Re}" stroke-width="3" stroke-linejoin="round"/><path d="M${i-e*.36} ${t-n*.64}L${i} ${t-n}L${i+e*.36} ${t-n*.64}L${i+e*.14} ${t-n*.54}L${i} ${t-n*.68}L${i-e*.16} ${t-n*.52}Z" fill="#fff" stroke="${Re}" stroke-width="3" stroke-linejoin="round"/>`,Ys=(i,t)=>`<path d="${i}" fill="${t}" stroke="${Re}" stroke-width="3"/>`;function qg(i,t){let e=Ni[i],n=t.tur,s={bitti:"#ffc531",sirada:"#ff5a5f",kilit:"#b9a98f"}[n],r=e.ad.length*9.6+26,o=t.yildiz.filter(Boolean).length;return`<g class="dg ${n}" data-b="${i+1}" role="button" tabindex="0" aria-label="${i+1}. bölüm ${e.ad}, ${n==="kilit"?"kilitli":o+" yıldız"}" transform="translate(${e.x} ${e.y})">${n==="sirada"?'<circle class="hal" r="49" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 8"/>':""}<circle r="52" fill="transparent"/><ellipse cy="9" rx="38" ry="34" fill="${Re}"/><g class="ic"><circle r="36" fill="${s}" stroke="${Re}" stroke-width="5"/><path d="M-24 -12A27 27 0 0 1 12 -24" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>${n==="kilit"?`<path d="M-8 -4V-10a8 8 0 0 1 16 0V-4" fill="none" stroke="${Re}" stroke-width="5"/><rect x="-14" y="-5" width="28" height="21" rx="4" fill="#fff3d6" stroke="${Re}" stroke-width="4"/><circle cy="5" r="3.5" fill="${Re}"/>`:`<text y="14" font-size="40" fill="${n==="sirada"?"#fff":Re}" text-anchor="middle">${i+1}</text>`}</g><rect x="${-r/2}" y="46" width="${r}" height="27" rx="13" fill="#fff3d6" stroke="${Re}" stroke-width="3"/><text y="65" font-size="16" fill="${Re}" text-anchor="middle">${e.ad}</text>${n==="kilit"?"":[0,1,2].map(a=>`<path transform="translate(${-39+a*27} ${a===1?-68:-62}) scale(1.05)" d="${lu}" fill="${a<o?"#ffc531":"#e8dcc0"}" stroke="${Re}" stroke-width="2.4" stroke-linejoin="round"/>`).join("")}</g>`}function hu(i,t,e,n){let s=Ni[t],r=s.x>200,o=s.x+(r?62:-62),a=s.y-25;return`<svg viewBox="0 0 390 760" xmlns="http://www.w3.org/2000/svg"><rect width="390" height="230" fill="#f08a6a"/><circle cx="318" cy="150" r="46" fill="#ffd98a"/>
${Ys("M-3 190Q100 130 210 170T393 160V340H-3Z","#c9657a")}${Ys("M-3 300Q120 235 230 275T393 250V470H-3Z","#cfe3ea")}${Wc(50,320,62,92)}${Wc(350,312,46,66)}${Wc(116,338,44,60)}${Ys("M-3 395Q110 350 220 385T393 365V600H-3Z","#f2b8a0")}${Ys("M-3 520Q130 470 250 495T393 470V700H-3Z","#ecc983")}${Ys("M-3 620Q120 590 220 615T393 630V763H-3Z","#79ab48")}${Ys("M393 668Q300 660 262 700T180 763H250Q290 720 393 712Z","#3fb0cf")}
${Vc(36,642,.95,"#fff3df","#c9502f")}${Tr(64,742,46)}${Tr(26,730,54)}${Tr(352,655,44)}${Hc(50,560,"#d63d3d",.95)}${Hc(140,578,"#1f8f8a",.8)}${Hc(352,612,"#7a4fb0",.82)}${Vc(212,462,1.35,"#f7d6e0","#c42a6e")}${Tr(350,445,52)}${Tr(322,452,40)}${Vc(255,215,.9,"#fff","#e7a020")}
${Array.from({length:15},(l,h)=>`<path d="M${20+h*25} ${(166-Math.abs(h-7)*2.2).toFixed(1)}h14l-7 15z" fill="${["#d63d3d","#f4d03f","#1f8f8a","#fff"][h%4]}" stroke="${Re}" stroke-width="2"/>`).join("")}
<path d="${Gc}" fill="none" stroke="${Re}" stroke-width="22" stroke-linecap="round"/><path d="${Gc}" fill="none" stroke="#fff3d6" stroke-width="14" stroke-linecap="round"/><path d="${Gc}" fill="none" stroke="#d9a860" stroke-width="4" stroke-dasharray="2 13" stroke-linecap="round"/>
${Ni.map((l,h)=>qg(h,i(h))).join("")}
<g class="kc" transform="translate(${o} ${a})" pointer-events="none"><clipPath id="kc"><circle r="27"/></clipPath><circle r="31" fill="${Re}"/><image href="icon-192.png" x="-29" y="-29" width="58" height="58" clip-path="url(#kc)"/><path d="${r?"M-30 10L-40 18L-22 23Z":"M30 10L40 18L22 23Z"}" fill="${Re}"/></g>
<text x="195" y="66" font-size="48" text-anchor="middle" fill="#ffdf3d" stroke="${Re}" stroke-width="13" paint-order="stroke" stroke-linejoin="round" transform="rotate(-3 195 60)">KEÇİ KAÇTI!</text>
<g transform="translate(12 90)" role="img" aria-label="${e} yıldız"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${Re}" stroke-width="3"/><path transform="translate(7 7)" d="${lu}" fill="#ffc531" stroke="${Re}" stroke-width="2"/><text x="56" y="25" font-size="17" text-anchor="middle" fill="${Re}">${e}/15</text></g>
<g transform="translate(294 90)" role="img" aria-label="Amcanın eşyalarından ${n} tanesi bulundu"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${Re}" stroke-width="3"/><path d="M12 8h18l3 22h-9l-3-13l-3 13h-9z" fill="#3f5fa8" stroke="${Re}" stroke-width="2"/><text x="58" y="25" font-size="17" text-anchor="middle" fill="${Re}">${n}/5</text></g></svg>`}var gn=i=>document.getElementById(i),du=3,Ya={AC:null,sessiz:!1},Yg=gn("oyun").innerHTML,$a=null,Za={};var uu,Xc=!1;try{let i=JSON.parse(localStorage.keci_ilerleme||"{}");i&&typeof i=="object"&&(Za=i)}catch{}var Er=i=>{let t=Za[i]||{};return{yildiz:Array.isArray(t.yildiz)?t.yildiz:[0,0,0],esya:!!t.esya,sure:+t.sure||0}},pu=i=>!!Er(i).yildiz[0],Ja=i=>i<=du&&(i===1||pu(i-1)||typeof DENEME<"u"&&i===3);function $g(i,t){let e=Er(i),n=e.sure;Za[i]={yildiz:t.yildiz.map((s,r)=>s||e.yildiz[r]?1:0),esya:t.esya||e.esya,sure:n?Math.min(n,t.sure):t.sure};try{localStorage.keci_ilerleme=JSON.stringify(Za)}catch{}return n}function Yc(i){let t=gn("msj");t.textContent=i,t.className="on",clearTimeout(uu),uu=setTimeout(()=>t.className="",2200)}function mu(i){try{localStorage.keci_mod=i?"rahat":"klasik"}catch{}for(let t of gn("harita").querySelectorAll("[data-m]"))t.setAttribute("aria-pressed",String(t.dataset.m==="r"===i))}function Zg(){let i=0,t=0,e=0;for(let r=1;r<=5;r++)i+=Er(r).yildiz.filter(Boolean).length,Er(r).esya&&t++,Ja(r)&&(e=r-1);gn("hs").innerHTML=hu(r=>({tur:Ja(r+1)?pu(r+1)?"bitti":"sirada":"kilit",yildiz:Er(r+1).yildiz}),e,i,t);for(let r of gn("hs").querySelectorAll(".dg"))r.onclick=()=>fu(+r.dataset.b),r.onkeydown=o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),fu(+r.dataset.b))};let n=!1;try{n=localStorage.keci_mod==="klasik"}catch{}mu(!n);let s=gn("harita");s.scrollTop=Math.max(0,s.scrollHeight*Ni[e].y/760-s.clientHeight*.6)}function fu(i){Ja(i)?_u(i):Yc(i>du?Ni[i-1].ad+" yakında geliyor":"Önce "+Ni[i-2].ad+" bölümünü bitir")}function gu(){$a&&($a(),$a=null),gn("oyun").innerHTML=Yg}function _u(i){if(!Xc){Xc=!0;try{Ya.AC=Ya.AC||new(window.AudioContext||window.webkitAudioContext),Ya.AC.resume()}catch{}gn("yad").textContent=i+". bölüm: "+Ni[i-1].ad,gn("yuk").hidden=!1,setTimeout(()=>{try{gu(),gn("oyun").hidden=!1,gn("harita").hidden=!0,$a=cu(i,Ya,{kaydet:$g,gec:_u,harita:qc,acik:Ja})}catch(t){console.error(t),qc(),Yc("Bölüm açılamadı, tekrar dene")}gn("yuk").hidden=!0,Xc=!1},60)}}function qc(){gu(),gn("oyun").hidden=!0,gn("harita").hidden=!1,Zg()}for(let i of gn("harita").querySelectorAll("[data-m]"))i.onclick=()=>{mu(i.dataset.m==="r"),Yc(i.dataset.m==="r"?"Keçi kendi koşar ve toslar":"Koşmak, toslamak ve zıplamak sende")};for(let i of["contextmenu","gesturestart"])document.addEventListener(i,t=>t.preventDefault());qc();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
