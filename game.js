(()=>{var Kh=0,Rc=1,jh=2;var th=1,Zo=2,Jn=3,yi=0,rn=1,jn=2;var gi=0,_s=1,Cc=2,Pc=3,Ic=4,Qh=5,Oi=100,tu=101,eu=102,Lc=103,Dc=104,nu=200,iu=201,su=202,ru=203,ho=204,uo=205,au=206,ou=207,cu=208,lu=209,hu=210,uu=211,fu=212,du=213,pu=214,mu=0,gu=1,_u=2,Hr=3,xu=4,yu=5,vu=6,Mu=7,Jo=0,bu=1,Su=2,_i=0,wu=1,Eu=2,Tu=3,Au=4,Ru=5,Cu=6;var eh=300,vs=301,Ms=302,fo=303,po=304,pa=306,mo=1e3,In=1001,go=1002,ln=1003,Uc=1004;var La=1005;var wn=1006,Pu=1007;var qs=1008;var xi=1009,Iu=1010,Lu=1011,Ko=1012,nh=1013,pi=1014,mi=1015,Ys=1016,ih=1017,sh=1018,Bi=1020,Du=1021,Ln=1023,Uu=1024,Nu=1025,zi=1026,bs=1027,Ou=1028,rh=1029,Fu=1030,ah=1031,oh=1033,Da=33776,Ua=33777,Na=33778,Oa=33779,Nc=35840,Oc=35841,Fc=35842,Bc=35843,ch=36196,zc=37492,kc=37496,Vc=37808,Gc=37809,Hc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,$c=37815,Zc=37816,Jc=37817,Kc=37818,jc=37819,Qc=37820,tl=37821,Fa=36492,el=36494,nl=36495,Bu=36283,il=36284,sl=36285,rl=36286;var Wr=2300,Xr=2301,Ba=2302,al=2400,ol=2401,cl=2402;var lh=3e3,ki=3001,zu=3200,ku=3201,hh=0,Vu=1,En="",Qe="srgb",ti="srgb-linear",jo="display-p3",ma="display-p3-linear",qr="linear",Pe="srgb",Yr="rec709",$r="p3";var Ki=7680;var ll=519,Gu=512,Hu=513,Wu=514,uh=515,Xu=516,qu=517,Yu=518,$u=519,hl=35044;var ul="300 es",_o=1035,Qn=2e3,Zr=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var za=Math.PI/180,xo=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function pn(i,t,e){return Math.max(t,Math.min(e,i))}function Zu(i,t){return(i%t+t)%t}function ka(i,t,e){return(1-e)*i+e*t}function fl(i){return(i&i-1)===0&&i!==0}function yo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],g=n[5],x=n[8],y=s[0],m=s[3],d=s[6],E=s[1],v=s[4],R=s[7],B=s[2],C=s[5],D=s[8];return r[0]=o*y+a*E+c*B,r[3]=o*m+a*v+c*C,r[6]=o*d+a*R+c*D,r[1]=l*y+h*E+p*B,r[4]=l*m+h*v+p*C,r[7]=l*d+h*R+p*D,r[2]=u*y+g*E+x*B,r[5]=u*m+g*v+x*C,r[8]=u*d+g*R+x*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,g=l*r-o*c,x=e*p+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=p*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=g*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Va=new le;function fh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){let i=Jr("canvas");return i.style.display="block",i}var dl={};function Ws(i){i in dl||(dl[i]=!0,console.warn(i))}var pl=new le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ml=new le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),yr={[ti]:{transfer:qr,primaries:Yr,toReference:i=>i,fromReference:i=>i},[Qe]:{transfer:Pe,primaries:Yr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ma]:{transfer:qr,primaries:$r,toReference:i=>i.applyMatrix3(ml),fromReference:i=>i.applyMatrix3(pl)},[jo]:{transfer:Pe,primaries:$r,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ml),fromReference:i=>i.applyMatrix3(pl).convertLinearToSRGB()}},Ku=new Set([ti,ma]),Me={enabled:!0,_workingColorSpace:ti,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ku.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=yr[t].toReference,s=yr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return yr[i].primaries},getTransfer:function(i){return i===En?qr:yr[i].transfer}};function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,Kr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=Jr("canvas")),ji.width=t.width,ji.height=t.height;let n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ju=0,jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=ir(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ha(s[o].image)):r.push(Ha(s[o]))}else r=Ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qu=0,Dn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=wn,o=qs,a=Ln,c=xi,l=i.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ir(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ki?Qe:En),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mo:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mo:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qe?ki:lh}set encoding(t){Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ki?Qe:En}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=eh;Dn.DEFAULT_ANISOTROPY=1;var Ke=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],g=c[5],x=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,R=(g+1)/2,B=(d+1)/2,C=(h+u)/4,D=(p+y)/4,Z=(x+m)/4;return v>R&&v>B?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=D/n):R>B?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=C/s,r=Z/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=D/r,s=Z/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-x)*(m-x)+(p-y)*(p-y)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(p-y)/E,this.z=(u-h)/E,this.w=Math.acos((l+g+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Ws("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ki?Qe:En),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new jr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mo=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],g=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=u,t[e+1]=g,t[e+2]=x,t[e+3]=y;return}if(p!==y||c!==u||l!==g||h!==x){let m=1-a,d=c*u+l*g+h*x+p*y,E=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let B=Math.sqrt(v),C=Math.atan2(B,d*E);m=Math.sin(m*C)/B,a=Math.sin(a*C)/B}let R=a*E;if(c=c*m+u*R,l=l*m+g*R,h=h*m+x*R,p=p*m+y*R,m===1-a){let B=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=B,l*=B,h*=B,p*=B}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*p+c*g-l*u,t[e+1]=c*x+h*u+l*p-a*g,t[e+2]=l*x+h*g+a*u-c*p,t[e+3]=h*x-a*p-c*u-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p-u*g*x;break;case"YXZ":this._x=u*h*p+l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p+u*g*x;break;case"ZXY":this._x=u*h*p-l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p-u*g*x;break;case"ZYX":this._x=u*h*p-l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p+u*g*x;break;case"YZX":this._x=u*h*p+l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p-u*g*x;break;case"XZY":this._x=u*h*p-l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p+u*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),p=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*p+this._w*u,this._x=n*p+this._x*u,this._y=s*p+this._y*u,this._z=r*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wa=new Y,gl=new Vn,ni=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),Mr.subVectors(this.max,Bs),Qi.subVectors(t.a,Bs),ts.subVectors(t.b,Bs),es.subVectors(t.c,Bs),li.subVectors(ts,Qi),hi.subVectors(es,ts),Ii.subVectors(Qi,es);let e=[0,-li.z,li.y,0,-hi.z,hi.y,0,-Ii.z,Ii.y,li.z,0,-li.x,hi.z,0,-hi.x,Ii.z,0,-Ii.x,-li.y,li.x,0,-hi.y,hi.x,0,-Ii.y,Ii.x,0];return!Xa(e,Qi,ts,es,Mr)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,Qi,ts,es,Mr))?!1:(br.crossVectors(li,hi),e=[br.x,br.y,br.z],Xa(e,Qi,ts,es,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Rn=new Y,vr=new ni,Qi=new Y,ts=new Y,es=new Y,li=new Y,hi=new Y,Ii=new Y,Bs=new Y,Mr=new Y,br=new Y,Li=new Y;function Xa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);let a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var tf=new ni,zs=new Y,qa=new Y,Vi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(qa)),this.expandByPoint(zs.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new Y,Ya=new Y,Sr=new Y,ui=new Y,$a=new Y,wr=new Y,Za=new Y,bo=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ya.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(Ya);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sr),a=ui.dot(this.direction),c=-ui.dot(Sr),l=ui.lengthSq(),h=Math.abs(1-o*o),p,u,g,x;if(h>0)if(p=o*c-a,u=o*a-c,x=r*h,p>=0)if(u>=-x)if(u<=x){let y=1/h;p*=y,u*=y,g=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;else u<=-x?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ya).addScaledVector(Sr,u),g}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){$a.subVectors(e,t),wr.subVectors(n,t),Za.crossVectors($a,wr);let o=this.direction.dot(Za),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);let c=a*this.direction.dot(wr.crossVectors(ui,wr));if(c<0)return null;let l=a*this.direction.dot($a.cross(ui));if(l<0||c+l>o)return null;let h=-a*ui.dot(Za);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(t,e,n,s,r,o,a,c,l,h,p,u,g,x,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,g,x,y,m)}set(t,e,n,s,r,o,a,c,l,h,p,u,g,x,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=p,d[14]=u,d[3]=g,d[7]=x,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,g=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=g+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+g*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,g=c*p,x=l*h,y=l*p;e[0]=u+y*a,e[4]=x*a-g,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=y+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,g=c*p,x=l*h,y=l*p;e[0]=u-y*a,e[4]=-o*p,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,g=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=x*l-g,e[8]=u*l+y,e[1]=c*p,e[5]=y*l+u,e[9]=g*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,g=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=y-u*p,e[8]=x*p+g,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*p+x,e[10]=u-y*p}else if(t.order==="XZY"){let u=o*c,g=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+y,e[5]=o*h,e[9]=g*p-x,e[2]=x*p-g,e[6]=a*h,e[10]=y*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ef,t,nf)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),fi.crossVectors(n,gn),fi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),fi.crossVectors(n,gn)),fi.normalize(),Er.crossVectors(gn,fi),s[0]=fi.x,s[4]=Er.x,s[8]=gn.x,s[1]=fi.y,s[5]=Er.y,s[9]=gn.y,s[2]=fi.z,s[6]=Er.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],g=n[13],x=n[2],y=n[6],m=n[10],d=n[14],E=n[3],v=n[7],R=n[11],B=n[15],C=s[0],D=s[4],Z=s[8],b=s[12],T=s[1],N=s[5],P=s[9],st=s[13],O=s[2],V=s[6],H=s[10],rt=s[14],at=s[3],it=s[7],ot=s[11],ut=s[15];return r[0]=o*C+a*T+c*O+l*at,r[4]=o*D+a*N+c*V+l*it,r[8]=o*Z+a*P+c*H+l*ot,r[12]=o*b+a*st+c*rt+l*ut,r[1]=h*C+p*T+u*O+g*at,r[5]=h*D+p*N+u*V+g*it,r[9]=h*Z+p*P+u*H+g*ot,r[13]=h*b+p*st+u*rt+g*ut,r[2]=x*C+y*T+m*O+d*at,r[6]=x*D+y*N+m*V+d*it,r[10]=x*Z+y*P+m*H+d*ot,r[14]=x*b+y*st+m*rt+d*ut,r[3]=E*C+v*T+R*O+B*at,r[7]=E*D+v*N+R*V+B*it,r[11]=E*Z+v*P+R*H+B*ot,r[15]=E*b+v*st+R*rt+B*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],g=t[14],x=t[3],y=t[7],m=t[11],d=t[15];return x*(+r*c*p-s*l*p-r*a*u+n*l*u+s*a*g-n*c*g)+y*(+e*c*g-e*l*u+r*o*u-s*o*g+s*l*h-r*c*h)+m*(+e*l*p-e*a*g-r*o*p+n*o*g+r*a*h-n*l*h)+d*(-s*a*h-e*c*p+e*a*u+s*o*p-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],g=t[11],x=t[12],y=t[13],m=t[14],d=t[15],E=p*m*l-y*u*l+y*c*g-a*m*g-p*c*d+a*u*d,v=x*u*l-h*m*l-x*c*g+o*m*g+h*c*d-o*u*d,R=h*y*l-x*p*l+x*a*g-o*y*g-h*a*d+o*p*d,B=x*p*c-h*y*c-x*a*u+o*y*u+h*a*m-o*p*m,C=e*E+n*v+s*R+r*B;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=E*D,t[1]=(y*u*r-p*m*r-y*s*g+n*m*g+p*s*d-n*u*d)*D,t[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*d+n*c*d)*D,t[3]=(p*c*r-a*u*r-p*s*l+n*u*l+a*s*g-n*c*g)*D,t[4]=v*D,t[5]=(h*m*r-x*u*r+x*s*g-e*m*g-h*s*d+e*u*d)*D,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*d-e*c*d)*D,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*g+e*c*g)*D,t[8]=R*D,t[9]=(x*p*r-h*y*r-x*n*g+e*y*g+h*n*d-e*p*d)*D,t[10]=(o*y*r-x*a*r+x*n*l-e*y*l-o*n*d+e*a*d)*D,t[11]=(h*a*r-o*p*r-h*n*l+e*p*l+o*n*g-e*a*g)*D,t[12]=B*D,t[13]=(h*y*s-x*p*s+x*n*u-e*y*u-h*n*m+e*p*m)*D,t[14]=(x*a*s-o*y*s-x*n*c+e*y*c+o*n*m-e*a*m)*D,t[15]=(o*p*s-h*a*s+h*n*c-e*p*c-o*n*u+e*a*u)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,g=r*h,x=r*p,y=o*h,m=o*p,d=a*p,E=c*l,v=c*h,R=c*p,B=n.x,C=n.y,D=n.z;return s[0]=(1-(y+d))*B,s[1]=(g+R)*B,s[2]=(x-v)*B,s[3]=0,s[4]=(g-R)*C,s[5]=(1-(u+d))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(x+v)*D,s[9]=(m-E)*D,s[10]=(1-(u+y))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let l=1/r,h=1/o,p=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=p,Cn.elements[9]*=p,Cn.elements[10]*=p,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),g,x;if(a===Qn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn){let c=this.elements,l=1/(e-t),h=1/(n-s),p=1/(o-r),u=(e+t)*l,g=(n+s)*h,x,y;if(a===Qn)x=(o+r)*p,y=-2*p;else if(a===Zr)x=r*p,y=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new Y,Cn=new Fe,ef=new Y(0,0,0),nf=new Y(1,1,1),fi=new Y,Er=new Y,gn=new Y,_l=new Fe,xl=new Vn,Ss=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _l.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xl.setFromEuler(this),this.setFromQuaternion(xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ss.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sf=0,yl=new Y,is=new Vn,Yn=new Fe,Tr=new Y,ks=new Y,rf=new Y,af=new Vn,vl=new Y(1,0,0),Ml=new Y(0,1,0),bl=new Y(0,0,1),of={type:"added"},cf={type:"removed"},en=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Ss,n=new Vn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new le}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,e){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(ks,Tr,this.up):Yn.lookAt(Tr,ks,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Yn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(of)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};en.DEFAULT_UP=new Y(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new Y,$n=new Y,Ja=new Y,Zn=new Y,ss=new Y,rs=new Y,Sl=new Y,Ka=new Y,ja=new Y,Qa=new Y,Ar=!1,ps=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),$n.subVectors(n,e),Ja.subVectors(t,e);let o=Pn.dot(Pn),a=Pn.dot($n),c=Pn.dot(Ja),l=$n.dot($n),h=$n.dot(Ja),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,g=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getUV(t,e,n,s,r,o,a,c){return Ar===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ar=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(o,Zn.y),c.addScaledVector(a,Zn.z),c)}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),$n.subVectors(t,e),Pn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Pn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Ar===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ar=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ss.subVectors(s,n),rs.subVectors(r,n),Ka.subVectors(t,n);let c=ss.dot(Ka),l=rs.dot(Ka);if(c<=0&&l<=0)return e.copy(n);ja.subVectors(t,s);let h=ss.dot(ja),p=rs.dot(ja);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ss,o);Qa.subVectors(t,r);let g=ss.dot(Qa),x=rs.dot(Qa);if(x>=0&&g<=x)return e.copy(r);let y=g*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(rs,a);let m=h*x-g*p;if(m<=0&&p-h>=0&&g-x>=0)return Sl.subVectors(r,s),a=(p-h)/(p-h+(g-x)),e.copy(s).addScaledVector(Sl,a);let d=1/(m+y+u);return o=y*d,a=u*d,e.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function to(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Zu(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=to(o,r,t+1/3),this.g=to(o,r,t),this.b=to(o,r,t-1/3)}return Me.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=Ga(t.r),this.g=Ga(t.g),this.b=Ga(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Me.fromWorkingColorSpace(sn.copy(this),t),Math.round(pn(sn.r*255,0,255))*65536+Math.round(pn(sn.g*255,0,255))*256+Math.round(pn(sn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Qe){Me.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Rr);let n=ka(di.h,Rr.h,e),s=ka(di.s,Rr.s,e),r=ka(di.l,Rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new he;he.NAMES=dh;var lf=0,Gi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=_s,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ii=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new Y,Cr=new fe,tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hl&&(t.usage=this.usage),t}};var ea=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var hf=0,Sn=new Fe,eo=new en,as=new Y,_n=new ni,Vs=new ni,Je=new Y,mn=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fh(t)?na:ea)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return eo.lookAt(t),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ie(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(_n.min,Vs.min),_n.expandByPoint(Je),Je.addVectors(_n.max,Vs.max),_n.expandByPoint(Je)):(_n.expandByPoint(Vs.min),_n.expandByPoint(Vs.max))}_n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Je.fromBufferAttribute(a,l),c&&(as.fromBufferAttribute(t,l),Je.add(as)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new Y,h[T]=new Y;let p=new Y,u=new Y,g=new Y,x=new fe,y=new fe,m=new fe,d=new Y,E=new Y;function v(T,N,P){p.fromArray(s,T*3),u.fromArray(s,N*3),g.fromArray(s,P*3),x.fromArray(o,T*2),y.fromArray(o,N*2),m.fromArray(o,P*2),u.sub(p),g.sub(p),y.sub(x),m.sub(x);let st=1/(y.x*m.y-m.x*y.y);isFinite(st)&&(d.copy(u).multiplyScalar(m.y).addScaledVector(g,-y.y).multiplyScalar(st),E.copy(g).multiplyScalar(y.x).addScaledVector(u,-m.x).multiplyScalar(st),l[T].add(d),l[N].add(d),l[P].add(d),h[T].add(E),h[N].add(E),h[P].add(E))}let R=this.groups;R.length===0&&(R=[{start:0,count:n.length}]);for(let T=0,N=R.length;T<N;++T){let P=R[T],st=P.start,O=P.count;for(let V=st,H=st+O;V<H;V+=3)v(n[V+0],n[V+1],n[V+2])}let B=new Y,C=new Y,D=new Y,Z=new Y;function b(T){D.fromArray(r,T*3),Z.copy(D);let N=l[T];B.copy(N),B.sub(D.multiplyScalar(D.dot(N))).normalize(),C.crossVectors(Z,N);let st=C.dot(h[T])<0?-1:1;c[T*4]=B.x,c[T*4+1]=B.y,c[T*4+2]=B.z,c[T*4+3]=st}for(let T=0,N=R.length;T<N;++T){let P=R[T],st=P.start,O=P.count;for(let V=st,H=st+O;V<H;V+=3)b(n[V+0]),b(n[V+1]),b(n[V+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,h=new Y,p=new Y;if(t)for(let u=0,g=t.count;u<g;u+=3){let x=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),g=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?g=c[y]*a.data.stride+a.offset:g=c[y]*h;for(let d=0;d<h;d++)u[x++]=l[g++]}return new tn(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],g=t(u,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let g=l[p];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,g=p.length;u<g;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wl=new Fe,Di=new bo,Pr=new Vi,El=new Y,os=new Y,cs=new Y,ls=new Y,no=new Y,Ir=new Y,Lr=new fe,Dr=new fe,Ur=new fe,Tl=new Y,Al=new Y,Rl=new Y,Nr=new Y,Or=new Y,Oe=class extends en{constructor(t=new mn,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(no.fromBufferAttribute(p,t),o?Ir.addScaledVector(no,h):Ir.addScaledVector(no.sub(e),h))}e.add(Ir)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Pr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Pr,El)===null||Di.origin.distanceToSquared(El)>(t.far-t.near)**2))&&(wl.copy(r).invert(),Di.copy(t.ray).applyMatrix4(wl),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let m=u[x],d=o[m.materialIndex],E=Math.max(m.start,g.start),v=Math.min(a.count,Math.min(m.start+m.count,g.start+g.count));for(let R=E,B=v;R<B;R+=3){let C=a.getX(R),D=a.getX(R+1),Z=a.getX(R+2);s=Fr(this,d,t,n,l,h,p,C,D,Z),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let m=x,d=y;m<d;m+=3){let E=a.getX(m),v=a.getX(m+1),R=a.getX(m+2);s=Fr(this,o,t,n,l,h,p,E,v,R),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let m=u[x],d=o[m.materialIndex],E=Math.max(m.start,g.start),v=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let R=E,B=v;R<B;R+=3){let C=R,D=R+1,Z=R+2;s=Fr(this,d,t,n,l,h,p,C,D,Z),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(c.count,g.start+g.count);for(let m=x,d=y;m<d;m+=3){let E=m,v=m+1,R=m+2;s=Fr(this,o,t,n,l,h,p,E,v,R),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function uf(i,t,e,n,s,r,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===yi,a),c===null)return null;Or.copy(a),Or.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Or);return l<e.near||l>e.far?null:{distance:l,point:Or.clone(),object:i}}function Fr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,os),i.getVertexPosition(c,cs),i.getVertexPosition(l,ls);let h=uf(i,t,e,n,os,cs,ls,Nr);if(h){s&&(Lr.fromBufferAttribute(s,a),Dr.fromBufferAttribute(s,c),Ur.fromBufferAttribute(s,l),h.uv=ps.getInterpolation(Nr,os,cs,ls,Lr,Dr,Ur,new fe)),r&&(Lr.fromBufferAttribute(r,a),Dr.fromBufferAttribute(r,c),Ur.fromBufferAttribute(r,l),h.uv1=ps.getInterpolation(Nr,os,cs,ls,Lr,Dr,Ur,new fe),h.uv2=h.uv1),o&&(Tl.fromBufferAttribute(o,a),Al.fromBufferAttribute(o,c),Rl.fromBufferAttribute(o,l),h.normal=ps.getInterpolation(Nr,os,cs,ls,Tl,Al,Rl,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new Y,materialIndex:0};ps.getNormal(os,cs,ls,p.normal),h.face=p}return h}var Hi=class i extends mn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(p,2));function x(y,m,d,E,v,R,B,C,D,Z,b){let T=R/D,N=B/Z,P=R/2,st=B/2,O=C/2,V=D+1,H=Z+1,rt=0,at=0,it=new Y;for(let ot=0;ot<H;ot++){let ut=ot*N-st;for(let Mt=0;Mt<V;Mt++){let et=Mt*T-P;it[y]=et*E,it[m]=ut*v,it[d]=O,l.push(it.x,it.y,it.z),it[y]=0,it[m]=0,it[d]=C>0?1:-1,h.push(it.x,it.y,it.z),p.push(Mt/D),p.push(1-ot/Z),rt+=1}}for(let ot=0;ot<Z;ot++)for(let ut=0;ut<D;ut++){let Mt=u+ut+V*ot,et=u+ut+V*(ot+1),ft=u+(ut+1)+V*(ot+1),Tt=u+(ut+1)+V*ot;c.push(Mt,et,Tt),c.push(et,ft,Tt),at+=6}a.addGroup(g,at,b),g+=at,u+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function ff(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){return i.getRenderTarget()===null?i.outputColorSpace:Me.workingColorSpace}var df={clone:ws,merge:cn},pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=ff(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ia=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hn=class extends ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(za*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,So=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new hn(hs,us,t,e);r.layers=this.layers,this.add(r);let o=new hn(hs,us,t,e);o.layers=this.layers,this.add(o);let a=new hn(hs,us,t,e);a.layers=this.layers,this.add(a);let c=new hn(hs,us,t,e);c.layers=this.layers,this.add(c);let l=new hn(hs,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(p,u,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},sa=class extends Dn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wo=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Ws("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ki?Qe:En),this.texture=new sa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:gi});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===qs&&(e.minFilter=wn),new So(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},io=new Y,gf=new Y,_f=new le,Kn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=io.subVectors(n,e).cross(gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(io),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_f.getNormalMatrix(t),s=this.coplanarPoint(io).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Vi,Br=new Y,$s=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],p=s[6],u=s[7],g=s[8],x=s[9],y=s[10],m=s[11],d=s[12],E=s[13],v=s[14],R=s[15];if(n[0].setComponents(c-r,u-l,m-g,R-d).normalize(),n[1].setComponents(c+r,u+l,m+g,R+d).normalize(),n[2].setComponents(c+o,u+h,m+x,R+E).normalize(),n[3].setComponents(c-o,u-h,m-x,R-E).normalize(),n[4].setComponents(c-a,u-p,m-y,R-v).normalize(),e===Qn)n[5].setComponents(c+a,u+p,m+y,R+v).normalize();else if(e===Zr)n[5].setComponents(a,p,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xf(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let p=l.array,u=l.usage,g=p.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,p,u),l.onUploadCallback();let y;if(p instanceof Float32Array)y=i.FLOAT;else if(p instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=i.SHORT;else if(p instanceof Uint32Array)y=i.UNSIGNED_INT;else if(p instanceof Int32Array)y=i.INT;else if(p instanceof Int8Array)y=i.BYTE;else if(p instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:l.version,size:g}}function r(l,h,p){let u=h.array,g=h._updateRange,x=h.updateRanges;if(i.bindBuffer(p,l),g.count===-1&&x.length===0&&i.bufferSubData(p,0,u),x.length!==0){for(let y=0,m=x.length;y<m;y++){let d=x[y];e?i.bufferSubData(p,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):i.bufferSubData(p,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}g.count!==-1&&(e?i.bufferSubData(p,g.offset*u.BYTES_PER_ELEMENT,u,g.offset,g.count):i.bufferSubData(p,g.offset*u.BYTES_PER_ELEMENT,u.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let p=n.get(l);if(p===void 0)n.set(l,s(l,h));else if(p.version<l.version){if(p.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,l,h),p.version=l.version}}return{get:o,remove:a,update:c}}var Zs=class i extends mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,g=[],x=[],y=[],m=[];for(let d=0;d<h;d++){let E=d*u-o;for(let v=0;v<l;v++){let R=v*p-r;x.push(R,-E,0),y.push(0,0,1),m.push(v/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let v=E+l*d,R=E+l*(d+1),B=E+1+l*(d+1),C=E+1+l*d;g.push(v,R,C),g.push(R,B,C)}this.setIndex(g),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(y,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Af=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Gf=`#define PI 3.141592653589793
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
} // validated`,Hf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jf=`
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
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,id=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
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
}`,od=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ud=`uniform bool receiveShadow;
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
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_d=`PhysicalMaterial material;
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
#endif`,xd=`struct PhysicalMaterial {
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
}`,yd=`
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ed=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cd=`#if defined( USE_POINTS_UV )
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
#endif`,Pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Id=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ld=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dd=`#ifdef USE_MORPHNORMALS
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
#endif`,Ud=`#ifdef USE_MORPHTARGETS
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
#endif`,Nd=`#ifdef USE_MORPHTARGETS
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
#endif`,Od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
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
#endif`,Gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ip=`float getShadowMask() {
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
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yp=`uniform sampler2D t2D;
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Tp=`#define DISTANCE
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
}`,Ap=`#define DISTANCE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#define LAMBERT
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
}`,Np=`#define LAMBERT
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
}`,Op=`#define MATCAP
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
}`,Fp=`#define MATCAP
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
}`,Bp=`#define NORMAL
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
}`,zp=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Vp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Hp=`#define STANDARD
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
}`,Wp=`#define TOON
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
}`,Xp=`#define TOON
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
}`,qp=`uniform float size;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,$p=`#include <common>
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
}`,Zp=`uniform vec3 color;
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
}`,Jp=`uniform float rotation;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:yf,alphahash_pars_fragment:vf,alphamap_fragment:Mf,alphamap_pars_fragment:bf,alphatest_fragment:Sf,alphatest_pars_fragment:wf,aomap_fragment:Ef,aomap_pars_fragment:Tf,batching_pars_vertex:Af,batching_vertex:Rf,begin_vertex:Cf,beginnormal_vertex:Pf,bsdfs:If,iridescence_fragment:Lf,bumpmap_pars_fragment:Df,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Ff,color_fragment:Bf,color_pars_fragment:zf,color_pars_vertex:kf,color_vertex:Vf,common:Gf,cube_uv_reflection_fragment:Hf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:Xf,displacementmap_vertex:qf,emissivemap_fragment:Yf,emissivemap_pars_fragment:$f,colorspace_fragment:Zf,colorspace_pars_fragment:Jf,envmap_fragment:Kf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Qf,envmap_pars_vertex:td,envmap_physical_pars_fragment:fd,envmap_vertex:ed,fog_vertex:nd,fog_pars_vertex:id,fog_fragment:sd,fog_pars_fragment:rd,gradientmap_pars_fragment:ad,lightmap_fragment:od,lightmap_pars_fragment:cd,lights_lambert_fragment:ld,lights_lambert_pars_fragment:hd,lights_pars_begin:ud,lights_toon_fragment:dd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:_d,lights_physical_pars_fragment:xd,lights_fragment_begin:yd,lights_fragment_maps:vd,lights_fragment_end:Md,logdepthbuf_fragment:bd,logdepthbuf_pars_fragment:Sd,logdepthbuf_pars_vertex:wd,logdepthbuf_vertex:Ed,map_fragment:Td,map_pars_fragment:Ad,map_particle_fragment:Rd,map_particle_pars_fragment:Cd,metalnessmap_fragment:Pd,metalnessmap_pars_fragment:Id,morphcolor_vertex:Ld,morphnormal_vertex:Dd,morphtarget_pars_vertex:Ud,morphtarget_vertex:Nd,normal_fragment_begin:Od,normal_fragment_maps:Fd,normal_pars_fragment:Bd,normal_pars_vertex:zd,normal_vertex:kd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Gd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Wd,iridescence_pars_fragment:Xd,opaque_fragment:qd,packing:Yd,premultiplied_alpha_fragment:$d,project_vertex:Zd,dithering_fragment:Jd,dithering_pars_fragment:Kd,roughnessmap_fragment:jd,roughnessmap_pars_fragment:Qd,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:ep,shadowmap_vertex:np,shadowmask_pars_fragment:ip,skinbase_vertex:sp,skinning_pars_vertex:rp,skinning_vertex:ap,skinnormal_vertex:op,specularmap_fragment:cp,specularmap_pars_fragment:lp,tonemapping_fragment:hp,tonemapping_pars_fragment:up,transmission_fragment:fp,transmission_pars_fragment:dp,uv_pars_fragment:pp,uv_pars_vertex:mp,uv_vertex:gp,worldpos_vertex:_p,background_vert:xp,background_frag:yp,backgroundCube_vert:vp,backgroundCube_frag:Mp,cube_vert:bp,cube_frag:Sp,depth_vert:wp,depth_frag:Ep,distanceRGBA_vert:Tp,distanceRGBA_frag:Ap,equirect_vert:Rp,equirect_frag:Cp,linedashed_vert:Pp,linedashed_frag:Ip,meshbasic_vert:Lp,meshbasic_frag:Dp,meshlambert_vert:Up,meshlambert_frag:Np,meshmatcap_vert:Op,meshmatcap_frag:Fp,meshnormal_vert:Bp,meshnormal_frag:zp,meshphong_vert:kp,meshphong_frag:Vp,meshphysical_vert:Gp,meshphysical_frag:Hp,meshtoon_vert:Wp,meshtoon_frag:Xp,points_vert:qp,points_frag:Yp,shadow_vert:$p,shadow_frag:Zp,sprite_vert:Jp,sprite_frag:Kp},St={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},kn={basic:{uniforms:cn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:cn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new he(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:cn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:cn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:cn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new he(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:cn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:cn([St.points,St.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:cn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:cn([St.common,St.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:cn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:cn([St.sprite,St.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:cn([St.common,St.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:cn([St.lights,St.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};kn.physical={uniforms:cn([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var zr={r:0,b:0,g:0};function jp(i,t,e,n,s,r,o){let a=new he(0),c=r===!0?0:1,l,h,p=null,u=0,g=null;function x(m,d){let E=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?e:t).get(v)),v===null?y(a,c):v&&v.isColor&&(y(v,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===pa)?(h===void 0&&(h=new Oe(new Hi(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:ws(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(B,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Me.getTransfer(v.colorSpace)!==Pe,(p!==v||u!==v.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,p=v,u=v.version,g=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Oe(new Zs(2,2),new si({name:"BackgroundMaterial",uniforms:ws(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=Me.getTransfer(v.colorSpace)!==Pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(p!==v||u!==v.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,p=v,u=v.version,g=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function y(m,d){m.getRGB(zr,ph(i)),n.buffers.color.setClear(zr.r,zr.g,zr.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,y(a,c)},render:x}}function Qp(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function p(O,V,H,rt,at){let it=!1;if(o){let ot=y(rt,H,V);l!==ot&&(l=ot,g(l.object)),it=d(O,rt,H,at),it&&E(O,rt,H,at)}else{let ot=V.wireframe===!0;(l.geometry!==rt.id||l.program!==H.id||l.wireframe!==ot)&&(l.geometry=rt.id,l.program=H.id,l.wireframe=ot,it=!0)}at!==null&&e.update(at,i.ELEMENT_ARRAY_BUFFER),(it||h)&&(h=!1,Z(O,V,H,rt),at!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(at).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(O){return n.isWebGL2?i.bindVertexArray(O):r.bindVertexArrayOES(O)}function x(O){return n.isWebGL2?i.deleteVertexArray(O):r.deleteVertexArrayOES(O)}function y(O,V,H){let rt=H.wireframe===!0,at=a[O.id];at===void 0&&(at={},a[O.id]=at);let it=at[V.id];it===void 0&&(it={},at[V.id]=it);let ot=it[rt];return ot===void 0&&(ot=m(u()),it[rt]=ot),ot}function m(O){let V=[],H=[],rt=[];for(let at=0;at<s;at++)V[at]=0,H[at]=0,rt[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:H,attributeDivisors:rt,object:O,attributes:{},index:null}}function d(O,V,H,rt){let at=l.attributes,it=V.attributes,ot=0,ut=H.getAttributes();for(let Mt in ut)if(ut[Mt].location>=0){let ft=at[Mt],Tt=it[Mt];if(Tt===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(Tt=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(Tt=O.instanceColor)),ft===void 0||ft.attribute!==Tt||Tt&&ft.data!==Tt.data)return!0;ot++}return l.attributesNum!==ot||l.index!==rt}function E(O,V,H,rt){let at={},it=V.attributes,ot=0,ut=H.getAttributes();for(let Mt in ut)if(ut[Mt].location>=0){let ft=it[Mt];ft===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(ft=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(ft=O.instanceColor));let Tt={};Tt.attribute=ft,ft&&ft.data&&(Tt.data=ft.data),at[Mt]=Tt,ot++}l.attributes=at,l.attributesNum=ot,l.index=rt}function v(){let O=l.newAttributes;for(let V=0,H=O.length;V<H;V++)O[V]=0}function R(O){B(O,0)}function B(O,V){let H=l.newAttributes,rt=l.enabledAttributes,at=l.attributeDivisors;H[O]=1,rt[O]===0&&(i.enableVertexAttribArray(O),rt[O]=1),at[O]!==V&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,V),at[O]=V)}function C(){let O=l.newAttributes,V=l.enabledAttributes;for(let H=0,rt=V.length;H<rt;H++)V[H]!==O[H]&&(i.disableVertexAttribArray(H),V[H]=0)}function D(O,V,H,rt,at,it,ot){ot===!0?i.vertexAttribIPointer(O,V,H,at,it):i.vertexAttribPointer(O,V,H,rt,at,it)}function Z(O,V,H,rt){if(n.isWebGL2===!1&&(O.isInstancedMesh||rt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let at=rt.attributes,it=H.getAttributes(),ot=V.defaultAttributeValues;for(let ut in it){let Mt=it[ut];if(Mt.location>=0){let et=at[ut];if(et===void 0&&(ut==="instanceMatrix"&&O.instanceMatrix&&(et=O.instanceMatrix),ut==="instanceColor"&&O.instanceColor&&(et=O.instanceColor)),et!==void 0){let ft=et.normalized,Tt=et.itemSize,zt=e.get(et);if(zt===void 0)continue;let Bt=zt.buffer,ne=zt.type,se=zt.bytesPerElement,Jt=n.isWebGL2===!0&&(ne===i.INT||ne===i.UNSIGNED_INT||et.gpuType===nh);if(et.isInterleavedBufferAttribute){let de=et.data,j=de.stride,je=et.offset;if(de.isInstancedInterleavedBuffer){for(let Wt=0;Wt<Mt.locationSize;Wt++)B(Mt.location+Wt,de.meshPerAttribute);O.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Wt=0;Wt<Mt.locationSize;Wt++)R(Mt.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Wt=0;Wt<Mt.locationSize;Wt++)D(Mt.location+Wt,Tt/Mt.locationSize,ne,ft,j*se,(je+Tt/Mt.locationSize*Wt)*se,Jt)}else{if(et.isInstancedBufferAttribute){for(let de=0;de<Mt.locationSize;de++)B(Mt.location+de,et.meshPerAttribute);O.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let de=0;de<Mt.locationSize;de++)R(Mt.location+de);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let de=0;de<Mt.locationSize;de++)D(Mt.location+de,Tt/Mt.locationSize,ne,ft,Tt*se,Tt/Mt.locationSize*de*se,Jt)}}else if(ot!==void 0){let ft=ot[ut];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(Mt.location,ft);break;case 3:i.vertexAttrib3fv(Mt.location,ft);break;case 4:i.vertexAttrib4fv(Mt.location,ft);break;default:i.vertexAttrib1fv(Mt.location,ft)}}}}C()}function b(){P();for(let O in a){let V=a[O];for(let H in V){let rt=V[H];for(let at in rt)x(rt[at].object),delete rt[at];delete V[H]}delete a[O]}}function T(O){if(a[O.id]===void 0)return;let V=a[O.id];for(let H in V){let rt=V[H];for(let at in rt)x(rt[at].object),delete rt[at];delete V[H]}delete a[O.id]}function N(O){for(let V in a){let H=a[V];if(H[O.id]===void 0)continue;let rt=H[O.id];for(let at in rt)x(rt[at].object),delete rt[at];delete H[O.id]}}function P(){st(),h=!0,l!==c&&(l=c,g(l.object))}function st(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:p,reset:P,resetDefaultState:st,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:R,disableUnusedAttributes:C}}function tm(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,p){i.drawArrays(r,h,p),e.update(p,r,1)}function c(h,p,u){if(u===0)return;let g,x;if(s)g=i,x="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[x](r,h,p,u),e.update(p,r,u)}function l(h,p,u){if(u===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<u;x++)this.render(h[x],p[x]);else{g.multiDrawArraysWEBGL(r,h,0,p,0,u);let x=0;for(let y=0;y<u;y++)x+=p[y];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function em(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,R=o||t.has("OES_texture_float"),B=v&&R,C=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:p,maxVertexTextures:u,maxTextureSize:g,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:E,vertexTextures:v,floatFragmentTextures:R,floatVertexTextures:B,maxSamples:C}}function nm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Kn,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,g){let x=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,d=i.get(p);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,v=E*4,R=d.clippingState||null;c.value=R,R=h(x,u,v,g);for(let B=0;B!==v;++B)R[B]=e[B];d.clippingState=R,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,g,x){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let d=g+y*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,R=g;v!==y;++v,R+=4)o.copy(p[v]).applyMatrix4(E,a),o.normal.toArray(m,R),m[R+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function im(i){let t=new WeakMap;function e(o,a){return a===fo?o.mapping=vs:a===po&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fo||a===po)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new wo(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ra=class extends ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,Cl=[.125,.215,.35,.446,.526,.582],Fi=20,so=new ra,Pl=new he,ro=null,ao=0,oo=0,Ni=(1+Math.sqrt(5))/2,fs=1/Ni,Il=[new Y(1,1,1),new Y(-1,1,1),new Y(1,1,-1),new Y(-1,1,-1),new Y(0,Ni,fs),new Y(0,Ni,-fs),new Y(fs,0,Ni),new Y(-fs,0,Ni),new Y(Ni,fs,0),new Y(-Ni,fs,0)],aa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ro,ao,oo),t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Ys,format:Ln,colorSpace:ti,depthBuffer:!1},s=Ll(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ll(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sm(r)),this._blurMaterial=rm(r,t,e)}return s}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,so)}_sceneToCubeUV(t,e,n,s){let a=new hn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(Pl),h.toneMapping=_i,h.autoClear=!1;let g=new ii({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),x=new Oe(new Hi,g),y=!1,m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,y=!0):(g.color.copy(Pl),y=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):E===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let v=this._cubeSize;kr(s,E*v,d>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=p,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vs||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;kr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,so)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Il[(s-1)%Il.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new Oe(this._lodPlanes[s],l),u=l.uniforms,g=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Fi-1),y=r/x,m=isFinite(r)?1+Math.floor(h*y):Fi;m>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);let d=[],E=0;for(let D=0;D<Fi;++D){let Z=D/y,b=Math.exp(-Z*Z/2);d.push(b),D===0?E+=b:D<m&&(E+=2*b)}for(let D=0;D<d.length;D++)d[D]=d[D]/E;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-n;let R=this._sizeLods[s],B=3*R*(s>v-ms?s-v+ms:0),C=4*(this._cubeSize-R);kr(e,B,C,3*R,2*R),c.setRenderTarget(e),c.render(p,so)}};function sm(i){let t=[],e=[],n=[],s=i,r=i-ms+1+Cl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ms?c=Cl[o-i+ms-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,p=1+l,u=[h,h,p,h,p,p,h,h,p,p,h,p],g=6,x=6,y=3,m=2,d=1,E=new Float32Array(y*x*g),v=new Float32Array(m*x*g),R=new Float32Array(d*x*g);for(let C=0;C<g;C++){let D=C%3*2/3-1,Z=C>2?0:-1,b=[D,Z,0,D+2/3,Z,0,D+2/3,Z+1,0,D,Z,0,D+2/3,Z+1,0,D,Z+1,0];E.set(b,y*x*C),v.set(u,m*x*C);let T=[C,C,C,C,C,C];R.set(T,d*x*C)}let B=new mn;B.setAttribute("position",new tn(E,y)),B.setAttribute("uv",new tn(v,m)),B.setAttribute("faceIndex",new tn(R,d)),t.push(B),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ll(i,t,e){let n=new ei(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rm(i,t,e){let n=new Float32Array(Fi),s=new Y(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Dl(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Ul(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function am(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fo||c===po,h=c===vs||c===Ms;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let p=t.get(a);return e===null&&(e=new aa(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),t.set(a,p),p.texture}else{if(t.has(a))return t.get(a).texture;{let p=a.image;if(l&&p&&p.height>0||h&&p&&s(p)){e===null&&(e=new aa(i));let u=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function om(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cm(i,t,e,n){let s={},r=new WeakMap;function o(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let y=u.morphAttributes[x];for(let m=0,d=y.length;m<d;m++)t.remove(y[m])}u.removeEventListener("dispose",o),delete s[u.id];let g=r.get(u);g&&(t.remove(g),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(p,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(p){let u=p.attributes;for(let x in u)t.update(u[x],i.ARRAY_BUFFER);let g=p.morphAttributes;for(let x in g){let y=g[x];for(let m=0,d=y.length;m<d;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(p){let u=[],g=p.index,x=p.attributes.position,y=0;if(g!==null){let E=g.array;y=g.version;for(let v=0,R=E.length;v<R;v+=3){let B=E[v+0],C=E[v+1],D=E[v+2];u.push(B,C,C,D,D,B)}}else if(x!==void 0){let E=x.array;y=x.version;for(let v=0,R=E.length/3-1;v<R;v+=3){let B=v+0,C=v+1,D=v+2;u.push(B,C,C,D,D,B)}}else return;let m=new(fh(u)?na:ea)(u,1);m.version=y;let d=r.get(p);d&&t.remove(d),r.set(p,m)}function h(p){let u=r.get(p);if(u){let g=p.index;g!==null&&u.version<g.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:h}}function lm(i,t,e,n){let s=n.isWebGL2,r;function o(g){r=g}let a,c;function l(g){a=g.type,c=g.bytesPerElement}function h(g,x){i.drawElements(r,x,a,g*c),e.update(x,r,1)}function p(g,x,y){if(y===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,x,a,g*c,y),e.update(x,r,y)}function u(g,x,y){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<y;d++)this.render(g[d]/c,x[d]);else{m.multiDrawElementsWEBGL(r,x,0,a,g,0,y);let d=0;for(let E=0;E<y;E++)d+=x[E];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=p,this.renderMultiDraw=u}function hm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function um(i,t){return i[0]-t[0]}function fm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function dm(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ke,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,p){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0,y=r.get(h);if(y===void 0||y.count!==x){let O=function(){P.dispose(),r.delete(h),h.removeEventListener("dispose",O)};y!==void 0&&y.texture.dispose();let E=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,B=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],D=h.morphAttributes.color||[],Z=0;E===!0&&(Z=1),v===!0&&(Z=2),R===!0&&(Z=3);let b=h.attributes.position.count*Z,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let N=new Float32Array(b*T*4*x),P=new Qr(N,b,T,x);P.type=mi,P.needsUpdate=!0;let st=Z*4;for(let V=0;V<x;V++){let H=B[V],rt=C[V],at=D[V],it=b*T*4*V;for(let ot=0;ot<H.count;ot++){let ut=ot*st;E===!0&&(o.fromBufferAttribute(H,ot),N[it+ut+0]=o.x,N[it+ut+1]=o.y,N[it+ut+2]=o.z,N[it+ut+3]=0),v===!0&&(o.fromBufferAttribute(rt,ot),N[it+ut+4]=o.x,N[it+ut+5]=o.y,N[it+ut+6]=o.z,N[it+ut+7]=0),R===!0&&(o.fromBufferAttribute(at,ot),N[it+ut+8]=o.x,N[it+ut+9]=o.y,N[it+ut+10]=o.z,N[it+ut+11]=at.itemSize===4?o.w:1)}}y={count:x,texture:P,size:new fe(b,T)},r.set(h,y),h.addEventListener("dispose",O)}let m=0;for(let E=0;E<u.length;E++)m+=u[E];let d=h.morphTargetsRelative?1:1-m;p.getUniforms().setValue(i,"morphTargetBaseInfluence",d),p.getUniforms().setValue(i,"morphTargetInfluences",u),p.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),p.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let g=u===void 0?0:u.length,x=n[h.id];if(x===void 0||x.length!==g){x=[];for(let v=0;v<g;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<g;v++){let R=x[v];R[0]=v,R[1]=u[v]}x.sort(fm);for(let v=0;v<8;v++)v<g&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(um);let y=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let v=0;v<8;v++){let R=a[v],B=R[0],C=R[1];B!==Number.MAX_SAFE_INTEGER&&C?(y&&h.getAttribute("morphTarget"+v)!==y[B]&&h.setAttribute("morphTarget"+v,y[B]),m&&h.getAttribute("morphNormal"+v)!==m[B]&&h.setAttribute("morphNormal"+v,m[B]),s[v]=C,d+=C):(y&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let E=h.morphTargetsRelative?1:1-d;p.getUniforms().setValue(i,"morphTargetBaseInfluence",E),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function pm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,p=t.get(c,h);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return p}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var oa=class extends Dn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:zi,h!==zi&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=pi),n===void 0&&h===bs&&(n=Bi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gh=new Dn,_h=new oa(1,1);_h.compareFunction=uh;var xh=new Qr,yh=new Mo,vh=new sa,Nl=[],Ol=[],Fl=new Float32Array(16),Bl=new Float32Array(9),zl=new Float32Array(4);function As(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nl[s];if(r===void 0&&(r=new Float32Array(s),Nl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=Ol[t];e===void 0&&(e=new Int32Array(t),Ol[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;zl.set(n),i.uniformMatrix2fv(this.addr,!1,zl),Xe(e,n)}}function vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Bl.set(n),i.uniformMatrix3fv(this.addr,!1,Bl),Xe(e,n)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Fl.set(n),i.uniformMatrix4fv(this.addr,!1,Fl),Xe(e,n)}}function bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?_h:gh;e.setTexture2D(t||r,s)}function Im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yh,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vh,s)}function Dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xh,s)}function Um(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return ym;case 35675:return vm;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Sm;case 35668:case 35672:return wm;case 35669:case 35673:return Em;case 5125:return Tm;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Nm(i,t){i.uniform1fv(this.addr,t)}function Om(i,t){let e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function Fm(i,t){let e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function Bm(i,t){let e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function zm(i,t){let e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function km(i,t){let e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vm(i,t){let e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gm(i,t){i.uniform1iv(this.addr,t)}function Hm(i,t){i.uniform2iv(this.addr,t)}function Wm(i,t){i.uniform3iv(this.addr,t)}function Xm(i,t){i.uniform4iv(this.addr,t)}function qm(i,t){i.uniform1uiv(this.addr,t)}function Ym(i,t){i.uniform2uiv(this.addr,t)}function $m(i,t){i.uniform3uiv(this.addr,t)}function Zm(i,t){i.uniform4uiv(this.addr,t)}function Jm(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gh,r[o])}function Km(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yh,r[o])}function jm(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vh,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xh,r[o])}function t0(i){switch(i){case 5126:return Nm;case 35664:return Om;case 35665:return Fm;case 35666:return Bm;case 35674:return zm;case 35675:return km;case 35676:return Vm;case 5124:case 35670:return Gm;case 35667:case 35671:return Hm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return $m;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}var Eo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Um(e.type)}},To=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t0(e.type)}},Ao=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},co=/(\w+)(\])?(\[|\.)?/g;function kl(i,t){i.seq.push(t),i.map[t.id]=t}function e0(i,t,e){let n=i.name,s=n.length;for(co.lastIndex=0;;){let r=co.exec(n),o=co.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kl(e,l===void 0?new Eo(a,i,t):new To(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Ao(a),kl(e,p)),e=p}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);e0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var n0=37297,i0=0;function s0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function r0(i){let t=Me.getPrimaries(Me.workingColorSpace),e=Me.getPrimaries(i),n;switch(t===e?n="":t===$r&&e===Yr?n="LinearDisplayP3ToLinearSRGB":t===Yr&&e===$r&&(n="LinearSRGBToLinearDisplayP3"),i){case ti:case ma:return[n,"LinearTransferOETF"];case Qe:case jo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Gl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+s0(i.getShaderSource(t),o)}else return s}function a0(i,t){let e=r0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function o0(i,t){let e;switch(t){case wu:e="Linear";break;case Eu:e="Reinhard";break;case Tu:e="OptimizedCineon";break;case Au:e="ACESFilmic";break;case Cu:e="AgX";break;case Ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function c0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(gs).join(`
`)}function l0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(gs).join(`
`)}function h0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function gs(i){return i!==""}function Hl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ro(i){return i.replace(f0,p0)}var d0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function p0(i,t){let e=oe[t];if(e===void 0){let n=d0.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ro(e)}var m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(i){return i.replace(m0,g0)}function g0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ql(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function x0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case Ms:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function v0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jo:t="ENVMAP_BLENDING_MULTIPLY";break;case bu:t="ENVMAP_BLENDING_MIX";break;case Su:t="ENVMAP_BLENDING_ADD";break}return t}function M0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function b0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=_0(e),l=x0(e),h=y0(e),p=v0(e),u=M0(e),g=e.isWebGL2?"":c0(e),x=l0(e),y=h0(r),m=s.createProgram(),d,E,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(gs).join(`
`),d.length>0&&(d+=`
`),E=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(gs).join(`
`),E.length>0&&(E+=`
`)):(d=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),E=[g,ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?oe.tonemapping_pars_fragment:"",e.toneMapping!==_i?o0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,a0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gs).join(`
`)),o=Ro(o),o=Hl(o,e),o=Wl(o,e),a=Ro(a),a=Hl(a,e),a=Wl(a,e),o=Xl(o),a=Xl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let R=v+d+o,B=v+E+a,C=Vl(s,s.VERTEX_SHADER,R),D=Vl(s,s.FRAGMENT_SHADER,B);s.attachShader(m,C),s.attachShader(m,D),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function Z(P){if(i.debug.checkShaderErrors){let st=s.getProgramInfoLog(m).trim(),O=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(D).trim(),H=!0,rt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,D);else{let at=Gl(s,C,"vertex"),it=Gl(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+st+`
`+at+`
`+it)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(O===""||V==="")&&(rt=!1);rt&&(P.diagnostics={runnable:H,programLog:st,vertexShader:{log:O,prefix:d},fragmentShader:{log:V,prefix:E}})}s.deleteShader(C),s.deleteShader(D),b=new ys(s,m),T=u0(s,m)}let b;this.getUniforms=function(){return b===void 0&&Z(this),b};let T;this.getAttributes=function(){return T===void 0&&Z(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,n0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=D,this}var S0=0,Co=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Po(t),e.set(t,n)),n}},Po=class{constructor(t){this.id=S0++,this.code=t,this.usedTimes=0}};function w0(i,t,e,n,s,r,o){let a=new ta,c=new Co,l=[],h=s.isWebGL2,p=s.logarithmicDepthBuffer,u=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function m(b,T,N,P,st){let O=P.fog,V=st.geometry,H=b.isMeshStandardMaterial?P.environment:null,rt=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),at=rt&&rt.mapping===pa?rt.image.height:null,it=x[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=ot!==void 0?ot.length:0,Mt=0;V.morphAttributes.position!==void 0&&(Mt=1),V.morphAttributes.normal!==void 0&&(Mt=2),V.morphAttributes.color!==void 0&&(Mt=3);let et,ft,Tt,zt;if(it){let qe=kn[it];et=qe.vertexShader,ft=qe.fragmentShader}else et=b.vertexShader,ft=b.fragmentShader,c.update(b),Tt=c.getVertexShaderID(b),zt=c.getFragmentShaderID(b);let Bt=i.getRenderTarget(),ne=st.isInstancedMesh===!0,se=st.isBatchedMesh===!0,Jt=!!b.map,de=!!b.matcap,j=!!rt,je=!!b.aoMap,Wt=!!b.lightMap,Xt=!!b.bumpMap,Lt=!!b.normalMap,_e=!!b.displacementMap,re=!!b.emissiveMap,A=!!b.metalnessMap,S=!!b.roughnessMap,$=b.anisotropy>0,_t=b.clearcoat>0,mt=b.iridescence>0,ht=b.sheen>0,Nt=b.transmission>0,wt=$&&!!b.anisotropyMap,Rt=_t&&!!b.clearcoatMap,$t=_t&&!!b.clearcoatNormalMap,Qt=_t&&!!b.clearcoatRoughnessMap,pt=mt&&!!b.iridescenceMap,ge=mt&&!!b.iridescenceThicknessMap,te=ht&&!!b.sheenColorMap,jt=ht&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,It=!!b.specularColorMap,qt=!!b.specularIntensityMap,ce=Nt&&!!b.transmissionMap,pe=Nt&&!!b.thicknessMap,ee=!!b.gradientMap,yt=!!b.alphaMap,F=b.alphaTest>0,bt=!!b.alphaHash,gt=!!b.extensions,kt=!!V.attributes.uv1,Gt=!!V.attributes.uv2,me=!!V.attributes.uv3,xe=_i;return b.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(xe=i.toneMapping),{isWebGL2:h,shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:ft,defines:b.defines,customVertexShaderID:Tt,customFragmentShaderID:zt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:se,instancing:ne,instancingColor:ne&&st.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ti,map:Jt,matcap:de,envMap:j,envMapMode:j&&rt.mapping,envMapCubeUVHeight:at,aoMap:je,lightMap:Wt,bumpMap:Xt,normalMap:Lt,displacementMap:u&&_e,emissiveMap:re,normalMapObjectSpace:Lt&&b.normalMapType===Vu,normalMapTangentSpace:Lt&&b.normalMapType===hh,metalnessMap:A,roughnessMap:S,anisotropy:$,anisotropyMap:wt,clearcoat:_t,clearcoatMap:Rt,clearcoatNormalMap:$t,clearcoatRoughnessMap:Qt,iridescence:mt,iridescenceMap:pt,iridescenceThicknessMap:ge,sheen:ht,sheenColorMap:te,sheenRoughnessMap:jt,specularMap:Vt,specularColorMap:It,specularIntensityMap:qt,transmission:Nt,transmissionMap:ce,thicknessMap:pe,gradientMap:ee,opaque:b.transparent===!1&&b.blending===_s,alphaMap:yt,alphaTest:F,alphaHash:bt,combine:b.combine,mapUv:Jt&&y(b.map.channel),aoMapUv:je&&y(b.aoMap.channel),lightMapUv:Wt&&y(b.lightMap.channel),bumpMapUv:Xt&&y(b.bumpMap.channel),normalMapUv:Lt&&y(b.normalMap.channel),displacementMapUv:_e&&y(b.displacementMap.channel),emissiveMapUv:re&&y(b.emissiveMap.channel),metalnessMapUv:A&&y(b.metalnessMap.channel),roughnessMapUv:S&&y(b.roughnessMap.channel),anisotropyMapUv:wt&&y(b.anisotropyMap.channel),clearcoatMapUv:Rt&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:$t&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:te&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:jt&&y(b.sheenRoughnessMap.channel),specularMapUv:Vt&&y(b.specularMap.channel),specularColorMapUv:It&&y(b.specularColorMap.channel),specularIntensityMapUv:qt&&y(b.specularIntensityMap.channel),transmissionMapUv:ce&&y(b.transmissionMap.channel),thicknessMapUv:pe&&y(b.thicknessMap.channel),alphaMapUv:yt&&y(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Lt||$),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:kt,vertexUv2s:Gt,vertexUv3s:me,pointsUvs:st.isPoints===!0&&!!V.attributes.uv&&(Jt||yt),fog:!!O,useFog:b.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:st.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Mt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Jt&&b.map.isVideoTexture===!0&&Me.getTransfer(b.map.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jn,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:gt&&b.extensions.derivatives===!0,extensionFragDepth:gt&&b.extensions.fragDepth===!0,extensionDrawBuffers:gt&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)T.push(N),T.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(E(T,b),v(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function E(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function v(b,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function R(b){let T=x[b.type],N;if(T){let P=kn[T];N=df.clone(P.uniforms)}else N=b.uniforms;return N}function B(b,T){let N;for(let P=0,st=l.length;P<st;P++){let O=l[P];if(O.cacheKey===T){N=O,++N.usedTimes;break}}return N===void 0&&(N=new b0(i,T,b,r),l.push(N)),N}function C(b){if(--b.usedTimes===0){let T=l.indexOf(b);l[T]=l[l.length-1],l.pop(),b.destroy()}}function D(b){c.remove(b)}function Z(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:R,acquireProgram:B,releaseProgram:C,releaseShaderCache:D,programs:l,dispose:Z}}function E0(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function T0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $l(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,u,g,x,y,m){let d=i[t];return d===void 0?(d={id:p.id,object:p,geometry:u,material:g,groupOrder:x,renderOrder:p.renderOrder,z:y,group:m},i[t]=d):(d.id=p.id,d.object=p,d.geometry=u,d.material=g,d.groupOrder=x,d.renderOrder=p.renderOrder,d.z=y,d.group=m),t++,d}function a(p,u,g,x,y,m){let d=o(p,u,g,x,y,m);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):e.push(d)}function c(p,u,g,x,y,m){let d=o(p,u,g,x,y,m);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function l(p,u){e.length>1&&e.sort(p||T0),n.length>1&&n.sort(u||Yl),s.length>1&&s.sort(u||Yl)}function h(){for(let p=t,u=i.length;p<u;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function A0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $l,i.set(n,[o])):s>=r.length?(o=new $l,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new he};break;case"SpotLight":e={position:new Y,direction:new Y,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function C0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P0=0;function I0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L0(i,t){let e=new R0,n=C0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new Y);let r=new Y,o=new Fe,a=new Fe;function c(h,p){let u=0,g=0,x=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let y=0,m=0,d=0,E=0,v=0,R=0,B=0,C=0,D=0,Z=0,b=0;h.sort(I0);let T=p===!0?Math.PI:1;for(let P=0,st=h.length;P<st;P++){let O=h[P],V=O.color,H=O.intensity,rt=O.distance,at=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=V.r*H*T,g+=V.g*H*T,x+=V.b*H*T;else if(O.isLightProbe){for(let it=0;it<9;it++)s.probe[it].addScaledVector(O.sh.coefficients[it],H);b++}else if(O.isDirectionalLight){let it=e.get(O);if(it.color.copy(O.color).multiplyScalar(O.intensity*T),O.castShadow){let ot=O.shadow,ut=n.get(O);ut.shadowBias=ot.bias,ut.shadowNormalBias=ot.normalBias,ut.shadowRadius=ot.radius,ut.shadowMapSize=ot.mapSize,s.directionalShadow[y]=ut,s.directionalShadowMap[y]=at,s.directionalShadowMatrix[y]=O.shadow.matrix,R++}s.directional[y]=it,y++}else if(O.isSpotLight){let it=e.get(O);it.position.setFromMatrixPosition(O.matrixWorld),it.color.copy(V).multiplyScalar(H*T),it.distance=rt,it.coneCos=Math.cos(O.angle),it.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),it.decay=O.decay,s.spot[d]=it;let ot=O.shadow;if(O.map&&(s.spotLightMap[D]=O.map,D++,ot.updateMatrices(O),O.castShadow&&Z++),s.spotLightMatrix[d]=ot.matrix,O.castShadow){let ut=n.get(O);ut.shadowBias=ot.bias,ut.shadowNormalBias=ot.normalBias,ut.shadowRadius=ot.radius,ut.shadowMapSize=ot.mapSize,s.spotShadow[d]=ut,s.spotShadowMap[d]=at,C++}d++}else if(O.isRectAreaLight){let it=e.get(O);it.color.copy(V).multiplyScalar(H),it.halfWidth.set(O.width*.5,0,0),it.halfHeight.set(0,O.height*.5,0),s.rectArea[E]=it,E++}else if(O.isPointLight){let it=e.get(O);if(it.color.copy(O.color).multiplyScalar(O.intensity*T),it.distance=O.distance,it.decay=O.decay,O.castShadow){let ot=O.shadow,ut=n.get(O);ut.shadowBias=ot.bias,ut.shadowNormalBias=ot.normalBias,ut.shadowRadius=ot.radius,ut.shadowMapSize=ot.mapSize,ut.shadowCameraNear=ot.camera.near,ut.shadowCameraFar=ot.camera.far,s.pointShadow[m]=ut,s.pointShadowMap[m]=at,s.pointShadowMatrix[m]=O.shadow.matrix,B++}s.point[m]=it,m++}else if(O.isHemisphereLight){let it=e.get(O);it.skyColor.copy(O.color).multiplyScalar(H*T),it.groundColor.copy(O.groundColor).multiplyScalar(H*T),s.hemi[v]=it,v++}}E>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=g,s.ambient[2]=x;let N=s.hash;(N.directionalLength!==y||N.pointLength!==m||N.spotLength!==d||N.rectAreaLength!==E||N.hemiLength!==v||N.numDirectionalShadows!==R||N.numPointShadows!==B||N.numSpotShadows!==C||N.numSpotMaps!==D||N.numLightProbes!==b)&&(s.directional.length=y,s.spot.length=d,s.rectArea.length=E,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=B,s.pointShadowMap.length=B,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=B,s.spotLightMatrix.length=C+D-Z,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=b,N.directionalLength=y,N.pointLength=m,N.spotLength=d,N.rectAreaLength=E,N.hemiLength=v,N.numDirectionalShadows=R,N.numPointShadows=B,N.numSpotShadows=C,N.numSpotMaps=D,N.numLightProbes=b,s.version=P0++)}function l(h,p){let u=0,g=0,x=0,y=0,m=0,d=p.matrixWorldInverse;for(let E=0,v=h.length;E<v;E++){let R=h[E];if(R.isDirectionalLight){let B=s.directional[u];B.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),B.direction.sub(r),B.direction.transformDirection(d),u++}else if(R.isSpotLight){let B=s.spot[x];B.position.setFromMatrixPosition(R.matrixWorld),B.position.applyMatrix4(d),B.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),B.direction.sub(r),B.direction.transformDirection(d),x++}else if(R.isRectAreaLight){let B=s.rectArea[y];B.position.setFromMatrixPosition(R.matrixWorld),B.position.applyMatrix4(d),a.identity(),o.copy(R.matrixWorld),o.premultiply(d),a.extractRotation(o),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),B.halfWidth.applyMatrix4(a),B.halfHeight.applyMatrix4(a),y++}else if(R.isPointLight){let B=s.point[g];B.position.setFromMatrixPosition(R.matrixWorld),B.position.applyMatrix4(d),g++}else if(R.isHemisphereLight){let B=s.hemi[m];B.direction.setFromMatrixPosition(R.matrixWorld),B.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function Zl(i,t){let e=new L0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(p){n.push(p)}function a(p){s.push(p)}function c(p){e.setup(n,p)}function l(p){e.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function D0(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Zl(i,t),e.set(r,[c])):o>=a.length?(c=new Zl(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Io=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},U0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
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
}`;function O0(i,t,e){let n=new $s,s=new fe,r=new fe,o=new Ke,a=new Io({depthPacking:ku}),c=new Lo,l={},h=e.maxTextureSize,p={[yi]:rn,[rn]:yi,[jn]:jn},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:U0,fragmentShader:N0}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new mn;x.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Oe(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let d=this.type;this.render=function(C,D,Z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),P=i.state;P.setBlending(gi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let st=d!==Jn&&this.type===Jn,O=d===Jn&&this.type!==Jn;for(let V=0,H=C.length;V<H;V++){let rt=C[V],at=rt.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let it=at.getFrameExtents();if(s.multiply(it),r.copy(at.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,at.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,at.mapSize.y=r.y)),at.map===null||st===!0||O===!0){let ut=this.type!==Jn?{minFilter:ln,magFilter:ln}:{};at.map!==null&&at.map.dispose(),at.map=new ei(s.x,s.y,ut),at.map.texture.name=rt.name+".shadowMap",at.camera.updateProjectionMatrix()}i.setRenderTarget(at.map),i.clear();let ot=at.getViewportCount();for(let ut=0;ut<ot;ut++){let Mt=at.getViewport(ut);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),P.viewport(o),at.updateMatrices(rt,ut),n=at.getFrustum(),R(D,Z,at.camera,rt,this.type)}at.isPointLightShadow!==!0&&this.type===Jn&&E(at,Z),at.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,T,N)};function E(C,D){let Z=t.update(y);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ei(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(D,null,Z,u,y,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value=C.mapSize,g.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(D,null,Z,g,y,null)}function v(C,D,Z,b){let T=null,N=Z.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(N!==void 0)T=N;else if(T=Z.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let P=T.uuid,st=D.uuid,O=l[P];O===void 0&&(O={},l[P]=O);let V=O[st];V===void 0&&(V=T.clone(),O[st]=V,D.addEventListener("dispose",B)),T=V}if(T.visible=D.visible,T.wireframe=D.wireframe,b===Jn?T.side=D.shadowSide!==null?D.shadowSide:D.side:T.side=D.shadowSide!==null?D.shadowSide:p[D.side],T.alphaMap=D.alphaMap,T.alphaTest=D.alphaTest,T.map=D.map,T.clipShadows=D.clipShadows,T.clippingPlanes=D.clippingPlanes,T.clipIntersection=D.clipIntersection,T.displacementMap=D.displacementMap,T.displacementScale=D.displacementScale,T.displacementBias=D.displacementBias,T.wireframeLinewidth=D.wireframeLinewidth,T.linewidth=D.linewidth,Z.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=Z}return T}function R(C,D,Z,b,T){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===Jn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld);let st=t.update(C),O=C.material;if(Array.isArray(O)){let V=st.groups;for(let H=0,rt=V.length;H<rt;H++){let at=V[H],it=O[at.materialIndex];if(it&&it.visible){let ot=v(C,it,b,T);C.onBeforeShadow(i,C,D,Z,st,ot,at),i.renderBufferDirect(Z,null,st,ot,C,at),C.onAfterShadow(i,C,D,Z,st,ot,at)}}}else if(O.visible){let V=v(C,O,b,T);C.onBeforeShadow(i,C,D,Z,st,V,null),i.renderBufferDirect(Z,null,st,V,C,null),C.onAfterShadow(i,C,D,Z,st,V,null)}}let P=C.children;for(let st=0,O=P.length;st<O;st++)R(P[st],D,Z,b,T)}function B(C){C.target.removeEventListener("dispose",B);for(let Z in l){let b=l[Z],T=C.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function F0(i,t,e){let n=e.isWebGL2;function s(){let F=!1,bt=new Ke,gt=null,kt=new Ke(0,0,0,0);return{setMask:function(Gt){gt!==Gt&&!F&&(i.colorMask(Gt,Gt,Gt,Gt),gt=Gt)},setLocked:function(Gt){F=Gt},setClear:function(Gt,me,xe,Ue,qe){qe===!0&&(Gt*=Ue,me*=Ue,xe*=Ue),bt.set(Gt,me,xe,Ue),kt.equals(bt)===!1&&(i.clearColor(Gt,me,xe,Ue),kt.copy(bt))},reset:function(){F=!1,gt=null,kt.set(-1,0,0,0)}}}function r(){let F=!1,bt=null,gt=null,kt=null;return{setTest:function(Gt){Gt?se(i.DEPTH_TEST):Jt(i.DEPTH_TEST)},setMask:function(Gt){bt!==Gt&&!F&&(i.depthMask(Gt),bt=Gt)},setFunc:function(Gt){if(gt!==Gt){switch(Gt){case mu:i.depthFunc(i.NEVER);break;case gu:i.depthFunc(i.ALWAYS);break;case _u:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case xu:i.depthFunc(i.EQUAL);break;case yu:i.depthFunc(i.GEQUAL);break;case vu:i.depthFunc(i.GREATER);break;case Mu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Gt}},setLocked:function(Gt){F=Gt},setClear:function(Gt){kt!==Gt&&(i.clearDepth(Gt),kt=Gt)},reset:function(){F=!1,bt=null,gt=null,kt=null}}}function o(){let F=!1,bt=null,gt=null,kt=null,Gt=null,me=null,xe=null,Ue=null,qe=null;return{setTest:function(ye){F||(ye?se(i.STENCIL_TEST):Jt(i.STENCIL_TEST))},setMask:function(ye){bt!==ye&&!F&&(i.stencilMask(ye),bt=ye)},setFunc:function(ye,Ce,Le){(gt!==ye||kt!==Ce||Gt!==Le)&&(i.stencilFunc(ye,Ce,Le),gt=ye,kt=Ce,Gt=Le)},setOp:function(ye,Ce,Le){(me!==ye||xe!==Ce||Ue!==Le)&&(i.stencilOp(ye,Ce,Le),me=ye,xe=Ce,Ue=Le)},setLocked:function(ye){F=ye},setClear:function(ye){qe!==ye&&(i.clearStencil(ye),qe=ye)},reset:function(){F=!1,bt=null,gt=null,kt=null,Gt=null,me=null,xe=null,Ue=null,qe=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,p=new WeakMap,u={},g={},x=new WeakMap,y=[],m=null,d=!1,E=null,v=null,R=null,B=null,C=null,D=null,Z=null,b=new he(0,0,0),T=0,N=!1,P=null,st=null,O=null,V=null,H=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,it=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(ot)[1]),at=it>=1):ot.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),at=it>=2);let ut=null,Mt={},et=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),Tt=new Ke().fromArray(et),zt=new Ke().fromArray(ft);function Bt(F,bt,gt,kt){let Gt=new Uint8Array(4),me=i.createTexture();i.bindTexture(F,me),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<gt;xe++)n&&(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)?i.texImage3D(bt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Gt):i.texImage2D(bt+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Gt);return me}let ne={};ne[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ne[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),se(i.DEPTH_TEST),c.setFunc(Hr),re(!1),A(Rc),se(i.CULL_FACE),Lt(gi);function se(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Jt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function de(F,bt){return g[F]!==bt?(i.bindFramebuffer(F,bt),g[F]=bt,n&&(F===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=bt),F===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=bt)),!0):!1}function j(F,bt){let gt=y,kt=!1;if(F)if(gt=x.get(bt),gt===void 0&&(gt=[],x.set(bt,gt)),F.isWebGLMultipleRenderTargets){let Gt=F.texture;if(gt.length!==Gt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let me=0,xe=Gt.length;me<xe;me++)gt[me]=i.COLOR_ATTACHMENT0+me;gt.length=Gt.length,kt=!0}}else gt[0]!==i.COLOR_ATTACHMENT0&&(gt[0]=i.COLOR_ATTACHMENT0,kt=!0);else gt[0]!==i.BACK&&(gt[0]=i.BACK,kt=!0);kt&&(e.isWebGL2?i.drawBuffers(gt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(gt))}function je(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let Wt={[Oi]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[eu]:i.FUNC_REVERSE_SUBTRACT};if(n)Wt[Lc]=i.MIN,Wt[Dc]=i.MAX;else{let F=t.get("EXT_blend_minmax");F!==null&&(Wt[Lc]=F.MIN_EXT,Wt[Dc]=F.MAX_EXT)}let Xt={[nu]:i.ZERO,[iu]:i.ONE,[su]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[hu]:i.SRC_ALPHA_SATURATE,[cu]:i.DST_COLOR,[au]:i.DST_ALPHA,[ru]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[lu]:i.ONE_MINUS_DST_COLOR,[ou]:i.ONE_MINUS_DST_ALPHA,[uu]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[du]:i.CONSTANT_ALPHA,[pu]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(F,bt,gt,kt,Gt,me,xe,Ue,qe,ye){if(F===gi){d===!0&&(Jt(i.BLEND),d=!1);return}if(d===!1&&(se(i.BLEND),d=!0),F!==Qh){if(F!==E||ye!==N){if((v!==Oi||C!==Oi)&&(i.blendEquation(i.FUNC_ADD),v=Oi,C=Oi),ye)switch(F){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}R=null,B=null,D=null,Z=null,b.set(0,0,0),T=0,E=F,N=ye}return}Gt=Gt||bt,me=me||gt,xe=xe||kt,(bt!==v||Gt!==C)&&(i.blendEquationSeparate(Wt[bt],Wt[Gt]),v=bt,C=Gt),(gt!==R||kt!==B||me!==D||xe!==Z)&&(i.blendFuncSeparate(Xt[gt],Xt[kt],Xt[me],Xt[xe]),R=gt,B=kt,D=me,Z=xe),(Ue.equals(b)===!1||qe!==T)&&(i.blendColor(Ue.r,Ue.g,Ue.b,qe),b.copy(Ue),T=qe),E=F,N=!1}function _e(F,bt){F.side===jn?Jt(i.CULL_FACE):se(i.CULL_FACE);let gt=F.side===rn;bt&&(gt=!gt),re(gt),F.blending===_s&&F.transparent===!1?Lt(gi):Lt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),a.setMask(F.colorWrite);let kt=F.stencilWrite;l.setTest(kt),kt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function A(F){F!==Kh?(se(i.CULL_FACE),F!==st&&(F===Rc?i.cullFace(i.BACK):F===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Jt(i.CULL_FACE),st=F}function S(F){F!==O&&(at&&i.lineWidth(F),O=F)}function $(F,bt,gt){F?(se(i.POLYGON_OFFSET_FILL),(V!==bt||H!==gt)&&(i.polygonOffset(bt,gt),V=bt,H=gt)):Jt(i.POLYGON_OFFSET_FILL)}function _t(F){F?se(i.SCISSOR_TEST):Jt(i.SCISSOR_TEST)}function mt(F){F===void 0&&(F=i.TEXTURE0+rt-1),ut!==F&&(i.activeTexture(F),ut=F)}function ht(F,bt,gt){gt===void 0&&(ut===null?gt=i.TEXTURE0+rt-1:gt=ut);let kt=Mt[gt];kt===void 0&&(kt={type:void 0,texture:void 0},Mt[gt]=kt),(kt.type!==F||kt.texture!==bt)&&(ut!==gt&&(i.activeTexture(gt),ut=gt),i.bindTexture(F,bt||ne[F]),kt.type=F,kt.texture=bt)}function Nt(){let F=Mt[ut];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function wt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(F){Tt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Tt.copy(F))}function ce(F){zt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),zt.copy(F))}function pe(F,bt){let gt=p.get(bt);gt===void 0&&(gt=new WeakMap,p.set(bt,gt));let kt=gt.get(F);kt===void 0&&(kt=i.getUniformBlockIndex(bt,F.name),gt.set(F,kt))}function ee(F,bt){let kt=p.get(bt).get(F);h.get(bt)!==kt&&(i.uniformBlockBinding(bt,kt,F.__bindingPointIndex),h.set(bt,kt))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ut=null,Mt={},g={},x=new WeakMap,y=[],m=null,d=!1,E=null,v=null,R=null,B=null,C=null,D=null,Z=null,b=new he(0,0,0),T=0,N=!1,P=null,st=null,O=null,V=null,H=null,Tt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:se,disable:Jt,bindFramebuffer:de,drawBuffers:j,useProgram:je,setBlending:Lt,setMaterial:_e,setFlipSided:re,setCullFace:A,setLineWidth:S,setPolygonOffset:$,setScissorTest:_t,activeTexture:mt,bindTexture:ht,unbindTexture:Nt,compressedTexImage2D:wt,compressedTexImage3D:Rt,texImage2D:Vt,texImage3D:It,updateUBOMapping:pe,uniformBlockBinding:ee,texStorage2D:te,texStorage3D:jt,texSubImage2D:$t,texSubImage3D:Qt,compressedTexSubImage2D:pt,compressedTexSubImage3D:ge,scissor:qt,viewport:ce,reset:yt}}function B0(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return g?new OffscreenCanvas(A,S):Jr("canvas")}function y(A,S,$,_t){let mt=1;if((A.width>_t||A.height>_t)&&(mt=_t/Math.max(A.width,A.height)),mt<1||S===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let ht=S?yo:Math.floor,Nt=ht(mt*A.width),wt=ht(mt*A.height);p===void 0&&(p=x(Nt,wt));let Rt=$?x(Nt,wt):p;return Rt.width=Nt,Rt.height=wt,Rt.getContext("2d").drawImage(A,0,0,Nt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Nt+"x"+wt+")."),Rt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return fl(A.width)&&fl(A.height)}function d(A){return a?!1:A.wrapS!==In||A.wrapT!==In||A.minFilter!==ln&&A.minFilter!==wn}function E(A,S){return A.generateMipmaps&&S&&A.minFilter!==ln&&A.minFilter!==wn}function v(A){i.generateMipmap(A)}function R(A,S,$,_t,mt=!1){if(a===!1)return S;if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht=S;if(S===i.RED&&($===i.FLOAT&&(ht=i.R32F),$===i.HALF_FLOAT&&(ht=i.R16F),$===i.UNSIGNED_BYTE&&(ht=i.R8)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.R8UI),$===i.UNSIGNED_SHORT&&(ht=i.R16UI),$===i.UNSIGNED_INT&&(ht=i.R32UI),$===i.BYTE&&(ht=i.R8I),$===i.SHORT&&(ht=i.R16I),$===i.INT&&(ht=i.R32I)),S===i.RG&&($===i.FLOAT&&(ht=i.RG32F),$===i.HALF_FLOAT&&(ht=i.RG16F),$===i.UNSIGNED_BYTE&&(ht=i.RG8)),S===i.RGBA){let Nt=mt?qr:Me.getTransfer(_t);$===i.FLOAT&&(ht=i.RGBA32F),$===i.HALF_FLOAT&&(ht=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ht=Nt===Pe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function B(A,S,$){return E(A,$)===!0||A.isFramebufferTexture&&A.minFilter!==ln&&A.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){return A===ln||A===Uc||A===La?i.NEAREST:i.LINEAR}function D(A){let S=A.target;S.removeEventListener("dispose",D),b(S),S.isVideoTexture&&h.delete(S)}function Z(A){let S=A.target;S.removeEventListener("dispose",Z),N(S)}function b(A){let S=n.get(A);if(S.__webglInit===void 0)return;let $=A.source,_t=u.get($);if(_t){let mt=_t[S.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&T(A),Object.keys(_t).length===0&&u.delete($)}n.remove(A)}function T(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let $=A.source,_t=u.get($);delete _t[S.__cacheKey],o.memory.textures--}function N(A){let S=A.texture,$=n.get(A),_t=n.get(S);if(_t.__webglTexture!==void 0&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray($.__webglFramebuffer[mt]))for(let ht=0;ht<$.__webglFramebuffer[mt].length;ht++)i.deleteFramebuffer($.__webglFramebuffer[mt][ht]);else i.deleteFramebuffer($.__webglFramebuffer[mt]);$.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer[mt])}else{if(Array.isArray($.__webglFramebuffer))for(let mt=0;mt<$.__webglFramebuffer.length;mt++)i.deleteFramebuffer($.__webglFramebuffer[mt]);else i.deleteFramebuffer($.__webglFramebuffer);if($.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer),$.__webglMultisampledFramebuffer&&i.deleteFramebuffer($.__webglMultisampledFramebuffer),$.__webglColorRenderbuffer)for(let mt=0;mt<$.__webglColorRenderbuffer.length;mt++)$.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer($.__webglColorRenderbuffer[mt]);$.__webglDepthRenderbuffer&&i.deleteRenderbuffer($.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let mt=0,ht=S.length;mt<ht;mt++){let Nt=n.get(S[mt]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),o.memory.textures--),n.remove(S[mt])}n.remove(S),n.remove(A)}let P=0;function st(){P=0}function O(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function V(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function H(A,S){let $=n.get(A);if(A.isVideoTexture&&_e(A),A.isRenderTargetTexture===!1&&A.version>0&&$.__version!==A.version){let _t=A.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Tt($,A,S);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function rt(A,S){let $=n.get(A);if(A.version>0&&$.__version!==A.version){Tt($,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function at(A,S){let $=n.get(A);if(A.version>0&&$.__version!==A.version){Tt($,A,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function it(A,S){let $=n.get(A);if(A.version>0&&$.__version!==A.version){zt($,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let ot={[mo]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},ut={[ln]:i.NEAREST,[Uc]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Pu]:i.LINEAR_MIPMAP_NEAREST,[qs]:i.LINEAR_MIPMAP_LINEAR},Mt={[Gu]:i.NEVER,[$u]:i.ALWAYS,[Hu]:i.LESS,[uh]:i.LEQUAL,[Wu]:i.EQUAL,[Yu]:i.GEQUAL,[Xu]:i.GREATER,[qu]:i.NOTEQUAL};function et(A,S,$){if($?(i.texParameteri(A,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ot[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ut[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ut[S.minFilter])):(i.texParameteri(A,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(A,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==In||S.wrapT!==In)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(A,i.TEXTURE_MAG_FILTER,C(S.magFilter)),i.texParameteri(A,i.TEXTURE_MIN_FILTER,C(S.minFilter)),S.minFilter!==ln&&S.minFilter!==wn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let _t=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===ln||S.minFilter!==La&&S.minFilter!==qs||S.type===mi&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===Ys&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(A,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function ft(A,S){let $=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",D));let _t=S.source,mt=u.get(_t);mt===void 0&&(mt={},u.set(_t,mt));let ht=V(S);if(ht!==A.__cacheKey){mt[ht]===void 0&&(mt[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),mt[ht].usedTimes++;let Nt=mt[A.__cacheKey];Nt!==void 0&&(mt[A.__cacheKey].usedTimes--,Nt.usedTimes===0&&T(S)),A.__cacheKey=ht,A.__webglTexture=mt[ht].texture}return $}function Tt(A,S,$){let _t=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(_t=i.TEXTURE_3D);let mt=ft(A,S),ht=S.source;e.bindTexture(_t,A.__webglTexture,i.TEXTURE0+$);let Nt=n.get(ht);if(ht.version!==Nt.__version||mt===!0){e.activeTexture(i.TEXTURE0+$);let wt=Me.getPrimaries(Me.workingColorSpace),Rt=S.colorSpace===En?null:Me.getPrimaries(S.colorSpace),$t=S.colorSpace===En||wt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Qt=d(S)&&m(S.image)===!1,pt=y(S.image,Qt,!1,s.maxTextureSize);pt=re(S,pt);let ge=m(pt)||a,te=r.convert(S.format,S.colorSpace),jt=r.convert(S.type),Vt=R(S.internalFormat,te,jt,S.colorSpace,S.isVideoTexture);et(_t,S,ge);let It,qt=S.mipmaps,ce=a&&S.isVideoTexture!==!0&&Vt!==ch,pe=Nt.__version===void 0||mt===!0,ee=B(S,pt,ge);if(S.isDepthTexture)Vt=i.DEPTH_COMPONENT,a?S.type===mi?Vt=i.DEPTH_COMPONENT32F:S.type===pi?Vt=i.DEPTH_COMPONENT24:S.type===Bi?Vt=i.DEPTH24_STENCIL8:Vt=i.DEPTH_COMPONENT16:S.type===mi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===zi&&Vt===i.DEPTH_COMPONENT&&S.type!==Ko&&S.type!==pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=pi,jt=r.convert(S.type)),S.format===bs&&Vt===i.DEPTH_COMPONENT&&(Vt=i.DEPTH_STENCIL,S.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Bi,jt=r.convert(S.type))),pe&&(ce?e.texStorage2D(i.TEXTURE_2D,1,Vt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,pt.width,pt.height,0,te,jt,null));else if(S.isDataTexture)if(qt.length>0&&ge){ce&&pe&&e.texStorage2D(i.TEXTURE_2D,ee,Vt,qt[0].width,qt[0].height);for(let yt=0,F=qt.length;yt<F;yt++)It=qt[yt],ce?e.texSubImage2D(i.TEXTURE_2D,yt,0,0,It.width,It.height,te,jt,It.data):e.texImage2D(i.TEXTURE_2D,yt,Vt,It.width,It.height,0,te,jt,It.data);S.generateMipmaps=!1}else ce?(pe&&e.texStorage2D(i.TEXTURE_2D,ee,Vt,pt.width,pt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,te,jt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,pt.width,pt.height,0,te,jt,pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ce&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,Vt,qt[0].width,qt[0].height,pt.depth);for(let yt=0,F=qt.length;yt<F;yt++)It=qt[yt],S.format!==Ln?te!==null?ce?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,It.width,It.height,pt.depth,te,It.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Vt,It.width,It.height,pt.depth,0,It.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,It.width,It.height,pt.depth,te,jt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Vt,It.width,It.height,pt.depth,0,te,jt,It.data)}else{ce&&pe&&e.texStorage2D(i.TEXTURE_2D,ee,Vt,qt[0].width,qt[0].height);for(let yt=0,F=qt.length;yt<F;yt++)It=qt[yt],S.format!==Ln?te!==null?ce?e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,It.width,It.height,te,It.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Vt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage2D(i.TEXTURE_2D,yt,0,0,It.width,It.height,te,jt,It.data):e.texImage2D(i.TEXTURE_2D,yt,Vt,It.width,It.height,0,te,jt,It.data)}else if(S.isDataArrayTexture)ce?(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,Vt,pt.width,pt.height,pt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,te,jt,pt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,pt.width,pt.height,pt.depth,0,te,jt,pt.data);else if(S.isData3DTexture)ce?(pe&&e.texStorage3D(i.TEXTURE_3D,ee,Vt,pt.width,pt.height,pt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,te,jt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,pt.width,pt.height,pt.depth,0,te,jt,pt.data);else if(S.isFramebufferTexture){if(pe)if(ce)e.texStorage2D(i.TEXTURE_2D,ee,Vt,pt.width,pt.height);else{let yt=pt.width,F=pt.height;for(let bt=0;bt<ee;bt++)e.texImage2D(i.TEXTURE_2D,bt,Vt,yt,F,0,te,jt,null),yt>>=1,F>>=1}}else if(qt.length>0&&ge){ce&&pe&&e.texStorage2D(i.TEXTURE_2D,ee,Vt,qt[0].width,qt[0].height);for(let yt=0,F=qt.length;yt<F;yt++)It=qt[yt],ce?e.texSubImage2D(i.TEXTURE_2D,yt,0,0,te,jt,It):e.texImage2D(i.TEXTURE_2D,yt,Vt,te,jt,It);S.generateMipmaps=!1}else ce?(pe&&e.texStorage2D(i.TEXTURE_2D,ee,Vt,pt.width,pt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,te,jt,pt)):e.texImage2D(i.TEXTURE_2D,0,Vt,te,jt,pt);E(S,ge)&&v(_t),Nt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function zt(A,S,$){if(S.image.length!==6)return;let _t=ft(A,S),mt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+$);let ht=n.get(mt);if(mt.version!==ht.__version||_t===!0){e.activeTexture(i.TEXTURE0+$);let Nt=Me.getPrimaries(Me.workingColorSpace),wt=S.colorSpace===En?null:Me.getPrimaries(S.colorSpace),Rt=S.colorSpace===En||Nt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let $t=S.isCompressedTexture||S.image[0].isCompressedTexture,Qt=S.image[0]&&S.image[0].isDataTexture,pt=[];for(let yt=0;yt<6;yt++)!$t&&!Qt?pt[yt]=y(S.image[yt],!1,!0,s.maxCubemapSize):pt[yt]=Qt?S.image[yt].image:S.image[yt],pt[yt]=re(S,pt[yt]);let ge=pt[0],te=m(ge)||a,jt=r.convert(S.format,S.colorSpace),Vt=r.convert(S.type),It=R(S.internalFormat,jt,Vt,S.colorSpace),qt=a&&S.isVideoTexture!==!0,ce=ht.__version===void 0||_t===!0,pe=B(S,ge,te);et(i.TEXTURE_CUBE_MAP,S,te);let ee;if($t){qt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,It,ge.width,ge.height);for(let yt=0;yt<6;yt++){ee=pt[yt].mipmaps;for(let F=0;F<ee.length;F++){let bt=ee[F];S.format!==Ln?jt!==null?qt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F,0,0,bt.width,bt.height,jt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F,It,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F,0,0,bt.width,bt.height,jt,Vt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F,It,bt.width,bt.height,0,jt,Vt,bt.data)}}}else{ee=S.mipmaps,qt&&ce&&(ee.length>0&&pe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,It,pt[0].width,pt[0].height));for(let yt=0;yt<6;yt++)if(Qt){qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,pt[yt].width,pt[yt].height,jt,Vt,pt[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,It,pt[yt].width,pt[yt].height,0,jt,Vt,pt[yt].data);for(let F=0;F<ee.length;F++){let gt=ee[F].image[yt].image;qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F+1,0,0,gt.width,gt.height,jt,Vt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F+1,It,gt.width,gt.height,0,jt,Vt,gt.data)}}else{qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,jt,Vt,pt[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,It,jt,Vt,pt[yt]);for(let F=0;F<ee.length;F++){let bt=ee[F];qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F+1,0,0,jt,Vt,bt.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F+1,It,jt,Vt,bt.image[yt])}}}E(S,te)&&v(i.TEXTURE_CUBE_MAP),ht.__version=mt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Bt(A,S,$,_t,mt,ht){let Nt=r.convert($.format,$.colorSpace),wt=r.convert($.type),Rt=R($.internalFormat,Nt,wt,$.colorSpace);if(!n.get(S).__hasExternalTextures){let Qt=Math.max(1,S.width>>ht),pt=Math.max(1,S.height>>ht);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,ht,Rt,Qt,pt,S.depth,0,Nt,wt,null):e.texImage2D(mt,ht,Rt,Qt,pt,0,Nt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Lt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,mt,n.get($).__webglTexture,0,Xt(S)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,mt,n.get($).__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(A,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer&&!S.stencilBuffer){let _t=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if($||Lt(S)){let mt=S.depthTexture;mt&&mt.isDepthTexture&&(mt.type===mi?_t=i.DEPTH_COMPONENT32F:mt.type===pi&&(_t=i.DEPTH_COMPONENT24));let ht=Xt(S);Lt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,_t,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,_t,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,_t,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,A)}else if(S.depthBuffer&&S.stencilBuffer){let _t=Xt(S);$&&Lt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,i.DEPTH24_STENCIL8,S.width,S.height):Lt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,A)}else{let _t=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let mt=0;mt<_t.length;mt++){let ht=_t[mt],Nt=r.convert(ht.format,ht.colorSpace),wt=r.convert(ht.type),Rt=R(ht.internalFormat,Nt,wt,ht.colorSpace),$t=Xt(S);$&&Lt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Rt,S.width,S.height):Lt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let _t=n.get(S.depthTexture).__webglTexture,mt=Xt(S);if(S.depthTexture.format===zi)Lt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(S.depthTexture.format===bs)Lt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function Jt(A){let S=n.get(A),$=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");se(S.__webglFramebuffer,A)}else if($){S.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[_t]),S.__webglDepthbuffer[_t]=i.createRenderbuffer(),ne(S.__webglDepthbuffer[_t],A,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),ne(S.__webglDepthbuffer,A,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(A,S,$){let _t=n.get(A);S!==void 0&&Bt(_t.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Jt(A)}function j(A){let S=A.texture,$=n.get(A),_t=n.get(S);A.addEventListener("dispose",Z),A.isWebGLMultipleRenderTargets!==!0&&(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=S.version,o.memory.textures++);let mt=A.isWebGLCubeRenderTarget===!0,ht=A.isWebGLMultipleRenderTargets===!0,Nt=m(A)||a;if(mt){$.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(a&&S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[wt]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)$.__webglFramebuffer[wt][Rt]=i.createFramebuffer()}else $.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let wt=0;wt<S.mipmaps.length;wt++)$.__webglFramebuffer[wt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ht)if(s.drawBuffers){let wt=A.texture;for(let Rt=0,$t=wt.length;Rt<$t;Rt++){let Qt=n.get(wt[Rt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&Lt(A)===!1){let wt=ht?S:[S];$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Rt=0;Rt<wt.length;Rt++){let $t=wt[Rt];$.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Rt]);let Qt=r.convert($t.format,$t.colorSpace),pt=r.convert($t.type),ge=R($t.internalFormat,Qt,pt,$t.colorSpace,A.isXRRenderTarget===!0),te=Xt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,ge,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,$.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ne($.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),et(i.TEXTURE_CUBE_MAP,S,Nt);for(let wt=0;wt<6;wt++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)Bt($.__webglFramebuffer[wt][Rt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt);else Bt($.__webglFramebuffer[wt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);E(S,Nt)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){let wt=A.texture;for(let Rt=0,$t=wt.length;Rt<$t;Rt++){let Qt=wt[Rt],pt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),et(i.TEXTURE_2D,Qt,Nt),Bt($.__webglFramebuffer,A,Qt,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),E(Qt,Nt)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?wt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(wt,_t.__webglTexture),et(wt,S,Nt),a&&S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)Bt($.__webglFramebuffer[Rt],A,S,i.COLOR_ATTACHMENT0,wt,Rt);else Bt($.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,wt,0);E(S,Nt)&&v(wt),e.unbindTexture()}A.depthBuffer&&Jt(A)}function je(A){let S=m(A)||a,$=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let _t=0,mt=$.length;_t<mt;_t++){let ht=$[_t];if(E(ht,S)){let Nt=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,wt=n.get(ht).__webglTexture;e.bindTexture(Nt,wt),v(Nt),e.unbindTexture()}}}function Wt(A){if(a&&A.samples>0&&Lt(A)===!1){let S=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],$=A.width,_t=A.height,mt=i.COLOR_BUFFER_BIT,ht=[],Nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(A),Rt=A.isWebGLMultipleRenderTargets===!0;if(Rt)for(let $t=0;$t<S.length;$t++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let $t=0;$t<S.length;$t++){ht.push(i.COLOR_ATTACHMENT0+$t),A.depthBuffer&&ht.push(Nt);let Qt=wt.__ignoreDepthValues!==void 0?wt.__ignoreDepthValues:!1;if(Qt===!1&&(A.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Rt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[$t]),Qt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Nt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Nt])),Rt){let pt=n.get(S[$t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,$,_t,0,0,$,_t,mt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let $t=0;$t<S.length;$t++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,wt.__webglColorRenderbuffer[$t]);let Qt=n.get(S[$t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}}function Xt(A){return Math.min(s.maxSamples,A.samples)}function Lt(A){let S=n.get(A);return a&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _e(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function re(A,S){let $=A.colorSpace,_t=A.format,mt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===_o||$!==ti&&$!==En&&(Me.getTransfer($)===Pe?a===!1?t.has("EXT_sRGB")===!0&&_t===Ln?(A.format=_o,A.minFilter=wn,A.generateMipmaps=!1):S=Kr.sRGBToLinear(S):(_t!==Ln||mt!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}this.allocateTextureUnit=O,this.resetTextureUnits=st,this.setTexture2D=H,this.setTexture2DArray=rt,this.setTexture3D=at,this.setTextureCube=it,this.rebindTextures=de,this.setupRenderTarget=j,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=Lt}function z0(i,t,e){let n=e.isWebGL2;function s(r,o=En){let a,c=Me.getTransfer(o);if(r===xi)return i.UNSIGNED_BYTE;if(r===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(r===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Iu)return i.BYTE;if(r===Lu)return i.SHORT;if(r===Ko)return i.UNSIGNED_SHORT;if(r===nh)return i.INT;if(r===pi)return i.UNSIGNED_INT;if(r===mi)return i.FLOAT;if(r===Ys)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Du)return i.ALPHA;if(r===Ln)return i.RGBA;if(r===Uu)return i.LUMINANCE;if(r===Nu)return i.LUMINANCE_ALPHA;if(r===zi)return i.DEPTH_COMPONENT;if(r===bs)return i.DEPTH_STENCIL;if(r===_o)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Ou)return i.RED;if(r===rh)return i.RED_INTEGER;if(r===Fu)return i.RG;if(r===ah)return i.RG_INTEGER;if(r===oh)return i.RGBA_INTEGER;if(r===Da||r===Ua||r===Na||r===Oa)if(c===Pe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Da)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Da)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Na)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Oa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Nc||r===Oc||r===Fc||r===Bc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Nc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Oc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Fc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Bc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ch)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zc||r===kc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===zc)return c===Pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===kc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vc||r===Gc||r===Hc||r===Wc||r===Xc||r===qc||r===Yc||r===$c||r===Zc||r===Jc||r===Kc||r===jc||r===Qc||r===tl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Vc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Gc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Xc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$c)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Kc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===jc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qc)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===tl)return c===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fa||r===el||r===nl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Fa)return c===Pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===el)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Bu||r===il||r===sl||r===rl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Fa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===il)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===sl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Bi?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Do=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},be=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},k0={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),g=.02,x=.005;l.inputState.pinching&&u>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uo=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,g=null,x=null,y=e.getContextAttributes(),m=null,d=null,E=[],v=[],R=new fe,B=null,C=new hn;C.layers.enable(1),C.viewport=new Ke;let D=new hn;D.layers.enable(2),D.viewport=new Ke;let Z=[C,D],b=new Do;b.layers.enable(1),b.layers.enable(2);let T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ft=E[et];return ft===void 0&&(ft=new Xs,E[et]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(et){let ft=E[et];return ft===void 0&&(ft=new Xs,E[et]=ft),ft.getGripSpace()},this.getHand=function(et){let ft=E[et];return ft===void 0&&(ft=new Xs,E[et]=ft),ft.getHandSpace()};function P(et){let ft=v.indexOf(et.inputSource);if(ft===-1)return;let Tt=E[ft];Tt!==void 0&&(Tt.update(et.inputSource,et.frame,l||o),Tt.dispatchEvent({type:et.type,data:et.inputSource}))}function st(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",O);for(let et=0;et<E.length;et++){let ft=v[et];ft!==null&&(v[et]=null,E[et].disconnect(ft))}T=null,N=null,t.setRenderTarget(m),g=null,u=null,p=null,s=null,d=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",st),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ft={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),d=new ei(g.framebufferWidth,g.framebufferHeight,{format:Ln,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let ft=null,Tt=null,zt=null;y.depth&&(zt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=y.stencil?bs:zi,Tt=y.stencil?Bi:pi);let Bt={colorFormat:e.RGBA8,depthFormat:zt,scaleFactor:r};p=new XRWebGLBinding(s,e),u=p.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),d=new ei(u.textureWidth,u.textureHeight,{format:Ln,type:xi,depthTexture:new oa(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let ne=t.properties.get(d);ne.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function O(et){for(let ft=0;ft<et.removed.length;ft++){let Tt=et.removed[ft],zt=v.indexOf(Tt);zt>=0&&(v[zt]=null,E[zt].disconnect(Tt))}for(let ft=0;ft<et.added.length;ft++){let Tt=et.added[ft],zt=v.indexOf(Tt);if(zt===-1){for(let ne=0;ne<E.length;ne++)if(ne>=v.length){v.push(Tt),zt=ne;break}else if(v[ne]===null){v[ne]=Tt,zt=ne;break}if(zt===-1)break}let Bt=E[zt];Bt&&Bt.connect(Tt)}}let V=new Y,H=new Y;function rt(et,ft,Tt){V.setFromMatrixPosition(ft.matrixWorld),H.setFromMatrixPosition(Tt.matrixWorld);let zt=V.distanceTo(H),Bt=ft.projectionMatrix.elements,ne=Tt.projectionMatrix.elements,se=Bt[14]/(Bt[10]-1),Jt=Bt[14]/(Bt[10]+1),de=(Bt[9]+1)/Bt[5],j=(Bt[9]-1)/Bt[5],je=(Bt[8]-1)/Bt[0],Wt=(ne[8]+1)/ne[0],Xt=se*je,Lt=se*Wt,_e=zt/(-je+Wt),re=_e*-je;ft.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(re),et.translateZ(_e),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert();let A=se+_e,S=Jt+_e,$=Xt-re,_t=Lt+(zt-re),mt=de*Jt/S*A,ht=j*Jt/S*A;et.projectionMatrix.makePerspective($,_t,mt,ht,A,S),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}function at(et,ft){ft===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ft.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;b.near=D.near=C.near=et.near,b.far=D.far=C.far=et.far,(T!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,N=b.far);let ft=et.parent,Tt=b.cameras;at(b,ft);for(let zt=0;zt<Tt.length;zt++)at(Tt[zt],ft);Tt.length===2?rt(b,C,D):b.projectionMatrix.copy(C.projectionMatrix),it(et,b,ft)};function it(et,ft,Tt){Tt===null?et.matrix.copy(ft.matrixWorld):(et.matrix.copy(Tt.matrixWorld),et.matrix.invert(),et.matrix.multiply(ft.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ft.projectionMatrix),et.projectionMatrixInverse.copy(ft.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=xo*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(et){c=et,u!==null&&(u.fixedFoveation=et),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=et)};let ot=null;function ut(et,ft){if(h=ft.getViewerPose(l||o),x=ft,h!==null){let Tt=h.views;g!==null&&(t.setRenderTargetFramebuffer(d,g.framebuffer),t.setRenderTarget(d));let zt=!1;Tt.length!==b.cameras.length&&(b.cameras.length=0,zt=!0);for(let Bt=0;Bt<Tt.length;Bt++){let ne=Tt[Bt],se=null;if(g!==null)se=g.getViewport(ne);else{let de=p.getViewSubImage(u,ne);se=de.viewport,Bt===0&&(t.setRenderTargetTextures(d,de.colorTexture,u.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(d))}let Jt=Z[Bt];Jt===void 0&&(Jt=new hn,Jt.layers.enable(Bt),Jt.viewport=new Ke,Z[Bt]=Jt),Jt.matrix.fromArray(ne.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(ne.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(se.x,se.y,se.width,se.height),Bt===0&&(b.matrix.copy(Jt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),zt===!0&&b.cameras.push(Jt)}}for(let Tt=0;Tt<E.length;Tt++){let zt=v[Tt],Bt=E[Tt];zt!==null&&Bt!==void 0&&Bt.update(zt,ft,l||o)}ot&&ot(et,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),x=null}let Mt=new mh;Mt.setAnimationLoop(ut),this.setAnimationLoop=function(et){ot=et},this.dispose=function(){}}};function V0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ph(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,v,R){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&g(m,d,R)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,E,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===rn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===rn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d).envMap;if(E&&(m.envMap.value=E,m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*v,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,E,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G0(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,v){let R=v.program;n.uniformBlockBinding(E,R)}function l(E,v){let R=s[E.id];R===void 0&&(x(E),R=h(E),s[E.id]=R,E.addEventListener("dispose",m));let B=v.program;n.updateUBOMapping(E,B);let C=t.render.frame;r[E.id]!==C&&(u(E),r[E.id]=C)}function h(E){let v=p();E.__bindingPointIndex=v;let R=i.createBuffer(),B=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,B,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,R),R}function p(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let v=s[E.id],R=E.uniforms,B=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,D=R.length;C<D;C++){let Z=Array.isArray(R[C])?R[C]:[R[C]];for(let b=0,T=Z.length;b<T;b++){let N=Z[b];if(g(N,C,b,B)===!0){let P=N.__offset,st=Array.isArray(N.value)?N.value:[N.value],O=0;for(let V=0;V<st.length;V++){let H=st[V],rt=y(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,P+O,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,O),O+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(E,v,R,B){let C=E.value,D=v+"_"+R;if(B[D]===void 0)return typeof C=="number"||typeof C=="boolean"?B[D]=C:B[D]=C.clone(),!0;{let Z=B[D];if(typeof C=="number"||typeof C=="boolean"){if(Z!==C)return B[D]=C,!0}else if(Z.equals(C)===!1)return Z.copy(C),!0}return!1}function x(E){let v=E.uniforms,R=0,B=16;for(let D=0,Z=v.length;D<Z;D++){let b=Array.isArray(v[D])?v[D]:[v[D]];for(let T=0,N=b.length;T<N;T++){let P=b[T],st=Array.isArray(P.value)?P.value:[P.value];for(let O=0,V=st.length;O<V;O++){let H=st[O],rt=y(H),at=R%B;at!==0&&B-at<rt.boundary&&(R+=B-at),P.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=R,R+=rt.storage}}}let C=R%B;return C>0&&(R+=B-C),E.__size=R,E.__cache={},this}function y(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function m(E){let v=E.target;v.removeEventListener("dispose",m);let R=o.indexOf(v.__bindingPointIndex);o.splice(R,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Js=class{constructor(t={}){let{canvas:e=Ju(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let g=new Uint32Array(4),x=new Int32Array(4),y=null,m=null,d=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this._useLegacyLights=!1,this.toneMapping=_i,this.toneMappingExposure=1;let v=this,R=!1,B=0,C=0,D=null,Z=-1,b=null,T=new Ke,N=new Ke,P=null,st=new he(0),O=0,V=e.width,H=e.height,rt=1,at=null,it=null,ot=new Ke(0,0,V,H),ut=new Ke(0,0,V,H),Mt=!1,et=new $s,ft=!1,Tt=!1,zt=null,Bt=new Fe,ne=new fe,se=new Y,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function de(){return D===null?rt:1}let j=n;function je(w,q){for(let J=0;J<w.length;J++){let Q=w[J],K=e.getContext(Q,q);if(K!==null)return K}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",bt,!1),j===null){let q=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&q.shift(),j=je(q,w),j===null)throw je(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&j instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),j.getShaderPrecisionFormat===void 0&&(j.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Wt,Xt,Lt,_e,re,A,S,$,_t,mt,ht,Nt,wt,Rt,$t,Qt,pt,ge,te,jt,Vt,It,qt,ce;function pe(){Wt=new om(j),Xt=new em(j,Wt,t),Wt.init(Xt),It=new z0(j,Wt,Xt),Lt=new F0(j,Wt,Xt),_e=new hm(j),re=new E0,A=new B0(j,Wt,Lt,re,Xt,It,_e),S=new im(v),$=new am(v),_t=new xf(j,Xt),qt=new Qp(j,Wt,_t,Xt),mt=new cm(j,_t,_e,qt),ht=new pm(j,mt,_t,_e),te=new dm(j,Xt,A),Qt=new nm(re),Nt=new w0(v,S,$,Wt,Xt,qt,Qt),wt=new V0(v,re),Rt=new A0,$t=new D0(Wt,Xt),ge=new jp(v,S,$,Lt,ht,u,c),pt=new O0(v,ht,Xt),ce=new G0(j,_e,Xt,Lt),jt=new tm(j,Wt,_e,Xt),Vt=new lm(j,Wt,_e,Xt),_e.programs=Nt.programs,v.capabilities=Xt,v.extensions=Wt,v.properties=re,v.renderLists=Rt,v.shadowMap=pt,v.state=Lt,v.info=_e}pe();let ee=new Uo(v,j);this.xr=ee,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let w=Wt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Wt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(w){w!==void 0&&(rt=w,this.setSize(V,H,!1))},this.getSize=function(w){return w.set(V,H)},this.setSize=function(w,q,J=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,H=q,e.width=Math.floor(w*rt),e.height=Math.floor(q*rt),J===!0&&(e.style.width=w+"px",e.style.height=q+"px"),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(V*rt,H*rt).floor()},this.setDrawingBufferSize=function(w,q,J){V=w,H=q,rt=J,e.width=Math.floor(w*J),e.height=Math.floor(q*J),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(ot)},this.setViewport=function(w,q,J,Q){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,q,J,Q),Lt.viewport(T.copy(ot).multiplyScalar(rt).floor())},this.getScissor=function(w){return w.copy(ut)},this.setScissor=function(w,q,J,Q){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,q,J,Q),Lt.scissor(N.copy(ut).multiplyScalar(rt).floor())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(w){Lt.setScissorTest(Mt=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){it=w},this.getClearColor=function(w){return w.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor.apply(ge,arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha.apply(ge,arguments)},this.clear=function(w=!0,q=!0,J=!0){let Q=0;if(w){let K=!1;if(D!==null){let Et=D.texture.format;K=Et===oh||Et===ah||Et===rh}if(K){let Et=D.texture.type,Dt=Et===xi||Et===pi||Et===Ko||Et===Bi||Et===ih||Et===sh,Ht=ge.getClearColor(),tt=ge.getClearAlpha(),ie=Ht.r,Zt=Ht.g,Kt=Ht.b;Dt?(g[0]=ie,g[1]=Zt,g[2]=Kt,g[3]=tt,j.clearBufferuiv(j.COLOR,0,g)):(x[0]=ie,x[1]=Zt,x[2]=Kt,x[3]=tt,j.clearBufferiv(j.COLOR,0,x))}else Q|=j.COLOR_BUFFER_BIT}q&&(Q|=j.DEPTH_BUFFER_BIT),J&&(Q|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Rt.dispose(),$t.dispose(),re.dispose(),S.dispose(),$.dispose(),ht.dispose(),qt.dispose(),ce.dispose(),Nt.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",qe),ee.removeEventListener("sessionend",ye),zt&&(zt.dispose(),zt=null),Ce.stop()};function yt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=_e.autoReset,q=pt.enabled,J=pt.autoUpdate,Q=pt.needsUpdate,K=pt.type;pe(),_e.autoReset=w,pt.enabled=q,pt.autoUpdate=J,pt.needsUpdate=Q,pt.type=K}function bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gt(w){let q=w.target;q.removeEventListener("dispose",gt),kt(q)}function kt(w){Gt(w),re.remove(w)}function Gt(w){let q=re.get(w).programs;q!==void 0&&(q.forEach(function(J){Nt.releaseProgram(J)}),w.isShaderMaterial&&Nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,J,Q,K,Et){q===null&&(q=Jt);let Dt=K.isMesh&&K.matrixWorld.determinant()<0,Ht=ri(w,q,J,Q,K);Lt.setMaterial(Q,Dt);let tt=J.index,ie=1;if(Q.wireframe===!0){if(tt=mt.getWireframeAttribute(J),tt===void 0)return;ie=2}let Zt=J.drawRange,Kt=J.attributes.position,Se=Zt.start*ie,Ye=(Zt.start+Zt.count)*ie;Et!==null&&(Se=Math.max(Se,Et.start*ie),Ye=Math.min(Ye,(Et.start+Et.count)*ie)),tt!==null?(Se=Math.max(Se,0),Ye=Math.min(Ye,tt.count)):Kt!=null&&(Se=Math.max(Se,0),Ye=Math.min(Ye,Kt.count));let Te=Ye-Se;if(Te<0||Te===1/0)return;qt.setup(K,Q,Ht,J,tt);let yn,ve=jt;if(tt!==null&&(yn=_t.get(tt),ve=Vt,ve.setIndex(yn)),K.isMesh)Q.wireframe===!0?(Lt.setLineWidth(Q.wireframeLinewidth*de()),ve.setMode(j.LINES)):ve.setMode(j.TRIANGLES);else if(K.isLine){let Pt=Q.linewidth;Pt===void 0&&(Pt=1),Lt.setLineWidth(Pt*de()),K.isLineSegments?ve.setMode(j.LINES):K.isLineLoop?ve.setMode(j.LINE_LOOP):ve.setMode(j.LINE_STRIP)}else K.isPoints?ve.setMode(j.POINTS):K.isSprite&&ve.setMode(j.TRIANGLES);if(K.isBatchedMesh)ve.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)ve.renderInstances(Se,Te,K.count);else if(J.isInstancedBufferGeometry){let Pt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Pt);ve.renderInstances(Se,Te,Ut)}else ve.render(Se,Te)};function me(w,q,J){w.transparent===!0&&w.side===jn&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,He(w,q,J),w.side=yi,w.needsUpdate=!0,He(w,q,J),w.side=jn):He(w,q,J)}this.compile=function(w,q,J=null){J===null&&(J=w),m=$t.get(J),m.init(),E.push(m),J.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),w!==J&&w.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights(v._useLegacyLights);let Q=new Set;return w.traverse(function(K){let Et=K.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){let Ht=Et[Dt];me(Ht,J,K),Q.add(Ht)}else me(Et,J,K),Q.add(Et)}),E.pop(),m=null,Q},this.compileAsync=function(w,q,J=null){let Q=this.compile(w,q,J);return new Promise(K=>{function Et(){if(Q.forEach(function(Dt){re.get(Dt).currentProgram.isReady()&&Q.delete(Dt)}),Q.size===0){K(w);return}setTimeout(Et,10)}Wt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let xe=null;function Ue(w){xe&&xe(w)}function qe(){Ce.stop()}function ye(){Ce.start()}let Ce=new mh;Ce.setAnimationLoop(Ue),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(w){xe=w,ee.setAnimationLoop(w),w===null?Ce.stop():Ce.start()},ee.addEventListener("sessionstart",qe),ee.addEventListener("sessionend",ye),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(q),q=ee.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,q,D),m=$t.get(w,E.length),m.init(),E.push(m),Bt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),et.setFromProjectionMatrix(Bt),Tt=this.localClippingEnabled,ft=Qt.init(this.clippingPlanes,Tt),y=Rt.get(w,d.length),y.init(),d.push(y),Le(w,q,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(at,it),this.info.render.frame++,ft===!0&&Qt.beginShadows();let J=m.state.shadowsArray;if(pt.render(J,w,q),ft===!0&&Qt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ge.render(y,w),m.setupLights(v._useLegacyLights),q.isArrayCamera){let Q=q.cameras;for(let K=0,Et=Q.length;K<Et;K++){let Dt=Q[K];an(y,w,Dt,Dt.viewport)}}else an(y,w,q);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(v,w,q),qt.resetDefaultState(),Z=-1,b=null,E.pop(),E.length>0?m=E[E.length-1]:m=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function Le(w,q,J,Q){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||et.intersectsSprite(w)){Q&&se.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Bt);let Dt=ht.update(w),Ht=w.material;Ht.visible&&y.push(w,Dt,Ht,J,se.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||et.intersectsObject(w))){let Dt=ht.update(w),Ht=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),se.copy(w.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),se.copy(Dt.boundingSphere.center)),se.applyMatrix4(w.matrixWorld).applyMatrix4(Bt)),Array.isArray(Ht)){let tt=Dt.groups;for(let ie=0,Zt=tt.length;ie<Zt;ie++){let Kt=tt[ie],Se=Ht[Kt.materialIndex];Se&&Se.visible&&y.push(w,Dt,Se,J,se.z,Kt)}}else Ht.visible&&y.push(w,Dt,Ht,J,se.z,null)}}let Et=w.children;for(let Dt=0,Ht=Et.length;Dt<Ht;Dt++)Le(Et[Dt],q,J,Q)}function an(w,q,J,Q){let K=w.opaque,Et=w.transmissive,Dt=w.transparent;m.setupLightsView(J),ft===!0&&Qt.setGlobalState(v.clippingPlanes,J),Et.length>0&&Cs(K,Et,q,J),Q&&Lt.viewport(T.copy(Q)),K.length>0&&Si(K,q,J),Et.length>0&&Si(Et,q,J),Dt.length>0&&Si(Dt,q,J),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Cs(w,q,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let Et=Xt.isWebGL2;zt===null&&(zt=new ei(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")?Ys:xi,minFilter:qs,samples:Et?4:0})),v.getDrawingBufferSize(ne),Et?zt.setSize(ne.x,ne.y):zt.setSize(yo(ne.x),yo(ne.y));let Dt=v.getRenderTarget();v.setRenderTarget(zt),v.getClearColor(st),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear();let Ht=v.toneMapping;v.toneMapping=_i,Si(w,J,Q),A.updateMultisampleRenderTarget(zt),A.updateRenderTargetMipmap(zt);let tt=!1;for(let ie=0,Zt=q.length;ie<Zt;ie++){let Kt=q[ie],Se=Kt.object,Ye=Kt.geometry,Te=Kt.material,yn=Kt.group;if(Te.side===jn&&Se.layers.test(Q.layers)){let ve=Te.side;Te.side=rn,Te.needsUpdate=!0,wi(Se,J,Q,Ye,Te,yn),Te.side=ve,Te.needsUpdate=!0,tt=!0}}tt===!0&&(A.updateMultisampleRenderTarget(zt),A.updateRenderTargetMipmap(zt)),v.setRenderTarget(Dt),v.setClearColor(st,O),v.toneMapping=Ht}function Si(w,q,J){let Q=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Et=w.length;K<Et;K++){let Dt=w[K],Ht=Dt.object,tt=Dt.geometry,ie=Q===null?Dt.material:Q,Zt=Dt.group;Ht.layers.test(J.layers)&&wi(Ht,q,J,tt,ie,Zt)}}function wi(w,q,J,Q,K,Et){w.onBeforeRender(v,q,J,Q,K,Et),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(v,q,J,Q,w,Et),K.transparent===!0&&K.side===jn&&K.forceSinglePass===!1?(K.side=rn,K.needsUpdate=!0,v.renderBufferDirect(J,q,Q,K,w,Et),K.side=yi,K.needsUpdate=!0,v.renderBufferDirect(J,q,Q,K,w,Et),K.side=jn):v.renderBufferDirect(J,q,Q,K,w,Et),w.onAfterRender(v,q,J,Q,K,Et)}function He(w,q,J){q.isScene!==!0&&(q=Jt);let Q=re.get(w),K=m.state.lights,Et=m.state.shadowsArray,Dt=K.state.version,Ht=Nt.getParameters(w,K.state,Et,q,J),tt=Nt.getProgramCacheKey(Ht),ie=Q.programs;Q.environment=w.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(w.isMeshStandardMaterial?$:S).get(w.envMap||Q.environment),ie===void 0&&(w.addEventListener("dispose",gt),ie=new Map,Q.programs=ie);let Zt=ie.get(tt);if(Zt!==void 0){if(Q.currentProgram===Zt&&Q.lightsStateVersion===Dt)return Gn(w,Ht),Zt}else Ht.uniforms=Nt.getUniforms(w),w.onBuild(J,Ht,v),w.onBeforeCompile(Ht,v),Zt=Nt.acquireProgram(Ht,tt),ie.set(tt,Zt),Q.uniforms=Ht.uniforms;let Kt=Q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Kt.clippingPlanes=Qt.uniform),Gn(w,Ht),Q.needsLights=xn(w),Q.lightsStateVersion=Dt,Q.needsLights&&(Kt.ambientLightColor.value=K.state.ambient,Kt.lightProbe.value=K.state.probe,Kt.directionalLights.value=K.state.directional,Kt.directionalLightShadows.value=K.state.directionalShadow,Kt.spotLights.value=K.state.spot,Kt.spotLightShadows.value=K.state.spotShadow,Kt.rectAreaLights.value=K.state.rectArea,Kt.ltc_1.value=K.state.rectAreaLTC1,Kt.ltc_2.value=K.state.rectAreaLTC2,Kt.pointLights.value=K.state.point,Kt.pointLightShadows.value=K.state.pointShadow,Kt.hemisphereLights.value=K.state.hemi,Kt.directionalShadowMap.value=K.state.directionalShadowMap,Kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Kt.spotShadowMap.value=K.state.spotShadowMap,Kt.spotLightMatrix.value=K.state.spotLightMatrix,Kt.spotLightMap.value=K.state.spotLightMap,Kt.pointShadowMap.value=K.state.pointShadowMap,Kt.pointShadowMatrix.value=K.state.pointShadowMatrix),Q.currentProgram=Zt,Q.uniformsList=null,Zt}function Ei(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=ys.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function Gn(w,q){let J=re.get(w);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}function ri(w,q,J,Q,K){q.isScene!==!0&&(q=Jt),A.resetTextureUnits();let Et=q.fog,Dt=Q.isMeshStandardMaterial?q.environment:null,Ht=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ti,tt=(Q.isMeshStandardMaterial?$:S).get(Q.envMap||Dt),ie=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Zt=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Kt=!!J.morphAttributes.position,Se=!!J.morphAttributes.normal,Ye=!!J.morphAttributes.color,Te=_i;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Te=v.toneMapping);let yn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ve=yn!==void 0?yn.length:0,Pt=re.get(Q),Ut=m.state.lights;if(ft===!0&&(Tt===!0||w!==b)){let ke=w===b&&Q.id===Z;Qt.setState(Q,w,ke)}let ue=!1;Q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ut.state.version||Pt.outputColorSpace!==Ht||K.isBatchedMesh&&Pt.batching===!1||!K.isBatchedMesh&&Pt.batching===!0||K.isInstancedMesh&&Pt.instancing===!1||!K.isInstancedMesh&&Pt.instancing===!0||K.isSkinnedMesh&&Pt.skinning===!1||!K.isSkinnedMesh&&Pt.skinning===!0||K.isInstancedMesh&&Pt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Pt.instancingColor===!1&&K.instanceColor!==null||Pt.envMap!==tt||Q.fog===!0&&Pt.fog!==Et||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Qt.numPlanes||Pt.numIntersection!==Qt.numIntersection)||Pt.vertexAlphas!==ie||Pt.vertexTangents!==Zt||Pt.morphTargets!==Kt||Pt.morphNormals!==Se||Pt.morphColors!==Ye||Pt.toneMapping!==Te||Xt.isWebGL2===!0&&Pt.morphTargetsCount!==ve)&&(ue=!0):(ue=!0,Pt.__version=Q.version);let vn=Pt.currentProgram;ue===!0&&(vn=He(Q,q,K));let Ps=!1,Be=!1,An=!1,Ne=vn.getUniforms(),fn=Pt.uniforms;if(Lt.useProgram(vn.program)&&(Ps=!0,Be=!0,An=!0),Q.id!==Z&&(Z=Q.id,Be=!0),Ps||b!==w){Ne.setValue(j,"projectionMatrix",w.projectionMatrix),Ne.setValue(j,"viewMatrix",w.matrixWorldInverse);let ke=Ne.map.cameraPosition;ke!==void 0&&ke.setValue(j,se.setFromMatrixPosition(w.matrixWorld)),Xt.logarithmicDepthBuffer&&Ne.setValue(j,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ne.setValue(j,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Be=!0,An=!0)}if(K.isSkinnedMesh){Ne.setOptional(j,K,"bindMatrix"),Ne.setOptional(j,K,"bindMatrixInverse");let ke=K.skeleton;ke&&(Xt.floatVertexTextures?(ke.boneTexture===null&&ke.computeBoneTexture(),Ne.setValue(j,"boneTexture",ke.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}K.isBatchedMesh&&(Ne.setOptional(j,K,"batchingTexture"),Ne.setValue(j,"batchingTexture",K._matricesTexture,A));let Ae=J.morphAttributes;if((Ae.position!==void 0||Ae.normal!==void 0||Ae.color!==void 0&&Xt.isWebGL2===!0)&&te.update(K,J,vn),(Be||Pt.receiveShadow!==K.receiveShadow)&&(Pt.receiveShadow=K.receiveShadow,Ne.setValue(j,"receiveShadow",K.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(fn.envMap.value=tt,fn.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),Be&&(Ne.setValue(j,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&On(fn,An),Et&&Q.fog===!0&&wt.refreshFogUniforms(fn,Et),wt.refreshMaterialUniforms(fn,Q,rt,H,zt),ys.upload(j,Ei(Pt),fn,A)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ys.upload(j,Ei(Pt),fn,A),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ne.setValue(j,"center",K.center),Ne.setValue(j,"modelViewMatrix",K.modelViewMatrix),Ne.setValue(j,"normalMatrix",K.normalMatrix),Ne.setValue(j,"modelMatrix",K.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let ke=Q.uniformsGroups;for(let Ti=0,Is=ke.length;Ti<Is;Ti++)if(Xt.isWebGL2){let qi=ke[Ti];ce.update(qi,vn),ce.bind(qi,vn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return vn}function On(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function xn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,q,J){re.get(w.texture).__webglTexture=q,re.get(w.depthTexture).__webglTexture=J;let Q=re.get(w);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,q){let J=re.get(w);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,J=0){D=w,B=q,C=J;let Q=!0,K=null,Et=!1,Dt=!1;if(w){let tt=re.get(w);tt.__useDefaultFramebuffer!==void 0?(Lt.bindFramebuffer(j.FRAMEBUFFER,null),Q=!1):tt.__webglFramebuffer===void 0?A.setupRenderTarget(w):tt.__hasExternalTextures&&A.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);let ie=w.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Dt=!0);let Zt=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Zt[q])?K=Zt[q][J]:K=Zt[q],Et=!0):Xt.isWebGL2&&w.samples>0&&A.useMultisampledRTT(w)===!1?K=re.get(w).__webglMultisampledFramebuffer:Array.isArray(Zt)?K=Zt[J]:K=Zt,T.copy(w.viewport),N.copy(w.scissor),P=w.scissorTest}else T.copy(ot).multiplyScalar(rt).floor(),N.copy(ut).multiplyScalar(rt).floor(),P=Mt;if(Lt.bindFramebuffer(j.FRAMEBUFFER,K)&&Xt.drawBuffers&&Q&&Lt.drawBuffers(w,K),Lt.viewport(T),Lt.scissor(N),Lt.setScissorTest(P),Et){let tt=re.get(w.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,tt.__webglTexture,J)}else if(Dt){let tt=re.get(w.texture),ie=q||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,tt.__webglTexture,J||0,ie)}Z=-1},this.readRenderTargetPixels=function(w,q,J,Q,K,Et,Dt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ht=Ht[Dt]),Ht){Lt.bindFramebuffer(j.FRAMEBUFFER,Ht);try{let tt=w.texture,ie=tt.format,Zt=tt.type;if(ie!==Ln&&It.convert(ie)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Kt=Zt===Ys&&(Wt.has("EXT_color_buffer_half_float")||Xt.isWebGL2&&Wt.has("EXT_color_buffer_float"));if(Zt!==xi&&It.convert(Zt)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Zt===mi&&(Xt.isWebGL2||Wt.has("OES_texture_float")||Wt.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-Q&&J>=0&&J<=w.height-K&&j.readPixels(q,J,Q,K,It.convert(ie),It.convert(Zt),Et)}finally{let tt=D!==null?re.get(D).__webglFramebuffer:null;Lt.bindFramebuffer(j.FRAMEBUFFER,tt)}}},this.copyFramebufferToTexture=function(w,q,J=0){let Q=Math.pow(2,-J),K=Math.floor(q.image.width*Q),Et=Math.floor(q.image.height*Q);A.setTexture2D(q,0),j.copyTexSubImage2D(j.TEXTURE_2D,J,0,0,w.x,w.y,K,Et),Lt.unbindTexture()},this.copyTextureToTexture=function(w,q,J,Q=0){let K=q.image.width,Et=q.image.height,Dt=It.convert(J.format),Ht=It.convert(J.type);A.setTexture2D(J,0),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,J.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,J.unpackAlignment),q.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Q,w.x,w.y,K,Et,Dt,Ht,q.image.data):q.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Q,w.x,w.y,q.mipmaps[0].width,q.mipmaps[0].height,Dt,q.mipmaps[0].data):j.texSubImage2D(j.TEXTURE_2D,Q,w.x,w.y,Dt,Ht,q.image),Q===0&&J.generateMipmaps&&j.generateMipmap(j.TEXTURE_2D),Lt.unbindTexture()},this.copyTextureToTexture3D=function(w,q,J,Q,K=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Et=w.max.x-w.min.x+1,Dt=w.max.y-w.min.y+1,Ht=w.max.z-w.min.z+1,tt=It.convert(Q.format),ie=It.convert(Q.type),Zt;if(Q.isData3DTexture)A.setTexture3D(Q,0),Zt=j.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)A.setTexture2DArray(Q,0),Zt=j.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Q.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,Q.unpackAlignment);let Kt=j.getParameter(j.UNPACK_ROW_LENGTH),Se=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Ye=j.getParameter(j.UNPACK_SKIP_PIXELS),Te=j.getParameter(j.UNPACK_SKIP_ROWS),yn=j.getParameter(j.UNPACK_SKIP_IMAGES),ve=J.isCompressedTexture?J.mipmaps[K]:J.image;j.pixelStorei(j.UNPACK_ROW_LENGTH,ve.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ve.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,w.min.x),j.pixelStorei(j.UNPACK_SKIP_ROWS,w.min.y),j.pixelStorei(j.UNPACK_SKIP_IMAGES,w.min.z),J.isDataTexture||J.isData3DTexture?j.texSubImage3D(Zt,K,q.x,q.y,q.z,Et,Dt,Ht,tt,ie,ve.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),j.compressedTexSubImage3D(Zt,K,q.x,q.y,q.z,Et,Dt,Ht,tt,ve.data)):j.texSubImage3D(Zt,K,q.x,q.y,q.z,Et,Dt,Ht,tt,ie,ve),j.pixelStorei(j.UNPACK_ROW_LENGTH,Kt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Se),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ye),j.pixelStorei(j.UNPACK_SKIP_ROWS,Te),j.pixelStorei(j.UNPACK_SKIP_IMAGES,yn),K===0&&Q.generateMipmaps&&j.generateMipmap(Zt),Lt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Lt.unbindTexture()},this.resetState=function(){B=0,C=0,D=null,Lt.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===jo?"display-p3":"srgb",e.unpackColorSpace=Me.workingColorSpace===ma?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qe?ki:lh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ki?Qe:ti}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},No=class extends Js{};No.prototype.isWebGL1Renderer=!0;var ca=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},la=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Ks=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new Fe,Jl=new Fe,Vr=[],Kl=new ni,H0=new Fe,Gs=new Oe,Hs=new Vi,js=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Kl.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Kl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Hs.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Jl.multiplyMatrices(n,ds),Gs.matrixWorld=Jl,Gs.raycast(t,Vr);for(let o=0,a=Vr.length;o<a;o++){let c=Vr[o];c.instanceId=r,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ha=class i extends mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Y,h=new fe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let g=n+p/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Un=class i extends mn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],g=[],x=0,y=[],m=n/2,d=0;E(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(g,2));function E(){let R=new Y,B=new Y,C=0,D=(e-t)/n;for(let Z=0;Z<=r;Z++){let b=[],T=Z/r,N=T*(e-t)+t;for(let P=0;P<=s;P++){let st=P/s,O=st*c+a,V=Math.sin(O),H=Math.cos(O);B.x=N*V,B.y=-T*n+m,B.z=N*H,p.push(B.x,B.y,B.z),R.set(V,D,H).normalize(),u.push(R.x,R.y,R.z),g.push(st,1-T),b.push(x++)}y.push(b)}for(let Z=0;Z<s;Z++)for(let b=0;b<r;b++){let T=y[b][Z],N=y[b+1][Z],P=y[b+1][Z+1],st=y[b][Z+1];h.push(T,N,st),h.push(N,P,st),C+=6}l.addGroup(d,C,0),d+=C}function v(R){let B=x,C=new fe,D=new Y,Z=0,b=R===!0?t:e,T=R===!0?1:-1;for(let P=1;P<=s;P++)p.push(0,m*T,0),u.push(0,T,0),g.push(.5,.5),x++;let N=x;for(let P=0;P<=s;P++){let O=P/s*c+a,V=Math.cos(O),H=Math.sin(O);D.x=b*H,D.y=m*T,D.z=b*V,p.push(D.x,D.y,D.z),u.push(0,T,0),C.x=V*.5+.5,C.y=H*.5*T+.5,g.push(C.x,C.y),x++}for(let P=0;P<s;P++){let st=B+P,O=N+P;R===!0?h.push(O,O+1,st):h.push(O+1,O,st),Z+=3}l.addGroup(d,Z,R===!0?1:2),d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qs=class i extends Un{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oo=class i extends mn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let v=new Y,R=new Y,B=new Y;for(let C=0;C<e.length;C+=3)g(e[C+0],v),g(e[C+1],R),g(e[C+2],B),c(v,R,B,E)}function c(E,v,R,B){let C=B+1,D=[];for(let Z=0;Z<=C;Z++){D[Z]=[];let b=E.clone().lerp(R,Z/C),T=v.clone().lerp(R,Z/C),N=C-Z;for(let P=0;P<=N;P++)P===0&&Z===C?D[Z][P]=b:D[Z][P]=b.clone().lerp(T,P/N)}for(let Z=0;Z<C;Z++)for(let b=0;b<2*(C-Z)-1;b++){let T=Math.floor(b/2);b%2===0?(u(D[Z][T+1]),u(D[Z+1][T]),u(D[Z][T])):(u(D[Z][T+1]),u(D[Z+1][T+1]),u(D[Z+1][T]))}}function l(E){let v=new Y;for(let R=0;R<r.length;R+=3)v.x=r[R+0],v.y=r[R+1],v.z=r[R+2],v.normalize().multiplyScalar(E),r[R+0]=v.x,r[R+1]=v.y,r[R+2]=v.z}function h(){let E=new Y;for(let v=0;v<r.length;v+=3){E.x=r[v+0],E.y=r[v+1],E.z=r[v+2];let R=m(E)/2/Math.PI+.5,B=d(E)/Math.PI+.5;o.push(R,1-B)}x(),p()}function p(){for(let E=0;E<o.length;E+=6){let v=o[E+0],R=o[E+2],B=o[E+4],C=Math.max(v,R,B),D=Math.min(v,R,B);C>.9&&D<.1&&(v<.2&&(o[E+0]+=1),R<.2&&(o[E+2]+=1),B<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function g(E,v){let R=E*3;v.x=t[R+0],v.y=t[R+1],v.z=t[R+2]}function x(){let E=new Y,v=new Y,R=new Y,B=new Y,C=new fe,D=new fe,Z=new fe;for(let b=0,T=0;b<r.length;b+=9,T+=6){E.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),R.set(r[b+6],r[b+7],r[b+8]),C.set(o[T+0],o[T+1]),D.set(o[T+2],o[T+3]),Z.set(o[T+4],o[T+5]),B.copy(E).add(v).add(R).divideScalar(3);let N=m(B);y(C,T+0,E,N),y(D,T+2,v,N),y(Z,T+4,R,N)}}function y(E,v,R,B){B<0&&E.x===1&&(o[v]=E.x-1),R.x===0&&R.z===0&&(o[v]=B/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var tr=class i extends Oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var er=class i extends mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new Y,u=new Y,g=[],x=[],y=[],m=[];for(let d=0;d<=n;d++){let E=[],v=d/n,R=0;d===0&&o===0?R=.5/e:d===n&&c===Math.PI&&(R=-.5/e);for(let B=0;B<=e;B++){let C=B/e;p.x=-t*Math.cos(s+C*r)*Math.sin(o+v*a),p.y=t*Math.cos(o+v*a),p.z=t*Math.sin(s+C*r)*Math.sin(o+v*a),x.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),m.push(C+R,1-v),E.push(l++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let v=h[d][E+1],R=h[d][E],B=h[d+1][E],C=h[d+1][E+1];(d!==0||o>0)&&g.push(v,R,C),(d!==n-1||c<Math.PI)&&g.push(R,B,C)}this.setIndex(g),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(y,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tn=class i extends mn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new Y,p=new Y,u=new Y;for(let g=0;g<=n;g++)for(let x=0;x<=s;x++){let y=x/s*r,m=g/n*Math.PI*2;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),a.push(p.x,p.y,p.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(p,h).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=s;x++){let y=(s+1)*g+x-1,m=(s+1)*(g-1)+x-1,d=(s+1)*(g-1)+x,E=(s+1)*g+x;o.push(y,m,E),o.push(m,d,E)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Es=class extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Gr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function W0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fo=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ol:r=t,a=2*e-n;break;case cl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ol:o=t,c=2*n-e;break;case cl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),y=x*x,m=y*x,d=-u*m+2*u*y-u*x,E=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*x+1,v=(-1-g)*m+(1.5+g)*y+.5*x,R=g*m-g*y;for(let B=0;B!==a;++B)r[B]=d*o[h+B]+E*o[l+B]+v*o[c+B]+R*o[p+B];return r}},Bo=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},zo=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case Xr:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&W0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,g=p+n;for(let x=0;x!==n;++x){let y=e[p+x];if(y!==e[u+x]||y!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let g=0;g!==n;++g)e[u+g]=e[p+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Xr;var Wi=class extends Nn{};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Wr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Nn{};ko.prototype.ValueTypeName="color";var Vo=class extends Nn{};Vo.prototype.ValueTypeName="number";var Go=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Vn.slerpFlat(r,0,o,l-a,o,l,c);return r}},nr=class extends Nn{InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.DefaultInterpolation=Xr;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Nn{};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Wr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Nn{};Ho.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let g=l[p],x=l[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},X0=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},fa=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lo=new Fe,jl=new Y,Ql=new Y,qo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),Ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ql),e.updateMatrixWorld(),lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yo=class extends qo{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Yo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tc="\\[\\]\\.:\\/",q0=new RegExp("["+tc+"]","g"),ec="[^"+tc+"]",Y0="[^"+tc.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",ec),Z0=/(WCOD+)?/.source.replace("WCOD",Y0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),j0=new RegExp("^"+$0+Z0+J0+K0+"$"),Q0=["material","materials","bones","map"],$o=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(t){let e=j0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=$o;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function nc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new mn,l=0;for(let h=0;h<i.length;++h){let p=i[h],u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(p.morphAttributes[g])}if(t){let g;if(e)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(e){let h=0,p=[];for(let u=0;u<i.length;++u){let g=i[u].index;for(let x=0;x<g.count;++x)p.push(g.getX(x)+h);h+=i[u].attributes.position.count}c.setIndex(p)}for(let h in r){let p=Mh(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<p;++u){let g=[];for(let y=0;y<o[h].length;++y)g.push(o[h][y][u]);let x=Mh(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Mh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let l=0;l<i.length;++l)o.set(i[l].array,a),a+=i[l].array.length;let c=new tn(o,e,n);return s!==void 0&&(c.gpuType=s),c}var ic=(i,t,e)=>i+(t-i)*e;function bh(){let n=[[-12,30,3.2,0],[33,58,3.2,0],[58,66,3.2,.8],[66,74,3.2,1.6],[74,84,3.2,2.4],[86.5,110,3.2,.8],[116,136,3.2,0],[139,165,3.2,0],[185.5,205,3.2,0],[207.5,214,1.2,0],[216.5,226,1.1,0],[228,285,3.2,0],[288,312,3.2,0],[315,345,3.2,0],[348,400,3.2,0]],s=[[169,0],[175,1],[181,2]].map(([m,d])=>({s:m,ph:d,x:0,hw:1.4,hl:2})),r=[],o=[],a=[],c=[],l=[[0,108.4,.8],[0,155,0]],h=[[2.2,47,0],[-2.2,200,0],[0,240,0]],p=[[-2.6,90,.8],[-2.6,119,0],[-2.6,162,0],[-2.6,188,0],[-2.6,238,0],[0,320,0]],u=(m,d,E=0,v=1)=>{for(let R=0;R<v;R++)r.push([m,E+R*1.1,d])},g=(m,d,E,v,R,B=0,C=0)=>{for(let D=0;D<R;D++){let Z=R>1?D/(R-1):0;o.push([ic(m,E,Z),B+.75+Math.sin(Z*Math.PI)*C,ic(d,v,Z)])}},x=(m,d,E,v,R,B,C)=>{for(let D=0;D<C;D++){let Z=ic(R,B,C>1?D/(C-1):0),b=(Z-m)/E,T=v/27;o.push([0,d+.75+(b<T?v*b-13.5*b*b:v*v/54-17*(b-T)**2),Z,1])}};g(0,5,0,11,4),u(-1.2,16),u(0,16,0,2),u(1.2,16),x(29.4,0,7.3,10.6,30.4,33,3),a.push([0,42,0,2],[0,52,0,2.2]),g(-2,38,2,48,5),u(-2.3,55,0,2),u(2.3,55),g(0,60,0,82,8,1.4),u(2.2,70,1.6),u(-2.2,79,2.4,2),x(83.4,2.4,7.3,10.6,84.4,87.2,3),c.push([-1.6,96,.8],[1.6,103,.8]),g(1.6,93.5,1.6,97.5,3,.8),g(-1.6,101.5,-1.6,105,3,.8),x(107.6,1.7,7.3,16.2,109,115,5),u(-1.2,126,0,2),u(1.2,126,0,2),a.push([0,131,0,2]),x(135.4,0,9,10.6,136.4,138.8,3),a.push([-1,145,0,1.6],[1,150,0,1.8]),u(-2.4,143,0,3),u(2.4,148,0,2),x(154.2,.9,7.3,16.2,155.6,161.4,6),c.push([-2,159.5,0],[2,159.5,0]),s.forEach((m,d)=>o.push([0,.8,m.s+.8,0,d]));for(let m of[-2.75,-1.65,-.55,.55,1.65,2.75])u(m,194,0,2);g(0,189,0,192,3),a.push([0,201,0,2]),g(0,209,0,213,3),x(213.4,0,7.3,10.6,214.4,216.6,2),g(0,219.5,0,224.5,3),x(225.4,0,7.3,10.6,226.4,228.4,2),g(0,231,0,236,3),u(2.3,234,0,2),g(0,254,0,262,5),c.push([-1.9,268,0]),g(1.6,265.5,1.6,270,4),c.push([1.9,277,0]),g(-1.6,276,-1.6,280.5,4),x(284.4,0,8.2,10.6,285.4,288.2,3);for(let m of[-2.75,-1.65,-.55,.55,1.65,2.75])u(m,298);c.push([0,306,0]),g(-2.2,303,-2.2,308,4),x(311.4,0,8.2,10.6,312.4,315.2,3),c.push([-2.1,328,0],[-.3,328,0]),g(2.1,323.5,2.1,328,4),c.push([2.1,337,0],[.3,337,0]),g(-2.1,335.5,-2.1,340,4),x(344.4,0,8.2,10.6,345.4,348.4,3);for(let m of[-2.75,-1.65,-.55,.55,1.65,2.75])u(m,357,0,2);c.push([-1.9,366,0]),g(0,368,0,377,6);let y=[[0,36,0],[0,118,0],[0,318.5,0]];for(let m of[-.55,.55])u(m,47);for(let m of o)if(!m[3]&&m[4]==null)for(let d of n)m[2]>d[0]-.5&&m[2]<d[1]+.5&&Math.abs(m[0])<=d[2]&&(m[1]=Math.max(m[1],d[3]+.75));return{W:3.2,END:380,CHASE:250,seg:n,plats:s,crateDef:r,simitDef:o,geeseDef:a,thornDef:c,drumDef:l,nazarDef:h,bellDef:p,pepDef:y,awnDef:[],dolDef:[],tabDef:[],AY:.9,AV:13,keyDef:[2.7,112.6,6.7]}}var Mi=(i,t,e)=>i+(t-i)*e;function Sh(){let n=[[-12,60,3.2,0],[63,84,3.2,0],[84,88,3.2,.8],[88,94,3.2,1.6],[120.5,172,3.2,0],[175,200,3.2,0],[220.5,296,3.2,0],[299,322,3.2,0],[325,362,3.2,0],[365.3,420,3.2,0]],s=[[204,0],[210,1],[216,2]].map(([N,P])=>({s:N,ph:P,x:0,hw:1.4,hl:2,d:0})),r=[[0,97.6,3.5],[-1.4,104.4,2],[1.4,111,2],[0,117.2,2]],o=.9,a=13,c=[],l=[],h=[],p=[],u=[],g=[],x=[[-2.1,181.5,0]],y=[[2.2,81,0],[0,255,0]],m=[[0,226,0]],d=[[-2.6,64.5,0],[-2.6,121.8,0],[-2.6,176,0],[-2.6,222,0],[-2.6,251,0],[0,329,0]],E=[-2.1,187,4.9],v=(N,P,st=0,O=1,V=0)=>{for(let H=0;H<O;H++)c.push([N,st+H*1.1,P,V])},R=(N,P=1)=>{for(let st of[-2.75,-1.65,-.55,.55,1.65,2.75])v(st,N,0,P)},B=(N,P=4)=>{for(let st=0;st<P;st++)for(let O=0;O<=st;O++)v((O-st/2)*1.4,N+st*1.35,0,1,1)},C=(N,P,st,O,V,H=0)=>{for(let rt=0;rt<V;rt++){let at=V>1?rt/(V-1):0;l.push([Mi(N,st,at),H+.75,Mi(P,O,at)])}},D=(N,P)=>{let st=P/27;return N<st?P*N-13.5*N*N:P*P/54-17*(N-st)**2},Z=(N,P,st,O,V,H,rt,at=0,it=at)=>{for(let ot=0;ot<rt;ot++){let ut=Mi(V,H,rt>1?ot/(rt-1):0);l.push([Mi(at,it,rt>1?ot/(rt-1):0),P+.75+D((ut-N)/st,O),ut,1])}},b=(N,P,st,O=0)=>h.push([N,P,0,st,0]),T=(N,P=1.9)=>h.push([0,N,0,P,1]);C(0,6,0,11,3),u.push([0,14],[1.5,18],[0,22]),B(27),b(-1,36,1.2),b(1,39,1.2),C(-1.8,34,1.8,42,5),R(46,2),C(0,49,0,54,4),Z(59.4,0,7.3,10.6,60.4,63,3),T(71),T(79),C(0,66.2,0,67.6,2),C(0,74.4,0,75.8,2),C(0,82,0,83.4,2),C(0,85.5,0,92,3,1.6);for(let N=0;N<3;N++){let P=r[N],st=r[N+1],O=a/27+Math.sqrt(a*a/27/34),V=N?P[1]:P[1]-1.5,H=(st[1]-V)/O;Z(V,o,H,a,Mi(V,st[1],.25),Mi(V,st[1],.75),3,Mi(P[0],st[0],.25),Mi(P[0],st[0],.75))}u.push([0,127],[-1.5,131],[0,135]),B(149),b(-1.5,159,.8),b(0,161,1),b(1.5,163,.8),R(145,1),C(0,154,0,157,2),C(0,165,0,170,3),Z(171.4,0,7.3,10.6,172.4,175,3),T(186,1.8),T(194,1.9),C(0,178,0,180,2),C(0,190.4,0,191.6,2),C(0,197,0,198,2),s.forEach((N,P)=>l.push([0,.8,N.s+.8,0,P])),R(231,2),p.push([-1.6,236.5,0],[0,239.5,0]),b(0,243,2),C(1.7,235,1.7,240,3),C(0,246,0,250,3),C(0,266,0,269,3),g.push([-1.55,279,1],[0,288.3,0],[1.55,316.5,1],[0,336,1],[1.3,345,1],[0,353,0],[-1.4,383,1]),C(1.7,276.5,1.7,281,3),Z(286.6,0,8.2,10.6,287.2,290,3),Z(295.4,0,8.2,10.6,296.4,299.2,3),C(0,304,0,307,3),R(309),C(-1.7,314.5,-1.7,318,3),Z(321.4,0,8.2,10.6,322.4,325.2,3),C(-2.1,343,-2.1,347,3),Z(351.3,0,8.2,10.6,352,354.6,3),Z(361.4,0,8.2,10.6,362.4,365.4,3),R(375,2),C(1.7,381,1.7,385,3),C(0,389,0,393,3);for(let N of l)if(!N[3]&&N[4]==null)for(let P of n)N[2]>P[0]-.5&&N[2]<P[1]+.5&&(N[1]=Math.max(N[1],P[3]+.75));return{W:3.2,END:396,CHASE:262,seg:n,plats:s,crateDef:c,simitDef:l,geeseDef:h,thornDef:p,drumDef:x,nazarDef:y,bellDef:d,pepDef:m,awnDef:r,dolDef:u,tabDef:g,AY:o,AV:a,keyDef:E}}var eg={1:{ad:"Köy",gok:"#8fd0ee",sis:["#bfe0e6",32,88],gun:["#fff0cf",2.5],esya:"Amcanın pantolonu",bitis:"Köyden kurtuldu!",ara:13,hedef:9.5,hiz:12,pay:.35,muzik:1900,kart:2700},2:{ad:"Pazar",gok:"#8ccbe0",sis:["#f3dcb4",34,92],gun:["#ffe0a8",2.8],esya:"Amcanın anahtarı",bitis:"Pazardan kurtuldu!",ara:11,hedef:7.4,hiz:12.6,pay:.2,muzik:3900,kart:4700}};function wh(i,t,e){let n=eg[i],s=new AbortController,r={signal:s.signal},o=!1,a=f=>document.getElementById(f),c=(f,M,L)=>Math.max(M,Math.min(L,f)),l=(f,M,L)=>f+(M-f)*L,h=7,p=()=>(h=h*16807%2147483647,h/2147483647),u=(f,M)=>f+p()*(M-f),g=f=>f[Math.floor(p()*f.length)],x=new Js({canvas:a("c"),antialias:!0,powerPreference:"high-performance"});x.shadowMap.enabled=!0,x.shadowMap.type=Zo;let y=new la;y.background=new he(n.gok),y.fog=new ca(...n.sis);let m=new hn(60,1,.1,260);y.add(new fa("#e2f4ff","#b98a5a",1.7));let d=new da(...n.gun);d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-13,right:13,top:20,bottom:-20,near:1,far:60}),d.shadow.bias=-.0015,d.shadow.normalBias=.03,y.add(d,d.target);function E(){let f=innerWidth,M=innerHeight;x.setPixelRatio(Math.min(devicePixelRatio||1,2)),x.setSize(f,M,!1),m.aspect=f/M,m.fov=f<M?70:52,m.updateProjectionMatrix()}addEventListener("resize",E,r),E();let v=new Es({vertexColors:!0}),R=new Fe,B=new Vn,C=new Ss,D=new Y,Z=new Y,b=new he,T=new ii({color:"#2a1830",side:rn});class N{constructor(M=0){this.l=[],this.o=[],this.ol=M}nl(...M){let L=this.ol;return this.ol=-1,this.add(...M),this.ol=L,this}add(M,L,I=0,z=0,W=0,X=[0,0,0],G=[1,1,1]){if(M=M.index?M.toNonIndexed():M.clone(),M.deleteAttribute("uv"),M.applyMatrix4(R.compose(D.set(I,z,W),B.setFromEuler(C.set(...X)),Z.set(...G))),this.ol||M.computeVertexNormals(),this.ol>0){let xt=M.clone(),U=xt.attributes.position,ct=M.attributes.position.count&&this.tor;for(let dt=0;dt<U.count;dt++){let vt=D.set(U.getX(dt)-I,U.getY(dt)-z,U.getZ(dt)-W).normalize();ct&&vt.fromBufferAttribute(xt.attributes.normal,dt),U.setXYZ(dt,U.getX(dt)+vt.x*this.ol,U.getY(dt)+vt.y*this.ol,U.getZ(dt)+vt.z*this.ol)}xt.deleteAttribute("normal"),this.o.push(xt)}b.set(L);let nt=M.attributes.position.count,lt=new Float32Array(nt*3);for(let xt=0;xt<nt;xt++)lt.set([b.r,b.g,b.b],xt*3);return M.setAttribute("color",new tn(lt,3)),this.l.push(M),this}box(M,L,I,z,W,X,G,nt){return this.add(st,M,W,X,G,nt,[L,I,z])}geo(){return nc(this.l)}mesh(M=!0,L=!1){let I=new Oe(this.geo(),v);return I.castShadow=M,I.receiveShadow=L,this.o.length&&I.add(new Oe(nc(this.o),T)),I}}let P=new er(1,17,12),st=new Hi(1,1,1),O=new tr(1,2),V=new tr(1,1),H=new Un(1,1,1,14),rt=new Qs(1,1,10),at=new Qs(1,1,4),{W:it,END:ot,CHASE:ut,seg:Mt,plats:et,crateDef:ft,simitDef:Tt,geeseDef:zt,thornDef:Bt,drumDef:ne,nazarDef:se,bellDef:Jt,pepDef:de,awnDef:j,dolDef:je,tabDef:Wt,AY:Xt,AV:Lt,keyDef:_e}=(i===1?bh:Sh)(),re=[];if(i===1){let f=L=>{let I=0;for(let z of Mt)L>z[0]-4&&L<z[1]+4&&(I=Math.max(I,z[3]));return I+.35},M=L=>L<130?0:L<ut-6?1:2;for(let L=-20;L<410;L+=20){let I=new N,z=W=>W>=L&&W<L+20;for(let[W,X,G,nt]of Mt){let lt=Math.max(W,L),xt=Math.min(X,L+20);if(xt<=lt)continue;let U=xt-lt,ct=-(lt+xt)/2,dt=M((lt+xt)/2);if(G<2){I.box("#7a4a25",G*2,.35,U,0,nt-.18,ct);for(let vt=lt+.4;vt<xt;vt+=.8)I.box(g(["#b67a42","#a96d38","#c48a50"]),G*2+.2,.1,.68,0,nt-.04,-vt);continue}I.box(["#a9794c","#8b7a5c","#c98d58"][dt],G*2,8,U,0,nt-4.1,ct);for(let vt=lt;vt<xt-.05;vt+=1.6){let At=Math.min(1.6,xt-vt);for(let Ft=0;Ft<4;Ft++)I.box(g([["#e2c48e","#d9b87e","#e9cf9f"],["#cfc6a4","#c3bb98","#d9d2b4"],["#eec28e","#e5b57d","#f4cf9f"]][dt]),1.54,.12,At-.06,-2.4+Ft*1.6,nt-.06,-(vt+At/2))}z(X-.01)&&X<395&&I.box("#fff3d6",G*2,.14,.3,0,nt-.05,-(X-.15)),z(W)&&W>0&&I.box("#fff3d6",G*2,.14,.3,0,nt-.05,-(W+.15))}for(let W=L;W<L+20;W+=5){let X=f(W+2.5),G=M(W);for(let nt of[-1,1]){if(G===1){if(I.box("#79ab48",1.9,9,5.02,nt*(it+1),X-4.5,-(W+2.5)),I.box(nt<0?"#3fb0cf":"#79ab48",(nt<0,4.6),9,5.02,nt*(it+4.25),X-(nt<0?5.1:4.5),-(W+2.5)),I.box("#6f9f42",20,9,5.02,nt*(it+16.5),X-4.4,-(W+2.5)),nt<0)for(let lt=0;lt<3;lt++)I.box("#c9f0f7",u(.5,1.3),.03,.09,-(it+u(2.6,5.9)),X-.585,-(W+u(0,5)))}else I.box(["#6f9f42","","#d8995f"][G],26,9,5.02,nt*(it+13.05),X-4.5,-(W+2.5));if(G===1){for(let lt of[.4,2.5,4.6])I.box("#8d5a35",.2,1,.2,nt*(it+.35),X+.4,-(W+lt));for(let lt of[.35,.72])I.box("#a9713f",.1,.14,5,nt*(it+.35),X+lt,-(W+2.5))}else I.box(["#8f8371","","#b97947"][G],.5,.5,4.8,nt*(it+.35),X+.2,-(W+2.5));if(G===2)for(let xt=0;xt<2;xt++){let U=nt*u(5.6,14),ct=u(3.5,8),dt=u(.9,1.7),vt=-(W+u(0,5));I.add(rt,g(["#e7b483","#dda470","#f0c496"]),U,X+ct*.6,vt,[0,u(0,3),0],[dt*1.5,ct*1.25,dt*1.5]),I.add(rt,"#8c5a3e",U,X+ct*1.12,vt,[0,0,0],[dt*.85,dt*1.3,dt*.85]),p()<.5&&I.box("#5c3322",.5,.8,.2,U-nt*dt*.75,X+ct*.3,vt,[0,nt*1.57,0])}}}for(let W=L;W<L+20;W+=6.6)for(let X of[-1,1]){let G=f(W),nt=M(W),lt=X*u(7,7.8),xt=-(W+3);if(nt===0)if(p()<.62){let U=u(2.6,3.8);I.box(g(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,U,4.4,lt,G+U/2,xt),I.box("#8d5a35",4.1,.3,4.5,lt,G+U*.52,xt),I.add(at,g(["#c9502f","#b9452b","#d4613a"]),lt,G+U+.75,xt,[0,.785,0],[3.7,1.5,3.7]);for(let ct of[-1.1,1.1])I.box("#3c6f8a",.12,.9,.75,lt-X*2.02,G+U*.76,xt+ct),I.box("#2f8f83",.14,1,.28,lt-X*2.04,G+U*.76,xt+ct+.52);I.box("#6b3d22",.12,1.4,.9,lt-X*2.02,G+.7,xt)}else for(let U=0;U<2;U++){let ct=X*u(4.8,8),dt=xt+u(-2.4,2.4),vt=u(1.4,2.2);I.add(H,"#7c5232",ct,G+vt/2,dt,[0,0,0],[.2,vt,.2]),I.add(V,g(["#4f8d38","#63a244","#3f7c3a"]),ct,G+vt+.8,dt,[0,u(0,3),0],[1.2,1.3,1.2]),I.add(V,"#7ab555",ct-.3,G+vt+1.5,dt,[0,0,0],[.7,.7,.7])}if(nt===1){let U=(dt,vt,At)=>{if(At===0)I.add(H,"#75503f",dt,G+.6,vt,[0,0,0],[.16,1.4,.16]),I.add(V,"#3f8f5f",dt,G+3.4,vt,[0,u(0,3),0],[.75,2.7,.75]),I.add(V,"#57a873",dt-.12,G+4,vt+.1,[0,0,0],[.5,1.8,.5]);else{I.add(H,"#7c5232",dt,G+1,vt,[0,0,.08],[.24,2.2,.24]),I.add(V,"#8dbb4e",dt,G+2.7,vt,[0,0,0],[1.5,1,1.5]);for(let Ft=0;Ft<9;Ft++){let k=Ft*.7;I.add(V,Ft%2?"#a3cc5e":"#7fae45",dt+Math.cos(k)*1.25,G+1.75,vt+Math.sin(k)*1.25,[0,0,0],[.28,1.05,.28])}}},ct=(dt,vt,At)=>{for(let Ft=0;Ft<4;Ft++){let k=u(-.25,.25),Ct=u(.8,1.3);I.box("#5f9440",.05,Ct,.05,dt+k,At+Ct/2,vt+u(-.2,.2),[0,0,k*.5]),Ft%2&&I.add(V,"#7a4a25",dt+k*1.2,At+Ct,vt,[0,0,0],[.07,.2,.07])}};if(X<0){for(let dt=0;dt<3;dt++)ct(-(it+u(1.7,2.1)),xt+u(-3,3),G-.2);I.add(V,"#a8a69a",-(it+u(2.8,5.6)),G-.6,xt+u(-3,3),[0,u(0,3),0],[u(.3,.6),.32,u(.3,.6)]),U(-u(10.6,12.5),xt,p()<.5?0:1),p()<.6&&U(-u(13,16),xt+2,0)}else{let dt=p();if(dt<.4){let vt=u(5.2,6.6);I.add(H,"#e8bd4e",vt,G+.75,xt,[0,0,1.57],[.75,1.2,.75]),I.add(H,"#c9952f",vt,G+.75,xt,[0,0,1.57],[.5,1.22,.5]),U(u(8.5,10),xt+1,0)}else U(u(5.8,7.5),xt+u(-1,1),dt<.7?1:0);for(let vt=0;vt<5;vt++)I.add(V,g(["#ffffff","#ffd84a","#ff8fb0","#e0452c"]),it+u(.9,3.6),G+.14,xt+u(-3,3),[0,0,0],[.1,.1,.1])}}}y.add(I.mesh(!0,!0))}for(let L of[152,207]){let I=new N,z=-12.2,W=-L;I.box("#b9b2a0",6,3.4,6,z,1.7,W);for(let lt=0;lt<26;lt++)I.box(g(["#a49d8b","#cbc5b4","#958e7d"]),.07,.34,.62,z+3.02,u(.3,3.2),W+u(-2.7,2.7));I.box("#fff3df",6.1,2.2,6.1,z,4.4,W);for(let lt of[-2.95,0,2.95])I.box("#7a4a25",.14,2.2,.24,z+3.06,4.4,W+lt);I.box("#7a4a25",.14,.24,6.2,z+3.06,3.4,W),I.add(at,"#c9502f",z,7,W,[0,.785,0],[5.3,3,5.3]);for(let lt of[-1.5,1.5])I.box("#3c6f8a",.16,1,.9,z+3.08,4.5,W+lt);I.box("#6b3d22",2.6,.3,.3,z+3.6,2,W),y.add(I.mesh(!0,!0));let X=new N,G=2.35;for(let lt of[-.5,.5]){for(let xt=0;xt<16;xt++){let U=xt/16*6.283;X.box("#8d5a35",.16,.24,.95,lt,Math.cos(U)*G,Math.sin(U)*G,[U,0,0])}for(let xt=0;xt<4;xt++)X.box("#7a4a25",.12,G*2,.18,lt,0,0,[xt*.785,0,0])}for(let lt=0;lt<16;lt++){let xt=lt/16*6.283;X.box("#a9713f",1.15,.62,.09,0,Math.cos(xt)*(G+.12),Math.sin(xt)*(G+.12),[xt,0,0])}X.add(H,"#5c3322",0,0,0,[0,0,1.57],[.3,1.5,.3]);let nt=X.mesh(!0,!0);nt.position.set(z+4.2,1.75,W),y.add(nt),re.push(nt)}}else{let f=I=>{let z=0;for(let W of Mt)I>W[0]-4&&I<W[1]+4&&(z=Math.max(z,W[3]));return z+.35},M=I=>1,L=I=>I<90?0:I<ut-8?1:2;for(let I=-20;I<410;I+=20){let z=new N,W=X=>X>=I&&X<I+20;for(let[X,G,nt,lt]of Mt){let xt=Math.max(X,I),U=Math.min(G,I+20);if(U<=xt)continue;let ct=U-xt,dt=-(xt+U)/2,vt=M((xt+U)/2);if(nt<2){z.box("#7a4a25",nt*2,.35,ct,0,lt-.18,dt);for(let Ft=xt+.4;Ft<U;Ft+=.8)z.box(g(["#b67a42","#a96d38","#c48a50"]),nt*2+.2,.1,.68,0,lt-.04,-Ft);continue}let At=L((xt+U)/2);z.box(["#b98a55","#7f8fa0","#b5673f"][At],nt*2,8,ct,0,lt-4.1,dt);for(let Ft=xt;Ft<U-.05;Ft+=1.6){let k=Math.min(1.6,U-Ft);for(let Ct=0;Ct<4;Ct++)z.box(g([["#ecd09a","#e3c288","#f2dcae"],["#c9d3d6","#bac7cd","#d8dfdf"],["#d98e62","#e3a077","#cf8055"]][At]),1.54,.12,k-.06,-2.4+Ct*1.6,lt-.06,-(Ft+k/2))}W(G-.01)&&G<395&&z.box("#fff3d6",nt*2,.14,.3,0,lt-.05,-(G-.15)),W(X)&&X>0&&z.box("#fff3d6",nt*2,.14,.3,0,lt-.05,-(X+.15))}for(let X=I;X<I+20;X+=5){let G=f(X+2.5),nt=M(X);for(let lt of[-1,1])if(z.box(["#c79a62","#93a0aa","#a65f3c"][L(X)],26,9,5.02,lt*(it+13.05),G-4.5,-(X+2.5)),z.box(["#8f8371","#efe0bd","#b97947"][nt],.5,.5,4.8,lt*(it+.35),G+.2,-(X+2.5)),nt===2)for(let U=0;U<2;U++){let ct=lt*u(5.6,14),dt=u(3.5,8),vt=u(.9,1.7),At=-(X+u(0,5));z.add(rt,g(["#e7b483","#dda470","#f0c496"]),ct,G+dt*.6,At,[0,u(0,3),0],[vt*1.5,dt*1.25,vt*1.5]),z.add(rt,"#8c5a3e",ct,G+dt*1.12,At,[0,0,0],[vt*.85,vt*1.3,vt*.85]),p()<.5&&z.box("#5c3322",.5,.8,.2,ct-lt*vt*.75,G+dt*.3,At,[0,lt*1.57,0])}}for(let X=I;X<I+20;X+=6.6)for(let G of[-1,1]){let nt=f(X),lt=M(X),xt=G*u(7,7.8),U=-(X+3);if(lt===0)if(p()<.62){let ct=u(2.6,3.8);z.box(g(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,ct,4.4,xt,nt+ct/2,U),z.box("#8d5a35",4.1,.3,4.5,xt,nt+ct*.52,U),z.add(at,g(["#c9502f","#b9452b","#d4613a"]),xt,nt+ct+.75,U,[0,.785,0],[3.7,1.5,3.7]);for(let dt of[-1.1,1.1])z.box("#3c6f8a",.12,.9,.75,xt-G*2.02,nt+ct*.76,U+dt),z.box("#2f8f83",.14,1,.28,xt-G*2.04,nt+ct*.76,U+dt+.52);z.box("#6b3d22",.12,1.4,.9,xt-G*2.02,nt+.7,U)}else for(let ct=0;ct<2;ct++){let dt=G*u(4.8,8),vt=U+u(-2.4,2.4),At=u(1.4,2.2);z.add(H,"#7c5232",dt,nt+At/2,vt,[0,0,0],[.2,At,.2]),z.add(V,g(["#4f8d38","#63a244","#3f7c3a"]),dt,nt+At+.8,vt,[0,u(0,3),0],[1.2,1.3,1.2]),z.add(V,"#7ab555",dt-.3,nt+At+1.5,vt,[0,0,0],[.7,.7,.7])}if(lt===1){let ct=g(["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"]),dt=G*5.3;for(let At of[-2,2])for(let Ft of[-1,1])z.add(H,"#7a4a25",dt+Ft,nt+1.3,U+At,[0,0,0],[.08,2.6,.08]);for(let At=0;At<6;At++)z.box(At%2?"#fff3df":ct,2.9,.12,.76,dt,nt+2.75,U-1.9+At*.76,[0,0,G*.22]);z.box("#8d5a35",1.5,.9,4,dt,nt+.45,U);for(let At=0;At<9;At++)z.add(V,g(["#e0452c","#f0a02c","#6aa83a","#f4d03f","#8d3b72"]),dt-G*u(-.4,.55),nt+1.05,U+u(-1.7,1.7),[0,0,0],[.24,.24,.24]);{let At=u(5,8);z.box(g(["#f2c9a8","#fff3df","#e9b98a","#f5d77f","#a9d3cf","#eeb0a0"]),4,At,6.5,G*9.2,nt+At/2-.5,U);for(let Ft of[-1.7,0,1.7])z.box("#3c6f8a",.1,1.1,.8,G*7.17,nt+3.6,U+Ft),z.box("#fff3df",.16,.16,1.1,G*7.15,nt+2.95,U+Ft);z.box("#b9452b",4.5,.35,6.7,G*9.2,nt+At-.4,U)}let vt=(At,Ft,k)=>{let Ct=p()<.5,Ve=g(["#f0b184","#f6c19b","#e3a377"]);z.add(H,g(["#4a5573","#5a3f86","#3f5fa8","#6b4a3a"]),At,nt+.35,Ft,[0,0,0],[.26,.7,.24]),z.add(V,k,At,nt+1,Ft,[0,0,0],[.36,.46,.32]),z.add(V,Ve,At,nt+1.65,Ft,[0,0,0],[.26,.28,.26]),z.add(V,g(Ct?["#c42a6e","#e7a020","#3f9c8f","#fff3df"]:["#5b6b54","#3a2a22","#d9772e"]),At+(At>0?.07:-.07),nt+1.76,Ft,[0,0,0],[.31,Ct?.31:.2,.31])};vt(G*6.4,U+u(-1,1),g(["#ffffff","#e7a020","#8fc7e8","#d63d3d"])),p()<.7&&vt(G*4.15,U+u(-2.6,2.6),g(["#ffc531","#5b6788","#3f9c8f","#ee8fa8","#8a4b32"]))}}{let X=-(I+10);for(let G=0;G<19;G++){let nt=-9+G,lt=12-(1-(nt/9)**2)*1.2;z.add(at,["#d63d3d","#f4d03f","#1f8f8a","#fff3df"][G%4],nt,lt-.3,X,[Math.PI,.785,0],[.4,.75,.08]),z.box("#2a1830",1.02,.04,.04,nt,lt+.06,X)}}y.add(z.mesh(!0,!0))}}{let f=new N;for(let M of[-1,1])f.box("#f6dfba",1.5,6,2,M*3.4,3,-ot),f.add(at,"#c9502f",M*3.4,6.6,-ot,[0,.785,0],[1.4,1.4,1.4]);f.box("#f6dfba",6,1.5,1.6,0,5.2,-ot);for(let M=0;M<8;M++)for(let L=0;L<3;L++)f.box((M+L)%2?"#2a1830":"#ffffff",.72,.05,.5,-2.52+M*.72,.01,-ot-.9-L*.5);for(let M=0;M<9;M++)f.box(["#d63d3d","#f4d03f","#1f8f8a"][M%3],.45,.6,.08,-2.2+M*.55,4.2,-ot+.9,[0,0,.785]);y.add(f.mesh(!0,!0))}let A=new Oe(new Zs(300,620),new Es({color:"#2f9dbb"}));A.rotation.x=-Math.PI/2,A.position.set(0,-4.6,-190),y.add(A);let S=new be;{let f=new N;for(let I=0;I<30;I++){let z=I/30*6.283,W=u(16,34);f.add(rt,g(["#8fb9c4","#9cc4cb","#85aebd"]),Math.cos(z)*120,W/2-9,Math.sin(z)*120,[0,u(0,3),0],[22,W,22])}let M=new Oe(f.geo(),new ii({vertexColors:!0,fog:!1}));S.add(M);let L=new N;for(let I=0;I<12;I++){let z=u(0,6.28),W=u(32,50);for(let X=0;X<3;X++)L.add(V,"#ffffff",Math.cos(z+X*.07)*110,W+(X==1?2:0),Math.sin(z+X*.07)*110,[0,0,0],[8,3.4,5])}S.add(new Oe(L.geo(),new ii({color:"#fff",fog:!1})))}y.add(S);let $=(f,M,L,I)=>(f.position.set(M,L,-I),y.add(f),f),_t=(()=>{let f=new N;f.box("#c98743",1,1,1,0,0,0);for(let M of[-1,1])for(let L of[-1,1])f.box("#8a5426",1.08,.16,.16,0,M*.46,L*.46),f.box("#8a5426",.16,1.08,.16,M*.46,0,L*.46),f.box("#8a5426",.16,.16,1.08,M*.46,L*.46,0);for(let M of[-1,1])f.box("#a96a32",.14,1.15,.04,0,0,M*.51,[0,0,.785]),f.box("#a96a32",.04,1.15,.14,M*.51,0,0,[.785,0,0]);return f.geo()})(),mt=(()=>{let f=new N;return f.add(P,"#d97a45",0,-.12,0,[0,0,0],[.5,.44,.5]),f.add(H,"#d97a45",0,.3,0,[0,0,0],[.2,.3,.2]),f.add(H,"#b85c2e",0,.47,0,[0,0,0],[.3,.1,.3]),f.add(H,"#fff3df",0,-.06,0,[0,0,0],[.505,.1,.505]),f.add(H,"#1f8f8a",0,-.2,0,[0,0,0],[.5,.06,.5]),f.add(H,"#b85c2e",0,-.5,0,[0,0,0],[.28,.08,.28]),f.geo()})(),ht=ft.map(([f,M,L,I])=>{let z=new Oe(I?mt:_t,v);return z.castShadow=z.receiveShadow=!0,$(z,f,M+.54,L),{x:f,y:M,y0:M,s:L,m:z,kd:I,on:!0,vy:0}}),Nt=(()=>{let f=new N;f.add(O,"#fffdf5",0,.5,0,[0,0,0],[.36,.34,.52]),f.add(rt,"#fffdf5",0,.66,.5,[1.1,0,0],[.2,.5,.2]),f.add(H,"#fffdf5",0,.95,-.36,[-.15,0,0],[.11,.75,.11]),f.add(O,"#fffdf5",0,1.35,-.42,[0,0,0],[.19,.18,.21]),f.add(rt,"#f08a24",0,1.31,-.7,[-1.57,0,0],[.1,.34,.1]);for(let M of[-1,1])f.add(O,"#222",M*.14,1.42,-.54,[0,0,0],[.045,.06,.045]),f.box("#222",.16,.04,.05,M*.12,1.52,-.56,[0,0,M*.5]),f.add(O,"#e3e6e4",M*.34,.56,.06,[0,0,0],[.09,.22,.38]),f.box("#f08a24",.07,.25,.07,M*.15,.12,0),f.box("#f08a24",.18,.05,.26,M*.15,.03,-.07);return f.geo()})(),wt=(()=>{let f=new N;f.box("#2f7fb5",1,.5,1.5,0,.75,-.35),f.box("#245f8a",1.1,.1,1.6,0,1,-.35);for(let M of[-1,1])f.add(H,"#33303f",M*.56,.36,-.45,[0,0,1.57],[.36,.12,.36]),f.add(H,"#f4d03f",M*.62,.36,-.45,[0,0,1.57],[.14,.06,.14]),f.box("#7a4a25",.08,.08,.8,M*.36,.85,.65);for(let M=0;M<22;M++)f.add(V,g(["#f08a24","#f59a30","#e87a1a"]),u(-.38,.38),1.1+u(0,.3),-.35+u(-.6,.6),[0,0,0],[.19,.19,.19]);f.add(H,"#4a5573",0,.4,1.25,[0,0,0],[.27,.8,.24]),f.add(P,"#ffffff",0,1.1,1.22,[0,0,0],[.38,.45,.32]),f.add(P,"#f0b184",0,1.8,1.2,[0,0,0],[.29,.31,.29]),f.add(P,"#3a2a22",0,1.95,1.27,[0,0,0],[.31,.22,.3]),f.box("#3a2a22",.34,.08,.08,0,1.7,.92);for(let M of[-1,1])f.add(P,"#ffffff",M*.36,1.15,.95,[1.2,0,0],[.1,.3,.1]),f.add(P,"#222",M*.1,1.84,.92,[0,0,0],[.04,.05,.03]);return f.geo()})(),Rt=zt.map(([f,M,L,I,z],W)=>{let X=new Oe(z?wt:Nt,v);return X.castShadow=!0,$(X,f,L,M),{x:f,x0:f,y:L,s:M,a:I,m:X,cart:z,ph:W*1.3,on:!0,fly:0}}),$t=(()=>{let f=new N;f.add(V,"#4c7a3a",0,.4,0,[0,0,0],[.75,.5,.6]);for(let M=0;M<22;M++){let L=u(0,6.28),I=u(.1,1.3),z=Math.cos(I);f.add(rt,M%3?"#f3e6c2":"#e06a8f",Math.cos(L)*z*.75,.4+Math.sin(I)*.5,Math.sin(L)*z*.62,[Math.sin(L)*(1.57-I),0,-Math.cos(L)*(1.57-I)],[.07,.45,.07])}return f.geo()})(),Qt=Bt.map(([f,M,L])=>{let I=new Oe($t,v);return I.castShadow=!0,$(I,f,L,M),I.scale.set(1.25,1,1.1),{x:f,s:M,y:L,m:I,on:!0}}),pt=(()=>{let f=new N;f.add(H,"#c93b32",0,.4,0,[0,0,0],[.85,.7,.85]),f.add(H,"#fff3d6",0,.78,0,[0,0,0],[.82,.08,.82]);for(let M of[.08,.72])f.add(H,"#e7a020",0,M,0,[0,0,0],[.92,.12,.92]);for(let M=0;M<12;M++){let L=M/12*6.283;f.box("#fff3d6",.05,.66,.05,Math.cos(L)*.87,.4,Math.sin(L)*.87,[0,-L,(M%2,0)])}return f.geo()})(),ge=ne.map(([f,M,L])=>{let I=new Oe(pt,v);return I.castShadow=!0,$(I,f,L,M),{x:f,s:M,y:L,m:I,t:0}}),te=se.map(([f,M,L])=>{let I=new N;I.add(H,"#1746a8",0,0,0,[1.57,0,0],[.5,.14,.5]),I.add(H,"#ffffff",0,0,0,[1.57,0,0],[.35,.18,.35]),I.add(H,"#58b8ee",0,0,0,[1.57,0,0],[.24,.22,.24]),I.add(H,"#101828",0,0,0,[1.57,0,0],[.11,.26,.11]);let z=I.mesh();return $(z,f,L+1,M),{x:f,s:M,y:L,m:z,on:!0}}),jt=Jt.map(([f,M,L])=>{let I=new N;I.box("#7a4a25",.18,2.6,.18,-.6,1.3,0),I.box("#7a4a25",.18,2.6,.18,.6,1.3,0),I.box("#8d5a35",1.6,.2,.26,0,2.6,0);let z=new be;z.add(I.mesh());let W=new N;W.add(new Un(.16,.42,.6,14),"#f0b429",0,-.45,0),W.add(O,"#f0b429",0,-.16,0,[0,0,0],[.17,.14,.17]),W.add(O,"#8a5a12",0,-.8,0,[0,0,0],[.1,.1,.1]);let X=W.mesh();return X.position.y=2.5,X.scale.setScalar(1.35),z.add(X),$(z,f,L,M),f===0&&z.scale.set(4.4,1.75,1.5),f===0&&X.scale.set(1.35/2.5,1.35,1.35),{x:f,s:M,y:L,bell:X,on:!1,t:0}});for(let f of et){let M=new N;for(let L=0;L<5;L++)M.box(L%2?"#b67a42":"#c98d52",2.8,.25,.76,0,-.13,-1.6+L*.8);for(let L of[-1,1])M.box("#d63d3d",.16,.34,4.1,L*1.4,-.13,0);f.m=M.mesh(!0,!0),$(f.m,0,0,f.s)}let Vt=(()=>{let f=new N;f.add(new Tn(.3,.115,7,16),"#d98324");for(let M=0;M<16;M++){let L=M/16*6.283;f.add(V,"#ffeec2",Math.cos(L)*(.3+(M%2?.05:-.05)),Math.sin(L)*(.3+(M%2?.05:-.05)),M%4<2?.1:-.1,[0,0,0],[.03,.04,.03])}return f.geo()})(),It=new js(Vt,v,Tt.length);It.frustumCulled=!1,y.add(It);let qt=Tt.map(([f,M,L,,I])=>({x:f,y:M,s:L,p:I,on:!0,f:0})),ce=new be,pe=2.7;if(i===1){let f=new N;f.add(new Un(pe,pe,2.6,30),"#f6c431",0,0,0,[0,0,1.57]);for(let M of[-1,1]){f.add(new Un(pe*.9,pe*.9,.1,30),"#ffdf72",M*1.32,0,0,[0,0,1.57]);for(let[L,I,z]of[[1.2,.6,.42],[-.8,1.1,.5],[-1,-1,.34],[.7,-1.3,.46],[0,0,.3]])f.add(new Un(z,z,.12,12),"#d99a17",M*1.37,L,I,[0,0,1.57])}for(let M=0;M<11;M++){let L=M/11*6.283;f.add(V,"#d99a17",(M%3-1)*.75,Math.cos(L)*pe,Math.sin(L)*pe,[L,0,0],[.38,.09,.38])}ce.add(f.mesh())}ce.visible=!1,y.add(ce);let ee=Wt.map(([f,M,L],I)=>{let z=new N(.028),W=L?1.3:2.95,X=L?.85:.7,G=L?1.05:.42,nt=(U,ct,dt,vt)=>{for(let At=0;At<5;At++){let Ft=At*1.257;z.nl(P,"#ff8fb0",U+Math.cos(Ft)*.07,ct+(vt?Math.sin(Ft)*.07:0),dt+(vt?0:Math.sin(Ft)*.07),[0,0,0],[.05,vt?.05:.02,vt?.02:.05])}z.nl(P,"#ffd84a",U,ct,dt,[0,0,0],[.035,.035,.035])};z.add(st,"#fffaf0",0,G/2,0,[0,0,0],[W*2,G,X*2]);for(let U of[-1,1]){for(let ct=0;ct<W*2/.36;ct++)z.nl(P,"#ee3f5c",-W+.18+ct*.36,.06,U*X,[0,0,0],[.17,.09,.03]);for(let ct=0;ct<Math.floor(W*2/.6);ct++)nt(-W+.35+ct*.6,G*.62,U*(X+.015),1)}let lt=(U,ct,dt)=>{if(z.add(H,"#ffffff",U,G+.04,ct,[0,0,0],[.33,.05,.33]),dt===0)for(let[vt,At,Ft]of[[-.1,.13,-.08],[.1,.13,-.08],[0,.13,.1],[0,.25,0]])z.add(P,"#5f8f35",U+vt,G+At,ct+Ft,[0,.4,0],[.18,.075,.085]);else if(dt===1)for(let[vt,At,Ft]of[[-.11,.12,0],[.11,.12,0],[0,.24,0]])z.add(at,"#d99a3c",U+vt,G+At,ct+Ft,[0,.5,0],[.17,.2,.17]);else z.add(P,"#e0452c",U,G+.08,ct,[0,0,0],[.24,.12,.24])};if(L){for(let U of[-.85,0,.85])lt(U,-.45,(I+Math.round(U+1))%3);z.add(H,"#d63d3d",-.5,G+.42,.3,[0,0,0],[.42,.7,.42]),z.add(H,"#fff3df",-.5,G+.8,.3,[0,0,0],[.45,.08,.45]),z.add(P,"#2a1830",-.5,G+.89,.3,[0,0,0],[.07,.07,.07]),z.add(H,"#1f8f8a",.5,G+.3,.3,[0,0,0],[.4,.46,.4]),z.add(H,"#e7a020",.5,G+.72,.3,[0,0,0],[.33,.4,.33]),z.add(P,"#e7a020",.5,G+.95,.3,[0,0,0],[.32,.14,.32])}else for(let U=0;U<7;U++)lt(-2.5+U*.83,U%2?.22:-.2,U%3);let xt=z.mesh(!0,!0);return $(xt,f,0,M),{x:f,s:M,hi:L,hw:W,hd:X,h:L?2.15:.6,m:xt,on:!0}}),yt=j.map(([f,M,L],I)=>{let z=new N,W=["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"][I],X=Math.round(L*2/.5);for(let nt=0;nt<5;nt++)z.box(nt%2?"#fff3df":W,.64,.14,L*2,-1.28+nt*.64,-.07,0);for(let nt of[-1,1]){for(let lt=0;lt<5;lt++)z.add(V,lt%2?"#fff3df":W,-1.28+lt*.64,-.16,nt*L,[0,0,0],[.32,.22,.07]);for(let lt of[-1,1])z.add(H,"#7a4a25",lt*1.4,-3.2,nt*(L-.2),[0,0,0],[.09,6,.09])}let G=z.mesh(!0,!0);return $(G,f,Xt,M),{x:f,s:M,hl:L,m:G,t:0}}),F=(f=>{let M=new N(.03);M.add(P,"#5f8f35",0,0,0,[0,0,0],[.46,.21,.22]);for(let L of[-.22,0,.22])M.nl(P,"#456f24",L,0,0,[0,0,.25],[.025,.205,.215]);return M.nl(P,"#f4ead0",.42,0,0,[0,0,0],[.07,.12,.13]),M.nl(P,"#f4ead0",-.42,0,0,[0,0,0],[.07,.12,.13]),M}),bt=je.map(([f,M])=>{let L=F().mesh();return $(L,f,1,M),L.scale.setScalar(1.45),{x:f,s:M,y:0,m:L,on:!0}}),gt=(()=>{let f=new N(.03);if(i===1){f.add(st,"#3f5fa8",0,.35,0,[0,0,0],[.62,.22,.26]),f.add(st,"#2f4680",0,.47,0,[0,0,0],[.66,.08,.3]);for(let L of[-1,1])f.add(st,"#3f5fa8",L*.19,-.12,0,[0,0,L*.07],[.27,.85,.24]),f.add(st,"#8da7e0",L*.22,-.54,0,[0,0,L*.07],[.3,.08,.27]);f.nl(st,"#e7a020",-.2,-.05,-.135,[0,0,0],[.16,.16,.02])}else{f.tor=1,f.add(new Tn(.24,.08,10,20),"#ffc531",0,.35,0),f.tor=0,f.add(H,"#ffc531",0,-.2,0,[0,0,0],[.075,.7,.075]);for(let L of[-.28,-.48])f.add(st,"#ffc531",.15,L,0,[0,0,0],[.22,.1,.1])}let M=f.mesh();return $(M,_e[0],_e[2],_e[1]),M.scale.setScalar(1.3),{x:_e[0],s:_e[1],y:_e[2],m:M,on:!0}})(),kt="#fff4df",Gt="#ecd6b8",me="#c9773f",xe=new be,Ue=new be,qe=new be,ye=[],Ce=new be,Le=new be,an=new be,Cs=new be;Ce.add(Le);{let f=new N(.028);f.add(P,kt,0,.8,.05,[0,0,0],[.43,.41,.6]);for(let[G,nt,lt,xt]of[[0,1.06,-.22,.2],[.26,.98,.42,.17],[-.27,.98,.42,.17],[.3,.95,-.1,.17],[0,.98,.56,.18]])f.add(P,kt,G,nt,lt,[0,0,0],[xt,xt*.85,xt]);f.nl(P,me,-.17,1,.16,[0,0,0],[.28,.235,.32]),f.nl(P,me,.33,.82,.3,[0,0,0],[.13,.19,.2]),f.nl(P,Gt,0,.58,.05,[0,0,0],[.34,.21,.5]),f.add(P,kt,0,1.1,.68,[.7,0,0],[.1,.2,.1]),f.add(H,kt,0,1.02,-.46,[-.5,0,0],[.19,.5,.19]),f.tor=1,f.add(new Tn(.23,.06,8,18),"#e23c3c",0,1.04,-.5,[1.1,0,0]),f.tor=0,f.add(P,"#ffc531",0,.82,-.72,[0,0,0],[.12,.13,.12]),f.nl(P,"#c9861b",0,.71,-.74,[0,0,0],[.05,.05,.05]),Le.add(f.mesh());let M=new N(.026);M.add(P,kt,0,.12,0,[0,0,0],[.34,.35,.33]),M.nl(P,me,-.17,.18,-.12,[0,0,0],[.2,.25,.235]),M.add(P,"#f9d9c2",0,-.08,-.27,[0,0,0],[.33,.2,.24]);let L=new N(.026),I=new N(.026),z=new N(.02);L.nl(st,"#2a1830",0,-.15,-.485,[0,0,0],[.2,.025,.03]);for(let G of[-1,1]){M.nl(P,"#2a1830",G*.1,-.02,-.485,[0,0,0],[.032,.045,.025]),L.nl(P,"#2a1830",G*.11,-.135,-.48,[0,0,0],[.02,.03,.02]),L.add(P,"#fff9d6",G*.175,.2,-.25,[0,0,0],[.155,.155,.13]),L.nl(P,"#2a1830",G*.17,.165,-.365,[0,0,0],[.06,.04,.025]),I.add(P,"#fffdf0",G*.2,.26,-.26,[0,0,0],[.2,.235,.14]),I.nl(P,"#2a1830",G*.17,.24,-.395,[0,0,0],[.038,.045,.02]),I.nl(st,"#2a1830",G*.21,.55,-.3,[0,0,-G*.45],[.24,.05,.05]),z.nl(P,G<0?"#b9672f":"#f2dfc0",G*.175,.2,-.25,[0,0,0],[.16,.16,.13]),z.nl(new Tn(.1,.021,8,16,Math.PI),"#2a1830",G*.175,.215,-.375,[0,0,Math.PI]),z.nl(P,"#f59a8a",G*.27,.02,-.4,[0,0,0],[.075,.045,.03]),M.add(P,G<0?me:kt,G*.47,.1,.04,[0,0,-G*.35],[.22,.1,.1]),M.nl(P,"#f0a79a",G*.48,.09,-.03,[0,0,-G*.35],[.15,.055,.05]);for(let nt=0;nt<9;nt++){let lt=nt/8,xt=.1*(1-lt*.72);M.add(P,nt%2?"#a98d74":"#8f7460",G*(.13+Math.sin(lt*1.5)*.42),.42+Math.sin(lt*2)*.3,.02+lt*.06,[0,0,0],[xt,xt,xt])}}for(let[G,nt]of[[0,.47],[-.12,.42],[.12,.42]])M.add(P,"#fffaf0",G,nt,-.13,[0,0,0],[.1,.09,.1]);M.add(rt,Gt,0,-.34,-.27,[Math.PI,0,0],[.08,.26,.08]),I.add(P,"#6d1830",0,-.17,-.43,[0,0,0],[.15,.13,.09]),I.nl(st,"#ffffff",0,-.085,-.505,[0,0,0],[.15,.05,.03]),I.nl(P,"#f0707a",0,-.235,-.485,[0,0,0],[.08,.045,.04]),z.nl(new Tn(.13,.02,8,18,Math.PI),"#2a1830",0,-.1,-.5,[0,0,Math.PI]);for(let[G,nt]of[[L,xe],[I,Ue],[z,qe]])nt.add(G.mesh()),an.add(nt);for(let G=0;G<4;G++){let nt=new N(.015);nt.add(P,"#7fd4f5",0,0,0,[0,0,0],[.05,.075,.045]),nt.add(rt,"#7fd4f5",0,.085,0,[0,0,0],[.036,.1,.036]);let lt=nt.mesh(!1);ye.push(lt),Ue.add(lt)}an.add(M.mesh());let W=new er(1,20,8,0,Math.PI*2,0,Math.PI*.47),X=new N(-1);for(let G of[-1,1])X.add(W,"#2a1830",G*.175,.192,-.25,[-.1,0,0],[.17,.17,.146]),X.add(W,G<0?"#a85d2e":"#e3c9a6",G*.175,.212,-.25,[-.1,0,0],[.178,.178,.156]);Cs.add(X.mesh()),an.add(Cs),an.position.set(0,1.3,-.62),Le.add(an)}let Si=[[-.22,-.3],[.22,-.3],[-.22,.38],[.22,.38]].map(([f,M])=>{let L=new N(.024);L.add(H,kt,0,-.2,0,[0,0,0],[.11,.42,.11]),L.add(H,"#4a3440",0,-.44,0,[0,0,0],[.12,.13,.12]);let I=L.mesh();return I.position.set(f,.52,M),Le.add(I),I}),wi=(()=>{let f=new N(.03);return f.add(P,kt,0,0,0),f.nl(P,me,-.45,.55,.35,[0,0,0],[.52,.5,.5]),f.nl(P,me,.6,-.2,.45,[0,0,0],[.42,.46,.42]),f.nl(P,Gt,0,-.3,-.1,[0,0,0],[.8,.72,.8]),f.mesh()})();Le.add(wi),y.add(Ce),Ce.scale.setScalar(1.05);let He=new be,Ei=new be,Gn=new be,ri=new be;{let f=new N(.03),M="#f6c19b";f.add(new Un(.34,.5,.62,20),"#5a3f86",0,.52,0),f.nl(new Un(.485,.5,.05,20),"#ffd84a",0,.28,0);for(let W of[-1,1])f.add(P,"#7b2d3e",W*.2,.1,-.1,[0,0,0],[.16,.1,.24]);f.add(P,"#3f9c8f",0,1.15,0,[0,0,0],[.46,.46,.37]);for(let W of[.95,1.13,1.31])f.nl(P,"#ffd84a",0,W,-.375,[0,0,0],[.035,.035,.02]);f.add(P,"#3f9c8f",-.47,1.08,-.04,[0,0,-.5],[.12,.32,.12]),f.add(P,M,-.62,.82,-.08,[0,0,0],[.11,.11,.11]),He.add(f.mesh());let L=new N(.03);L.add(P,"#c42a6e",0,.02,.06,[0,0,0],[.45,.47,.4]),L.add(P,"#c42a6e",0,-.42,-.12,[0,0,0],[.15,.11,.12]),L.add(P,M,0,0,-.13,[0,0,0],[.34,.36,.29]);for(let W=0;W<13;W++){let X=W/13*6.283;for(let G=0;G<4;G++){let nt=G*1.57;L.nl(P,W%2?"#ffffff":"#ffe08a",Math.cos(X)*.4+Math.cos(nt)*.035,.04+Math.sin(X)*.41+Math.sin(nt)*.035,-.13+W%3*.04,[0,0,0],[.035,.035,.03])}}for(let W of[-1,1])L.nl(new Tn(.075,.02,8,14,Math.PI),"#2a1830",W*.13,.06,-.4,[0,0,0]),L.nl(st,"#7a4a35",W*.14,.2,-.385,[0,0,-W*.15],[.15,.035,.03]),L.nl(P,"#f08f7a",W*.21,-.07,-.37,[0,0,0],[.07,.05,.04]);L.add(P,"#eda27c",0,-.02,-.43,[0,0,0],[.075,.07,.06]),L.nl(new Tn(.1,.02,8,14,Math.PI),"#2a1830",0,-.11,-.41,[0,0,Math.PI]),L.nl(P,"#5c3322",-.19,-.17,-.36,[0,0,0],[.022,.022,.02]),Ei.add(L.mesh()),Ei.position.y=1.85,He.add(Ei);let I=new N(.026);I.add(P,"#3f9c8f",0,-.04,-.22,[1.25,0,0],[.12,.34,.12]),I.add(P,M,0,-.02,-.55,[0,0,0],[.11,.11,.11]),I.add(H,"#ffffff",0,.1,-.72,[0,0,0],[.42,.05,.42]);for(let[W,X,G]of[[-.15,.2,-.62],[.14,.2,-.62],[0,.2,-.82],[0,.34,-.7]])I.add(P,"#5f8f35",W,X,G,[0,.3,0],[.2,.09,.1]);Gn.add(I.mesh()),Gn.position.set(.34,1.25,0),He.add(Gn);let z=new N(.03);z.add(H,"#d63d3d",0,0,-.85,[0,0,0],[.56,.6,.56]),z.add(H,"#fff3df",0,.3,-.85,[0,0,0],[.6,.07,.6]);for(let W=0;W<9;W++){let X=W*.698;z.nl(P,"#ffffff",Math.cos(X)*.56,-.03,-.85+Math.sin(X)*.56,[0,0,0],[.055,.055,.055])}for(let W=0;W<9;W++){let X=W*.9,G=W<6?.33:.12;z.add(P,"#5f8f35",Math.cos(X)*G,.38+(W<6?0:.14),-.85+Math.sin(X)*G,[0,X,0],[.23,.1,.11])}for(let W of[-1,1])z.add(st,"#2a1830",W*.64,.12,-.85,[0,0,0],[.16,.09,.26]),z.add(P,"#3f9c8f",W*.56,-.02,-.32,[1.35,0,W*.1],[.13,.42,.13]),z.add(P,M,W*.64,.06,-.74,[0,0,0],[.12,.12,.12]);ri.add(z.mesh()),ri.position.y=1.16,He.add(ri)}He.scale.setScalar(1.08),y.add(He);let On=new be,xn=new be,w=new be,q=new be,J=new be,Q=new be,K=new be;On.add(xn);let Et="#f0b184",Dt,Ht;{let f=new N(.03);f.add(P,"#8a4b32",0,1.22,0,[0,0,0],[.46,.5,.34]),f.nl(P,"#8fc7e8",0,1.22,-.05,[0,0,0],[.17,.49,.335]);for(let X of[-.07,.07])f.nl(P,"#6dabd2",X,1.22,-.06,[0,0,0],[.016,.47,.335]);for(let X of[1.05,1.25,1.43])f.nl(P,"#2a1830",0,X,-.385+(X>1.4?.04:0),[0,0,0],[.026,.026,.02]);f.add(H,"#ffffff",0,.82,0,[0,0,0],[.4,.22,.31]);for(let X of[-1,1])f.add(H,"#ffffff",X*.2,.66,0,[0,0,0],[.21,.26,.25]);for(let X=0;X<10;X++){let G=X/10*6.283;f.nl(P,"#ee3f5c",Math.cos(G)*.4,.84,Math.sin(G)*.31,[0,0,0],[.05,.05,.05])}for(let X of[-1,1])for(let G=0;G<6;G++){let nt=G/6*6.283+.5;f.nl(P,"#ee3f5c",X*.2+Math.cos(nt)*.205,.66,Math.sin(nt)*.245,[0,0,0],[.045,.045,.045])}xn.add(f.mesh());let M=new N(.03);M.add(P,Et,0,0,0,[0,0,0],[.36,.42,.34]);for(let X of[-1,1])M.add(P,Et,X*.37,-.02,.03,[0,0,0],[.09,.12,.07]),M.nl(P,"#e8e4ea",X*.31,.1,.06,[0,0,0],[.08,.14,.16]),M.add(P,"#f4f1f5",X*.23,-.13,-.33,[0,0,X*.28],[.27,.1,.1]);M.add(P,"#e08c66",0,-.01,-.39,[0,0,0],[.13,.12,.12]),w.add(M.mesh());let L=new N(.024);for(let X of[-1,1])L.add(P,"#ffffff",X*.15,0,0,[0,0,0],[.14,.17,.1]),L.nl(P,"#2a1830",X*.14,-.01,-.095,[0,0,0],[.035,.045,.02]);q.add(L.mesh()),q.position.set(0,.14,-.28),w.add(q);let I=new N(.02);for(let X of[-1,1])I.nl(new Tn(.095,.022,8,16,Math.PI),"#2a1830",X*.15,.12,-.345,[0,0,Math.PI]),I.nl(P,"#ee8f72",X*.26,-.02,-.25,[0,0,0],[.07,.05,.04]);I.nl(new Tn(.11,.022,8,16,Math.PI),"#2a1830",0,-.235,-.335,[0,0,Math.PI]),K.add(I.mesh(!1)),w.add(K);let z=new N(.02);z.add(P,"#6d1830",0,0,0,[0,0,0],[.15,.17,.08]),z.nl(P,"#f0707a",0,-.08,-.05,[0,0,0],[.09,.06,.05]),J.add(z.mesh()),J.position.set(0,-.3,-.25),w.add(J);let W=new N(.03);W.add(P,"#5b6b54",0,.04,.02,[0,0,0],[.43,.19,.42]);for(let X of[-.2,0,.2])W.nl(P,"#46543f",X,.05,.02,[0,0,0],[.015,.185-Math.abs(X)*.1,.415-Math.abs(X)*.2]),W.nl(P,"#46543f",0,.05,.02+X,[0,0,0],[.42-Math.abs(X)*.2,.185-Math.abs(X)*.1,.015]);W.add(P,"#46543f",0,-.03,-.36,[.15,0,0],[.28,.045,.17]),Q.add(W.mesh()),Q.position.y=.33,w.add(Q),w.position.y=1.98,xn.add(w),Dt=[-1,1].map(X=>{let G=new N(.026);G.add(P,"#8fc7e8",0,-.27,0,[0,0,0],[.115,.34,.115]),G.add(P,Et,0,-.64,0,[0,0,0],[.125,.13,.12]);let nt=G.mesh();return nt.position.set(X*.41,1.5,0),xn.add(nt),nt}),Ht=[-1,1].map(X=>{let G=new N(.024);G.add(H,Et,0,-.2,0,[0,0,0],[.085,.36,.085]),G.add(H,"#ffffff",0,-.38,0,[0,0,0],[.1,.14,.1]),G.add(P,"#33303f",0,-.5,-.07,[0,0,0],[.13,.09,.21]);let nt=G.mesh();return nt.position.set(X*.19,.6,0),xn.add(nt),nt})}y.add(On),On.scale.setScalar(1.06);let tt={x:0,y:0,s:0,role:"",fly:0,vy:0,vx:0,rot:Math.PI,run:0,seen:!1},ie=[],Zt=de.map(([f,M,L])=>{let I=new N(.03);for(let W=0;W<8;W++){let X=W/7,G=.2*(1-X*.85);I.add(P,"#e8271c",Math.sin(X*1.7)*.22-.1,.28-X*.72,0,[0,0,0],[G,G*1.1,G])}I.add(P,"#3f8f3a",-.1,.42,0,[0,0,0],[.17,.07,.17]),I.add(H,"#3f8f3a",-.07,.55,0,[0,0,-.3],[.04,.2,.04]),I.nl(P,"#ff9a8c",-.17,.22,-.17,[0,0,.2],[.035,.1,.03]);let z=I.mesh();return $(z,f,L+1.05,M),z.scale.setScalar(1.25),{x:f,s:M,y:L,m:z,on:!0}}),Kt=new Oe(new ha(.52,20),new ii({color:"#3a2413",transparent:!0,opacity:.38,depthWrite:!1}));Kt.rotation.x=-Math.PI/2,y.add(Kt);let Se=te[0].m.clone();Se.scale.setScalar(.6),y.add(Se);let Ye=160,Te=new js(st,new Es,Ye);Te.frustumCulled=!1,y.add(Te);let yn=Array.from({length:Ye},()=>({t:0,x:0,y:0,s:0,vx:0,vy:0,vs:0,r:0,z:.1})),ve=0;for(let f=0;f<Ye;f++)Te.setColorAt(f,b.set("#fff"));function Pt(f,M,L,I,z,W=5,X=.2,G=4){for(let nt=0;nt<I;nt++){let lt=yn[ve];lt.t=lt.l=.4+Math.random()*.45,lt.x=f,lt.y=M,lt.s=L,lt.vx=(Math.random()-.5)*W*2,lt.vs=(Math.random()-.3)*W*2,lt.vy=Math.random()*G+1,lt.z=X*(.5+Math.random()),lt.r=Math.random()*6,Te.setColorAt(ve,b.set(z[nt%z.length])),ve=(ve+1)%Ye}Te.instanceColor.needsUpdate=!0}let Ut,ue,vn;function Ps(){if(Ut){Ut.resume();return}try{Ut=t.AC||(t.AC=new(window.AudioContext||window.webkitAudioContext)),Ut.resume(),ue=Ut.createGain(),ue.gain.value=t.sessiz?0:.5,ue.connect(Ut.destination),vn=Ut.createBuffer(1,Ut.sampleRate*.5,Ut.sampleRate);let f=vn.getChannelData(0);for(let M=0;M<f.length;M++)f[M]=Math.random()*2-1;ke=Ut.currentTime+.1}catch{}}function Be(f,M,L,I="square",z=.2,W=0){if(!Ut)return;let X=W||Ut.currentTime,G=Ut.createOscillator(),nt=Ut.createGain();G.type=I,G.frequency.setValueAtTime(f,X),G.frequency.exponentialRampToValueAtTime(M,X+L),nt.gain.setValueAtTime(z,X),nt.gain.exponentialRampToValueAtTime(.001,X+L),G.connect(nt).connect(ue),G.start(X),G.stop(X+L)}function An(f,M,L=.4,I=0){if(!Ut)return;let z=I||Ut.currentTime,W=Ut.createBufferSource(),X=Ut.createBiquadFilter(),G=Ut.createGain();W.buffer=vn,X.type="bandpass",X.frequency.value=M,G.gain.setValueAtTime(L,z),G.gain.exponentialRampToValueAtTime(.001,z+f),W.connect(X).connect(G).connect(ue),W.start(z),W.stop(z+f)}function Ne(){if(!Ut)return;let f=Ut.currentTime,M=Ut.createOscillator(),L=Ut.createOscillator(),I=Ut.createGain(),z=Ut.createBiquadFilter(),W=Ut.createGain();M.type="sawtooth",M.frequency.setValueAtTime(430,f),M.frequency.linearRampToValueAtTime(340,f+.55),L.frequency.value=17,I.gain.value=38,L.connect(I).connect(M.frequency),z.type="bandpass",z.frequency.value=1150,z.Q.value=1.6,W.gain.setValueAtTime(.001,f),W.gain.linearRampToValueAtTime(.4,f+.05),W.gain.exponentialRampToValueAtTime(.001,f+.6),M.connect(z).connect(W).connect(ue),M.start(f),L.start(f),M.stop(f+.62),L.stop(f+.62)}function fn(f=.7){if(!Ut)return;let M=Ut.currentTime,L=Ut.createOscillator(),I=Ut.createOscillator(),z=Ut.createGain(),W=Ut.createBiquadFilter(),X=Ut.createGain();L.type="sawtooth",L.frequency.setValueAtTime(165,M),L.frequency.linearRampToValueAtTime(235,M+f*.3),L.frequency.linearRampToValueAtTime(150,M+f),I.frequency.value=7,z.gain.value=12,I.connect(z).connect(L.frequency),W.type="bandpass",W.frequency.setValueAtTime(520,M),W.frequency.linearRampToValueAtTime(760,M+f*.4),W.Q.value=2,X.gain.setValueAtTime(.001,M),X.gain.linearRampToValueAtTime(.5,M+.07),X.gain.exponentialRampToValueAtTime(.001,M+f),L.connect(W).connect(X).connect(ue),L.start(M),I.start(M),L.stop(M+f),I.stop(M+f)}let Ae={pep:()=>{An(.5,1500,.35),Be(180,760,.5,"sawtooth",.12),Be(90,380,.5,"triangle",.3)},jump:()=>Be(260,620,.16,"triangle",.3),ram:()=>{An(.16,700,.35),Be(190,90,.16,"sawtooth",.12)},crate:()=>{An(.2,420,.9),Be(150,60,.14,"square",.2)},simit:()=>{let f=[0,2,4,7,9,12][Is%6];Is++,qi=1,Be(620*2**(f/12),640*2**(f/12),.11,"triangle",.24)},bell:()=>{for(let f of[880,1320,2210])Be(f,f*.99,1.1,"sine",.17)},drum:()=>{Be(190,60,.35,"sine",.9),An(.08,1200,.3)},hit:()=>{Be(320,70,.35,"sawtooth",.25)},goose:()=>{Be(520,300,.12,"sawtooth",.2),Ut&&Be(480,260,.16,"sawtooth",.2,Ut.currentTime+.13)},win:()=>{[0,4,7,12,7,12].forEach((f,M)=>Ut&&Be(440*2**(f/12),440*2**(f/12),.28,"triangle",.3,Ut.currentTime+M*.13))}},ke=0,Ti=0,Is=0,qi=0,Uh=[0,-1,1,4,5,4,1,0,-1,5,-1,7,5,4,5,4,1,-1,7,-1,8,7,5,4,5,7,-1,4,5,4,1,0,1,0,-1,-1];function Nh(){if(!(!Ut||Ut.state!=="running"||Ot!=="play"))for(ke<Ut.currentTime-.3&&(ke=Ut.currentTime+.05);ke<Ut.currentTime+.15;){let f=we?.135:.165,M=Ti%9;M===0||M===4?Be(120,50,.2,"sine",.42,ke):(M===2||M===6||M===7)&&An(.05,2600,.16,ke);let L=Uh[Ti%36];L>=0&&Be(293.7*2**((L+(we?2:0))/12),293.7*2**((L+(we?2:0))/12)*1.003,f*1.5,"sawtooth",.045,ke),ke+=f,Ti++}}let _={x:0,y:0,s:0,vx:0,vy:0,vs:0,gr:!0,coy:0,buf:0,ram:0,rcd:0,airRam:!0,face:0,shield:!1,boost:0,fat:0,ball:0,fv:0,roll:0,aim:0,key:!1,inv:0,sq:0,run:0,dx:0,ds:1},Ot="menu",we=!1,ze=0,ai=0,Yi=0,oi=0,Hn=0,Ai=0,ci=0,Mn=null,$e=0,$i=0,Re=0,ae=0,Ze=0,ag=0,Yt={x:0,y:0,jump:!1,jumpHeld:!1,ram:!1,tgt:0,brake:!1},on=!0;try{on=localStorage.keci_mod!=="klasik"}catch{}let Wn=(f,M)=>{let L=-99;for(let I of Mt)M>=I[0]&&M<=I[1]&&Math.abs(f)<=I[2]+.2&&(L=Math.max(L,I[3]));return L},fc=(f,M)=>et.find(L=>Math.abs(f-L.x)<L.hw+.2&&Math.abs(M-L.s)<L.hl+.15),va=(f,M)=>Math.max(Wn(f,M),Wn(f,M-.22),Wn(f,M+.22),fc(f,M)?0:-99);function Ma(){Mn={c:ht.map(f=>f.on),g:Rt.map(f=>f.on),s:qt.map(f=>f.on),n:te.map(f=>f.on),t:Qt.map(f=>f.on),p:Zt.map(f=>f.on),d:bt.map(f=>f.on),k:gt.on,tb:ee.map(f=>f.on),got:Hn,broke:Ai}}function dc(){ht.forEach((f,M)=>{f.on=Mn.c[M],f.y=f.y0,f.vy=0,f.m.visible=f.on}),Rt.forEach((f,M)=>{f.on=Mn.g[M],f.fly=0,f.m.visible=f.on,f.m.rotation.set(0,0,0),f.m.position.set(f.x,f.y,-f.s)}),qt.forEach((f,M)=>f.on=Mn.s[M]),te.forEach((f,M)=>{f.on=Mn.n[M],f.m.visible=f.on}),Qt.forEach((f,M)=>{f.on=Mn.t[M],f.m.visible=f.on}),Zt.forEach((f,M)=>{f.on=Mn.p[M],f.m.visible=f.on}),bt.forEach((f,M)=>{f.on=Mn.d[M],f.m.visible=f.on}),ee.forEach((f,M)=>{f.on=Mn.tb[M],f.m.visible=f.on}),gt.on=Mn.k,gt.m.visible=gt.on,_.key=!gt.on,Hn=Mn.got,Ai=Mn.broke,Ri()}function ar(){tt.role="",_.boost=_.ball=_.fat=_.aim=0,tt.flat=0,wa=0,ie.length=0,Yt.tgt=0,Yt.brake=!1,Object.assign(_,{x:0,y:va(0,ci)+.02,s:ci,vx:0,vy:0,vs:0,ram:0,rcd:0,inv:1,gr:!0,sq:0,dx:0,ds:1,face:0,buf:0}),we=ci>ut,ze=ci-13,ce.visible=i===1&&we,ai=we?1:0,$e=0,Ce.visible=!0,cr="",Jh()}function Oh(){ht.forEach(f=>f.on=!0),Rt.forEach(f=>f.on=!0),qt.forEach(f=>f.on=!0),te.forEach(f=>f.on=!0),Qt.forEach(f=>f.on=!0),Zt.forEach(f=>f.on=!0),bt.forEach(f=>f.on=!0),gt.on=!0,ee.forEach(f=>f.on=!0),jt.forEach(f=>f.on=!1),Hn=Ai=oi=Yi=0,ci=0,_.shield=!1,Ma(),dc(),ar()}function ba(f){$e||Ot!=="play"||(oi++,$e=.85,Re=.5,_.shield=!1,Ae.hit(),Ne(),f||Pt(_.x,_.y+.8,_.s,22,["#fffaf0","#f1e6d3","#d63d3d"],5,.22,6),Ce.visible=!1,Ri())}function or(){_.inv>0||$e||_.ball>0||(_.shield?(_.shield=!1,_.inv=1.4,Re=.3,Ae.hit(),Pt(_.x,_.y+1.2,_.s,12,["#1746a8","#fff","#58b8ee"],4,.15),_.vy=6,Ri()):ba())}function Sa(f){f.on=!1,f.m.visible=!1,Ai++,Pt(f.x,f.y+.5,f.s,11,f.kd?["#d97a45","#b85c2e","#fff3df","#1f8f8a"]:["#c98743","#8a5426","#e0a765"],4.5,.28,6),Ae.crate(),Re=Math.max(Re,.16),$i=.035,Ri()}function pc(f,M){f.fly=.01,f.on=!1,f.vx=_.x<f.x?4:-4,f.up=M?3:11,Pt(f.x,f.y+.7,f.s,10,["#fff","#f3f3ee"],3,.14,4),Ae.goose(),Re=Math.max(Re,.15),$i=.04}let Fh=()=>we?"run":i===1?_.s<20?"selam":_.s<150?"b1":"b2":_.s<60?"selam":"b1",Bh=f=>{for(let M=1;M<Mt.length;M++)if(f>Mt[M-1][1]-1&&f<Mt[M][0]+1&&Mt[M][0]>ut)return Math.sin((f-Mt[M-1][1]+1)/(Mt[M][0]-Mt[M-1][1]+2)*Math.PI)*1.7;return 0};function zh(f){let M=Fh();if(M!==tt.role){tt.role=M,tt.fly=tt.flat=0,tt.seen=!1;let I=(i===1?{selam:[2.1,5.5],b1:[0,124],b2:[0,245],run:[_.x,ze+5]}:{selam:[-2.1,5.5],b1:[0,142],run:[_.x,_.s-4]})[M];tt.x=I[0],tt.s=I[1],tt.y=0,tt.rot=M==="run"?0:Math.PI}if(tt.fly>0){tt.fly+=f,tt.x+=tt.vx*f,tt.s+=9*f,tt.vy-=20*f,tt.y+=tt.vy*f;return}if(tt.flat>0){tt.flat-=f;return}if(M==="run"){ie[Math.round(_.s*4)]=[_.x,_.y],tt.s=i===1?c(tt.s+Math.max(5,8.2+(_.s-5-tt.s)*1.4)*f,ze+3.5,_.s-2.4):c(tt.s+Math.max(5,8.2+(_.s-2.7-tt.s)*3)*f,ze+2.8,_.s-1.9);let I=ie[Math.round(tt.s*4)];tt.x=l(tt.x,I?I[0]:_.x,1-Math.exp(-9*f)),tt.y=l(tt.y,I?I[1]:Math.max(0,Wn(0,tt.s)),1-Math.exp(-18*f)),tt.run+=f*17;return}let L=tt.s-_.s;if(M==="selam"){tt.rot=l(tt.rot,L>0?Math.PI:.15,1-Math.exp(-7*f)),L<0&&!tt.seen&&(tt.seen=!0,Ot==="play"&&fn(.8));return}if(L>0&&L<13){tt.seen||(tt.seen=!0,fn(.5));let I=c(_.x*.7-tt.x,-1,1)*1.7*f;tt.x+=I,tt.run+=Math.abs(I)*7}L<-.5&&(tt.rot=l(tt.rot,0,1-Math.exp(-7*f))),!$e&&Math.abs(L)<(_.ball>0?1.5:.85)&&Math.abs(tt.x-_.x)<(_.ball>0?1.6:.95)&&_.y<tt.y+1.9&&(_.ball>0?(tt.flat=2.6,Re=.4,$i=.06,fn(.9),Ae.drum(),Pt(tt.x,.4,tt.s,12,["#ee3f5c","#fff","#8fc7e8"],4,.16,4),bn("Amca yufka oldu!")):_.ram>0||_.boost>0?(tt.fly=.01,tt.vy=11,tt.vx=_.x<=tt.x?2.5:-2.5,Re=.35,$i=.06,fn(1.1),Ae.crate(),Pt(tt.x,tt.y+1.3,tt.s,16,["#ee3f5c","#fff","#8fc7e8"],4,.18,6),bn("Amca uçtu!")):_.inv<=0&&(_.shield||bn("Amca yakaladı!"),or()))}function kh(){if(!Ut)return;let f=Ut.currentTime,M=Ut.createOscillator(),L=Ut.createOscillator(),I=Ut.createGain(),z=Ut.createBiquadFilter(),W=Ut.createGain();M.type="sawtooth",M.frequency.setValueAtTime(95,f),M.frequency.linearRampToValueAtTime(125,f+.2),M.frequency.linearRampToValueAtTime(62,f+.75),L.type="square",L.frequency.value=27,I.gain.value=22,L.connect(I).connect(M.frequency),z.type="bandpass",z.frequency.setValueAtTime(620,f),z.frequency.linearRampToValueAtTime(880,f+.25),z.frequency.linearRampToValueAtTime(480,f+.75),z.Q.value=1.3,W.gain.setValueAtTime(.001,f),W.gain.linearRampToValueAtTime(.8,f+.05),W.gain.setValueAtTime(.8,f+.5),W.gain.exponentialRampToValueAtTime(.001,f+.8),M.connect(z).connect(W).connect(ue),M.start(f),L.start(f),M.stop(f+.82),L.stop(f+.82)}let wa=0;function Vh(){for(let f of ee)if(f.on){if(we&&f.s<ze+1.6){f.on=!1,f.m.visible=!1,Pt(f.x,.8,f.s,16,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.24,7),Ae.crate();continue}Math.abs(f.s-_.s)<f.hd+.35&&Math.abs(f.x-_.x)<f.hw+.32&&_.y<f.h&&(_.ball>0||_.boost>0?(f.on=!1,f.m.visible=!1,Pt(f.x,.8,f.s,20,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.26,7),Ae.crate(),Re=.25):or())}}function mc(f){ae+=f;for(let k of et){let Ct=k.x;k.x=Math.sin(ae*1.15+k.ph)*1.5,k.d=k.x-Ct}for(let k of ht)if(k.on){let Ct=k.y0>0?-99:0;Ct=Wn(k.x,k.s);for(let Ve of ht)Ve!==k&&Ve.on&&Ve.s===k.s&&Ve.x===k.x&&Ve.y<k.y&&(Ct=Math.max(Ct,Ve.y+1.1));k.y>Ct+.001?(k.vy-=28*f,k.y=Math.max(Ct,k.y+k.vy*f)):k.vy=0}for(let k of Rt)if(k.on){let Ct=k.x;k.x=k.x0+Math.sin(ae*1.3+k.ph)*k.a,k.dir=k.x-Ct}else k.fly>0&&k.fly<1.4&&(k.fly+=f,k.m.position.x+=k.vx*f,k.m.position.z-=12*f,k.m.position.y+=k.up*f,k.up-=20*f,k.m.rotation.x-=14*f,k.fly>=1.4&&(k.m.visible=!1));if(Ot==="menu"&&(tt.x=-1.5,tt.s=-.9,tt.y=0,tt.rot=Math.PI*0),Ot!=="play")return;if($e){$e-=f,$e<=0&&(dc(),ar());return}if(Yi+=f,zh(f),$e)return;_.boost=Math.max(0,_.boost-f);let M=_.boost>0,L=_.ball>0;_.ball=Math.max(0,_.ball-f),L&&!_.ball&&(_.fat=0,_.inv=Math.max(_.inv,.5),kh(),Re=.3,Pt(_.x,_.y+1.3,_.s+1.2,14,["#b8e06a","#e6f5b8","#8fbf4d"],2.4,.3,2),bn("Geeeğk!"));let I=_.ball>0,z=M||I;if(Vh(),$e)return;_.inv-=f,_.rcd-=f,_.buf-=f,_.coy-=f,Yt.jump&&(_.buf=.15,Yt.jump=!1);let W=Yt.x,X=Yt.y;we&&(W=-W,X=1);let G=on?0:Math.min(1,Math.hypot(W,X)),nt=M?12.4:I?9:we?8.2:_.fat?7:7.6,lt=W*nt,xt=X*nt;if(we&&(lt=W*7,xt=nt),on){Yt.tgt=c(Yt.tgt+W*7*f,-2.9,2.9);let k=Yt.tgt-_.x;if(lt=c(k*11,M?-12:-8.5,M?12:8.5),xt=Yt.brake&&!we&&!z?0:we||z?nt:_.fat?6.9:7.3,X=xt?1:0,_.dx=0,_.ds=1,Math.abs(k)>.25){let Ct=Math.hypot(lt,7.3);_.dx=lt/Ct*.8,_.ds=Math.sqrt(1-_.dx*_.dx)}xt&&!z&&_.rcd<=0&&_.ram<=0&&(ht.some(Ct=>Ct.on&&Ct.s>_.s&&Ct.s-_.s<2.1&&Math.abs(Ct.x-_.x)<1&&_.y<Ct.y+1&&_.y+1.3>Ct.y)||Rt.some(Ct=>Ct.on&&!Ct.cart&&Ct.s>_.s&&Ct.s-_.s<2.3&&Math.abs(Ct.x-_.x)<1.5&&Math.abs(Ct.y-_.y)<1))&&(Yt.ram=!0)}if(!on&&(G>.12||we)){let k=Math.hypot(lt,xt)||1;_.dx=lt/k,_.ds=xt/k}if(_.aim&&(_.gr?_.aim=0:xt=_.aim),Yt.ram&&(Yt.ram=!1,!I&&!_.aim&&_.rcd<=0&&(_.gr||_.airRam)&&(_.ram=.3,_.rcd=on?.36:.5,_.gr||(_.airRam=!1,_.vy=Math.max(_.vy,1.5)),Ae.ram(),Pt(_.x,_.y+.2,_.s,6,["#f3e2c0","#fff"],2,.16,2))),_.ram>0)_.ram-=f,_.vx=_.dx*(we?11.5:13.5),_.vs=_.ds*(we?11.5:13.5);else{let k=1-Math.exp(-(_.gr?16:9)*f);_.vx=l(_.vx,lt,k),_.vs=l(_.vs,xt,k)}_.buf>0&&_.coy>0&&(_.vy=10.6,_.gr=!1,_.coy=0,_.buf=0,_.sq=.22,_.cut=!0,Ae.jump(),Pt(_.x,_.y+.1,_.s,5,["#f3e2c0"],2,.13,1.5)),_.cut&&!on&&!Yt.jumpHeld&&_.vy>5&&(_.vy=5,_.cut=!1),_.vy-=(_.vy<0?34:27)*f,_.vy=Math.max(_.vy,-24);let U=_.gr&&fc(_.x,_.s);U&&(_.x+=U.d,Yt.tgt+=U.d);let ct=c(_.x+_.vx*f,-2.9,2.9);Wn(ct,_.s)<=_.y+.3&&(_.x=ct);let dt=Math.max(-6,_.s+_.vs*f);Wn(_.x,dt+.2*Math.sign(_.vs))<=_.y+.3?_.s=dt:!_.gr&&_.vy<0&&Wn(_.x,dt+.2)<=_.y+.85&&_.vs>0&&(_.s=dt+.1,_.y=Wn(_.x,dt+.2)+.01,_.vy=0);let vt=_.y;_.y+=_.vy*f;for(let k of ht){if(!k.on||Math.abs(k.s-_.s)>2.2)continue;let Ct=.95-Math.abs(k.x-_.x),Ve=.95-Math.abs(k.s-_.s),Ji=k.y+1.08;if((_.ram>0||z)&&_.y<Ji&&_.y+1.3>k.y){let _r=k.x-_.x,xr=k.s-_.s;if(Math.abs(_r)<(I?1.5:1.05)&&Math.abs(xr)<(I?1.8:1.35)&&_r*_.dx+xr*_.ds>-.5){Sa(k);continue}}Ct>0&&Ve>0&&_.y<Ji&&_.y+1.3>k.y&&(_.vy<=0&&vt>=Ji-.4?(Sa(k),_.y=Ji,_.vy=Yt.jumpHeld?11:7.5,_.cut=!1,_.sq=.2,_.airRam=!0,_.gr=!1):_.vy>0&&_.y+1.3-k.y<.35?(_.vy=-1,Sa(k)):Ct<Ve?_.x+=k.x>_.x?-Ct:Ct:_.s+=k.s>_.s?-Ve:Ve)}let At=va(_.x,_.s),Ft=_.gr;if(_.gr=!1,_.vy<=0&&_.y<=At+.02&&vt>=At-.45&&(_.y=At,!Ft&&_.vy<-6&&(_.sq=-.22,Pt(_.x,_.y+.1,_.s,5,["#f3e2c0"],2,.12,1.5)),_.vy=0,_.gr=!0,_.coy=.12,_.airRam=!0),_.y<-4.2){Gh(),ba(!0);return}for(let k of ge)k.t=Math.max(0,k.t-f*3),Math.hypot(k.x-_.x,k.s-_.s)<1.2&&_.y<k.y+.95&&_.y>k.y-.2&&_.vy<=0&&(_.y=k.y+.9,_.vy=16.2,_.cut=!1,_.gr=!1,_.coy=0,_.airRam=!0,_.sq=.35,k.t=1,Ae.drum());for(let k of Rt){let Ct=(k.cart?1.2:.95)+(I?.5:0),Ve=(k.cart,1.45);k.on&&Math.abs(k.s-_.s)<1.2&&Math.abs(k.x-_.x)<Ct&&_.y<k.y+Ve&&_.y>k.y-1&&(z||_.ram>0&&!k.cart?(pc(k),k.cart&&(Pt(k.x,1.2,k.s,18,["#f08a24","#f59a30","#2f7fb5"],5,.26,7),Ae.crate())):_.vy<-1&&_.y>k.y+(k.cart?.9:.45)?(k.cart||pc(k,!0),_.vy=Yt.jumpHeld?11:8,_.cut=!1,_.airRam=!0,_.sq=.2):Math.abs(k.s-_.s)<.85&&or())}for(let k of yt)if(k.t=Math.max(0,k.t-f*3),_.vy<=0&&_.y<=Xt+.05&&vt>=Xt-.55&&Math.abs(_.x-k.x)<1.85&&Math.abs(_.s-k.s)<k.hl+.25){let Ct=yt.indexOf(k),Ve=yt[Ct+1],Ji=Ve?Ve.s:122.6,_r=Ve?Xt:0,xr=Lt/27+Math.sqrt(2*(Lt*Lt/54+Xt-_r)/34);_.y=Xt+.02,_.vy=Lt,_.gr=!1,_.coy=0,_.cut=!1,_.airRam=!0,_.sq=.32,k.t=1,_.aim=(Ji-_.s)/xr,_.vs=_.aim,Ae.drum()}for(let k of bt)k.on&&_.ball<=0&&Math.hypot(k.x-_.x,k.s-_.s)<1.35&&_.y<2&&(k.on=!1,k.m.visible=!1,_.fat++,_.sq=.3,Be(240+_.fat*90,160+_.fat*90,.16,"sine",.5),An(.08,900,.3),Pt(k.x,1,k.s,6,["#5f8f35","#f4ead0"],2,.14,3),_.fat>=3?(_.ball=4.2,_.ram=0,Re=.35,Ae.drum(),Ne(),bn("Top gibi oldu!")):bn(_.fat===1?"Ye yavrum, ye!":"Bir tane daha!"));gt.on&&Math.hypot(gt.x-_.x,gt.s-_.s)<1.6&&Math.abs(gt.y-_.y-.7)<1.8&&(gt.on=!1,gt.m.visible=!1,_.key=!0,Ae.bell(),Pt(gt.x,gt.y,gt.s,14,["#ffc531","#fff3b8"],3,.15,4),bn(i===1?"Amcanın pantolonunu yuttu!":"Amcanın anahtarını yuttu!"));for(let k of Qt)k.on&&Math.abs(k.s-_.s)<.75&&Math.abs(k.x-_.x)<1.05&&_.y<k.y+.6&&_.y>k.y-1&&(z?(k.on=!1,k.m.visible=!1,Pt(k.x,k.y+.4,k.s,14,["#4c7a3a","#e06a8f","#f3e6c2"],5,.24,6),Ae.crate(),Re=.2):or());if(!$e){for(let k of qt)k.p!=null&&(k.x=et[k.p].x),k.on&&Math.abs(k.s-_.s)<1.25&&Math.abs(k.x-_.x)<1.35&&Math.abs(k.y-_.y-.7)<1.6&&(k.on=!1,k.f=.16,Hn++,Ae.simit(),Pt(k.x,k.y,k.s,3,["#ffd36b"],1.5,.09,2),Ri());qi-=f,qi<0&&(Is=0);for(let k of Zt)k.on&&Math.hypot(k.x-_.x,k.s-_.s)<1.25&&Math.abs(_.y-k.y)<2&&(k.on=!1,k.m.visible=!1,_.boost=1.9,Ae.pep(),Ne(),Re=.3,Pt(k.x,1.2+k.y,k.s,16,["#ff5a1f","#ffc531","#e8271c"],4,.2,5),bn("Acı biber!"));for(let k of te)k.on&&Math.hypot(k.x-_.x,k.s-_.s)<1.1&&Math.abs(_.y-k.y)<2&&(k.on=!1,k.m.visible=!1,_.shield=!0,Ae.bell(),bn("Nazar boncuğu bir kez korur"),Ri());for(let k of jt)k.t=Math.max(0,k.t-f),!k.on&&_.s>k.s&&(k.on=!0,k.t=2.2,ci=k.s,Ma(),Ae.bell(),Pt(k.x,k.y+2.4,k.s,12,["#f0b429","#fff3d6"],3,.13,3),bn("Çan çaldı!"));if(!we&&_.s>ut&&(we=!0,ze=_.s-n.ara,ce.visible=i===1,Re=.6,Ne(),bn("Kaç!",1),fn(.8),tt.role=""),we){let k=_.s-ze;if(ze+=c(7.5+(k-n.hedef)*.4,6.6,n.hiz)*f,i===2){let Ct=Math.floor(ze/2.3);Ct!==wa&&(wa=Ct,Re=Math.max(Re,.13),Be(85,42,.16,"sine",.55),Pt(0,.15,ze,4,["#e9cf9f","#fff3df"],2.5,.22,2.5))}Re=Math.max(Re,.05),i===1&&(Re=Math.max(Re,.05)),_.s-ze<pe+n.pay&&(bn(i===1?"Peynir ezdi!":"Teyze yakaladı!"),ba());for(let Ct of ht)Ct.on&&Ct.s<ze+pe*.6&&Ct.s>ut&&(Ct.on=!1,Ct.m.visible=!1,Pt(Ct.x,Ct.y+.5,Ct.s,5,["#c98743","#8a5426"],4,.25,5));for(let Ct of Qt)Ct.on&&Ct.s<ze+1.6&&Ct.s>ut&&(Ct.on=!1,Ct.m.visible=!1,Pt(Ct.x,.5,Ct.s,8,["#4c7a3a","#e06a8f"],4,.2,5));_.s>ot+1.5&&!$e&&Wh()}}}function Gh(){Pt(_.x,-4,_.s,20,["#bff0ff","#fff","#58b8ee"],3,.2,9),An(.4,900,.5)}let Ea=!1,Ta=!1;function Hh(){if(!Ut)return;let f=Ut.currentTime;for(let[M,L,I]of[[700,.9,0],[480,1.1,.12]]){let z=Ut.createBufferSource(),W=Ut.createBiquadFilter(),X=Ut.createGain();z.buffer=vn,z.loop=!0,W.type="bandpass",W.Q.value=1.4,W.frequency.setValueAtTime(M*1.5,f+I),W.frequency.exponentialRampToValueAtTime(M*.6,f+I+L),X.gain.setValueAtTime(.001,f+I),X.gain.linearRampToValueAtTime(.3,f+I+.15),X.gain.exponentialRampToValueAtTime(.001,f+I+L),z.connect(W).connect(X).connect(ue),z.start(f+I),z.stop(f+I+L)}}function Wh(){Ea=Ta=!1,_.ball=_.fat=_.aim=0,_.boost=0,Ot="win",vc(),a("br").hidden=a("bj").hidden=!0,a("toast").className="",Ze=0,Re=i===1?.9:.3,ce.visible=!1,i===1?Pt(0,2.5,ot-2,60,["#f6c431","#ffdf72","#d99a17"],7,.6,9):Pt(0,1,ot+1,24,["#fff3df","#e9cf9f"],5,.3,4),Ae.crate(),setTimeout(()=>Ot==="win"&&Ae.win(),n.muzik);let f=[1,Hn===qt.length,oi===0];document.querySelectorAll("#st svg").forEach((L,I)=>L.classList.toggle("on",!!f[I])),a("rA").textContent=_.key?"Bulundu":"Saklı kaldı";let M=e.kaydet(i,{yildiz:f,esya:_.key,sure:Yi});a("rT").textContent=gc(Yi),a("rS").textContent=Hn+"/"+qt.length,a("rK").textContent=Ai,a("rH").textContent=Hn===qt.length?"Bütün simitler senin!":n.bitis,a("rD").textContent=oi,a("rB").textContent=!M||Yi<M?"Yeni en iyi süren":"En iyi süren "+gc(M),setTimeout(()=>{Ot==="win"&&(a("end").hidden=!1)},n.kart)}let gc=f=>Math.floor(f/60)+":"+String(Math.floor(f%60)).padStart(2,"0");function Ri(){a("nS").textContent=Hn+"/"+qt.length,a("nK").textContent=Ai,a("nD").textContent=oi,a("naz").hidden=!_.shield}let Aa;function bn(f,M){let L=a("toast");L.textContent=f,L.className=M?"big on":"on",clearTimeout(Aa),Aa=setTimeout(()=>L.className=M?"big":"",M?1100:1900)}let Ls=matchMedia("(pointer:coarse)").matches,cr="",Xh=[[-5,6,Ls?"Keçi kendi koşar, parmağını kaydırıp yönlendir":"Keçi kendi koşar, sol ve sağ okla yönlendir"],[9,16,"Kasalara ve kazlara kendisi toslar"],[20,30,Ls?"Zıplamak için ekrana dokun":"Boşluk tuşuyla zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[152,164,Ls?"Durmak için parmağını aşağı çekip tut":"Durmak için aşağı oku basılı tut"],[235,245,"Amcaya yakalanma, yanından geç"],[254,262,"Dikenlerden kaç, boşluklarda zıpla"]],qh=Ls?[[-5,8,"Sol tarafta parmağını sürükleyip koş"],[10,16,"Tosla düğmesiyle kasaları kır"],[22,30,"Zıpla düğmesiyle boşluğu aş"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]]:[[-5,8,"Ok tuşlarıyla ya da WASD ile koş"],[10,16,"X ya da Shift ile kasalara tosla"],[22,30,"Boşluk tuşuyla zıpla"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]],_c=[[-5,5,Ls?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[9,21,"Teyzenin dolmalarından üç tane ye"],[54,60,"Zıpla!"],[65,73,"El arabasına toslanmaz, boş taraftan geç"],[88,97,"Tenteler zıplatır, sen sağa sola ayarla"],[124,133,"Üç dolma daha, amcaya sürpriz var"],[263,274,"Yüksek masanın yanından geç"],[281,288,"Alçak sofranın üstünden zıpla"]],Yh=i===1?Xh:_c,$h=i===1?qh:_c;function Zh(){let f=Ot==="play"&&!$e&&(on?Yh:$h).find(L=>_.s>=L[0]&&_.s<=L[1]),M=f?f[2]:"";M!==cr&&(cr=M,M&&(a("hint").textContent=M),a("hint").className=M?"on":"")}function lr(){Ps(),a("br").hidden=a("bj").hidden=on,a("end").hidden=a("pause").hidden=!0,a("ui").hidden=!1,Oh(),Ot="play",Ne()}a("again").onclick=lr,a("next").hidden=i!==1,a("next").onclick=()=>e.gec(2),a("evh").onclick=a("pzh").onclick=()=>e.harita(),a("rE").textContent=n.esya,a("mu").classList.toggle("off",!!t.sessiz),a("pz").onclick=()=>hr(),a("res").onclick=()=>{Ps(),a("pause").hidden=!0,Ot="play"},a("rst").onclick=lr;function hr(){Ot==="play"&&(Ot="pause",a("pause").hidden=!1,vc())}document.addEventListener("visibilitychange",()=>{document.hidden&&hr()},r),a("mu").onclick=()=>{t.sessiz=!t.sessiz,ue&&(ue.gain.value=t.sessiz?0:.5),a("mu").classList.toggle("off",t.sessiz),a("mu").setAttribute("aria-label",t.sessiz?"Sesi aç":"Sesi kapat")};let Ci=null,Ds=0,Us=0,ur=a("pad"),Pi=a("ring"),Ra=a("nub");function Ca(f){on=f;try{localStorage.keci_mod=f?"rahat":"klasik"}catch{}for(let M of document.querySelectorAll("[data-m]"))M.setAttribute("aria-pressed",String(M.dataset.m==="r"===f));Yt.tgt=_.x,Yt.brake=!1,a("br").hidden=a("bj").hidden=f,cr=""}for(let f of document.querySelectorAll("#oyun [data-m]"))f.onclick=()=>Ca(f.dataset.m==="r");let xc=0,Pa=0,og=0,yc=0,fr=0,dr=0,pr=0,mr=!1;function vc(){Yt.brake=!1,Yt.x=Yt.y=0,Yt.jumpHeld=!1,Ci=null,Pi.className="",Ra.style.transform="";for(let f in Ns)Ns[f]=0}ur.addEventListener("pointerdown",f=>{if(f.preventDefault(),Ci!==null){on&&(Yt.jump=!0);return}Ci=f.pointerId;try{ur.setPointerCapture(Ci)}catch{}if(on){xc=pr=f.timeStamp,Pa=yc=f.clientX,fr=dr=f.clientY,mr=!1;return}Ds=f.clientX,Us=f.clientY,Pi.style.left=Ds+"px",Pi.style.top=Us+"px",Pi.className="on"}),ur.addEventListener("pointermove",f=>{if(f.pointerId!==Ci)return;if(on){let G=f.timeStamp;Yt.tgt=c(Yt.tgt+(we?-1:1)*(f.clientX-Pa)*5.8/Math.min(innerWidth*.48,230),-2.9,2.9),Pa=f.clientX,!mr&&dr-f.clientY>30&&(Yt.jump=!0,mr=!0,fr=dr=f.clientY,pr=G),G-pr>170&&(pr=G,dr=f.clientY,mr=!1),Yt.brake=f.clientY-fr>42;return}let M=f.clientX-Ds,L=f.clientY-Us,I=Math.hypot(M,L),z=46;I>z&&(I>z*1.5&&(Ds+=M*(1-z*1.5/I),Us+=L*(1-z*1.5/I),Pi.style.left=Ds+"px",Pi.style.top=Us+"px"),M*=z/I,L*=z/I),Ra.style.transform=`translate(${M}px,${L}px)`;let W=I<7?0:1;Yt.x=W*M/z,Yt.y=-W*L/z;let X=Math.hypot(Yt.x,Yt.y);X>.45&&(Yt.x/=X,Yt.y/=X)});for(let f of["pointerup","pointercancel"])ur.addEventListener(f,M=>{M.pointerId===Ci&&(Ci=null,on&&f==="pointerup"&&M.timeStamp-xc<350&&Math.hypot(M.clientX-yc,M.clientY-fr)<14&&(Yt.jump=!0),Yt.brake=!1,Yt.x=Yt.y=0,Pi.className="",Ra.style.transform="")});let Mc=(f,M,L)=>{let I=a(f);I.addEventListener("pointerdown",z=>{z.preventDefault(),I.classList.add("dn"),M()});for(let z of["pointerup","pointercancel","pointerleave"])I.addEventListener(z,()=>{I.classList.remove("dn"),L&&L()})};Mc("bj",()=>{Yt.jump=Yt.jumpHeld=!0},()=>Yt.jumpHeld=!1),Mc("br",()=>Yt.ram=!0);for(let f of["touchstart","touchmove","touchend"])a("ui").addEventListener(f,M=>{M.target.closest(".top")||M.preventDefault()},{passive:!1});let Ns={},bc=()=>{let f=(...z)=>z.some(W=>Ns[W])?1:0,M=f("ArrowRight","KeyD")-f("ArrowLeft","KeyA"),L=f("ArrowUp","KeyW")-f("ArrowDown","KeyS"),I=Math.hypot(M,L)||1;Yt.x=M/I,Yt.y=L/I,on&&(Yt.x=M,Yt.brake=L<0)};addEventListener("keydown",f=>{Ot==="play"&&(/^(Arrow|Space)/.test(f.code)&&f.preventDefault(),!f.repeat&&(Ns[f.code]=1,f.code==="Space"?Yt.jump=Yt.jumpHeld=!0:f.code==="KeyX"||f.code.startsWith("Shift")?Yt.ram=!0:f.code==="Escape"?hr():bc()))},r),addEventListener("keyup",f=>{Ns[f.code]=0,f.code==="Space"?Yt.jumpHeld=!1:Ot==="play"&&!f.code.startsWith("Shift")&&f.code!=="KeyX"&&bc()},r),addEventListener("blur",()=>hr(),r);let Fn=new Y,Os=new Y,Zi=new Y,gr=new Y,Bn=0;function Sc(){let f=m.aspect<1,M=ai*ai*(3-2*ai),L=[_.x*.75,Bn+(f?5.4:4.5),-_.s+(f?7.6:7.4)],I=[_.x*.75,Bn+.6,-_.s-4.5],z=[_.x*.6,Bn+(f?6.8:5.2),-_.s-(f?11.5:10.5)],W=[_.x*.6,Bn+.3,-_.s-(f?.6:-.2)];Zi.set(l(L[0],z[0],M)+Math.sin(M*Math.PI)*3,l(L[1],z[1],M)+Math.sin(M*Math.PI)*3,l(L[2],z[2],M)),gr.set(l(I[0],W[0],M),l(I[1],W[1],M),l(I[2],W[2],M))}function Jh(){Bn=_.y,Sc(),Fn.copy(Zi),Os.copy(gr)}let zn=new en;function wc(f){if(ai=c(ai+(we?f:-f)/.9,0,1),_.gr||_.y<Bn?Bn=l(Bn,Math.max(_.y,-1),1-Math.exp(-6*f)):Bn=l(Bn,_.y,1-Math.exp(-1.5*f)),Ot==="menu"){let U=.1+Math.sin(ae*.35)*.22;m.position.set(Math.sin(U-.1)*4,2.2,-_.s-Math.cos(U-.1)*(m.aspect<1?7.1:5.2)),m.lookAt(0,m.aspect<1?.6:1.1,-_.s)}else if(Ot==="win"){Ze+=f;{let U=m.aspect<1,ct=i===1?-.85:-1.15,dt=i===1?0:c((Ze-2.3)*2,0,1);Fn.lerp(Zi.set(ct,2.1,-_.s-(i===1?U?6.2:5.4:l(U?6.9:5.6,U?7.4:6,dt))),1-Math.exp(-4*f)),Os.lerp(gr.set(ct+(U?0:-1.7),U?i===1?-.55:l(-.7,-.8,dt):1,-_.s),1-Math.exp(-4*f))}m.position.copy(Fn),m.lookAt(Os)}else{Sc();let U=1-Math.exp(-14*f);Fn.x=l(Fn.x,Zi.x,U),Fn.y=l(Fn.y,Zi.y,U),Fn.z=l(Fn.z,Zi.z,U),Os.lerp(gr,U),m.position.copy(Fn),m.lookAt(Os)}Re=Math.max(0,Re-f*1.3),Re>0&&!Ec&&(m.position.x+=(Math.random()-.5)*Re*.5,m.position.y+=(Math.random()-.5)*Re*.5);{let U=(m.aspect<1?70:52)+(_.boost>0&&Ot==="play"&&!Ec?13:0);Math.abs(m.fov-U)>.05&&(m.fov=l(m.fov,U,1-Math.exp(-7*f)),m.updateProjectionMatrix())}let M=_.boost>0&&Ot==="play",L=Ot==="win"&&Ze>.75&&(i===1||Ze<3.05),I=Ot==="win"&&Ze>.75&&(i===1||Ze<3.3),z=we&&Ot!=="menu"&&!L||_.ball>0&&Ot==="play";if(i===2&&Ot==="win"&&Ze>3.05&&!Ta&&(Ta=!0,Ne(),setTimeout(()=>Ot==="win"&&fn(.6),300)),Ue.visible=z||M,qe.visible=L,xe.visible=!z&&!L&&!M,ye.forEach((U,ct)=>{let dt=(ae*1.5+ct*.25)%1,vt=ct%2?1:-1;U.visible=z,U.position.set(vt*(.36+dt*.22),.42+Math.sin(dt*Math.PI)*.22-dt*.25,-.15),U.scale.setScalar(1.2-dt*.6)}),z||M){let U=1+Math.sin(ae*31)*.025;Ue.scale.set(U,1/U,1)}if(Cs.visible=xe.visible&&!(_.inv>1&&oi)&&!(Ot==="menu"&&Math.sin(ae*.9)>.985),M&&!$e&&f)for(let U=0;U<2;U++)Pt(_.x+(Math.random()-.5)*.4,_.y+.5+Math.random()*.4,_.s-.6,1,[["#ff5a1f","#ffc531","#e8271c","#fff3b8"][Math.random()*4|0]],.9,.19,2);let W=_.ball>0&&Ot==="play";a("pep").hidden=!M&&!W,a("pb").style.transform=`scaleX(${W?_.ball/4.2:_.boost/1.9})`,a("pb").style.background=W?"#7fb243":"#ff5a1f";{let U=tt.role==="run"&&Ot==="play",ct=U||tt.fly>0||tt.role==="selam"||Ot==="menu"||Ot==="win"&&!I;if(Ot==="win"){let At=1-Math.exp(-5*f);tt.x=l(tt.x,i===1?-1.75:-2.4,At),tt.s=l(tt.s,_.s-.15,At),tt.flat=0,tt.y=l(tt.y,0,At),tt.rot=0,tt.fly=0,I||(tt.run+=f*17)}q.visible=!I,J.visible=!I,K.visible=I,On.visible=!(tt.fly>1.6),On.position.set(tt.x,tt.y,-tt.s),On.rotation.set(0,tt.rot,0),xn.rotation.x=tt.fly>0?-tt.fly*9:U?-.2:0,On.scale.set(1.06*(tt.flat>0?1.5:1),1.06*(tt.flat>0?tt.flat<.25?l(1.25,.1,tt.flat/.25):.1:1),1.06*(tt.flat>0?1.5:1)),xn.position.y=U?Math.abs(Math.sin(tt.run))*.14:Math.abs(Math.sin(ae*6))*.03;let dt=Math.sin(ae*(U?22:13))*.16;Dt.forEach((At,Ft)=>{let k=Ft?1:-1;At.rotation.z=ct?k*(2.65+dt*k):k*(1.25+Math.sin(ae*5)*.2),At.rotation.x=ct?0:.55}),Ht.forEach((At,Ft)=>At.rotation.x=tt.fly>0?Math.sin(ae*25+Ft*3)*.9:U||tt.run&&tt.role[0]==="b"?Math.sin(tt.run+Ft*Math.PI)*(U?1:.5):0);let vt=ct?1.35+Math.sin(ae*20)*.05:1;if(q.scale.set(vt,vt*(ct?1.2:1),1.1),J.scale.set(1,ct?1.35+Math.sin(ae*17)*.2:.25,1),J.position.y=ct?-.36:-.27,Q.position.y=ct?.46+Math.abs(Math.sin(ae*9))*.07:.33,Q.rotation.z=ct?-.16:0,I){let At=Math.min(1,(Ze-.75)*3),Ft=Math.sin(Ze*4)*.16;Dt[0].rotation.set(0,0,-.35-Math.sin(Ze*2)*.05),Dt[1].rotation.set(.75*At,0,(2.72+Ft)*At),xn.position.y=0,xn.scale.set(1+Math.sin(Ze*2.6)*.02,1+Math.sin(Ze*2.6)*.025,1),w.rotation.x=.08+Math.sin(Ze*2.6)*.06,Ht.forEach(k=>k.rotation.x=0)}else xn.scale.set(1,1,1),w.rotation.x=0;w.rotation.y=U?Math.sin(ae*5)*.25:0}for(let U of Zt)U.on&&(U.m.rotation.y=ae*2.2,U.m.position.y=U.y+1.1+Math.sin(ae*4)*.12);Ce.position.set(_.x,_.y,-_.s);let G=(Ot==="menu"||Ot==="win"?Ot==="win"?0:-.1:Math.atan2(-_.dx,_.ds))-_.face;G=Math.atan2(Math.sin(G),Math.cos(G)),_.face+=G*(1-Math.exp(-16*f)),Ce.rotation.y=_.face;let nt=Ot==="play"?Math.hypot(_.vx,_.vs):0;_.run+=nt*f*2.1,_.sq*=Math.exp(-9*f),Le.scale.set(1-_.sq*.6,1+_.sq,1-_.sq*.6);let lt=_.ram>0&&Ot==="play";if(Si.forEach((U,ct)=>{let dt=ct===0||ct===3?0:Math.PI;U.rotation.x=!_.gr&&Ot==="play"?ct<2?-.9:.9:Math.sin(_.run+dt)*Math.min(1,nt/6)*.95}),Le.position.y=_.gr?Math.abs(Math.sin(_.run))*.1*Math.min(1,nt/6):0,Le.rotation.x=lt?-.32:_.gr?0:c(_.vy*.025,-.3,.25),an.rotation.x=l(an.rotation.x,lt?-1:Ot==="win"?L?.14+Math.sin(Ze*2.6)*.1:0:Math.sin(_.run*2)*.07*Math.min(1,nt/6),1-Math.exp(-25*f)),an.position.z=lt?-.78:-.62,an.rotation.z=Ot==="menu"?Math.sin(ae*1.4)*.12:0,an.rotation.y=Ot==="menu"?Math.sin(ae*.8)*.25:0,Ot==="win"&&(_.y=Math.max(0,_.y-f*5),_.x=l(_.x,0,1-Math.exp(-5*f)),_.gr=!0,L)){let U=Math.sin(Ze*2.6);if(Le.scale.set(1+U*.03,1+U*.03,1),!Ea){Ea=!0,Hh();for(let[ct,dt]of[[_.x,1.25],[tt.x,1.85]])Pt(ct,dt,_.s+.9,5,["#ffffff","#eef8ff"],.7,.16,.6)}}{let U=_.ball>0?1:_.fat*.3;_.fv=l(_.fv,U,1-Math.exp(-(U>_.fv?11:8)*f));let ct=_.fv,dt=.42+ct*.6;if(wi.visible=ct>.04,wi.scale.setScalar(dt),wi.position.set(0,.82+ct*.2,.05),an.position.y=1.3+ct*.22,an.position.z=(lt?-.78:-.62)-ct*.42,Si.forEach((vt,At)=>{let Ft=At%2?1:-1;vt.position.set(Ft*(.22+ct*.5),.52-ct*.02,(At<2?-.3:.38)*(1+ct*.4)),vt.rotation.z=Ft*ct*.85}),_.ball>0&&Ot==="play"){_.roll+=nt*f/1.05;let vt=-_.roll;Le.rotation.x=vt,Le.position.set(0,1.02-1.02*Math.cos(vt)+Math.abs(Math.sin(_.roll))*.16,-1.02*Math.sin(vt))}else _.roll=0,Le.position.x=Le.position.z=0}$e||(Ce.visible=!(_.inv>0&&oi&&Ot==="play"&&Math.sin(ae*40)>.3));let xt=va(_.x,_.s);for(let U of yt)Math.abs(_.x-U.x)<1.6&&Math.abs(_.s-U.s)<U.hl&&(xt=Xt);Kt.visible=!$e&&xt>-50,Kt.position.set(_.x,Math.max(xt,_.y>2&&0)+.03,-_.s),xt>-50&&(Kt.position.y=xt+.03),Kt.scale.setScalar(c(1.1-(_.y-xt)*.1,.5,1.1)*(1+_.fv*.8)),Se.visible=_.shield&&!$e&&Ot!=="win",Se.position.set(_.x+Math.cos(ae*2.5)*1,_.y+1.5+Math.sin(ae*3)*.15,-_.s+Math.sin(ae*2.5)*1),Se.rotation.y=ae*2;for(let U of re)U.rotation.x=ae*.8;for(let U of et)U.m.position.x=U.x;for(let U of ht)U.on&&(U.m.position.y=U.y+.54);for(let U of Rt)U.on&&(U.m.position.set(U.x,U.y+Math.abs(Math.sin(ae*7+U.ph))*.07,-U.s),U.cart?(U.m.position.y=U.y,U.m.rotation.y=l(U.m.rotation.y,U.dir>0?-1.57:1.57,.12)):(U.m.rotation.y=l(U.m.rotation.y,U.dir>0?-1.1+Math.PI:1.1+Math.PI,.15),U.m.rotation.z=Math.sin(ae*7+U.ph)*.1));for(let U of ge){let ct=Math.sin(U.t*14)*U.t*.25;U.m.scale.set(1+ct,1-ct,1+ct)}for(let U of te)U.on&&(U.m.rotation.y=Math.sin(ae*2)*.7,U.m.position.y=U.y+1+Math.sin(ae*3)*.12);for(let U of jt)U.bell.rotation.z=Math.sin(U.t*14)*U.t*.35;qt.forEach((U,ct)=>{U.f>0&&(U.f-=f);let dt=U.f>0?1-U.f/.16:0;zn.position.set(l(U.x,_.x,dt),l(U.y+Math.sin(ae*3+U.s)*.07,_.y+1.1,dt),l(-U.s,-_.s-.5,dt)),zn.rotation.set(0,ae*2.4+U.s*.3,0),zn.scale.setScalar(Ot==="menu"?0:U.on?1.05:U.f>0?1.05*(1-dt*.6):0),zn.updateMatrix(),It.setMatrixAt(ct,zn.matrix)}),It.instanceMatrix.needsUpdate=!0,yn.forEach((U,ct)=>{U.t>0&&(U.t-=f,U.vy-=16*f,U.x+=U.vx*f,U.y+=U.vy*f,U.s+=U.vs*f,U.r+=f*9),zn.position.set(U.x,U.y,-U.s),zn.rotation.set(U.r,U.r*.7,0),zn.scale.setScalar(U.t>0?U.z*Math.min(1,U.t*4):0),zn.updateMatrix(),Te.setMatrixAt(ct,zn.matrix)}),Te.instanceMatrix.needsUpdate=!0,ce.visible&&(ce.position.set(0,pe+Math.abs(Math.sin(ae*9))*.12,-ze),ce.rotation.x=-ze/pe,Ot==="play"&&Math.random()<.4&&Pt((Math.random()-.5)*3,.2,ze,1,["#e9cf9f"],2,.3,3));for(let U of bt)U.on&&(U.m.rotation.set(0,ae*2,.25),U.m.position.y=1+Math.sin(ae*3.5+U.s)*.12);gt.on&&(gt.m.rotation.y=ae*2.5,gt.m.position.y=gt.y+Math.sin(ae*3)*.15);for(let U of yt){let ct=Math.sin(U.t*12)*U.t;U.m.position.y=Xt-ct*.28,U.m.scale.y=1+ct*.3}{let U=2.35,ct=_.s<70?11:124,dt=0,vt=1.08,At=-Math.atan2(_.x-U,_.s-ct),Ft=!1,k=0;if(He.visible=i===2&&(_.s<150||Ot==="win"||we),Ot==="menu")U=1.55,ct=-.7,At=0;else if(Ot==="win"){Ft=!0;let Ct=c((Ze-2.5)*2.2,0,1),Ve=Ct*Ct*(3-2*Ct);He.visible=i===2&&Ct>0,U=-1.2,ct=_.s-.55,dt=l(-2.7,.12,Ve),At=0}else we&&(Ft=!0,vt=1.95,ct=ze,He.userData.x=U=l(He.userData.x||0,_.x*.5,1-Math.exp(-2*f)),dt=Bh(ze)+Math.abs(Math.sin(ze/2.3*Math.PI))*.4,At=Math.sin(ze/2.3*Math.PI)*.1,k=-.1);ri.visible=Ft,Gn.visible=!Ft,He.scale.setScalar(vt),He.position.set(U,dt+(Ft?0:Math.abs(Math.sin(ae*5))*.06),-ct),He.rotation.set(k,At,we&&Ot==="play"?Math.cos(ze/2.3*Math.PI)*.07:0),Ei.rotation.z=Math.sin(ae*3)*.1,Gn.rotation.x=.08+Math.sin(ae*4)*.1,Gn.position.z=-.04-Math.max(0,Math.sin(ae*4))*.12,ri.position.y=Ot==="win"?.86:1.16,ri.position.z=Ot==="win"?-.1-c((Ze-3.2)*1.5,0,1)*.28:0,we&&Ot==="play"&&f&&Math.random()<.1&&Pt(U,4,ct+1.6,1,["#5f8f35"],1.2,.3,3)}d.position.set(_.x-9,22,-_.s+(ai>.5?-9:9)),d.target.position.set(0,0,-_.s-(ai>.5?-1:5)),S.position.z=-_.s,a("bar").style.transform=`scaleX(${c(_.s/ot,0,1)})`,Zh(),x.render(y,m)}let Ec=matchMedia("(prefers-reduced-motion:reduce)").matches,Tc=0,Ia=0;function Ac(f){if(o)return;requestAnimationFrame(Ac);let M=Math.min(.05,(f-Tc)/1e3||0);if(Tc=f,!window.__manual){if(Ot!=="pause")if($i>0)$i-=M;else for(Ia+=M;Ia>=1/120;)mc(1/120),Ia-=1/120;Nh(),wc(Ot==="pause"?0:M)}}return Ca(on),Ma(),ar(),Ri(),lr(),requestAnimationFrame(Ac),window.__k={LV:i,dols:bt,awns:yt,tabs:ee,key:gt,TZ:He,cam:m,scene:y,goat:Ce,DE:On,A:tt,peps:Zt,setMode:Ca,P:_,inp:Yt,step:mc,draw:wc,start:lr,get:()=>({mode:Ot,chase:we,cs:ze,deaths:oi,got:Hn,broke:Ai,time:Yi,dead:$e,cp:ci}),setCp:f=>{ci=f,ar()},crates:ht,geese:Rt,thorns:Qt,plats:et,simits:qt,seg:Mt,R:x},()=>{o=!0,Ot="kapali",s.abort(),clearTimeout(Aa),ue&&ue.disconnect(),y.traverse(f=>{f.geometry&&f.geometry.dispose()}),x.dispose(),x.forceContextLoss()}}var Ee="#2a1830",Eh="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.2L12 17.9l-6.4 3.6L7 14.3l-5.3-5 7.2-.9z",bi=[{ad:"Köy",x:112,y:655},{ad:"Pazar",x:276,y:545},{ad:"Teyzenin evi",x:112,y:432},{ad:"Yayla",x:272,y:322},{ad:"Düğün",x:150,y:212}],sc="M112 655C190 660 300 625 276 545C255 470 130 515 112 432C98 360 250 395 272 322C290 262 170 280 150 212",rc=(i,t,e,n,s)=>`<g transform="translate(${i} ${t}) scale(${e})" stroke="${Ee}" stroke-width="3" stroke-linejoin="round"><path d="M-22 -28h44v30h-44z" fill="${n}"/><path d="M-30 -26L0 -52L30 -26Z" fill="${s}"/><path d="M-6 -16h12v18h-12z" fill="#6b3d22"/><path d="M-18 -20h9v9h-9zM9 -20h9v9h-9z" fill="#58b8ee" stroke-width="2"/></g>`,sr=(i,t,e)=>`<path d="M${i} ${t-e}Q${i+13} ${t-e*.4} ${i} ${t-6}Q${i-13} ${t-e*.4} ${i} ${t-e}Z" fill="#3f8f5f" stroke="${Ee}" stroke-width="3"/><path d="M${i} ${t-8}V${t+3}" stroke="${Ee}" stroke-width="5"/>`,ac=(i,t,e,n)=>`<g transform="translate(${i} ${t}) scale(${n})" stroke="${Ee}" stroke-width="3"><path d="M-27 -14V10M27 -14V10"/><path d="M-30 -2h60v13h-60z" fill="#a9713f"/>${[0,1,2,3,4].map(s=>`<path d="M${-30+s*12} -30h12l${((s-2)*1.6+1.6).toFixed(1)} 16a6 6 0 0 1 -13.5 0z" fill="${s%2?"#fff3df":e}" stroke-width="2"/>`).join("")}${[[-16,"#e0452c"],[-4,"#f0a02c"],[8,"#6aa83a"],[19,"#e0452c"]].map(([s,r])=>`<circle cx="${s}" cy="-6" r="6" fill="${r}" stroke-width="2"/>`).join("")}</g>`,oc=(i,t,e,n)=>`<path d="M${i-e} ${t}L${i} ${t-n}L${i+e} ${t}Z" fill="#8a9fb5" stroke="${Ee}" stroke-width="3" stroke-linejoin="round"/><path d="M${i-e*.36} ${t-n*.64}L${i} ${t-n}L${i+e*.36} ${t-n*.64}L${i+e*.14} ${t-n*.54}L${i} ${t-n*.68}L${i-e*.16} ${t-n*.52}Z" fill="#fff" stroke="${Ee}" stroke-width="3" stroke-linejoin="round"/>`,Rs=(i,t)=>`<path d="${i}" fill="${t}" stroke="${Ee}" stroke-width="3"/>`;function ng(i,t){let e=bi[i],n=t.tur,s={bitti:"#ffc531",sirada:"#ff5a5f",kilit:"#b9a98f"}[n],r=e.ad.length*9.6+26,o=t.yildiz.filter(Boolean).length;return`<g class="dg ${n}" data-b="${i+1}" role="button" tabindex="0" aria-label="${i+1}. bölüm ${e.ad}, ${n==="kilit"?"kilitli":o+" yıldız"}" transform="translate(${e.x} ${e.y})">${n==="sirada"?'<circle class="hal" r="49" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 8"/>':""}<circle r="52" fill="transparent"/><ellipse cy="9" rx="38" ry="34" fill="${Ee}"/><g class="ic"><circle r="36" fill="${s}" stroke="${Ee}" stroke-width="5"/><path d="M-24 -12A27 27 0 0 1 12 -24" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>${n==="kilit"?`<path d="M-8 -4V-10a8 8 0 0 1 16 0V-4" fill="none" stroke="${Ee}" stroke-width="5"/><rect x="-14" y="-5" width="28" height="21" rx="4" fill="#fff3d6" stroke="${Ee}" stroke-width="4"/><circle cy="5" r="3.5" fill="${Ee}"/>`:`<text y="14" font-size="40" fill="${n==="sirada"?"#fff":Ee}" text-anchor="middle">${i+1}</text>`}</g><rect x="${-r/2}" y="46" width="${r}" height="27" rx="13" fill="#fff3d6" stroke="${Ee}" stroke-width="3"/><text y="65" font-size="16" fill="${Ee}" text-anchor="middle">${e.ad}</text>${n==="kilit"?"":[0,1,2].map(a=>`<path transform="translate(${-39+a*27} ${a===1?-68:-62}) scale(1.05)" d="${Eh}" fill="${a<o?"#ffc531":"#e8dcc0"}" stroke="${Ee}" stroke-width="2.4" stroke-linejoin="round"/>`).join("")}</g>`}function Th(i,t,e,n){let s=bi[t],r=s.x>200,o=s.x+(r?62:-62),a=s.y-25;return`<svg viewBox="0 0 390 760" xmlns="http://www.w3.org/2000/svg"><rect width="390" height="230" fill="#f08a6a"/><circle cx="318" cy="150" r="46" fill="#ffd98a"/>
${Rs("M-3 190Q100 130 210 170T393 160V340H-3Z","#c9657a")}${Rs("M-3 300Q120 235 230 275T393 250V470H-3Z","#cfe3ea")}${oc(50,320,62,92)}${oc(350,312,46,66)}${oc(116,338,44,60)}${Rs("M-3 395Q110 350 220 385T393 365V600H-3Z","#f2b8a0")}${Rs("M-3 520Q130 470 250 495T393 470V700H-3Z","#ecc983")}${Rs("M-3 620Q120 590 220 615T393 630V763H-3Z","#79ab48")}${Rs("M393 668Q300 660 262 700T180 763H250Q290 720 393 712Z","#3fb0cf")}
${rc(36,642,.95,"#fff3df","#c9502f")}${sr(64,742,46)}${sr(26,730,54)}${sr(352,655,44)}${ac(50,560,"#d63d3d",.95)}${ac(140,578,"#1f8f8a",.8)}${ac(352,612,"#7a4fb0",.82)}${rc(212,462,1.35,"#f7d6e0","#c42a6e")}${sr(350,445,52)}${sr(322,452,40)}${rc(255,215,.9,"#fff","#e7a020")}
${Array.from({length:15},(c,l)=>`<path d="M${20+l*25} ${(166-Math.abs(l-7)*2.2).toFixed(1)}h14l-7 15z" fill="${["#d63d3d","#f4d03f","#1f8f8a","#fff"][l%4]}" stroke="${Ee}" stroke-width="2"/>`).join("")}
<path d="${sc}" fill="none" stroke="${Ee}" stroke-width="22" stroke-linecap="round"/><path d="${sc}" fill="none" stroke="#fff3d6" stroke-width="14" stroke-linecap="round"/><path d="${sc}" fill="none" stroke="#d9a860" stroke-width="4" stroke-dasharray="2 13" stroke-linecap="round"/>
${bi.map((c,l)=>ng(l,i(l))).join("")}
<g class="kc" transform="translate(${o} ${a})" pointer-events="none"><clipPath id="kc"><circle r="27"/></clipPath><circle r="31" fill="${Ee}"/><image href="icon-192.png" x="-29" y="-29" width="58" height="58" clip-path="url(#kc)"/><path d="${r?"M-30 10L-40 18L-22 23Z":"M30 10L40 18L22 23Z"}" fill="${Ee}"/></g>
<text x="195" y="66" font-size="48" text-anchor="middle" fill="#ffdf3d" stroke="${Ee}" stroke-width="13" paint-order="stroke" stroke-linejoin="round" transform="rotate(-3 195 60)">KEÇİ KAÇTI!</text>
<g transform="translate(12 90)" role="img" aria-label="${e} yıldız"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${Ee}" stroke-width="3"/><path transform="translate(7 7)" d="${Eh}" fill="#ffc531" stroke="${Ee}" stroke-width="2"/><text x="56" y="25" font-size="17" text-anchor="middle" fill="${Ee}">${e}/15</text></g>
<g transform="translate(294 90)" role="img" aria-label="Amcanın eşyalarından ${n} tanesi bulundu"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${Ee}" stroke-width="3"/><path d="M12 8h18l3 22h-9l-3-13l-3 13h-9z" fill="#3f5fa8" stroke="${Ee}" stroke-width="2"/><text x="58" y="25" font-size="17" text-anchor="middle" fill="${Ee}">${n}/5</text></g></svg>`}var un=i=>document.getElementById(i),Ch=2,_a={AC:null,sessiz:!1},ig=un("oyun").innerHTML,xa=null,ya={};var Ah,cc=!1;try{let i=JSON.parse(localStorage.keci_ilerleme||"{}");i&&typeof i=="object"&&(ya=i)}catch{}var rr=i=>{let t=ya[i]||{};return{yildiz:Array.isArray(t.yildiz)?t.yildiz:[0,0,0],esya:!!t.esya,sure:+t.sure||0}},Ph=i=>!!rr(i).yildiz[0],lc=i=>i<=Ch&&(i===1||Ph(i-1));function sg(i,t){let e=rr(i),n=e.sure;ya[i]={yildiz:t.yildiz.map((s,r)=>s||e.yildiz[r]?1:0),esya:t.esya||e.esya,sure:n?Math.min(n,t.sure):t.sure};try{localStorage.keci_ilerleme=JSON.stringify(ya)}catch{}return n}function uc(i){let t=un("msj");t.textContent=i,t.className="on",clearTimeout(Ah),Ah=setTimeout(()=>t.className="",2200)}function Ih(i){try{localStorage.keci_mod=i?"rahat":"klasik"}catch{}for(let t of un("harita").querySelectorAll("[data-m]"))t.setAttribute("aria-pressed",String(t.dataset.m==="r"===i))}function rg(){let i=0,t=0,e=0;for(let r=1;r<=5;r++)i+=rr(r).yildiz.filter(Boolean).length,rr(r).esya&&t++,lc(r)&&(e=r-1);un("hs").innerHTML=Th(r=>({tur:lc(r+1)?Ph(r+1)?"bitti":"sirada":"kilit",yildiz:rr(r+1).yildiz}),e,i,t);for(let r of un("hs").querySelectorAll(".dg"))r.onclick=()=>Rh(+r.dataset.b),r.onkeydown=o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),Rh(+r.dataset.b))};let n=!1;try{n=localStorage.keci_mod==="klasik"}catch{}Ih(!n);let s=un("harita");s.scrollTop=Math.max(0,s.scrollHeight*bi[e].y/760-s.clientHeight*.6)}function Rh(i){lc(i)?Dh(i):uc(i>Ch?bi[i-1].ad+" yakında geliyor":"Önce "+bi[i-2].ad+" bölümünü bitir")}function Lh(){xa&&(xa(),xa=null),un("oyun").innerHTML=ig}function Dh(i){if(!cc){cc=!0;try{_a.AC=_a.AC||new(window.AudioContext||window.webkitAudioContext),_a.AC.resume()}catch{}un("yad").textContent=i+". bölüm: "+bi[i-1].ad,un("yuk").hidden=!1,setTimeout(()=>{try{Lh(),un("oyun").hidden=!1,un("harita").hidden=!0,xa=wh(i,_a,{kaydet:sg,gec:Dh,harita:hc})}catch(t){console.error(t),hc(),uc("Bölüm açılamadı, tekrar dene")}un("yuk").hidden=!0,cc=!1},60)}}function hc(){Lh(),un("oyun").hidden=!0,un("harita").hidden=!1,rg()}for(let i of un("harita").querySelectorAll("[data-m]"))i.onclick=()=>{Ih(i.dataset.m==="r"),uc(i.dataset.m==="r"?"Keçi kendi koşar ve toslar":"Koşmak, toslamak ve zıplamak sende")};for(let i of["contextmenu","gesturestart"])document.addEventListener(i,t=>t.preventDefault());hc();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
